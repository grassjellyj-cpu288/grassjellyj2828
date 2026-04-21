// sw.js - Service Worker สำหรับป้องกันรหัสผ่าน
const CACHE_NAME = 'amulet-password-cache-v1';
const PROTECTED_FILES = ['/js/admin-config.js', '/admin-config.js'];

// รหัสผ่าน (เก็บเฉพาะใน Service Worker)
const ADMIN_PASSWORD = "1234";

let authenticatedSessions = new Set();

self.addEventListener('install', (event) => {
    console.log('[SW] Installing Service Worker...');
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    console.log('[SW] Activating Service Worker...');
    event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    
    if (PROTECTED_FILES.some(file => url.pathname.endsWith(file))) {
        console.log('[SW] Intercepted protected file:', url.pathname);
        event.respondWith(
            new Response(
                `// Protected by Service Worker
const ADMIN_PASSWORD = "HIDDEN";
async function verifyPassword(inputPassword) {
    return new Promise((resolve) => {
        const channel = new MessageChannel();
        channel.port1.onmessage = (e) => resolve(e.data);
        navigator.serviceWorker.controller.postMessage({
            type: 'VERIFY_PASSWORD',
            password: inputPassword
        }, [channel.port2]);
    });
}
function isPasswordSet() { return true; }
console.log("✅ admin-config.js loaded (protected)");`,
                {
                    headers: { 'Content-Type': 'application/javascript' },
                    status: 200
                }
            )
        );
        return;
    }
    
    event.respondWith(fetch(event.request));
});

self.addEventListener('message', (event) => {
    const data = event.data;
    
    if (data.type === 'VERIFY_PASSWORD') {
        const isValid = (data.password === ADMIN_PASSWORD);
        
        if (isValid) {
            const sessionId = Date.now() + '-' + Math.random();
            authenticatedSessions.add(sessionId);
            setTimeout(() => authenticatedSessions.delete(sessionId), 5 * 60 * 1000);
            event.ports[0].postMessage({ success: true, sessionId: sessionId });
        } else {
            event.ports[0].postMessage({ success: false });
        }
    }
    
    if (data.type === 'CHECK_SESSION') {
        const isValid = authenticatedSessions.has(data.sessionId);
        event.ports[0].postMessage({ valid: isValid });
    }
});

console.log('[SW] Service Worker loaded');