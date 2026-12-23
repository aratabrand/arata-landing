/** Crédito obligatorio de /fotos/escritorio.webp (licencia CC BY 2.0, D-219). Va en todo footer de una página que la use. */
export default function CreditoFoto() {
  const enlace = "inline-flex min-h-10 items-center transition-colors hover:text-white sm:min-h-0";
  return (
    <p>
      Foto del escritorio (recortada):{" "}
      <a href="https://commons.wikimedia.org/wiki/File:Young_businesswoman_holding_her_smartphone_in_the_home_office.jpg" target="_blank" rel="noopener noreferrer" className={enlace}>
        Shixart1985
      </a>
      ,{" "}
      <a href="https://creativecommons.org/licenses/by/2.0/deed.es" target="_blank" rel="noopener noreferrer" className={enlace}>
        CC BY 2.0
      </a>
    </p>
  );
}
