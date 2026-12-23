function makeFallback(label) {
  const svg = `<svg xmlns="http://w3.org" width="800" height="600" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="#f1f5f9"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-weight="600" font-size="24">${label}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const ICONS = {
  plus: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="5" y1="6.5" x2="19" y2="6.5"/><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="17.5" x2="19" y2="17.5"/></svg>`,
  heartOutline: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5C12 20.5 3.5 15.1 3.5 8.8C3.5 6.1 5.6 4 8.2 4C9.9 4 11.3 4.9 12 6.2C12.7 4.9 14.1 4 15.8 4C18.4 4 20.5 6.1 20.5 8.8C20.5 15.1 12 20.5 12 20.5Z"/></svg>`,
  heartFilled: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#e11d48" stroke="#e11d48" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5C12 20.5 3.5 15.1 3.5 8.8C3.5 6.1 5.6 4 8.2 4C9.9 4 11.3 4.9 12 6.2C12.7 4.9 14.1 4 15.8 4C18.4 4 20.5 6.1 20.5 8.8C20.5 15.1 12 20.5 12 20.5Z"/></svg>`,
  comment: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  share: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 3.5L3.8 9.2C3 9.5 2.9 10.6 3.7 11L10.3 13.7L13 20.3C13.4 21.1 14.5 21 14.8 20.2L20.5 3.5Z"/><line x1="10.3" y1="13.7" x2="15.2" y2="8.8"/></svg>`,
  bookmarkOutline: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  bookmarkFilled: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#2563eb" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`
};

const FOUNDER_AVATAR = "https://pexels.com";

const stories = [
  { name: "aanya.ui", img: "https://pexels.com" },
  { name: "rohan_dev", img: "https://pexels.com" },
  { name: "zoya.vibes", img: "https://pexels.com" },
  { name: "kabir.x", img: "https://pexels.com" },
  { name: "meera.art", img: "https://pexels.com" },
  { name: "aryan.shots", img: "https://pexels.com" }
];

let posts = [
  {
    id: 1,
    handle: "aanya.ui",
    time: "14m",
    avatar: "https://pexels.com",
    caption: "Golden hour reflections and calm white minimal spaces.",
    image: "https://pexels.com",
    likes: 342,
    liked: false,
    saved: false,
    comments: [
      { user: "rohan_dev", text: "Cleanest feed vibe!" },
      { user: "zoya.vibes", text: "Love this aesthetic" }
    ]
  },
  {
    id: 2,
    handle: "rohan_dev",
    time: "1h",
    avatar: "https://pexels.com",
    caption: "Late night coding session & minimal desk setup.",
    image: "https://pexels.com",
    likes: 618,
    liked: true,
    saved: false,
    comments: [
      { user: "kabir.x", text: "Setup goals bhai!" }
    ]
  },
  {
    id: 3,
    handle: "zoya.vibes",
    time: "3h",
    avatar: "https://pexels.com",
    caption: "Slow mornings with iced latte and fresh air.",
    image: "https://pexels.com",
    likes: 489,
    liked: false,
    saved: true,
    comments: []
  },
  {
    id: 4,
    handle: "kabir.x",
    time: "5h",
    avatar: "https://pexels.com",
    caption: "Above the clouds — weekend escape to the hills.",
    image: "https://pexels.com",
    likes: 924,
    liked: false,
    saved: false,
    comments: [
      { user: "meera.art", text: "Unreal view!" }
    ]
  },
  {
    id: 5,
    handle: "meera.art",
    time: "8h",
    avatar: "https://pexels.com",
    caption: "Modern architecture & clean geometry.",
    image: "https://pexels.com",
    likes: 410,
    liked: false,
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
      <div class="story-ring"><img class="story-avatar" src="${s.img}" alt="${s.name}" onerror="this.src='${makeFallback(s.name)}'"></div>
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
          <img class="user-avatar" src="${post.avatar}" alt="${post.handle}" onerror="this.src='${makeFallback(post.handle)}'">
          <div>
            <div class="user-name">${post.handle}</div>
            <div class="post-time">${post.time}</div>
          </div>
        </div>
        <button class="post-menu-btn" onclick="showToast('Post options')">${ICONS.menu}</button>
      </div>

      <div class="post-media-wrap" ondblclick="toggleLike(${post.id})">
        <img class="post-media" src="${post.image}" alt="Post" onerror="this.src='${makeFallback('AURA Post')}'">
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

      <p class="post-caption"><strong>${post.handle}</strong> ${post.caption}</p>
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
  if (pic) pic.src = FOUNDER_AVATAR;
  document.getElementById("profileGrid").innerHTML = posts.map(p => `<div class="grid-tile"><img src="${p.image}" alt="Post"></div>`).join("");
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
    avatar: FOUNDER_AVATAR,
    caption: caption || "New vibe",
    image: img || "https://pexels.com",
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
