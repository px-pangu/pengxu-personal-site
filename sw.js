/* 彭栩个人站 · Service Worker
   策略：HTML 走网络优先（保证内容更新），静态资源走缓存优先（保证离线可用）
   本站已无外部 CDN 依赖，跨域缓存分支已安全移除 */
const CACHE = "pengxu-site-v54";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./icon-180.png",
  "./favicon-32.png",
  "./favicon.ico",
  "./logo.jpg",
  "./初级.jpg",
  "./高级.jpg",
  "./assets/certs/pengshi-scholar-2026.jpg",
  "./assets/certs/pengshi-scholar-2026-cover.jpg",
  "./assets/certs/renesas-tuoxin-cert-2026.jpg",
  "./assets/certs/renesas-award-2026.jpg",
  "./assets/certs/ican-2026-third-prize.jpg",
  "./assets/site-qr.png",
  "./assets/qr-humanities.png",
  "./assets/qr-international.png",
  "./assets/photos/portrait-formal.jpg",
  "./assets/photos/portrait-casual.jpg",
  "./assets/photos/classroom.jpg",
  "./assets/photos/gym.jpg",
  "./assets/brand/px-namecard.png",
  "./assets/hero-bg.jpg",
  "./assets/hero-bg-gold.jpg",
  "./assets/hero-bg-violet.jpg",
  "./assets/hero-bg-mint.jpg",
  "./assets/avatar-badge.jpg",
  "./assets/card-texture.jpg",
  "./assets/og-cover.jpg",
  "./assets/cover-oss-tour.jpg",
  "./assets/gsap.min.js",
  "./assets/fonts/great-vibes-subset.woff2",
  "./assets/彭栩-简历.pdf",
  "./assets/photos/competition-desk-monitor.jpg",
  "./assets/docs/浪尖儿社区投稿征文-彭栩.docx",
  "./assets/docs/彭栩-职业生涯发展报告.pdf",
  "./assets/docs/彭栩-职业生涯发展报告.docx",
  "./assets/notes/dianmai-yu-zhiguang.html",
  "./assets/labs/i2c-scan.html",
  "./library/universal-prompt-flow.html",
  "./library/comfyui-workflows.html",
  "./library/ai-video-flow.html",
  "./library/ai-music-flow.html",
  "./library/gamma-ppt-flow.html",
  "./library/video-subtitle-guide.html",
  "./library/ai-trend-brief.html",
  "./library/enterprise-agents-research.html",
  "./projects/qingchuanghui/index.html",
  "./projects/zhixuetang/index.html",
  "./projects/zhixuetang/assets/index-6af36a31.css",
  "./projects/zhixuetang/assets/index-2fc9b8b4.js",
  "./projects/haowu-ji/index.html",
  "./projects/haowu-ji/faq.html",
  "./projects/haowu-ji/store.json",
  "./projects/haowu-ji/assets/lamp.svg",
  "./projects/haowu-ji/assets/throw.svg",
  "./projects/haowu-ji/assets/mug.svg",
  "./assets/docs/AI趋势情报简报.pptx",
  "./library/annual-review-2026.html",
  "./assets/docs/2026个人年终总结_彭栩.pdf",
  "./library/xiyou-cultural-reader.html",
  "./assets/docs/xiyou-pages/page-00.webp",
  "./assets/docs/xiyou-pages/page-01.webp",
  "./assets/docs/xiyou-pages/page-02.webp",
  "./library/tongxue-liangyisui-notes.html",
  "./library/story-of-your-life-notes.html",
  "./library/yuluo-xilou-notes.html",
  "./library/ai-changelog-2026-11-25_2026-12-24.html",
  "./library/eda-prompt-workflow.html",
  "./library/obsidian-ai-memory.html",
  "./library/jingweita-blueprint.html",
  "./site-map.html",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS).catch(() => undefined))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // API 请求不缓存：有后端时始终取最新，失败由前端自行降级本地存储
  if (url.pathname.indexOf("/api/") === 0) return;

  // 跨域请求直接放行、不进缓存（本站已无 CDN 依赖）
  if (url.origin !== self.location.origin) return;

  // PDF 原件直接放行：内嵌预览 / 下载都交给浏览器原生处理
  // （导航到 PDF 也属于 navigate，若走 respondWith 会干扰下载并污染首页缓存）
  if (url.pathname.toLowerCase().endsWith(".pdf")) return;

  // 站内导航请求：HTML 网络优先，失败回落缓存
  if (req.mode === "navigate") {
    const path = url.pathname;
    const isIndex = path === "/" || path.endsWith("/index.html");
    event.respondWith(
      fetch(req)
        .then((res) => {
          const ct = (res.headers.get("content-type") || "").toLowerCase();
          if (res.ok && ct.indexOf("text/html") === 0) {
            const copy = res.clone();
            const key = req.url.split("#")[0];
            caches.open(CACHE).then((cache) => cache.put(isIndex ? "./index.html" : key, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req.url.split("#")[0]).then((hit) => hit || caches.match(req)).then((hit) => hit || (isIndex
            ? caches.match("./index.html").then((c) => c || caches.match("./"))
            : Response.error()))
        )
    );
    return;
  }

  // 站内静态资源：缓存优先 + 后台更新
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
