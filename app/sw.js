// 홈 화면 설치 조건용 최소 서비스 워커 (캐시하지 않고 그대로 통과)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {});
