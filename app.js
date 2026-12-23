const stories = [
  { name: "aanya.ui", img: "https://unsplash.com" },
  { name: "rohan_dev", img: "https://unsplash.com" },
  { name: "zoya.vibes", img: "https://unsplash.com" },
  { name: "kabir.x", img: "https://unsplash.com" }
];

let posts = [
  {
    id: 1,
    name: "Aanya Sharma",
    handle: "aanya.ui",
    verified: true,
    time: "18m ago",
    avatar: "https://unsplash.com",
    caption: "Late night neon reflections & glass UI experiments ✨ Kaisa lag raha hai yeh naya aesthetic?",
    image: "https://unsplash.com",
    likes: 248,
    liked: false,
    saved: false,
    comments: [
      { user: "rohan_dev", text: "Bhai glass blur ekdum next level lag raha hai!" },
      { user: "zoya.vibes", text: "Cleanest dark UI ever 🔥" }
    ]
  },
  {
    id: 2,
    name: "Rohan Verma",
    handle: "rohan_dev",
    verified: true,
    time: "2h ago",
    avatar: "https://unsplash.com",
    caption: "Building next-gen apps from scratch. Minimal glass cards + smooth blur = pure magic 🚀",
    image: "https://unsplash.com",
    likes: 512,
    liked: true,
    saved: false,
    comments: [
      { user: "kabir.x", text: "Launch kab ho raha hai?" }
    ]
  }
];

let activeCommentPostId = null;

function renderStories() {
  const container = document.getElementById("storiesContainer");
  const addBtn = `
    <div class="story-item" onclick="openModal('postModal')">
      <div class="story-ring add-story"><div class="story-avatar">+</div></div>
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
              ${post.verified ? '<span class="verified-badge">✓</span>' : ''}
            </div>
            <div class="post-time">@${post.handle} • ${post.time}</div>
          </div>
        </div>
        <button class="icon-btn" style="width:34px;height:34px;" onclick="showToast('Link copied!')">•••</button>
      </div>

      <p class="post-caption">${post.caption}</p>

      ${post.image ? `
        <div class="post-media-wrap" ondblclick="doubleTapLike(${post.id})">
          <img class="post-media" src="${post.image}" alt="Post media">
          <div class="heart-burst" id="burst-${post.id}">❤️</div>
        </div>
      ` : ''}

      <div class="post-actions">
        <div class="action-group">
          <button class="pill-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
            ${post.liked ? '❤️' : '🤍'} <span>${post.likes}</span>
          </button>
          <button class="pill-btn" onclick="openComments(${post.id})">
            💬 <span>${post.comments.length}</span>
          </button>
          <button class="pill-btn" onclick="showToast('Post shared!')">🚀</button>
        </div>
        <button class="pill-btn ${post.saved ? 'saved' : ''}" onclick="toggleSave(${post.id})">
          ${post.saved ? '🔖' : '📑'}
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
      <div class="grid-overlay">@${p.handle} • ❤️ ${p.likes}</div>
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
      <div class="grid-overlay">❤️ ${p.likes}</div>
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
  showToast(post.saved ? "Saved to Glass Collection 🔖" : "Removed from Saved");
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
    list.innerHTML = `<p style="color:var(--text-muted);font-size:0.85rem;">No comments yet. Be the first!</p>`;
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
    avatar: "https://unsplash.com",
    caption: caption || "New glass vibe ✨",
    image: customImg || "https://unsplash.com",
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
  showToast("Post published! ✨");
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
