/*
  Muh's Assets main script
  ==================================
  EDIT THESE SECTIONS IF NEEDED:

  PAYMENT BUTTON BEHAVIOUR:
  - buyGame() ........ around line 154
  - replace the fallback alert / redirect with your real checkout flow

  EMAIL / DELIVERY PLACEHOLDER:
  - deliverFileMessage() ... around line 175
  - this is where you would trigger your email / file delivery after verified payment

  SEARCH / RENDER / ADMIN:
  - browser-only starter for quick setup and testing
*/

const state = {
  games: [...STORE_CONFIG.games],
  editingId: null,
  adminUnlocked: false
};

const gameGrid = document.getElementById("gameGrid");
const searchInput = document.getElementById("searchInput");
const yearEl = document.getElementById("year");
const adminLoginBtn = document.getElementById("adminLoginBtn");
const adminPassword = document.getElementById("adminPassword");
const adminTools = document.getElementById("adminTools");
const adminListingTable = document.getElementById("adminListingTable");

const formEls = {
  title: document.getElementById("gameTitle"),
  price: document.getElementById("gamePrice"),
  genre: document.getElementById("gameGenre"),
  demoUrl: document.getElementById("gameDemoUrl"),
  image: document.getElementById("gameImage"),
  copiesAvailable: document.getElementById("gameCopiesAvailable"),
  copiesSold: document.getElementById("gameCopiesSold"),
  rating: document.getElementById("gameRating"),
  lastUpdate: document.getElementById("gameLastUpdate"),
  fileLink: document.getElementById("gameFileLink"),
  description: document.getElementById("gameDescription")
};

document.getElementById("saveGameBtn").addEventListener("click", saveGameFromForm);
document.getElementById("clearFormBtn").addEventListener("click", clearForm);
adminLoginBtn.addEventListener("click", unlockAdmin);
searchInput.addEventListener("input", renderGames);

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = state.games.filter((game) => {
    const blob = `${game.title} ${game.genre} ${game.description}`.toLowerCase();
    return blob.includes(query);
  });

  gameGrid.innerHTML = filtered.map((game) => `
    <article class="game-card">
      <div class="game-image" style="background-image:url('${escapeHtml(game.image)}')"></div>
      <div class="game-body">
        <div class="game-top">
          <div>
            <h4>${escapeHtml(game.title)}</h4>
            <p class="muted">${escapeHtml(game.genre)} • Pre-built Roblox game</p>
          </div>
          <div class="price">$${escapeHtml(game.price)}</div>
        </div>

        <p class="muted">${escapeHtml(game.description)}</p>

        <div class="stat-row">
          <span class="stat">Available: ${escapeHtml(game.copiesAvailable)}</span>
          <span class="stat">Sold: ${escapeHtml(game.copiesSold)}</span>
          <span class="stat">Rating: ${escapeHtml(game.rating)}</span>
          <span class="stat">Updated: ${escapeHtml(game.lastUpdate)}</span>
        </div>

        <div class="card-actions">
          <button class="btn secondary" onclick="openDemo(${game.id})">Test Demo</button>
          <button class="btn primary" onclick="buyGame(${game.id})">Buy Full Game</button>
        </div>
      </div>
    </article>
  `).join("");

  renderAdminTable();
}

function openDemo(gameId) {
  const game = state.games.find((item) => item.id === gameId);
  if (!game?.demoUrl || game.demoUrl.includes("PUT-YOUR-DEMO-LINK-HERE")) {
    alert("Add your Roblox demo URL in config.js first.");
    return;
  }
  window.open(game.demoUrl, "_blank", "noopener,noreferrer");
}

function buyGame(gameId) {
  const game = state.games.find((item) => item.id === gameId);
  if (!game) return;

  /*
    PUT YOUR PAYMENT INFO HERE
    ==========================
    1) EASIEST METHOD:
       put your Stripe payment link in config.js -> STORE_CONFIG.paymentLink
    2) Then the button below will open that link for the buyer.
    3) Later you can replace this with Stripe Checkout code or your own backend.
  */

  if (!STORE_CONFIG.paymentLink || STORE_CONFIG.paymentLink.includes("PUT-YOUR-STRIPE-PAYMENT-LINK")) {
    alert(`Payment link not set yet.\n\nOpen config.js and replace STORE_CONFIG.paymentLink with your real payment link.\n\nSelected game: ${game.title}`);
    return;
  }

  // SIMPLE STARTER BEHAVIOUR:
  // Opens your payment page. For a real store, pass the selected item into your backend.
  window.open(STORE_CONFIG.paymentLink, "_blank", "noopener,noreferrer");

  // OPTIONAL PLACEHOLDER MESSAGE:
  setTimeout(() => {
    deliverFileMessage(game);
  }, 400);
}

function deliverFileMessage(game) {
  /*
    PUT YOUR EMAIL / DELIVERY SYSTEM HERE
    =====================================
    This starter only shows instructions.
    A static HTML file cannot verify real payments or send email securely.

    For a real live setup:
    - verify payment on your backend
    - then send the file or download link to the buyer email
    - never trust the browser alone

    You can keep game.fileLink in config.js for now.
  */
  console.log(`After verified payment, deliver file for: ${game.title}`);
}

function unlockAdmin() {
  if (adminPassword.value === STORE_CONFIG.adminPassword) {
    state.adminUnlocked = true;
    adminTools.classList.remove("hidden");
    document.getElementById("adminLoginCard").classList.add("hidden");
    renderAdminTable();
  } else {
    alert("Wrong password.");
  }
}

function saveGameFromForm() {
  const game = {
    id: state.editingId ?? Date.now(),
    title: formEls.title.value.trim(),
    price: Number(formEls.price.value || 0),
    genre: formEls.genre.value.trim(),
    demoUrl: formEls.demoUrl.value.trim(),
    image: formEls.image.value.trim() || "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    copiesAvailable: Number(formEls.copiesAvailable.value || 0),
    copiesSold: Number(formEls.copiesSold.value || 0),
    rating: Number(formEls.rating.value || 0),
    lastUpdate: formEls.lastUpdate.value.trim() || new Date().toISOString().slice(0, 10),
    fileLink: formEls.fileLink.value.trim(),
    description: formEls.description.value.trim()
  };

  if (!game.title || !game.demoUrl) {
    alert("Title and demo URL are required.");
    return;
  }

  if (state.editingId) {
    const index = state.games.findIndex((item) => item.id === state.editingId);
    state.games[index] = game;
  } else {
    state.games.unshift(game);
  }

  state.editingId = null;
  clearForm();
  renderGames();
}

function editGame(gameId) {
  const game = state.games.find((item) => item.id === gameId);
  if (!game) return;

  state.editingId = game.id;
  formEls.title.value = game.title;
  formEls.price.value = game.price;
  formEls.genre.value = game.genre;
  formEls.demoUrl.value = game.demoUrl;
  formEls.image.value = game.image;
  formEls.copiesAvailable.value = game.copiesAvailable;
  formEls.copiesSold.value = game.copiesSold;
  formEls.rating.value = game.rating;
  formEls.lastUpdate.value = game.lastUpdate;
  formEls.fileLink.value = game.fileLink;
  formEls.description.value = game.description;
  window.location.hash = "#admin";
}

function removeGame(gameId) {
  const game = state.games.find((item) => item.id === gameId);
  if (!game) return;
  const ok = confirm(`Remove "${game.title}"?`);
  if (!ok) return;
  state.games = state.games.filter((item) => item.id !== gameId);
  renderGames();
}

function renderAdminTable() {
  if (!state.adminUnlocked) return;

  adminListingTable.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Demo</th>
            <th>File</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${state.games.map((game) => `
            <tr>
              <td>${escapeHtml(game.title)}</td>
              <td>$${escapeHtml(game.price)}</td>
              <td>${game.demoUrl ? '<span class="badge-ok">Set</span>' : '<span class="badge-warn">Missing</span>'}</td>
              <td>${game.fileLink ? '<span class="badge-ok">Set</span>' : '<span class="badge-warn">Missing</span>'}</td>
              <td>
                <button class="btn secondary" onclick="editGame(${game.id})">Edit</button>
                <button class="btn danger" onclick="removeGame(${game.id})">Remove</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function clearForm() {
  Object.values(formEls).forEach((el) => el.value = "");
  state.editingId = null;
}

yearEl.textContent = new Date().getFullYear();
document.title = STORE_CONFIG.websiteName;
document.querySelector(".brand h1").textContent = STORE_CONFIG.websiteName;
renderGames();
