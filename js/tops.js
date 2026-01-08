/* =========================
   tops.js — Paola Scripilliti (COMPLETO / RODANDO)
   Top Conteúdos por mês (Feed, Reels e Stories)
   - Render com imagens (modo robusto)
   - Não depende de acertar .png vs .PNG
========================= */

function fmt(n){ return Number(n || 0).toLocaleString("pt-BR"); }
function esc(s){
  return String(s || "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;");
}

/* =========================
   DADOS OFICIAIS (NÃO ALTEREI)
========================= */

const TOPS = {
  outubro: {
    feed: [
      { rank: 1, tipo: "Feed", views: 1542, reach: 312, likes: 56, comments: 2, saves: 2, shares: 0, link: "https://www.instagram.com/p/DQaTRMDj9FC/", id: "18330943246234634" },
      { rank: 2, tipo: "Feed", views: 1466, reach: 284, likes: 43, comments: 2, saves: 0, shares: 2, link: "https://www.instagram.com/p/DQXRzynD1Ok/", id: "18141955387448612" },
      { rank: 3, tipo: "Feed", views: 1340, reach: 226, likes: 42, comments: 2, saves: 0, shares: 1, link: "https://www.instagram.com/p/DP_-H9ZjjEg/", id: "18425846824128415" }
    ],
    reels: [
      { rank: 1, tipo: "Reel", views: 419, reach: 212, likes: 28, comments: 3, saves: 2, shares: 0, link: "https://www.instagram.com/reel/DQfU2SOj0q_/", id: "18514150351067282" }
    ],
    stories: [
      { rank: 1, tipo: "Story", views: 535, reach: 392, likes: 27, replies: 9, nav: 172, sticker: 24, link: "https://www.instagram.com/stories/paola_scripilliti/18071866667338306/", id: "18071866667338306" },
      { rank: 2, tipo: "Story", views: 428, reach: 305, likes: 14, replies: 2, nav: 142, sticker: 2, link: "https://www.instagram.com/stories/paola_scripilliti/18107706094594147/", id: "18107706094594147" },
      { rank: 3, tipo: "Story", views: 305, reach: 230, likes: 23, replies: 5, nav: 244, sticker: 2, link: "https://www.instagram.com/stories/paola_scripilliti/17894131176345150/", id: "17894131176345150" }
    ]
  },

  novembro: {
    feed: [
      { rank: 1, tipo: "Feed", views: 930, reach: 130, likes: 35, link: "https://www.instagram.com/p/DQ7_QbZkRMQ/", id: "18098526436743030" },
      { rank: 2, tipo: "Feed", views: 884, reach: 113, likes: 10, shares: 1, link: "https://www.instagram.com/p/DQnDtPhD4YO/", id: "17927248374017815" },
      { rank: 3, tipo: "Feed", views: 815, reach: 154, likes: 21, saves: 1, shares: 1, link: "https://www.instagram.com/p/DRQGfuHDykp/", id: "17878657272426327" }
    ],
    reels: [
      { rank: 1, tipo: "Reel", views: 942, reach: 577, likes: 62, comments: 12, shares: 4, link: "https://www.instagram.com/reel/DRDUMYtDyOA/", id: "17947260018062589" },
      { rank: 2, tipo: "Reel", views: 918, reach: 534, likes: 64, comments: 9, saves: 3, shares: 2, link: "https://www.instagram.com/reel/DRNZq_tD3mX/", id: "17843768742615620" },
      { rank: 3, tipo: "Reel", views: 856, reach: 497, likes: 57, comments: 10, shares: 4, link: "https://www.instagram.com/reel/DQsbg-CjzQv/", id: "18301550827253757" }
    ],
    stories: [
      { rank: 1, tipo: "Story", views: 227, reach: 178, likes: 23, replies: 12, nav: 208, link: "https://www.instagram.com/stories/paola_scripilliti/18097565920694547/", id: "18097565920694547" },
      { rank: 2, tipo: "Story", views: 203, reach: 158, likes: 4, replies: 0, nav: 179, link: "https://www.instagram.com/stories/paola_scripilliti/18542021143057796/", id: "18542021143057796" },
      { rank: 3, tipo: "Story", views: 201, reach: 149, likes: 5, replies: 1, nav: 141, sticker: 9, link: "https://www.instagram.com/stories/paola_scripilliti/17849174451597958/", id: "17849174451597958" }
    ]
  },

  dezembro: {
    feed: [
      { rank: 1, tipo: "Feed", views: 1300, reach: 3340, likes: 29, comments: 10, saves: 2, link: "https://www.instagram.com/p/DR5Ml1ggWxR/", id: "17945983047074652" },
      { rank: 2, tipo: "Feed", views: 1243, reach: 343, likes: 87, comments: 16, saves: 1, link: "https://www.instagram.com/p/DSyFhPNjz7Q/", id: "17896889991226194" },
      { rank: 3, tipo: "Feed", views: 951, reach: 563, likes: 9, shares: 2, saves: 1, link: "https://www.instagram.com/p/DSa_vsbD0iO/", id: "18122373250536707" }
    ],
    reels: [
      { rank: 1, tipo: "Reel", views: 609, reach: 397, likes: 47, comments: 1, saves: 1, link: "https://www.instagram.com/reel/DShtjiaDtmW/", id: "18098551948664964" },
      { rank: 2, tipo: "Reel", views: 576, reach: 361, likes: 35, saves: 1, link: "https://www.instagram.com/reel/DSlXUDSj822/", id: "18003757955683713" }
    ],
    stories: [
      { rank: 1, tipo: "Story", views: 336, reach: 272, likes: 14, replies: 3, nav: 139, link: "https://www.instagram.com/stories/paola_scripilliti/18029057120785474/", id: "18029057120785474" },
      { rank: 2, tipo: "Story", views: 184, reach: 126, likes: 1, replies: 1, nav: 142, link: "https://www.instagram.com/stories/paola_scripilliti/18418987822143876/", id: "18418987822143876" },
      { rank: 3, tipo: "Story", views: 173, reach: 138, likes: 12, replies: 3, nav: 145, link: "https://www.instagram.com/stories/paola_scripilliti/17871035922481359/", id: "17871035922481359" }
    ]
  }
};

/* =========================
   IMAGENS — robusto (tenta variações)
========================= */

function pickImage(candidates){
  return new Promise((resolve)=>{
    if(!candidates || !candidates.length) return resolve("");
    let i = 0;

    const test = () => {
      if(i >= candidates.length) return resolve("");
      const src = candidates[i++];
      const img = new Image();
      img.onload = () => resolve(src);
      img.onerror = () => test();
      img.src = src;
    };

    test();
  });
}

async function imgPath(kind, month, rank){
  const key = `${kind}:${month}:${rank}`;

  // ⚠️ SEM EXTENSÃO AQUI. (evita .png.png)
  const BASE = {
    /* OUTUBRO */
    "feed:outubro:1": "imagem/out.1",
    "feed:outubro:2": "imagem/out.2",
    "feed:outubro:3": "imagem/out.3",

    "reels:outubro:1": "imagem/reelsout1",

    "stories:outubro:1": "imagem/stories1out",
    "stories:outubro:2": "imagem/stories2out",
    "stories:outubro:3": "imagem/stories3out",

    /* NOVEMBRO */
    "feed:novembro:1": "imagem/feed1nov",
    "feed:novembro:2": "imagem/feed2nov",
    "feed:novembro:3": "imagem/feed3nov",

    "reels:novembro:1": "imagem/reels1nov",
    "reels:novembro:2": "imagem/reels2nov",
    "reels:novembro:3": "imagem/reels3nov",

    // ✅ seus arquivos são: storiesnov1.png, storiesnov2.png, storienov3.png
    "stories:novembro:1": "imagem/storiesnov1",
    "stories:novembro:2": "imagem/storiesnov2",
    "stories:novembro:3": "imagem/storienov3",

    /* DEZEMBRO (caps no seu print) */
    "feed:dezembro:1": "imagem/FEED1DEZ",
    "feed:dezembro:2": "imagem/FEED2DEZ",
    "feed:dezembro:3": "imagem/FEED3DEZ",

    "reels:dezembro:1": "imagem/REELS1DEZ",
    "reels:dezembro:2": "imagem/REELS2DEZ",

    "stories:dezembro:1": "imagem/STORIES1DEZ",
    "stories:dezembro:2": "imagem/STORIES2DEZ",
    "stories:dezembro:3": "imagem/STORIES3DEZ"
  };

  const base = BASE[key];
  if(!base) return "";

  const tries = [
    `${base}.png`,
    `${base}.PNG`,
    `${base}.Png`,
    `${base}.jpg`,
    `${base}.JPG`,
    `${base}.jpeg`,
    `${base}.JPEG`
  ];

  // ✅ caso especial do seu arquivo com ponto:
  if(key === "stories:dezembro:3"){
    tries.unshift(
      "imagem/STORIES3.DEZ.PNG",
      "imagem/STORIES3.DEZ.png"
    );
  }

  return await pickImage(tries);
}

/* =========================
   CARD
========================= */

function stats(item){
  return `
    👀 Views: <b>${fmt(item.views)}</b> • Reach: <b>${fmt(item.reach)}</b><br>
    ❤️ Likes: <b>${fmt(item.likes)}</b>
    ${item.comments != null ? ` • 💬 Com: <b>${fmt(item.comments)}</b>` : ""}
    ${item.replies != null ? ` • ↩ Replies: <b>${fmt(item.replies)}</b>` : ""}
    ${item.saves != null ? ` • 💾 Saves: <b>${fmt(item.saves)}</b>` : ""}
    ${item.shares != null ? ` • 🔁 Shares: <b>${fmt(item.shares)}</b>` : ""}
    ${item.nav != null ? ` • 🧭 Nav: <b>${fmt(item.nav)}</b>` : ""}
    ${item.sticker != null ? ` • 🏷 Sticker: <b>${fmt(item.sticker)}</b>` : ""}
  `;
}

async function card(kind, month, item){
  const img = await imgPath(kind, month, item.rank);

  return `
  <a class="topsCard" href="${item.link}" target="_blank" rel="noopener">
    <div class="topsImg">
      <span class="topsRank">#${item.rank}</span>
      ${img ? `<img src="${img}" alt="Top ${kind} ${month} #${item.rank}" onerror="this.style.display='none'">` : ""}
    </div>
    <div class="topsInfo">
      <div class="topsType">${esc(item.tipo || kind.toUpperCase())}</div>
      <div class="topsStats">${stats(item)}</div>
      <div class="topsId">ID: ${item.id}</div>
    </div>
  </a>`;
}

/* =========================
   RENDER
========================= */

async function render(container, kind, month, list){
  const el = document.getElementById(container);
  if(!el) return;

  const items = list || [];
  const htmlParts = await Promise.all(items.map(i => card(kind, month, i)));
  el.innerHTML = htmlParts.join("");
}

/* INIT */
(async function init(){
  await render("octFeed", "feed", "outubro", TOPS.outubro.feed);
  await render("octReels", "reels", "outubro", TOPS.outubro.reels);
  await render("octStories", "stories", "outubro", TOPS.outubro.stories);

  await render("novFeed", "feed", "novembro", TOPS.novembro.feed);
  await render("novReels", "reels", "novembro", TOPS.novembro.reels);
  await render("novStories", "stories", "novembro", TOPS.novembro.stories);

  await render("decFeed", "feed", "dezembro", TOPS.dezembro.feed);
  await render("decReels", "reels", "dezembro", TOPS.dezembro.reels);
  await render("decStories", "stories", "dezembro", TOPS.dezembro.stories);
})();
