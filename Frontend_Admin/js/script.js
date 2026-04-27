const routes = {
  dashboard: "dashboard.html",
  advertisements: "advertisements.html",
  tablets: "tablets.html",
  users: "users.html",
  transactions: "transactions.html",
  administration: "administration.html",
  settings: "settings.html"
};

const mockData = {
  dashboard: [
    ["TX-2401", "Nguyen Minh Anh", "Premium Ad", "2,400,000 VND", "Paid"],
    ["TX-2402", "Le Quoc Bao", "Tablet Rental", "850,000 VND", "Pending"],
    ["TX-2403", "Tran Thu Ha", "Display Campaign", "1,650,000 VND", "Paid"],
    ["TX-2404", "Pham Gia Huy", "Account Credit", "500,000 VND", "Failed"]
  ],
  advertisements: [
    ["AD-101", "Spring Sale Banner", "Homepage", "12,430", "Active"],
    ["AD-102", "Tablet Pro Launch", "Dashboard", "8,910", "Scheduled"],
    ["AD-103", "Student Discount", "Login", "4,218", "Paused"],
    ["AD-104", "Service Renewal", "Sidebar", "9,662", "Active"]
  ],
  tablets: [
    ["TAB-001", "Galaxy Tab S9", "Android", "In use", "Nguyen Minh Anh"],
    ["TAB-002", "iPad Air M2", "iPadOS", "Available", "Unassigned"],
    ["TAB-003", "Lenovo Tab P12", "Android", "Maintenance", "Tech team"],
    ["TAB-004", "Surface Go 4", "Windows", "In use", "Le Quoc Bao"]
  ],
  users: [
    ["USR-001", "Nguyen Minh Anh", "minhanh@example.com", "Admin", "Active"],
    ["USR-002", "Le Quoc Bao", "bao@example.com", "Manager", "Active"],
    ["USR-003", "Tran Thu Ha", "ha@example.com", "Editor", "Invited"],
    ["USR-004", "Pham Gia Huy", "huy@example.com", "Viewer", "Blocked"]
  ],
  transactions: [
    ["TX-2401", "Premium Ad", "Nguyen Minh Anh", "2,400,000 VND", "Paid"],
    ["TX-2402", "Tablet Rental", "Le Quoc Bao", "850,000 VND", "Pending"],
    ["TX-2403", "Display Campaign", "Tran Thu Ha", "1,650,000 VND", "Refunded"],
    ["TX-2404", "Account Credit", "Pham Gia Huy", "500,000 VND", "Failed"]
  ]
};

const badgeClass = {
  Active: "badge-green",
  Available: "badge-green",
  "In use": "badge-blue",
  Paid: "badge-green",
  Scheduled: "badge-blue",
  Pending: "badge-orange",
  Invited: "badge-orange",
  Refunded: "badge-orange",
  Paused: "badge-orange",
  Maintenance: "badge-orange",
  Failed: "badge-red",
  Blocked: "badge-red"
};

function pageName() {
  const file = window.location.pathname.split("/").pop().replace(".html", "");
  return file || "login";
}

function initLogin() {
  const form = document.querySelector("[data-login-form]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = form.querySelector("#email").value.trim();
    const password = form.querySelector("#password").value.trim();
    if (!email || !password) {
      showToast("Please enter email and password.");
      return;
    }
    localStorage.setItem("adminUser", email);
    window.location.href = "dashboard.html";
  });
}

function initShell() {
  const current = pageName();
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === current) link.classList.add("active");
  });

  const user = localStorage.getItem("adminUser") || "admin@example.com";
  const userEl = document.querySelector("[data-user-email]");
  if (userEl) userEl.textContent = user;

  const logout = document.querySelector("[data-logout]");
  if (logout) {
    logout.addEventListener("click", () => {
      localStorage.removeItem("adminUser");
      window.location.href = "login.html";
    });
  }
}

function renderTables() {
  document.querySelectorAll("[data-table]").forEach((tableBody) => {
    const key = tableBody.dataset.table;
    const rows = mockData[key] || [];
    tableBody.innerHTML = rows.map((row) => {
      const cells = row.map((cell) => {
        const isStatus = Boolean(badgeClass[cell]);
        const content = isStatus
          ? `<span class="badge ${badgeClass[cell] || "badge-blue"}">${cell}</span>`
          : cell;
        return `<td>${content}</td>`;
      }).join("");
      return `<tr>${cells}<td><div class="action-row"><button class="mini-btn" data-edit title="Edit">E</button><button class="mini-btn" data-delete title="Delete">D</button></div></td></tr>`;
    }).join("");
  });
}

function initSearch() {
  document.querySelectorAll("[data-search]").forEach((input) => {
    input.addEventListener("input", () => {
      const term = input.value.toLowerCase();
      document.querySelectorAll("tbody tr").forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(term) ? "" : "none";
      });
    });
  });
}

function initModal() {
  const modals = document.querySelectorAll("[data-modal]");
  if (!modals.length) return;

  document.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      const modal =
        document.querySelector("[data-create-modal]") ||
        document.querySelector("[data-tablet-modal]") ||
        document.querySelector("[data-admin-create-modal]") ||
        modals[0];
      modal.classList.add("show");
    });
  });

  modals.forEach((modal) => {
    modal.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => modal.classList.remove("show"));
    });

    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.classList.remove("show");
    });

    const form = modal.querySelector("form");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        modal.classList.remove("show");
        const isEdit = modal.matches("[data-edit-modal], [data-admin-edit-modal], [data-admin-password-modal]");
        showToast(isEdit ? "Mock changes saved." : "Mock record saved.");
        if (!isEdit) form.reset();
        initCreateAdForm();
      });
    }
  });
}

function initCreateAdForm() {
  const targeting = document.querySelector("[data-targeting-options]");
  const adTypes = document.querySelectorAll("[data-ad-type]");
  const fileInput = document.querySelector("[data-video-input]");
  const fileName = document.querySelector("[data-file-name]");

  if (targeting && adTypes.length) {
    const syncTargeting = () => {
      const selected = document.querySelector("[data-ad-type]:checked");
      targeting.classList.toggle("show", selected?.value === "targeted");
    };
    adTypes.forEach((input) => input.addEventListener("change", syncTargeting));
    syncTargeting();
  }

  if (fileInput && fileName) {
    fileInput.addEventListener("change", () => {
      fileName.textContent = fileInput.files[0]?.name || "Click to choose file";
    });
  }

  const editTargeting = document.querySelector("[data-edit-targeting]");
  const editTypes = document.querySelectorAll("[data-edit-type]");
  if (editTargeting && editTypes.length) {
    const syncEditTargeting = () => {
      const selected = document.querySelector("[data-edit-type]:checked");
      editTargeting.classList.toggle("show", selected?.value === "targeted");
    };
    editTypes.forEach((input) => input.addEventListener("change", syncEditTargeting));
    syncEditTargeting();
  }
}

function initEditAdvertisement() {
  const editModal = document.querySelector("[data-edit-modal]");
  if (!editModal) return;

  document.querySelectorAll("[data-edit-ad]").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest("tr");
      const name = row?.children[0]?.textContent.trim() || "Etarn-Sample";
      const type = row?.children[1]?.textContent.trim().toLowerCase() || "filler";
      const targeting = row?.children[2]?.textContent || "";
      const isTargeted = type.includes("targeted");

      editModal.querySelector("[data-edit-name]").value = name;
      editModal.querySelectorAll("[data-edit-type]").forEach((input) => {
        input.checked = input.value === (isTargeted ? "targeted" : "filler");
      });

      editModal.querySelectorAll("[data-edit-gender], [data-edit-age]").forEach((input) => {
        input.checked = false;
      });

      if (isTargeted) {
        const lowerTargeting = targeting.toLowerCase();
        const male = editModal.querySelector("[data-edit-gender='male']");
        const female = editModal.querySelector("[data-edit-gender='female']");
        if (male) male.checked = lowerTargeting.includes("male");
        if (female) female.checked = lowerTargeting.includes("female");
        editModal.querySelectorAll("[data-edit-age]").forEach((input) => {
          input.checked = targeting.includes(input.dataset.editAge);
        });
      }

      const video = editModal.querySelector("[data-edit-video]");
      if (video) {
        video.textContent = isTargeted ? "_D.mp4 (2.98 MB)" : "サンプル動画.mp4 (64.20 MB)";
      }

      const editTargeting = editModal.querySelector("[data-edit-targeting]");
      if (editTargeting) editTargeting.classList.toggle("show", isTargeted);
      editModal.classList.add("show");
    });
  });
}

function initViewAdvertisement() {
  const viewModal = document.querySelector("[data-view-modal]");
  if (!viewModal) return;

  document.querySelectorAll("[data-view-ad]").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest("tr");
      const name = row?.children[0]?.textContent.trim() || "Etarn-Sample";
      const type = row?.children[1]?.textContent.trim() || "Filler";
      const targeting = row?.children[2]?.innerText.trim() || "";
      const isTargeted = type.toLowerCase().includes("targeted");
      const genderMatch = targeting.match(/Gender:\s*(.+)/i);
      const ageMatch = targeting.match(/Age:\s*(.+?)(?:\n|Gender:|$)/i);

      viewModal.querySelector("[data-view-name]").textContent = name;
      viewModal.querySelector("[data-view-type]").textContent = isTargeted ? "Targeted" : "Filler";
      viewModal.querySelector("[data-view-size]").textContent = isTargeted ? "2.98 MB" : "64.20 MB";
      viewModal.querySelector("[data-view-gender]").textContent = genderMatch ? genderMatch[1].trim() : "All";
      viewModal.querySelector("[data-view-age]").textContent = ageMatch ? ageMatch[1].trim() : "All";
      viewModal.classList.add("show");
    });
  });
}

function initDeleteConfirmation() {
  const deleteModal = document.querySelector("[data-delete-modal]");
  if (!deleteModal) return;

  let pendingRow = null;
  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      pendingRow = button.closest("tr");
      const name = pendingRow?.children[0]?.textContent.trim() || "Etarn-Sample";
      const nameEl = deleteModal.querySelector("[data-delete-name]");
      if (nameEl) nameEl.textContent = name;
      const message = deleteModal.querySelector("[data-delete-message]");
      if (message) {
        const noun = document.body.classList.contains("etarn-tablets-page")
          ? "tablet"
          : document.body.classList.contains("etarn-admin-page")
            ? "administrator"
            : "advertisement";
        message.innerHTML = `This will permanently delete the ${noun} "<span data-delete-name>${name}</span>".<br>This action cannot be undone.`;
      }
      deleteModal.classList.add("show");
    });
  });

  const confirm = deleteModal.querySelector("[data-confirm-delete]");
  if (confirm) {
    confirm.addEventListener("click", () => {
      if (pendingRow) pendingRow.remove();
      pendingRow = null;
      deleteModal.classList.remove("show");
      showToast("Advertisement deleted.");
    });
  }
}

function initViewUser() {
  const userModal = document.querySelector("[data-user-modal]");
  if (!userModal) return;

  document.querySelectorAll("[data-view-user]").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest("tr");
      const cells = row?.children || [];
      userModal.querySelector("[data-user-name]").textContent = cells[0]?.textContent.trim() || "-";
      userModal.querySelector("[data-user-email-detail]").textContent = cells[1]?.textContent.trim() || "-";
      userModal.querySelector("[data-user-nationality]").textContent = cells[2]?.textContent.trim() || "-";
      userModal.querySelector("[data-user-region]").textContent = cells[3]?.textContent.trim() || "-";
      userModal.querySelector("[data-user-date]").textContent = cells[4]?.textContent.trim() || "-";
      userModal.querySelector("[data-user-gender-detail]").textContent = row?.dataset.userGender || "-";
      userModal.querySelector("[data-user-age-detail]").textContent = row?.dataset.userAge || "-";
      userModal.querySelector("[data-user-toilet]").textContent = row?.dataset.userToilet || "-";
      userModal.querySelector("[data-user-cleaning]").textContent = row?.dataset.userCleaning || "-";
      userModal.classList.add("show");
    });
  });

  const exportButton = document.querySelector("[data-export-csv]");
  if (exportButton) {
    exportButton.addEventListener("click", () => showToast("CSV export started."));
  }
}

function initTabletPage() {
  const countrySelect = document.querySelector("[data-country-select]");
  const regionSelect = document.querySelector("[data-region-select]");
  const regionMap = {
    India: ["Select region", "Delhi", "Bihar", "Andhra Pradesh", "Arunachal Pradesh", "Dadra and Nagar Haveli and Daman and Diu", "Andaman and Nicobar Islands"],
    Japan: ["Select region", "Okinawa Prefecture", "Tokyo", "Osaka"],
    Albania: ["Select region", "Berat District", "Tirana"],
    Vietnam: ["Select region", "Đà Nẵng", "Hà Nội", "Hồ Chí Minh"]
  };

  if (countrySelect && regionSelect) {
    const syncRegions = () => {
      const regions = regionMap[countrySelect.value] || ["Select region"];
      regionSelect.innerHTML = regions.map((region) => `<option>${region}</option>`).join("");
    };
    countrySelect.addEventListener("change", syncRegions);
    syncRegions();
  }

  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const cell = button.closest(".password-cell");
      if (!cell) return;
      const visible = cell.dataset.visible === "true";
      cell.dataset.visible = visible ? "false" : "true";
      const textNode = Array.from(cell.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
      if (textNode) textNode.textContent = visible ? "•••••••• " : "tablet123 ";
    });
  });

  document.querySelectorAll("[data-tablet-logout]").forEach((button) => {
    button.addEventListener("click", () => {
      button.remove();
      showToast("Tablet logged out.");
    });
  });
}

function initAdminPage() {
  const editModal = document.querySelector("[data-admin-edit-modal]");
  const passwordModal = document.querySelector("[data-admin-password-modal]");

  if (editModal) {
    document.querySelectorAll("[data-edit-admin]").forEach((button) => {
      button.addEventListener("click", () => {
        const row = button.closest("tr");
        editModal.querySelector("[data-admin-edit-name]").value = row?.children[0]?.textContent.trim() || "";
        editModal.querySelector("[data-admin-edit-email]").value = row?.children[1]?.textContent.trim() || "";
        editModal.querySelector("[data-admin-edit-phone]").value = row?.children[2]?.textContent.trim() || "";
        editModal.classList.add("show");
      });
    });
  }

  if (passwordModal) {
    document.querySelectorAll("[data-password-admin]").forEach((button) => {
      button.addEventListener("click", () => passwordModal.classList.add("show"));
    });
  }
}

function initActions() {
  document.addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit]");
    const save = event.target.closest("[data-save-settings]");
    if (edit) showToast("Edit action opened.");
    if (save) showToast("Settings saved locally.");
  });
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(window.toastTimer);
  window.toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.addEventListener("DOMContentLoaded", () => {
  initLogin();
  initShell();
  renderTables();
  initSearch();
  initModal();
  initCreateAdForm();
  initEditAdvertisement();
  initViewAdvertisement();
  initDeleteConfirmation();
  initViewUser();
  initTabletPage();
  initAdminPage();
  initActions();
});
