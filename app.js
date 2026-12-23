function makeAvatar(initials, c1, c2) {
  const svg = `<svg xmlns="http://w3.org" width="120" height="120" viewBox="0 0 120 120">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <rect width="120" height="120" fill="url(#g)"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="44">${initials}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function makeCardArt(title, subtitle, c1, c2) {
  const svg = `<svg xmlns="http://w3.org" width="800" height="560" viewBox="0 0 800 560">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <rect width="800" height="560" fill="url(#bg)"/>
    <rect x="64" y="365" width="672" height="130" rx="24" fill="rgba(255,255,255,0.85)"/>
    <text x="96" y="424" fill="#0f172a" font-family="sans-serif" font-weight="800" font-size="32">${title}</text>
    <text x="96" y="462" fill="#475569" font-family="sans-serif" font-weight="600" font-size="20">${subtitle}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ALL ICONS UNIFORM 20px SIZE & 1.8px THIN STROKE */
const ICONS = {
  plus: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="8" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="11" y1="18" x2="20" y2="18"/></svg>`,
  heartOutline: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5C12 20.5 3.5 15.1 3.5 8.8C3.5 6.1 5.6 4 8.2 4C9.9 4 11.3 4.9 12 6.2C12.7 4.9 14.1 4 15.8 4C18.4 4 20.5 6.1 20.5 8.8C20.5 15.1 12 20.5 12 20.5Z"/></svg>`,
  heartFilled: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#e11d48" stroke="#e11d48" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5C12 20.5 3.5 15.1 3.5 8.8C3.5 6.1 5.6 4 8.2 4C9.9 4 11.3 4.9 12 6.2C12.7 4.9 14.1 4 15.8 4C18.4 4 20.5 6.1 20.5 8.8C20.5 15.1 12 20.5 12 20.5Z"/></svg>`,
  comment: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  share: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 3.5L3.8 9.2C3 9.5 2.9 10.6 3.7 11L10.3 13.7L13 20.3C13.4 21.1 14.5 21 14.8 20.2L20.5 3.5Z"/><line x1="10.3" y1="13.7" x2="15.2" y2="8.8"/></svg>`,
  bookmarkOutline: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  bookmarkFilled: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#2563eb" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`
};

const stories = [
  { name: "aanya.ui", img: makeAvatar("AS", "#3b82f6", "#8b5cf6") },
  { name: "rohan_dev", img: makeAvatar("RV", "#0ea5e9", "#2563eb") },
  { name: "zoya.vibes", img: makeAvatar("ZV", "#ec4899", "#8b5cf6") },
  { name: "kabir.x", img: makeAvatar("KX", "#10b981", "#0284c7") },
  { name: "meera.art", img: makeAvatar("MA", "#f59e0b", "#ef4444") }
];

let posts = [
  {
    id: 1,
    handle: "aanya.ui",
    time: "18m",
    avatar: makeAvatar("AS", "#3b82f6", "#8b5cf6"),
    caption: "Clean white interface & uniform thin SVG icons.",
    image: makeCardArt("AURA White Edition", "Pure Minimal Social Feed", "#e0e7ff", "#fce7f3"),
    likes: 248,
    liked: false,
    saved: false,
    comments: [{ user: "rohan_dev", text: "Clean white look!" }]
  },
  {
    id: 2,
    handle: "rohan_dev",
    time: "2h",
    avatar: makeAvatar("RV", "#0ea5e9", "#2563eb"),
    caption: "Morning workspace setup.",
    image: makeCardArt("Minimal Studio", "Clean White Setup", "#e0f2fe", "#f1f5f9"),
    likes: 512,
    liked: true,
    saved: false,
    comments: []
  }
];

let activeCommentPostId = null;

function renderStories() {
  const container = document.getElementById("storiesContainer");
  const addBtn = `
    <div class="story-item" onclick="openModal('postModal')">
      <div class="story-ring add-story"><div class="story-avatar">${ICONS.plus}</div></div>
      <span class="story-name">Your story</span>
    </div>
  `;
  const items = stories.map(s => `
    <div class="story-item" onclick="showToast('@${s.name}')">
      <div class="story-ring"><img class="story-avatar" src="${s.img}" alt="${s.name}"></div>
      <span class="story-name">${s.name}</span>
    </div>
  `).join("");
  container.innerHTML = addBtn + items;
}

function renderFeed() {
  const container = document.getElementById("feedContainer");
  container.innerHTML = posts.map(post => `
    <article class="post-card">
      <div class="post-header">
        <div class="user-meta">
          <img class="user-avatar" src="${post.avatar}" alt="${post.handle}">
          <div>
            <div class="user-name">${post.handle}</div>
            <div class="post-time">${post.time}</div>
          </div>
        </div>
        <button class="post-menu-btn" onclick="showToast('Post options')">${ICONS.menu}</button>
      </div>

      <div class="post-media-wrap" ondblclick="toggleLike(${post.id})">
        <img class="post-media" src="${post.image}" alt="Post">
      </div>

      <div class="post-actions">
        <div class="action-group">
          <button class="action-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
            ${post.liked ? ICONS.heartFilled : ICONS.heartOutline} <span>${post.likes}</span>
          </button>
          <button class="action-btn" onclick="openComments(${post.id})">
            ${ICONS.comment} <span>${post.comments.length}</span>
          </button>
          <button class="action-btn" onclick="showToast('Shared')">
            ${ICONS.share}
          </button>
        </div>
        <button class="action-btn ${post.saved ? 'saved' : ''}" onclick="toggleSave(${post.id})">
          ${post.saved ? ICONS.bookmarkFilled : ICONS.bookmarkOutline}
        </button>
      </div>

      <p class="post-caption" style="margin-top:8px;margin-bottom:0;"><strong>${post.handle}</strong> ${post.caption}</p>
    </article>
  `).join("");

  renderExplore(posts);
  renderProfile();
}

function renderExplore(list) {
  document.getElementById("exploreGrid").innerHTML = list.map(p => `
    <div class="grid-tile" onclick="switchTab('home')"><img src="${p.image}" alt="${p.handle}"></div>
  `).join("");
}

function filterExplore(q) {
  renderExplore(posts.filter(p => p.handle.toLowerCase().includes(q.toLowerCase()) || p.caption.toLowerCase().includes(q.toLowerCase())));
}

function renderProfile() {
  document.getElementById("statPosts").textContent = posts.length;
  const pic = document.getElementById("profileAvatar");
  if (pic) pic.src = makeAvatar("FN", "#0f172a", "#334155");
  document.getElementById("profileGrid").innerHTML = posts.map(p => `<div class="grid-tile"><img src="${p.image}"></div>`).join("");
}

function toggleLike(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderFeed();
}

function toggleSave(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.saved = !post.saved;
  renderFeed();
}

function openComments(id) {
  activeCommentPostId = id;
  const post = posts.find(p => p.id === id);
  document.getElementById("commentsList").innerHTML = post.comments.length
    ? post.comments.map(c => `<div class="comment-bubble"><strong>${c.user}</strong> ${c.text}</div>`).join("")
    : `<p style="color:#64748b;font-size:0.84rem;">No comments yet.</p>`;
  openModal("commentModal");
}

function submitComment() {
  const input = document.getElementById("newCommentInput");
  if (!input.value.trim()) return;
  const post = posts.find(p => p.id === activeCommentPostId);
  post.comments.push({ user: "founder", text: input.value.trim() });
  input.value = "";
  openComments(activeCommentPostId);
  renderFeed();
}

function publishPost() {
  const caption = document.getElementById("captionInput").value.trim();
  const img = document.getElementById("imageInput").value.trim();
  if (!caption && !img) return;
  posts.unshift({
    id: Date.now(),
    handle: "founder",
    time: "Just now",
    avatar: makeAvatar("FN", "#0f172a", "#334155"),
    caption: caption || "New post",
    image: img || makeCardArt(caption.slice(0, 20) || "New Post", "AURA White", "#e0f2fe", "#fae8ff"),
    likes: 1,
    liked: true,
    saved: false,
    comments: []
  });
  document.getElementById("captionInput").value = "";
  document.getElementById("imageInput").value = "";
  closeModal("postModal");
  switchTab("home");
  renderFeed();
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
  const target = document.getElementById(`tab-${tabName}`);
  if (target) target.classList.add("active");
  const navBtn = document.querySelector(`.nav-item[data-tab="${tabName}"]`);
  if (navBtn) navBtn.classList.add("active");
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

renderStories();
renderFeed();
