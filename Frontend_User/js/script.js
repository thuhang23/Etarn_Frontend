const loginForm = document.querySelector(".login-form");
const surveyForm = document.querySelector(".survey-form");
const submitSurveyButton = document.querySelector(".submit-survey-button");
const exchangeBody = document.querySelector(".exchange-body");
const walletModal = document.querySelector("[data-wallet-modal]");
const connectWalletButton = document.querySelector("[data-connect-wallet]");
const closeWalletButtons = document.querySelectorAll("[data-close-wallet]");
const walletOptions = document.querySelectorAll("[data-wallet-option]");
const disconnectButton = document.querySelector("[data-disconnect]");
const walletTitle = document.querySelector("[data-wallet-title]");
const walletSubtitle = document.querySelector("[data-wallet-subtitle]");
const exchangeAmount = document.querySelector("#exchange-amount");
const availablePoints = document.querySelector("[data-available]");
const postBalance = document.querySelector("[data-post-balance]");
const receiveAmount = document.querySelector("[data-receive]");
const profileButtons = document.querySelectorAll(".icon-button--profile");
const pointsTotal = document.querySelector("[data-points-total]");
const scanTrigger = document.querySelector("[data-scan-trigger]");
const qrToast = document.querySelector("[data-qr-toast]");
const qrSuccess = document.querySelector("[data-qr-success]");
const scanReady = document.querySelector("[data-scan-ready]");
const scanScanning = document.querySelector("[data-scan-scanning]");
const stopScanButton = document.querySelector("[data-stop-scan]");
const passwordModal = document.querySelector("[data-password-modal]");
const openPasswordModalButton = document.querySelector("[data-open-password-modal]");
const closePasswordModalButtons = document.querySelectorAll("[data-close-password-modal]");
const deleteModal = document.querySelector("[data-delete-modal]");
const openDeleteModalButton = document.querySelector("[data-open-delete-modal]");
const closeDeleteModalButtons = document.querySelectorAll("[data-close-delete-modal]");
const customSelects = document.querySelectorAll("[data-select]");
const editProfileForm = document.querySelector("[data-edit-profile-form]");
const profileFields = document.querySelectorAll("[data-profile]");

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = "earn.html";
});

surveyForm?.addEventListener("change", () => {
  const answered = new Set(
    Array.from(surveyForm.querySelectorAll("input[type='radio']:checked")).map((input) => input.name)
  );

  if (submitSurveyButton) {
    submitSurveyButton.textContent = `Submit Survey (${answered.size}/3)`;
  }
});

surveyForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = "survey-complete.html";
});

function openWalletModal() {
  walletModal?.removeAttribute("hidden");
  exchangeBody?.classList.add("wallet-modal-open");
}

function closeWalletModal() {
  walletModal?.setAttribute("hidden", "");
  exchangeBody?.classList.remove("wallet-modal-open");
}

function updateExchangeValues() {
  if (!exchangeAmount || !postBalance || !receiveAmount) return;

  const amount = Number(exchangeAmount.value || 0);
  const available = 203;
  const safeAmount = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  const remaining = Math.max(0, available - safeAmount);
  const etan = safeAmount * 0.05;

  postBalance.textContent = `${remaining} Points`;
  receiveAmount.textContent = `${Number.isInteger(etan) ? etan : etan.toFixed(2)} ETAN`;
}

function setWalletConnected() {
  exchangeBody?.classList.add("exchange-connected");

  if (walletTitle) walletTitle.textContent = "Wallet Connected";
  if (walletSubtitle) walletSubtitle.textContent = "0x2E . . . f05C";
  if (availablePoints) availablePoints.textContent = "203";
  if (pointsTotal) pointsTotal.textContent = "203";
  if (connectWalletButton) {
    connectWalletButton.textContent = "Exchange";
    connectWalletButton.setAttribute("disabled", "");
  }
  if (exchangeAmount) exchangeAmount.value = "200";
  disconnectButton?.removeAttribute("hidden");
  document.querySelectorAll(".wallet-stat--connected").forEach((item) => item.removeAttribute("hidden"));
  updateExchangeValues();
  closeWalletModal();
}

function setWalletDisconnected() {
  exchangeBody?.classList.remove("exchange-connected");

  if (walletTitle) walletTitle.textContent = "Wallet Not Connected";
  if (walletSubtitle) walletSubtitle.textContent = "Connect to start exchanging";
  if (availablePoints) availablePoints.textContent = "203";
  if (pointsTotal) pointsTotal.textContent = "203";
  if (postBalance) postBalance.textContent = "203 Points";
  if (receiveAmount) receiveAmount.textContent = "0 ETAN";
  if (connectWalletButton) {
    connectWalletButton.textContent = "Connect Wallet";
    connectWalletButton.removeAttribute("disabled");
  }
  if (exchangeAmount) exchangeAmount.value = "";
  disconnectButton?.setAttribute("hidden", "");
  document.querySelectorAll(".wallet-stat--connected").forEach((item) => item.setAttribute("hidden", ""));
}

connectWalletButton?.addEventListener("click", () => {
  if (!exchangeBody?.classList.contains("exchange-connected")) {
    openWalletModal();
  }
});

closeWalletButtons.forEach((button) => {
  button.addEventListener("click", closeWalletModal);
});

walletOptions.forEach((option) => {
  option.addEventListener("click", setWalletConnected);
});

disconnectButton?.addEventListener("click", setWalletDisconnected);
exchangeAmount?.addEventListener("input", updateExchangeValues);

function createUserMenu() {
  const menu = document.createElement("nav");
  menu.className = "user-menu";
  menu.setAttribute("aria-label", "My account");
  menu.setAttribute("hidden", "");
  menu.innerHTML = `
    <p class="user-menu__title">MY ACCOUNT</p>
    <a href="earn.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/><path d="M21 16v3a2 2 0 0 1-2 2h-3"/><path d="M8 21H5a2 2 0 0 1-2-2v-3"/></svg>
      <span>Scan QR</span>
    </a>
    <a href="survey-center.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="14" rx="2"/><path d="M9 21h6"/><path d="M12 17v4"/><path d="M10 7h4"/></svg>
      <span>Daily Survey</span>
    </a>
    <a href="exchange.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10"/><path d="m14 4 3 3-3 3"/><path d="M17 17H7"/><path d="m10 14-3 3 3 3"/></svg>
      <span>Token Exchange</span>
    </a>
    <a href="profile.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>
      <span>Profile</span>
    </a>
    <a href="overview.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>
      <span>Overview</span>
    </a>
    <a class="user-menu__signout" href="index.html">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>
      <span>Sign Out</span>
    </a>
  `;
  return menu;
}

profileButtons.forEach((button) => {
  const header = button.closest(".site-header");
  const menu = createUserMenu();
  header?.appendChild(menu);
  button.setAttribute("aria-haspopup", "menu");
  button.setAttribute("aria-expanded", "false");

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !menu.hasAttribute("hidden");

    document.querySelectorAll(".user-menu").forEach((item) => item.setAttribute("hidden", ""));
    document.querySelectorAll(".icon-button--profile").forEach((item) => item.setAttribute("aria-expanded", "false"));

    if (!isOpen) {
      menu.removeAttribute("hidden");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

document.addEventListener("click", (event) => {
  if (event.target.closest(".user-menu") || event.target.closest(".icon-button--profile")) return;

  document.querySelectorAll(".user-menu").forEach((menu) => menu.setAttribute("hidden", ""));
  document.querySelectorAll(".icon-button--profile").forEach((button) => button.setAttribute("aria-expanded", "false"));
});

function showQrSuccess() {
  qrToast?.removeAttribute("hidden");
  qrSuccess?.removeAttribute("hidden");
  document.body.classList.add("qr-success-active");
}

function startScanning() {
  scanReady?.setAttribute("hidden", "");
  scanScanning?.removeAttribute("hidden");
  scanTrigger?.setAttribute("aria-label", "QR scanner active");
}

function stopScanning() {
  scanScanning?.setAttribute("hidden", "");
  scanReady?.removeAttribute("hidden");
  scanTrigger?.setAttribute("aria-label", "Scan QR code");
}

scanTrigger?.addEventListener("click", () => {
  if (scanScanning && !scanScanning.hasAttribute("hidden")) {
    showQrSuccess();
    return;
  }

  startScanning();
});

scanTrigger?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    if (scanScanning && !scanScanning.hasAttribute("hidden")) {
      showQrSuccess();
      return;
    }

    startScanning();
  }
});

stopScanButton?.addEventListener("click", (event) => {
  event.stopPropagation();
  stopScanning();
});

function openPasswordModal() {
  passwordModal?.removeAttribute("hidden");
  document.body.classList.add("password-modal-open");
}

function closePasswordModal() {
  passwordModal?.setAttribute("hidden", "");
  document.body.classList.remove("password-modal-open");
}

openPasswordModalButton?.addEventListener("click", openPasswordModal);
closePasswordModalButtons.forEach((button) => {
  button.addEventListener("click", closePasswordModal);
});

function openDeleteModal() {
  deleteModal?.removeAttribute("hidden");
}

function closeDeleteModal() {
  deleteModal?.setAttribute("hidden", "");
}

openDeleteModalButton?.addEventListener("click", openDeleteModal);
closeDeleteModalButtons.forEach((button) => {
  button.addEventListener("click", closeDeleteModal);
});

const selectData = {
  country: [
    "Afghanistan",
    "Aland Islands",
    "Albania",
    "Algeria",
    "American Samoa",
    "Andorra",
    "Angola",
    "Anguilla",
    "Antarctica",
    "Australia",
    "Canada",
    "China",
    "France",
    "Germany",
    "India",
    "Japan",
    "Singapore",
    "South Korea",
    "Thailand",
    "United Kingdom",
    "United States",
    "Vietnam"
  ],
  gender: ["Male", "Female", "Other", "Prefer not to say"],
  age: ["18-19", "20-29", "30-39", "40-49", "50-59", "60-69", "70+"],
  hasToilet: ["Yes", "No"],
  cleaning: ["Toilet paper", "Hand Bidet", "Both", "Other"]
};

const statesByCountry = {
  Afghanistan: ["Kabul", "Herat", "Kandahar"],
  Australia: ["New South Wales", "Victoria", "Queensland", "Western Australia"],
  Canada: ["Ontario", "Quebec", "British Columbia", "Alberta"],
  China: ["Beijing", "Shanghai", "Guangdong", "Zhejiang"],
  France: ["Ile-de-France", "Provence-Alpes-Cote d'Azur", "Normandy"],
  Germany: ["Berlin", "Bavaria", "Hamburg", "Hesse"],
  India: ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Gujarat", "West Bengal"],
  Japan: ["Tokyo", "Osaka", "Kyoto", "Hokkaido", "Akita Prefecture", "Fukuoka"],
  Singapore: ["Central Region", "East Region", "North Region", "West Region"],
  "South Korea": ["Seoul", "Busan", "Incheon", "Daegu"],
  Thailand: ["Bangkok", "Chiang Mai", "Phuket", "Nonthaburi"],
  "United Kingdom": ["England", "Scotland", "Wales", "Northern Ireland"],
  "United States": ["California", "New York", "Texas", "Florida", "Washington"],
  Vietnam: ["Da Nang", "Ha Noi", "Ho Chi Minh City", "Can Tho", "Hai Phong"]
};

function getSelectParts(select) {
  return {
    type: select.dataset.select,
    trigger: select.querySelector("[data-select-trigger]"),
    value: select.querySelector("[data-select-value]"),
    menu: select.querySelector("[data-select-menu]"),
    options: select.querySelector("[data-select-options]"),
    search: select.querySelector("[data-country-search]")
  };
}

function closeCustomSelects(except) {
  customSelects.forEach((select) => {
    if (select === except) return;
    select.classList.remove("is-open");
    select.querySelector("[data-select-menu]")?.setAttribute("hidden", "");
  });
}

function setSelectValue(select, option) {
  const { type, value } = getSelectParts(select);
  if (value) value.textContent = option;
  select.dataset.value = option;

  if (type === "country") {
    const stateSelect = document.querySelector('[data-select="state"]');
    const states = statesByCountry[option] || ["Not available"];
    selectData.state = states;
    if (stateSelect) {
      setSelectValue(stateSelect, states[0]);
      renderSelectOptions(stateSelect);
    }
  }
}

function renderSelectOptions(select, filter = "") {
  const { type, options } = getSelectParts(select);
  if (!options) return;

  const selected = select.dataset.value || "";
  const source = type === "state" ? selectData.state : selectData[type] || [];
  const visibleOptions = source.filter((item) => item.toLowerCase().includes(filter.toLowerCase()));

  options.innerHTML = "";
  visibleOptions.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "custom-select__option";
    button.textContent = item;

    if (item === selected) button.classList.add("is-selected");
    button.addEventListener("click", () => {
      setSelectValue(select, item);
      renderSelectOptions(select);
      closeCustomSelects();
    });

    options.appendChild(button);
  });
}

customSelects.forEach((select) => {
  const { type, trigger, menu, search } = getSelectParts(select);
  const initialValue = select.querySelector("[data-select-value]")?.textContent.trim() || "";
  select.dataset.value = initialValue;

  if (type === "state") {
    selectData.state = statesByCountry.Vietnam;
  }

  renderSelectOptions(select);

  menu?.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  trigger?.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = select.classList.contains("is-open");
    closeCustomSelects(select);
    select.classList.toggle("is-open", !isOpen);
    menu?.toggleAttribute("hidden", isOpen);
    if (!isOpen && search) {
      search.value = "";
      renderSelectOptions(select);
      search.focus();
    }
  });

  search?.addEventListener("input", () => {
    renderSelectOptions(select, search.value);
  });
});

document.addEventListener("click", () => closeCustomSelects());

const defaultProfile = {
  username: "timnguyen",
  country: "Vietnam",
  state: "Da Nang",
  gender: "Female",
  age: "20-29",
  hasToilet: "Yes",
  cleaning: "Toilet paper"
};

function getStoredProfile() {
  try {
    return { ...defaultProfile, ...JSON.parse(localStorage.getItem("etarnProfile") || "{}") };
  } catch {
    return defaultProfile;
  }
}

function applyProfileToPage() {
  const profile = getStoredProfile();

  profileFields.forEach((field) => {
    const key = field.dataset.profile;
    if (profile[key]) field.textContent = profile[key];
  });
}

function applyProfileToForm() {
  if (!editProfileForm) return;
  const profile = getStoredProfile();

  editProfileForm.querySelectorAll("[data-edit-profile]").forEach((field) => {
    const key = field.dataset.editProfile;

    if (field.matches("input")) {
      field.value = profile[key] || "";
      return;
    }

    if (field.matches("[data-select]") && profile[key]) {
      setSelectValue(field, profile[key]);
      renderSelectOptions(field);
    }
  });
}

editProfileForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const profile = {};
  editProfileForm.querySelectorAll("[data-edit-profile]").forEach((field) => {
    const key = field.dataset.editProfile;

    if (field.matches("input")) {
      profile[key] = field.value.trim();
      return;
    }

    if (field.matches("[data-select]")) {
      profile[key] = field.dataset.value || field.querySelector("[data-select-value]")?.textContent.trim() || "";
    }
  });

  localStorage.setItem("etarnProfile", JSON.stringify(profile));
  window.location.href = "profile.html";
});

applyProfileToForm();
applyProfileToPage();
