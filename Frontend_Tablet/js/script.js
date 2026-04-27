const mockAds = [
  {
    name: "Etarn-Sample",
    size: "64.20 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "Sun_circle.mp4",
    size: "48.89 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "Earth",
    size: "1.50 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "Itachi_naruto",
    size: "0.99 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "Naruto_PastLives_Edited",
    size: "1.22 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "JapanTrip",
    size: "2.52 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "JapanMcdonal",
    size: "3.15 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "Filler video 3",
    size: "4.17 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "Target video 4",
    size: "2.98 MB",
    cachedDate: "Mar 02, 2026",
    cached: false
  },
  {
    name: "Filler video 2",
    size: "1.40 MB",
    cachedDate: "Mar 05, 2026",
    cached: false
  },
  {
    name: "Target video",
    size: "2.65 MB",
    cachedDate: "Mar 05, 2026",
    cached: false
  },
  {
    name: "Filler video 1",
    size: "3.16 MB",
    cachedDate: "Mar 05, 2026",
    cached: false
  }
];

let qrSeed = Date.now();

function byId(id) {
  return document.getElementById(id);
}

const icons = {
  videoFile: `
    <svg class="icon icon-accent row-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h7l4 4v14H7z"></path>
      <path d="M14 3v5h5"></path>
      <path d="M10 10l5 3-5 3z"></path>
    </svg>
  `,
  calendar: `
    <svg class="icon row-icon icon-white" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3v4M17 3v4M4 8h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"></path>
    </svg>
  `,
  cached: `
    <svg class="icon icon-accent pill-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v10M8 10l4 4 4-4M5 20h14"></path>
    </svg>
  `
};

function initLogin() {
  const form = byId("loginForm");
  if (!form) return;

  form.addEventListener("submit", function handleLogin(event) {
    event.preventDefault();
    window.location.href = "display.html";
  });
}

function createStatus(ad) {
  if (ad.cached) {
    return `<span class="status-pill cached">${icons.cached}Cached</span>`;
  }

  return `<span class="status-pill no-cache">No Cache</span>`;
}

function renderAdsTable(ads) {
  const body = byId("adsTableBody");
  if (!body) return;

  body.innerHTML = ads.map(function adToRow(ad) {
    const dateCell = ad.cached
      ? `<span class="date-cell">${icons.calendar}${ad.cachedDate}</span>`
      : "";

    return `
      <div class="ads-row" role="row">
        <div role="cell" class="ad-name">${icons.videoFile}${ad.name}</div>
        <div role="cell">${ad.size}</div>
        <div role="cell">${dateCell}</div>
        <div role="cell">${createStatus(ad)}</div>
      </div>
    `;
  }).join("");
}

function initDashboard() {
  const tableBody = byId("adsTableBody");
  if (!tableBody) return;

  renderAdsTable(mockAds);

  const search = byId("adSearch");
  if (search) {
    search.addEventListener("input", function handleSearch() {
      const keyword = search.value.trim().toLowerCase();
      const filteredAds = mockAds.filter(function filterAd(ad) {
        return ad.name.toLowerCase().includes(keyword);
      });
      renderAdsTable(filteredAds);
    });
  }

  const menuButton = byId("menuButton");
  const menu = byId("dashboardMenu");
  if (menuButton && menu) {
    menuButton.addEventListener("click", function toggleMenu() {
      const isOpen = menu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", function closeMenu(event) {
      if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
        menu.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }
}

function createQrPattern(seed) {
  const cells = 21;
  const cellSize = 10;
  const darkCells = new Set();

  function addFinder(startX, startY) {
    for (let y = 0; y < 7; y += 1) {
      for (let x = 0; x < 7; x += 1) {
        const edge = x === 0 || x === 6 || y === 0 || y === 6;
        const center = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        if (edge || center) {
          darkCells.add(`${startX + x},${startY + y}`);
        }
      }
    }
  }

  addFinder(1, 1);
  addFinder(13, 1);
  addFinder(1, 13);

  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const value = (x * 17 + y * 29 + seed) % 7;
      if (value === 0 || value === 3) {
        darkCells.add(`${x},${y}`);
      }
    }
  }

  const blocks = Array.from(darkCells).map(function cellToRect(cell) {
    const parts = cell.split(",");
    return `<rect x="${Number(parts[0]) * cellSize}" y="${Number(parts[1]) * cellSize}" width="${cellSize}" height="${cellSize}"/>`;
  }).join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cells * cellSize} ${cells * cellSize}"><rect width="100%" height="100%" fill="white"/><g fill="#07111f">${blocks}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function refreshQr() {
  const qr = byId("qrCode");
  const timer = byId("qrTimer");
  if (!qr) return;

  qrSeed = Date.now();
  qr.style.backgroundImage = createQrPattern(qrSeed);
  qr.style.backgroundSize = "cover";

  if (timer) {
    timer.textContent = `QR refreshed at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}. Next refresh in 3 minutes.`;
  }
}

function initQr() {
  if (!byId("qrCode")) return;

  refreshQr();
  setInterval(refreshQr, 180000);

  const refreshButton = byId("refreshQrButton");
  if (refreshButton) {
    refreshButton.addEventListener("click", refreshQr);
  }
}

function initSync() {
  const syncButton = byId("syncAdsButton");
  const message = byId("syncMessage");
  if (!syncButton || !message) return;

  syncButton.addEventListener("click", function handleSync() {
    syncButton.disabled = true;
    const originalLabel = syncButton.textContent;
    if (originalLabel.trim()) {
      syncButton.textContent = "Syncing...";
    }
    message.textContent = "";

    setTimeout(function finishSync() {
      syncButton.disabled = false;
      if (originalLabel.trim()) {
        syncButton.textContent = originalLabel;
      }
      mockAds.forEach(function markCached(ad) {
        ad.cached = true;
      });
      renderAdsTable(mockAds);
      message.textContent = "Advertisements synced successfully.";
    }, 900);
  });
}

document.addEventListener("DOMContentLoaded", function initApp() {
  initLogin();
  initDashboard();
  initQr();
  initSync();
});
