function makeDefaultDp() {
  const svg = `<svg xmlns="http://w3.org" width="150" height="150" viewBox="0 0 150 150">
    <rect width="150" height="150" fill="#f1f5f9"/>
    <circle cx="75" cy="56" r="24" fill="none" stroke="#0f172a" stroke-width="5"/>
    <path d="M35 124C39 102 55 90 75 90C95 90 111 102 115 124" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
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

let userDp = localStorage.getItem("histogram_dp") || makeDefaultDp();
let stories = JSON.parse(localStorage.getItem("histogram_stories") || "[]");
let posts = JSON.parse(localStorage.getItem("histogram_posts") || "[]");

let selectedMediaData = null;
let selectedMediaType = "image";
let activeCommentPostId = null;

function saveState() {
  try {
    localStorage.setItem("histogram_dp", userDp);
    localStorage.setItem("histogram_stories", JSON.stringify(stories));
    localStorage.setItem("histogram_posts", JSON.stringify(posts));
  } catch (e) {
    showToast("Storage full — smaller photo choose karein");
  }
}

/* Fast & Reliable Image Compression via ObjectURL */
function compressImage(file, maxWidth, callback) {
  const objectUrl = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, maxWidth / img.width);
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(objectUrl);
    callback(canvas.toDataURL("image/jpeg", 0.8));
  };
  img.onerror = () => {
    URL.revokeObjectURL(objectUrl);
    showToast("Image load nahi ho paayi, doosri photo chunein");
  };
  img.src = objectUrl;
}

/* 1. Direct Gallery Story Upload */
function handleStoryUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImage(file, 720, (dataUrl) => {
    stories.unshift({ id: Date.now(), name: "founder", img: dataUrl });
    saveState();
    renderStories();
    showToast("Story added from gallery!");
  });
  event.target.value = "";
}

function viewStory(imgUrl) {
  document.getElementById("storyViewerImg").src = imgUrl;
  openModal("storyViewerModal");
}

/* 2. Direct Gallery Profile DP Upload */
function handleDpUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  compressImage(file, 300, (dataUrl) => {
    userDp = dataUrl;
    posts.forEach(p => { if (p.handle === "founder") p.avatar = userDp; });
    saveState();
    renderFeed();
    showToast("Profile photo updated!");
  });
  event.target.value = "";
}

/* 3. Direct Gallery Post Upload */
function openPostModal() {
  selectedMediaData = null;
  const input = document.getElementById("postGalleryInput");
  if (input) input.value = "";
  document.getElementById("mediaPreviewBox").style.display = "none";
  document.getElementById("mediaPreviewBox").innerHTML = "";
  document.getElementById("galleryLabel").textContent = "Select Photo or Video from Gallery";
  openModal("postModal");
}

function previewSelectedMedia(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const previewBox = document.getElementById("mediaPreviewBox");
  const label = document.getElementById("galleryLabel");
  label.textContent = "Loading: " + file.name;

  if (file.type.startsWith("video/")) {
    selectedMediaType = "video";
    selectedMediaData = URL.createObjectURL(file);
    previewBox.innerHTML = `<video src="${selectedMediaData}" controls muted playsinline></video>`;
    previewBox.style.display = "block";
    label.textContent = "Selected: " + file.name;
  } else {
    selectedMediaType = "image";
    compressImage(file, 800, (dataUrl) => {
      selectedMediaData = dataUrl;
      previewBox.innerHTML = `<img src="${selectedMediaData}" alt="Preview" />`;
      previewBox.style.display = "block";
      label.textContent = "Selected: " + file.name;
    });
  }
}

function publishPost() {
  const caption = document.getElementById("captionInput").value.trim();
  if (!selectedMediaData) {
    showToast("Pehle gallery se photo ya video chunein!");
    return;
  }

  posts.unshift({
    id: Date.now(),
    handle: "founder",
    time: "Just now",
    avatar: userDp,
    caption: caption,
    media: selectedMediaData,
    mediaType: selectedMediaType,
    likes: 1,
    liked: true,
    saved: false,
    comments: []
  });

  if (selectedMediaType === "image") saveState();
  document.getElementById("captionInput").value = "";
  closeModal("postModal");
  switchTab("home");
  renderFeed();
  showToast("Posted from gallery!");
}

function renderStories() {
  const container = document.getElementById("storiesContainer");
  const addBtn = `
    <div class="story-item" onclick="document.getElementById('storyGalleryInput').click()">
      <div class="story-ring add-story"><div class="story-avatar">${ICONS.plus}</div></div>
      <span class="story-name">Your story</span>
    </div>
  `;
  const items = stories.map(s => `
    <div class="story-item" onclick="viewStory('${s.img}')">
      <div class="story-ring"><img class="story-avatar" src="${s.img}" alt="${s.name}"></div>
      <span class="story-name">${s.name}</span>
    </div>
  `).join("");
  container.innerHTML = addBtn + items;
}

function renderFeed() {
  const container = document.getElementById("feedContainer");

  if (posts.length === 0) {
    container.innerHTML = `
      <div class="empty-feed-box">
        <h3>No posts yet</h3>
        <p>Apni phone gallery se pehli photo ya video upload karein</p>
        <button class="primary-btn" style="max-width:220px;" onclick="openPostModal()">Open Gallery</button>
      </div>
    `;
    renderExplore([]);
    renderProfile();
    return;
  }

  container.innerHTML = posts.map(post => `
    <article class="post-card">
      <div class="post-header">
        <div class="user-meta">
          <img class="user-avatar" src="${post.avatar || userDp}" alt="${post.handle}">
          <div>
            <div class="user-name">${post.handle}</div>
            <div class="post-time">${post.time}</div>
          </div>
        </div>
        <button class="post-menu-btn" onclick="deletePost(${post.id})" title="Delete post">${ICONS.menu}</button>
      </div>

      <div class="post-media-wrap" ondblclick="toggleLike(${post.id})">
        ${post.mediaType === "video"
          ? `<video class="post-media" src="${post.media}" controls playsinline></video>`
          : `<img class="post-media" src="${post.media}" alt="Post">`
        }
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

      ${post.caption ? `<p class="post-caption"><strong>${post.handle}</strong> ${post.caption}</p>` : ''}
    </article>
  `).join("");

  renderExplore(posts);
  renderProfile();
}

function renderExplore(list) {
  document.getElementById("exploreGrid").innerHTML = list.map(p => `
    <div class="grid-tile" onclick="switchTab('home')">
      ${p.mediaType === "video" ? `<video src="${p.media}" muted></video>` : `<img src="${p.media}" alt="Post">`}
    </div>
  `).join("");
}

function filterExplore(q) {
  renderExplore(posts.filter(p => (p.caption || "").toLowerCase().includes(q.toLowerCase())));
}

function renderProfile() {
  document.getElementById("statPosts").textContent = posts.length;
  const pic = document.getElementById("profileAvatar");
  if (pic) pic.src = userDp;
  document.getElementById("profileGrid").innerHTML = posts.map(p => `
    <div class="grid-tile">
      ${p.mediaType === "video" ? `<video src="${p.media}" muted></video>` : `<img src="${p.media}" alt="Post">`}
    </div>
  `).join("");
}

function deletePost(id) {
  posts = posts.filter(p => p.id !== id);
  saveState();
  renderFeed();
  showToast("Post removed");
}

function clearAllData() {
  if (confirm("Saari gallery posts aur stories reset karni hain?")) {
    localStorage.clear();
    posts = [];
    stories = [];
    userDp = makeDefaultDp();
    renderStories();
    renderFeed();
  }
}

function toggleLike(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  saveState();
  renderFeed();
}

function toggleSave(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.saved = !post.saved;
  saveState();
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
  saveState();
  openComments(activeCommentPostId);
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
