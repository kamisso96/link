(function () {
    var path = window.location.pathname;
    var isEn = (path === '/en' || path.indexOf('/en/') === 0);

    // Calcul de la page équivalente dans l'autre langue
    var target;
    if (isEn) {
        var stripped = path.substring(3); // retire '/en'
        target = (stripped === '' || stripped === '/') ? '/' : stripped;
    } else {
        target = (path === '/') ? '/en' : '/en' + path;
    }

    // Mise à jour du libellé et du lien
    var label = isEn ? 'FR' : 'EN';
    var ariaLabel = isEn ? 'Version française' : 'English version';

    document.querySelectorAll('.lang-switch').forEach(function (link) {
        link.href = target;
        link.textContent = label;
        link.setAttribute('aria-label', ariaLabel);
    });
})();
