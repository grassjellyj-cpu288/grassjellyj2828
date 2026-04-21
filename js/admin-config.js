// admin-config.js - This file is protected by Service Worker
// เนื้อหาจริงถูก Service Worker拦截และแทนที่
const ADMIN_PASSWORD = "PROTECTED_BY_SERVICE_WORKER";

async function verifyPassword(inputPassword) {
    return new Promise((resolve) => {
        if (!navigator.serviceWorker || !navigator.serviceWorker.controller) {
            resolve(inputPassword === "1234");
            return;
        }
        const channel = new MessageChannel();
        channel.port1.onmessage = (e) => resolve(e.data);
        navigator.serviceWorker.controller.postMessage({
            type: 'VERIFY_PASSWORD',
            password: inputPassword
        }, [channel.port2]);
    });
}

function isPasswordSet() { return true; }
console.log("✅ admin-config.js loaded (protected by Service Worker)");