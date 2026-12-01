// Footer compartido por todas las páginas: única fuente de verdad.
// Se inyecta en el punto exacto donde está el <script> (sin defer/async).
// Bilingüe: usa <html lang="en"> para decidir qué versión mostrar.
// Dos filas: primaria (marca + navegación + LinkedIn + idioma) y
// secundaria (copyright + enlaces legales), más el botón flotante de
// WhatsApp (mismo wa.me que el resto del sitio, sin mecanismo nuevo).
// Estilos en estilos/base.css (.site-footer, .float-wa).
(function () {
  var year = new Date().getFullYear();
  var isEN = document.documentElement.lang === 'en';
  var waText = isEN
    ? 'Hello%2C%20I%27m%20reaching%20out%20about%20your%20data%20analytics%20services'
    : 'Hola%2C%20consulto%20por%20sus%20servicios%20de%20data%20analytics';
  var floatWa =
    '<a href="https://wa.me/34641682371?text=' + waText + '" target="_blank" rel="noopener" class="float-wa">' +
      '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>' +
      '<span>WhatsApp</span>' +
    '</a>';

  var html = isEN
    ? (
      '<footer class="site-footer">' +
        '<div class="footer-primary">' +
          '<a href="/en/" class="footer-logo">Jhony Escobar</a>' +
          '<div class="footer-links">' +
            '<a href="/servicios/">Services</a>' +
            '<a href="/en/portfolio/">Portfolio</a>' +
            '<a href="/en/portfolio/dream-resort-hotels/">Dream Resort Hotels case</a>' +
            '<a href="/en/portfolio/control-piscinas/">Control Piscinas case</a>' +
            '<a href="/en/#faq">FAQ</a>' +
            '<a href="/en/#contacto">Contact</a>' +
            '<a href="https://www.linkedin.com/in/jaescobarc" target="_blank" rel="noopener">LinkedIn</a>' +
            '<a href="/" class="lang-switch">ES</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-secondary">' +
          '<span class="footer-copy">© ' + year + ' · Data Analytics &amp; Business Automation · Granada, Spain · jhonyescobar.com</span>' +
          '<div class="footer-legal">' +
            '<a href="/en/legal-notice/">Legal Notice</a>' +
            '<a href="/en/privacy-policy/">Privacy Policy</a>' +
          '</div>' +
        '</div>' +
      '</footer>'
    )
    : (
      '<footer class="site-footer">' +
        '<div class="footer-primary">' +
          '<a href="/" class="footer-logo">Jhony Escobar</a>' +
          '<div class="footer-links">' +
            '<a href="/servicios/">Servicios</a>' +
            '<a href="/portfolio/">Portfolio</a>' +
            '<a href="/portfolio/dream-resort-hotels/">Caso Dream Resort Hotels</a>' +
            '<a href="/portfolio/control-piscinas/">Caso Control Piscinas</a>' +
            '<a href="/#faq">Preguntas frecuentes</a>' +
            '<a href="/#contacto">Contacto</a>' +
            '<a href="https://www.linkedin.com/in/jaescobarc" target="_blank" rel="noopener">LinkedIn</a>' +
            '<a href="/en/" class="lang-switch">EN</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-secondary">' +
          '<span class="footer-copy">© ' + year + ' · Data Analytics &amp; Business Automation · Granada · jhonyescobar.com</span>' +
          '<div class="footer-legal">' +
            '<a href="/aviso-legal/">Aviso Legal</a>' +
            '<a href="/privacidad/">Privacidad</a>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );

  document.write(html + floatWa);

  var waBtn = document.querySelector('.float-wa');
  if (waBtn) {
    var scrollTimer;
    window.addEventListener('scroll', function () {
      waBtn.classList.add('is-scrolling');
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        waBtn.classList.remove('is-scrolling');
      }, 400);
    }, { passive: true });
  }
})();
