window.onload = () => {
    'use strict';
    
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('Service Worker registered successfully.'))
            .catch((error) => console.error('Service Worker registration failed:', error));
    }

    // Obsługa powiadomień
    const notifyBtn = document.getElementById('notify-btn');
    
    notifyBtn.addEventListener('click', () => {
        // 1. Sprawdź czy przeglądarka obsługuje powiadomienia
        if (!("Notification" in window)) {
            alert("Ta przeglądarka nie obsługuje powiadomień.");
        } 
        // 2. Jeśli mamy już zgodę, wyślij powiadomienie
        else if (Notification.permission === "granted") {
            new Notification("Cześć!", {
                body: "To jest testowe powiadomienie z Twojej aplikacji PWA.",
                icon: "images/pwa-icon-192.png"
            });
        }
        // 3. Jeśli nie mamy zgody, poproś o nią
        else if (Notification.permission !== "denied") {
            Notification.requestPermission().then((permission) => {
                if (permission === "granted") {
                    new Notification("Dzięki!", {
                        body: "Teraz będziesz otrzymywać powiadomienia.",
                        icon: "images/pwa-icon-192.png"
                    });
                }
            });
        }
    });
};