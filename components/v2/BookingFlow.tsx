"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, Check } from "./iconos";
import { agendar as c, calLinks, type TipoAgenda } from "@/content/agendar";
import { site } from "@/lib/site";
import { medir } from "@/lib/medir";
import { cn } from "@/lib/utils";
import { clasesBoton } from "./Button";
import Calendario from "./CalendarioCal";
import {
  LIMITES,
  TIEMPO_MINIMO_MS,
  correoValido,
  demasiadosIntentos,
  mascaraCorreo,
  mascaraNombre,
  mascaraUrl,
  mascaraWhatsapp,
  nombreValido,
  normalizarUrl,
  registrarIntento,
  whatsappValido,
} from "@/lib/formulario";

// Flujo de /agendar (02-arquitectura.md §2): 2 preguntas + datos + calendario (D-211: sin la de inversión).
// - Tocar una opción la elige y pasa al siguiente paso (cómodo con el pulgar).
// - En "auditoría" se pide la URL (D-036).
// - Si el enlace ya trae el tipo (?tipo=catalogo), arranca en la segunda pregunta y se puede cambiar (D-232).
// - Las respuestas viajan con la cita en las notas de Cal.com (la reunión llega preparada).
// - Cada paso manda un evento a GA4 y a GTM (lib/medir.ts) para medir dónde se sale la gente.
// - Cal.com se carga SOLO al llegar al último paso (el script no pesa al abrir la página).

type Paso = "tipo" | "cuando" | "datos" | "calendario";

type Datos = { nombre: string; whatsapp: string; correo: string; url: string; autoriza: boolean };
type Freno = "rapido" | "trampa" | "intentos";

const PASOS: Paso[] = ["tipo", "cuando", "datos", "calendario"];
const TIPOS: TipoAgenda[] = ["pagina", "catalogo", "sistema", "auditoria"];

// Medición: a GA4 directo (gtag) y a GTM (dataLayer). Ver lib/medir.ts.
const track = (event: string, data: Record<string, string | number | null> = {}) => medir(event, data);

// Máscaras, límites y anti-bot: lib/formulario.ts (D-131).
/** Si se borró un separador (espacio) del WhatsApp, borra también el dígito anterior; si no, la máscara lo volvería a poner. */
function cambioWhatsapp(previo: string, nuevo: string) {
  const dig = (x: string) => x.replace(/\D/g, "");
  if (nuevo.length < previo.length && dig(nuevo) === dig(previo)) {
    const d = dig(nuevo).slice(0, -1);
    return mascaraWhatsapp(previo.trim().startsWith("+") ? `+${d}` : d);
  }
  return mascaraWhatsapp(nuevo);
}

export default function BookingFlow() {
  const router = useRouter();
  const params = useSearchParams();
  const inicial = params.get("tipo") as TipoAgenda | null;
  // Llegó desde el mensaje de WhatsApp a un prospecto (D-174): el código viaja en las notas de la cita
  const referencia = (params.get("p") ?? "").toLowerCase();

  const conTipo = inicial && TIPOS.includes(inicial) ? inicial : null;
  const [tipo, setTipo] = useState<TipoAgenda | null>(conTipo);
  // La auditoría no se salta: en ese paso se pide la dirección de la página
  const [saltado, setSaltado] = useState(!!conTipo && conTipo !== "auditoria");
  const [cuando, setCuando] = useState<string | null>(null);
  const [datos, setDatos] = useState<Datos>({ nombre: "", whatsapp: "", correo: "", url: "", autoriza: false });
  const [paso, setPaso] = useState<Paso>(saltado ? "cuando" : "tipo");
  const [errores, setErrores] = useState<Partial<Record<keyof Datos | "opcion", string>>>({});
  const tituloRef = useRef<HTMLHeadingElement>(null);
  // Anti-bot (D-131): hora en que abrió el flujo, campo trampa y freno visible
  const inicio = useRef(Date.now());
  const trampa = useRef<HTMLInputElement>(null);
  const [freno, setFreno] = useState<Freno | null>(null);
  const primerRender = useRef(true);

  const auditoria = tipo === "auditoria";
  const orden = saltado ? PASOS.slice(1) : PASOS;
  const idx = orden.indexOf(paso);
  const total = orden.length;

  // Al cambiar de paso, el foco va al título del paso (lectores de pantalla y teclado)
  useEffect(() => {
    if (primerRender.current) {
      primerRender.current = false;
      return;
    }
    tituloRef.current?.focus({ preventScroll: true });
    const top = tituloRef.current?.closest("[data-flujo]")?.getBoundingClientRect().top ?? 0;
    if (top < 64) window.scrollBy({ top: top - 88, behavior: "smooth" });
  }, [paso]);

  const ir = (p: Paso) => {
    setErrores({});
    setPaso(p);
    track("agendar_paso", { paso: p, tipo });
  };
  const siguiente = () => ir(orden[Math.min(idx + 1, total - 1)]);
  const atras = () => ir(orden[Math.max(idx - 1, 0)]);

  const elegir = (setter: (v: string) => void, v: string, avanzar = true) => {
    setter(v);
    if (avanzar) window.setTimeout(siguiente, 180);
  };

  const continuarTipo = () => {
    if (!tipo) return setErrores({ opcion: c.errores.opcion });
    if (auditoria && !normalizarUrl(datos.url)) return setErrores({ url: c.errores.url });
    siguiente();
  };

  const validarDatos = () => {
    const e: typeof errores = {};
    if (!nombreValido(datos.nombre)) e.nombre = c.errores.nombre;
    if (!whatsappValido(datos.whatsapp)) e.whatsapp = c.errores.whatsapp;
    if (!correoValido(datos.correo)) e.correo = c.errores.correo;
    if (!datos.autoriza) e.autoriza = c.errores.autorizacion;
    setErrores(e);
    if (Object.keys(e).length === 0) {
      // Anti-bot: campo trampa lleno, envío en menos de 4 s o 5+ intentos en la última hora
      const motivo: Freno | null = trampa.current?.value
        ? "trampa"
        : Date.now() - inicio.current < TIEMPO_MINIMO_MS
          ? "rapido"
          : demasiadosIntentos()
            ? "intentos"
            : null;
      if (motivo) {
        track("agendar_frenado", { motivo });
        setFreno(motivo);
        // Una persona real que fue muy rápido puede volver a intentarlo enseguida
        if (motivo === "rapido") inicio.current = Date.now() - TIEMPO_MINIMO_MS;
        return;
      }
      setFreno(null);
      registrarIntento();
      track("agendar_datos_completos", { tipo });
      ir("calendario");
    } else {
      // Lleva al primer campo con error
      const primero = Object.keys(e)[0];
      document.getElementById(`campo-${primero}`)?.focus();
    }
  };

  const tipoLabel = c.pasos.tipo.opciones.find((o) => o.valor === tipo)?.label ?? "";
  const resumen = [
    `Necesito: ${tipoLabel}`,
    auditoria && datos.url ? `Mi página: ${normalizarUrl(datos.url) ?? "-"}` : null,
    `Cuándo empezar: ${cuando ?? "-"}`,
    `WhatsApp: ${datos.whatsapp.trim()}`,
    // Constancia de la autorización (Ley 1581: hay que poder probarla, D-099)
    datos.autoriza ? `Autorización de datos: sí, ${new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" })} (hora de Bogotá)` : null,
    /^[0-9a-f]{10}$/.test(referencia) ? `Referencia: ${referencia}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div data-flujo className="rounded-[28px] border border-white/8 bg-surface-1 p-5 sm:p-8">
      {/* Progreso */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-fog-dim">
          Paso <span className="font-medium text-white">{idx + 1}</span> de {total}
        </p>
        {idx > 0 && paso !== "calendario" && (
          <button
            type="button"
            onClick={atras}
            className="-mr-2 inline-flex h-10 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-fog transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden className="h-4 w-4" />
            {c.botones.atras}
          </button>
        )}
      </div>
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {orden.map((p, i) => (
          <span key={p} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <span
              className="block h-full origin-left rounded-full bg-lime transition-transform duration-500 ease-out"
              style={{ transform: `scaleX(${i <= idx ? 1 : 0})` }}
            />
          </span>
        ))}
      </div>

      <div key={paso} className="v2-step mt-8">
        {paso === "tipo" && (
          <Pregunta titulo={c.pasos.tipo.pregunta} tituloRef={tituloRef} error={errores.opcion}>
            <Opciones
              opciones={c.pasos.tipo.opciones.map((o) => ({ valor: o.valor, label: o.label }))}
              valor={tipo}
              onElegir={(v) => {
                const t = v as TipoAgenda;
                setTipo(t);
                setErrores({});
                if (t !== "auditoria") window.setTimeout(() => ir("cuando"), 180);
              }}
            />
            {auditoria && (
              <div className="mt-6" data-clarity-mask="True">
                <Campo
                  id="campo-url"
                  label={c.pasos.url.pregunta}
                  error={errores.url}
                  input={{
                    type: "text",
                    inputMode: "url",
                    autoComplete: "url",
                    autoCapitalize: "none",
                    spellCheck: false,
                    maxLength: LIMITES.url,
                    placeholder: c.pasos.url.placeholder,
                    value: datos.url,
                    onChange: (e) => setDatos({ ...datos, url: mascaraUrl(e.target.value) }),
                  }}
                />
                <p className="mt-3 text-sm text-fog">{c.auditoriaNota}</p>
                <Siguiente onClick={continuarTipo}>{c.botones.siguiente}</Siguiente>
              </div>
            )}
            {tipo && !auditoria && <Siguiente onClick={continuarTipo}>{c.botones.siguiente}</Siguiente>}
          </Pregunta>
        )}

        {paso === "cuando" && (
          <Pregunta titulo={c.pasos.cuando.pregunta} tituloRef={tituloRef}>
            {saltado && (
              <p className="-mt-3 mb-4 text-fog">
                {c.elegido.antes} <span className="text-white">{tipoLabel}</span>.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSaltado(false);
                    ir("tipo");
                  }}
                  className="-my-2 inline-flex h-10 items-center px-1 font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-lime"
                >
                  {c.elegido.cambiar}
                </button>
              </p>
            )}
            <Opciones
              opciones={c.pasos.cuando.opciones.map((o) => ({ valor: o, label: o }))}
              valor={cuando}
              onElegir={(v) => elegir(setCuando, v)}
            />
          </Pregunta>
        )}

        {paso === "datos" && (
          <Pregunta titulo={c.pasos.datos.pregunta} tituloRef={tituloRef}>
            {/* D-132: data-clarity-mask = Microsoft Clarity no graba lo que se escribe aquí */}
            <form
              data-clarity-mask="True"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                validarDatos();
              }}
              className="space-y-4"
            >
              <Campo
                id="campo-nombre"
                label={c.pasos.datos.nombre}
                error={errores.nombre}
                input={{
                  type: "text",
                  autoComplete: "name",
                  autoCapitalize: "words",
                  enterKeyHint: "next",
                  maxLength: LIMITES.nombre,
                  value: datos.nombre,
                  onChange: (e) => setDatos({ ...datos, nombre: mascaraNombre(e.target.value) }),
                  onBlur: () => setDatos((d) => ({ ...d, nombre: d.nombre.trim() })),
                }}
              />
              <Campo
                id="campo-whatsapp"
                label={c.pasos.datos.whatsapp}
                error={errores.whatsapp}
                input={{
                  type: "tel",
                  inputMode: "tel",
                  autoComplete: "tel",
                  enterKeyHint: "next",
                  maxLength: LIMITES.whatsapp,
                  placeholder: c.pasos.datos.whatsappPlaceholder,
                  value: datos.whatsapp,
                  onChange: (e) => setDatos({ ...datos, whatsapp: cambioWhatsapp(datos.whatsapp, e.target.value) }),
                }}
              />
              <Campo
                id="campo-correo"
                label={c.pasos.datos.correo}
                error={errores.correo}
                input={{
                  type: "email",
                  inputMode: "email",
                  autoComplete: "email",
                  autoCapitalize: "none",
                  spellCheck: false,
                  enterKeyHint: "done",
                  maxLength: LIMITES.correo,
                  placeholder: c.pasos.datos.correoPlaceholder,
                  value: datos.correo,
                  onChange: (e) => setDatos({ ...datos, correo: mascaraCorreo(e.target.value) }),
                }}
              />
              <div>
                <label
                  htmlFor="campo-autoriza"
                  className={cn(
                    "flex cursor-pointer gap-3 rounded-frame border p-4 text-sm text-fog transition-colors",
                    errores.autoriza ? "border-[#FF6B8A]/60" : "border-white/8 hover:border-white/16"
                  )}
                >
                  <input
                    id="campo-autoriza"
                    type="checkbox"
                    checked={datos.autoriza}
                    onChange={(e) => setDatos({ ...datos, autoriza: e.target.checked })}
                    aria-invalid={!!errores.autoriza}
                    aria-describedby={errores.autoriza ? "error-autoriza" : undefined}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#B6FF00]"
                  />
                  <span>
                    {c.pasos.datos.autorizacion}{" "}
                    <Link href="/privacidad" target="_blank" className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:text-lime">
                      {c.pasos.datos.autorizacionLink}
                    </Link>
                    .
                  </span>
                </label>
                {errores.autoriza && <Error id="error-autoriza">{errores.autoriza}</Error>}
              </div>
              {/* Campo trampa (D-131): invisible para personas y lectores de pantalla; los bots lo llenan */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="campo-sitio-web">No llenes este campo</label>
                <input ref={trampa} id="campo-sitio-web" name="sitio_web_confirmacion" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>
              {freno && (
                <div role="alert" className="rounded-frame border border-[#FF6B8A]/40 bg-[#FF6B8A]/[0.06] p-4 text-sm text-white">
                  {c.freno[freno]}{" "}
                  {freno !== "rapido" && (
                    <a
                      href={`https://wa.me/${site.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-lime underline underline-offset-4"
                    >
                      {c.freno.whatsapp}
                    </a>
                  )}
                </div>
              )}
              <button
                type="submit"
                className={cn("group mt-2 w-full", clasesBoton({ size: "lg" }))}
              >
                {c.botones.elegirHora}
              </button>
            </form>
          </Pregunta>
        )}

        {paso === "calendario" && (
          <Pregunta titulo={c.calendario.titulo} tituloRef={tituloRef}>
            <Calendario
              link={auditoria ? calLinks.auditoria : calLinks.reunion}
              nombre={datos.nombre.trim()}
              correo={datos.correo.trim()}
              notas={resumen}
              onAgendada={() => {
                track("cita_agendada", { tipo });
                router.push(`/agendar/gracias${tipo ? `?tipo=${tipo}` : ""}`);
              }}
            />
            <button
              type="button"
              onClick={atras}
              className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-full text-sm font-medium text-fog transition-colors hover:text-white"
            >
              <ArrowLeft aria-hidden className="h-4 w-4" />
              {c.botones.atras}
            </button>
          </Pregunta>
        )}
      </div>
    </div>
  );
}

/* ── Piezas ──────────────────────────────────────────────────────────── */

function Pregunta({
  titulo,
  tituloRef,
  error,
  children,
}: {
  titulo: string;
  tituloRef: React.RefObject<HTMLHeadingElement>;
  error?: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <fieldset aria-labelledby={id} className="min-w-0">
      <h2
        id={id}
        ref={tituloRef}
        tabIndex={-1}
        className="text-v2-h3 text-white outline-none"
      >
        {titulo}
      </h2>
      {error && <Error>{error}</Error>}
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

function Opciones({
  opciones,
  valor,
  onElegir,
}: {
  opciones: { valor: string; label: string }[];
  valor: string | null;
  onElegir: (v: string) => void;
}) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {opciones.map((o) => {
        const on = valor === o.valor;
        return (
          <button
            key={o.valor}
            type="button"
            aria-pressed={on}
            onClick={() => onElegir(o.valor)}
            className={cn(
              "flex min-h-[3.75rem] items-center justify-between gap-3 rounded-frame border px-4 py-3 text-left font-medium transition-[background-color,border-color,transform] active:scale-[0.98]",
              on ? "border-lime bg-lime/10 text-white" : "border-white/10 bg-noche/50 text-white hover:border-white/20 hover:bg-surface-2"
            )}
          >
            {o.label}
            <span
              aria-hidden
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                on ? "border-lime bg-lime text-ink" : "border-white/20"
              )}
            >
              {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Campo({
  id,
  label,
  error,
  input,
}: {
  id: string;
  label: string;
  error?: string;
  input: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  const errId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-white">
        {label}
      </label>
      <input
        id={id}
        {...input}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        className={cn(
          "mt-2 block h-12 w-full rounded-xl border bg-noche px-4 text-base text-white placeholder:text-fog-dim/70 outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/30",
          error ? "border-[#FF6B8A]/70" : "border-white/10"
        )}
      />
      {error && <Error id={errId}>{error}</Error>}
    </div>
  );
}

function Error({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-[#FF8FA6]">
      {children}
    </p>
  );
}

function Siguiente({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("group mt-6 w-full sm:w-auto", clasesBoton({ variant: "secondary", size: "lg" }))}
    >
      {children}
    </button>
  );
}
