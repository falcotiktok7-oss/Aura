const ICONS = {
  plus: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  check: `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  dots: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`,
  heartOutline: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartFilled: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#e11d48" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartBurst: `<svg width="72" height="72" viewBox="0 0 24 24" fill="#ffffff" stroke="#ffffff" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  comment: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  share: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  bookmarkOutline: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  bookmarkFilled: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#2563eb" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`
};

const stories = [
  { name: "aanya.ui", img: "https://picsum.photos" },
  { name: "rohan_dev", img: "https://picsum.photos" },
  { name: "zoya.vibes", img: "https://picsum.photos" },
  { name: "kabir.x", img: "https://picsum.photos" }
];

let posts = [
  {
    id: 1,
    name: "Aanya Sharma",
    handle: "aanya.ui",
    verified: true,
    time: "18m ago",
    avatar: "https://picsum.photos",
    caption: "Clean white frosted glass & minimal aesthetics. Pure Apple-grade clarity.",
    image: "https://picsum.photos",
    likes: 248,
    liked: false,
    saved: false,
    comments: [
      { user: "rohan_dev", text: "White glass look ekdum luxury lag raha hai!" },
      { user: "zoya.vibes", text: "Crisp SVG icons + clean blur = perfection" }
    ]
  },
  {
    id: 2,
    name: "Rohan Verma",
    handle: "rohan_dev",
    verified: true,
    time: "2h ago",
    avatar: "https://picsum.photos",
    caption: "Morning workspace setup. Minimal design always wins.",
    image: "https://picsum.photos",
    likes: 512,
    liked: true,
    saved: false,
    comments: [
      { user: "kabir.x", text: "Next update kab aa raha hai?" }
    ]
  }
];

let activeCommentPostId = null;

function renderStories() {
  const container = document.getElementById("storiesContainer");
  const addBtn = `
    <div class="story-item" onclick="openModal('postModal')">
      <div class="story-ring add-story"><div class="story-avatar">${ICONS.plus}</div></div>
      <span class="story-name">Your Story</span>
    </div>
  `;
  const items = stories.map(s => `
    <div class="story-item" onclick="showToast('Viewing @${s.name} story')">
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
          <img class="user-avatar" src="${post.avatar}" alt="${post.name}">
          <div>
            <div class="user-name">
              ${post.name}
              ${post.verified ? `<span class="verified-badge">${ICONS.check}</span>` : ''}
            </div>
            <div class="post-time">@${post.handle} • ${post.time}</div>
          </div>
        </div>
        <button class="icon-btn" style="width:34px;height:34px;" onclick="showToast('Link copied!')">${ICONS.dots}</button>
      </div>

      <p class="post-caption">${post.caption}</p>

      ${post.image ? `
        <div class="post-media-wrap" ondblclick="doubleTapLike(${post.id})">
          <img class="post-media" src="${post.image}" alt="Post media">
          <div class="heart-burst" id="burst-${post.id}">${ICONS.heartBurst}</div>
        </div>
      ` : ''}

      <div class="post-actions">
        <div class="action-group">
          <button class="pill-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
            ${post.liked ? ICONS.heartFilled : ICONS.heartOutline} <span>${post.likes}</span>
          </button>
          <button class="pill-btn" onclick="openComments(${post.id})">
            ${ICONS.comment} <span>${post.comments.length}</span>
          </button>
          <button class="pill-btn" onclick="showToast('Post shared!')">
            ${ICONS.share}
          </button>
        </div>
        <button class="pill-btn ${post.saved ? 'saved' : ''}" onclick="toggleSave(${post.id})">
          ${post.saved ? ICONS.bookmarkFilled : ICONS.bookmarkOutline}
        </button>
      </div>
    </article>
  `).join("");

  renderExplore(posts);
  renderProfile();
}

function renderExplore(list) {
  const grid = document.getElementById("exploreGrid");
  grid.innerHTML = list.map(p => `
    <div class="grid-tile" onclick="switchTab('home')">
      <img src="${p.image}" alt="${p.handle}">
      <div class="grid-overlay">
        <span>@${p.handle}</span>
        <span>${p.likes}</span>
      </div>
    </div>
  `).join("");
}

function filterExplore(query) {
  const q = query.toLowerCase();
  const filtered = posts.filter(p =>
    p.caption.toLowerCase().includes(q) || p.handle.toLowerCase().includes(q)
  );
  renderExplore(filtered);
}

function renderProfile() {
  document.getElementById("statPosts").textContent = posts.length;
  const grid = document.getElementById("profileGrid");
  grid.innerHTML = posts.map(p => `
    <div class="grid-tile">
      <img src="${p.image}" alt="User post">
      <div class="grid-overlay"><span>${p.likes} likes</span></div>
    </div>
  `).join("");
}

function toggleLike(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderFeed();
}

function doubleTapLike(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  if (!post.liked) {
    post.liked = true;
    post.likes += 1;
    renderFeed();
  }
  setTimeout(() => {
    const burst = document.getElementById(`burst-${id}`);
    if (burst) {
      burst.classList.add("active");
      setTimeout(() => burst.classList.remove("active"), 600);
    }
  }, 20);
}

function toggleSave(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.saved = !post.saved;
  showToast(post.saved ? "Saved to Collection" : "Removed from Saved");
  renderFeed();
}

function openComments(id) {
  activeCommentPostId = id;
  renderCommentsList();
  openModal("commentModal");
}

function renderCommentsList() {
  const post = posts.find(p => p.id === activeCommentPostId);
  const list = document.getElementById("commentsList");
  if (!post || post.comments.length === 0) {
    list.innerHTML = `<p style="color:#64748b;font-size:0.85rem;">No comments yet. Be the first!</p>`;
    return;
  }
  list.innerHTML = post.comments.map(c => `
    <div class="comment-bubble">
      <strong>@${c.user}</strong>: ${c.text}
    </div>
  `).join("");
}

function submitComment() {
  const input = document.getElementById("newCommentInput");
  const text = input.value.trim();
  if (!text || !activeCommentPostId) return;
  const post = posts.find(p => p.id === activeCommentPostId);
  post.comments.push({ user: "founder", text });
  input.value = "";
  renderCommentsList();
  renderFeed();
}

function publishPost() {
  const caption = document.getElementById("captionInput").value.trim();
  const customImg = document.getElementById("imageInput").value.trim();
  if (!caption && !customImg) {
    showToast("Caption ya Image URL daalein!");
    return;
  }

  posts.unshift({
    id: Date.now(),
    name: "Founder",
    handle: "founder",
    verified: true,
    time: "Just now",
    avatar: "https://picsum.photos",
    caption: caption || "Clean aesthetic",
    image: customImg || `https://picsum.photos{Date.now()}/800/600`,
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
  showToast("Post published!");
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
  setTimeout(() => toast.classList.remove("show"), 2400);
}

renderStories();
renderFeed();
