/* =========================================================
   SUIVI DES VISITES (chargé uniquement sur la page principale)
   - compte chaque page vue (#accueil, #projets…) avec GoatCounter
   - compte les téléchargements du CV et du tableau E5
   - ne compte pas ton propre navigateur si tu l'as désactivé
     depuis la page admin.html
   Aucun cookie, aucune donnée personnelle.
   ========================================================= */
(function () {
    const code = (window.SUIVI_CONFIG && window.SUIVI_CONFIG.code || '').trim();
    if (!code) return;                                   // pas configuré : on ne fait rien

    try { if (localStorage.getItem('skipgc')) return; }  // visites du propriétaire ignorées
    catch (e) { /* mémoire bloquée : on compte quand même */ }

    // Chargement du compteur GoatCounter (sans comptage automatique : on gère nous-mêmes les « pages »)
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = 'https://' + code + '.goatcounter.com/count';
    s.dataset.goatcounterSettings = JSON.stringify({ no_onload: true });
    s.onload = function () {
        compterPage();
        window.addEventListener('hashchange', compterPage);
    };
    document.head.appendChild(s);

    function compter(infos) {
        if (window.goatcounter && window.goatcounter.count) window.goatcounter.count(infos);
    }

    // Une « page » = la partie après le # (accueil par défaut)
    function compterPage() {
        const id = window.location.hash.replace('#', '') || 'accueil';
        compter({ path: '/' + id, title: id });
    }

    // Téléchargements (événements)
    document.addEventListener('click', function (e) {
        const lien = e.target.closest('a[href]');
        if (!lien) return;
        const href = lien.getAttribute('href');
        if (/CV_[^/]*\.pdf$/.test(href)) compter({ path: 'telechargement-cv', title: 'Téléchargement du CV', event: true });
        if (/Tableau_E5[^/]*\.pdf$/.test(href)) compter({ path: 'telechargement-e5',  title: 'Téléchargement du tableau E5', event: true });
    });
})();
