// Configuration
const CONFIG = {
    url: 'https://www.collectifnord.ca/carte/', // URL à modifier selon ton hébergement
    name: 'Jean-Sébastien Rodriguez',
    title: 'Président',
    company: 'Collectif Nord'
};

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initQRCode();
    initPWAPrompt();
    registerServiceWorker();
});

// Génération du QR Code
function initQRCode() {
    const qrcodeContainer = document.getElementById('qrcode');

    if (qrcodeContainer && typeof QRCode !== 'undefined') {
        new QRCode(qrcodeContainer, {
            text: CONFIG.url,
            width: 180,
            height: 180,
            colorDark: '#1A2744',
            colorLight: '#FFFFFF',
            correctLevel: QRCode.CorrectLevel.H
        });
    }
}

// Gestion du prompt PWA pour iOS
function initPWAPrompt() {
    const pwaPrompt = document.getElementById('pwaPrompt');

    // Vérifier si on est sur iOS et pas encore installé
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isInStandaloneMode = window.matchMedia('(display-mode: standalone)').matches ||
                               window.navigator.standalone === true;
    const hasSeenPrompt = localStorage.getItem('pwaPromptDismissed');

    if (isIOS && !isInStandaloneMode && !hasSeenPrompt && pwaPrompt) {
        pwaPrompt.classList.add('show');
    }
}

// Fermer le prompt PWA
function dismissPwaPrompt() {
    const pwaPrompt = document.getElementById('pwaPrompt');
    if (pwaPrompt) {
        pwaPrompt.classList.remove('show');
        localStorage.setItem('pwaPromptDismissed', 'true');
    }
}

// Enregistrement du Service Worker
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(function(registration) {
                console.log('Service Worker enregistré avec succès:', registration.scope);
            })
            .catch(function(error) {
                console.log('Échec de l\'enregistrement du Service Worker:', error);
            });
    }
}

// Partage natif (si supporté)
function shareCard() {
    if (navigator.share) {
        navigator.share({
            title: CONFIG.name + ' | ' + CONFIG.company,
            text: 'Carte d\'affaires de ' + CONFIG.name,
            url: CONFIG.url
        }).catch(console.error);
    }
}

// Rendre dismissPwaPrompt accessible globalement
window.dismissPwaPrompt = dismissPwaPrompt;
