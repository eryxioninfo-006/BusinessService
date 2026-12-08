// Loads Google Analytics after the page has finished loading, so it does not
// compete with the first paint. Visitors who leave within ~2 s are not counted.
window.addEventListener('load', function () {
  setTimeout(function () {
    var s = document.createElement('script');
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-XL5FNQNYWG';
    s.async = true;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', 'G-XL5FNQNYWG');
  }, 2000);
});
