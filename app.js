const STORE_WHATSAPP = "+919229762921";
const FREE_SHIPPING_THRESHOLD = 1999;
const DISCOUNT_CODE = "WEARVIBEX@";
const DISCOUNT_RATE = 0.1;
const CART_STORAGE_KEY = "wearvibex-cart-v1";
const PRODUCT_SIZES = { "premium-pleated-shirt": ["S", "M", "L"] };
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

const products = [{ id: "premium-pleated-shirt", name: "Premium Pleated Shirt", category: "Shirts", price: 349, badge: "Special price · ₹349", image: "premium-pleated-shirt.jpeg", alt: "WearVibeX Premium Pleated Shirt promotional poster, special price ₹349", details: "✨ Elevate Your Everyday Style! 🤍 Introducing our Premium Pleated Shirt – minimal, modern & timeless. 🔥 Special Price: Just ₹349/- ✔️ Unique Pleated Texture ✔️ Lightweight & Breathable ✔️ Relaxed Fit ✔️ Premium Look & Comfort", sizeGuide: "Please WhatsApp us to confirm available sizes." }, { id: "premium-watch-organizer-box", name: "Premium Luxury Watch Organizer Box", category: "Watches", price: 649, badge: "Special price · ₹649", image: "wearvibex-watch-box.png", alt: "WearVibex Premium Luxury Watch Organizer Box with 10 storage slots, ₹649", details: "Brand: WearVibex · 10 watch storage slots · Premium black finish · Transparent display lid · Soft velvet interior · Secure lock system · Elegant and stylish design", sizeGuide: "Keep your favourite watches organized in a stylish, secure home. Wear better · Live stylish." }, { id: "wide-leg-trousers", name: "Navy Wide Leg Trousers", category: "Trousers", price: 399, badge: "Limited · ₹399", image: "WhatsApp%20Image%202026-12-11%20at%208.50.36%20PM.jpeg", alt: "Navy wide leg trousers for everyday aesthetic wear", details: "Premium breathable fabric · Relaxed wide-leg fit · Elastic waistband · Deep pockets", sizeGuide: "Available sizes: S, M, L, XL. Please WhatsApp us to confirm stock." }, { id: "premium-daniel-jubilee-watch", name: "Premium Daniel Jubilee Watch", category: "Watches", price: 299, badge: "Premium · ₹299", image: "WhatsApp%20Image%202026-12-11%20at%208.35.51%20PM.jpeg", alt: "Premium men watch in an aesthetic gift box", details: "Premium quality · Classic and timeless design · Accurate timekeeping · Stylish and durable", sizeGuide: "Unisex adjustable metal strap · Please WhatsApp us for stock confirmation." }, { id: "classic-turtleneck-sweater", name: "Classic Turtleneck Sweater (B1G1 Pair)", category: "Sweaters", price: 499, badge: "B1G1 · 2 FOR ₹499", image: "", alt: "Wearvibex black and white turtleneck sweaters", details: "Buy 1 Get 1 Free · 2 sweaters total for ₹499.", sizeGuide: "Please message us on WhatsApp to confirm available sizes.", bundleQuantity: 2 },   {     id: "classy-ravishing-men-jackets",     name: "Classy Ravishing Men Jackets",     category: "Jackets",     price: 1349,     badge: "New",     image: "",     alt: "Placeholder image of a men's synthetic leather jacket",     details: "Synthetic leather · Solid pattern · Long sleeves · Net quantity: 1 · Sizes: S, M, L, XL",     sizeGuide: "S: Chest 40 in, length 26 in, waist 38 in, hip 39 in | M: Chest 42 in, length 27 in, waist 40 in, hip 41 in | L: Chest 44 in, length 28 in, waist 42 in, hip 43 in | XL: Chest 46 in, length 29 in, waist 44 in, hip 45 in",   },
  {
    id: "meera-kurta",
    name: "Meera Cotton Kurta",
    category: "Kurtas",
    price: 1490,
    badge: "Bestseller",
    image: "",
    alt: "Relaxed neutral cotton kurta",
  },
  {
    id: "sunroom-dress",
    name: "Sunroom Midi Dress",
    category: "Dresses",
    price: 2190,
    badge: "Just in",
    image: "",
    alt: "Flowing patterned midi dress",
  },
  {
    id: "slow-morning-set",
    name: "Slow Morning Co-ord",
    category: "Sets",
    price: 2890,
    badge: "",
    image: "",
    alt: "Soft everyday co-ord set",
  },
  {
    id: "gulabi-kurta",
    name: "Gulabi Everyday Kurta",
    category: "Kurtas",
    price: 1690,
    badge: "",
    image: "",
    alt: "Everyday kurta in a warm rose colour",
  },
  {
    id: "weekend-shirt",
    name: "The Weekend Shirt",
    category: "Dresses",
    price: 1990,
    badge: "Easy favourite",
    image: "",
    alt: "Easy relaxed outfit for the weekend",
  },
  {
    id: "everywhere-dupatta",
    name: "Everywhere Cotton Dupatta",
    category: "Accessories",
    price: 790,
    badge: "",
    image: "",
    alt: "Lightweight cotton scarf",
  },
  {
    id: "terrace-set",
    name: "Terrace Afternoon Set",
    category: "Sets",
    price: 2690,
    badge: "Small batch",
    image: "",
    alt: "Comfortable coordinated outfit",
  },
  {
    id: "wearvibex-slides",     name: "WearVibeX Men's Slide Slippers",     category: "Slippers",     price: 249,     badge: "New · ₹249",     image: "wearvibex-promo.jpeg",     gallery: ["wearvibex-promo.jpeg", "wearvibex-product.jpeg"],     alt: "WearVibeX men's black slide slippers",     details: "Lightweight · Soft footbed · Anti-skid sole · Durable strap",     sizeGuide: "Please WhatsApp us to confirm available sizes.",   },   {     id: "wearvibex-watch",     name: "WearVibeX Classic Men's Watch",     category: "Watches",     price: 199,     badge: "Special price · ₹199",     image: "wearvibex-watch-promo.jpeg",     gallery: ["wearvibex-watch-promo.jpeg", "wearvibex-watch-detail.jpeg"],     alt: "WearVibeX men's stainless-steel watch with dark dial",     details: "Classic design · Stainless-steel strap · Quartz movement",     sizeGuide: "Please WhatsApp us to confirm availability.",   },   { id: "black-waffle-henley", name: "Black Waffle Henley Top", category: "Tops", price: 299, badge: "New · ₹299", image: "", alt: "Black waffle Henley top with buttons and relaxed fit", details: "Premium waffle fabric · Soft and comfortable · Relaxed fit · Aesthetic minimal style", sizeGuide: "Sizes M, L, XL, XXL · Please WhatsApp to confirm availability." }, { id: "beige-ribbed-henley", name: "Beige Ribbed Henley Tee", category: "Tops", price: 299, badge: "New · ₹299", image: "", alt: "Beige ribbed Henley tee with a relaxed fit", details: "Premium ribbed fabric · Soft and comfortable · Relaxed fit · Timeless everyday style", sizeGuide: "Sizes M, L, XL, XXL · Please WhatsApp to confirm availability." }, { id: "grey-ribbed-henley", name: "Grey Ribbed Henley Tee", category: "Tops", price: 299, badge: "New · ₹299", image: "", alt: "Grey ribbed Henley tee with a relaxed fit", details: "Premium ribbed fabric · Soft and comfortable · Relaxed fit · Timeless everyday style", sizeGuide: "Sizes M, L, XL, XXL · Please WhatsApp to confirm availability." }, { id: "little-sun-dress",
    name: "Little Sun Dress",
    category: "Dresses",
    price: 2390,
    badge: "",
    image: "",
    alt: "A bright, relaxed summer dress",
  },
].filter((product) => Boolean(product.image || product.gallery?.length || product.showWithoutImage));

const productGrid = document.querySelector("#product-grid");
const categoryList = document.querySelector("#category-list");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultsMessage = document.querySelector("#results-message");
const emptyState = document.querySelector("#empty-state");
const cartDrawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const drawerFooter = document.querySelector("#drawer-footer");
const toast = document.querySelector("#toast");
const checkoutDialog = document.querySelector("#checkout-dialog");
const authDialog = document.querySelector("#auth-dialog");
const authForm = document.querySelector("#auth-form");
const authFields = document.querySelector("#auth-fields");
const authPhone = document.querySelector("#auth-phone");
const authPassword = document.querySelector("#auth-password");
const authOtpField = document.querySelector("#otp-field");
const authOtp = document.querySelector("#auth-otp");
const authSubmit = document.querySelector("#auth-submit");
const authMessage = document.querySelector("#auth-message");
const authModeToggle = document.querySelector("#auth-mode-toggle");
const authConfigNote = document.querySelector("#auth-config-note");
const accountSession = document.querySelector("#account-session");
const accountLabel = document.querySelector("#account-label");
const accountPhone = document.querySelector("#account-phone");
let authMode = "signin";
let pendingPhone = "";
const supabaseClient =
  window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
let activeCategory = "All";
let cart = loadCart();
let toastTimeout;

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedCart)) return [];
    return savedCart.filter(
      (item) =>
        item &&
        products.some((product) => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        (!PRODUCT_SIZES[item.id] || PRODUCT_SIZES[item.id].includes(item.size)),
    );
  } catch (error) {
    console.error("Could not read the saved shopping bag.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the shopping bag.", error);
    showToast("Your bag could not be saved on this device.");
  }
}

function getVisibleProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const visible = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  if (sortSelect.value === "price-low") visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible.sort((a, b) => b.price - a.price);
  return visible;
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  productGrid.replaceChildren(
    ...visibleProducts.map((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      const hasImages = Boolean(product.image || product.gallery?.length);
      const sizes = PRODUCT_SIZES[product.id];
      card.innerHTML = `
        ${hasImages ? `<div class="product-image-wrap">
          ${product.gallery ? `<div class="product-image-gallery">${product.gallery.map((image) => `<img class="product-image" src="${image}" alt="${product.alt}" loading="lazy" />`).join("")}</div>` : `<img class="product-image" src="${product.image}" alt="${product.alt}" loading="lazy" />`}
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <button class="quick-add" type="button" data-add="${product.id}" aria-label="${product.bundleQuantity ? "Add one offer pair of " : "Add "}${product.name} to bag">${product.bundleQuantity ? "Add 1 pair&nbsp; +" : "Add to bag&nbsp; +"}</button>
        </div>` : ""}
        <div class="product-info">
          <div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-category">${product.category}</p>${product.details ? `<details><summary>Product details &amp; size guide</summary><p>${product.details}</p><p>${sizes ? `Available sizes: ${sizes.join(", ")}` : product.sizeGuide}</p></details>` : ""}
          </div>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
        ${sizes ? `<label class="product-size-control" for="size-${product.id}"><span>Choose size</span><select id="size-${product.id}" data-product-size="${product.id}"><option value="">Select size</option>${sizes.map((size) => `<option value="${size}">${size}</option>`).join("")}</select></label>` : ""}
        ${hasImages ? "" : `<button class="quick-add quick-add-text" type="button" data-add="${product.id}" aria-label="${product.bundleQuantity ? "Add one offer pair of " : "Add "}${product.name} to bag">${product.bundleQuantity ? "Add 1 pair&nbsp; +" : "Add to bag&nbsp; +"}</button>`}
      `;
      return card;
    }),
  );
  resultsMessage.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "piece" : "pieces"} to love`;
  emptyState.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;
}

function updateCart() {
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return total + product.price * item.quantity;
  }, 0);

  document.querySelector("#cart-count").textContent = totalQuantity;
  document.querySelector("#drawer-count").textContent = `(${totalQuantity})`;
  document.querySelector("#cart-subtotal").textContent = formatPrice(subtotal);
  cartEmpty.hidden = cart.length > 0;
  drawerFooter.hidden = cart.length === 0;
  cartItems.hidden = cart.length === 0;

  if (cart.length > 0) {
    const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;
    document.querySelector("#shipping-note").textContent =
      amountToFreeShipping > 0
        ? `You're ${formatPrice(amountToFreeShipping)} away from free shipping.`
        : "Lovely — your order qualifies for free shipping.";
  }

  cartItems.replaceChildren(
    ...cart.map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      const line = document.createElement("div");
      line.className = product.image ? "cart-line" : "cart-line cart-line-no-image";
      line.innerHTML = `
        ${product.image ? `<img src="${product.image}" alt="${product.alt}" />` : ""}
        <div class="cart-line-info">
          <h3 class="cart-line-name">${product.name}</h3>
          <p class="cart-line-category">${product.bundleQuantity ? "Buy 1 Get 1 Free · 2 sweaters per pair" : product.category}${item.size ? ` · Size: ${item.size}` : ""}</p>
          <div class="quantity-control" aria-label="${product.bundleQuantity ? "Offer pair quantity" : "Quantity"} for ${product.name}">
            <button type="button" data-quantity="-1" data-id="${product.id}" data-size="${item.size || ""}" aria-label="Remove one ${product.bundleQuantity ? "offer pair of " : ""}${product.name}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="1" data-id="${product.id}" data-size="${item.size || ""}" aria-label="Add one ${product.bundleQuantity ? "offer pair of " : ""}${product.name}">+</button>
          </div>
        </div>
        <div class="cart-line-trailing">
          <p class="cart-line-price">${formatPrice(product.price * item.quantity)}</p>
          <button class="remove-item" type="button" data-remove="${product.id}" data-size="${item.size || ""}">Remove</button>
        </div>
      `;
      return line;
    }),
  );
  saveCart();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

function openCart() {
  overlay.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  document.querySelector("#close-cart").focus();
}

function closeCart() {
  overlay.hidden = true;
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
  document.querySelector("#open-cart").focus();
}

function setCategory(category) {
  activeCategory = category;
  categoryList.querySelectorAll(".category-chip").forEach((chip) => {
    const isActive = chip.dataset.category === category;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
}

function showAuthMessage(message, isError) {
  authMessage.textContent = message;
  authMessage.classList.toggle("is-error", Boolean(isError));
}

function setAuthMode(mode) {
  authMode = mode;
  const isVerifying = mode === "verify";
  authOtpField.hidden = !isVerifying;
  authOtp.required = isVerifying;
  authPassword.hidden = isVerifying;
  authPassword.required = !isVerifying;
  authPhone.readOnly = isVerifying;
  authModeToggle.hidden = isVerifying;
  authSubmit.innerHTML = isVerifying
    ? "Verify phone <span aria-hidden=\"true\">↗</span>"
    : mode === "signup"
      ? "Create account <span aria-hidden=\"true\">↗</span>"
      : "Sign in <span aria-hidden=\"true\">↗</span>";
  document.querySelector("#auth-title").innerHTML =
    mode === "signup"
      ? "Join <em>wearvibex.</em>"
      : isVerifying
        ? "Verify your <em>number.</em>"
        : "Welcome <em>back.</em>";
  authPassword.autocomplete = mode === "signup" ? "new-password" : "current-password";
  authModeToggle.textContent =
    mode === "signup" ? "Already have an account? Sign in" : "New here? Create an account";
  showAuthMessage("", false);
}

function updateAuthSession(session) {
  const userPhone = session && session.user ? session.user.phone : "";
  const isSignedIn = Boolean(userPhone);
  accountLabel.textContent = isSignedIn ? "Account" : "Log in";
  document.querySelector("#open-auth").setAttribute(
    "aria-label",
    isSignedIn ? "Open your account" : "Log in to your account",
  );
  authFields.hidden = isSignedIn;
  accountSession.hidden = !isSignedIn;
  accountPhone.textContent = userPhone;
  document.querySelector("#account-message").textContent = "";
  if (isSignedIn) setAuthMode("signin");
}

async function submitAuth(event) {
  event.preventDefault();
  if (!supabaseClient) {
    showAuthMessage(
      "Login setup is not connected yet. The store owner must add the Supabase project URL and public anon key in app.js.",
      true,
    );
    return;
  }

  const phone = authMode === "verify" ? pendingPhone : authPhone.value.trim();
  const password = authPassword.value;
  if (authMode !== "verify" && !/^\+[1-9]\d{7,14}$/.test(phone)) {
    showAuthMessage("Enter your number in international format, for example +919876543210.", true);
    return;
  }

  authSubmit.disabled = true;
  try {
    if (authMode === "verify") {
      const { error } = await supabaseClient.auth.verifyOtp({
        phone,
        token: authOtp.value.trim(),
        type: "sms",
      });
      if (error) throw error;
      showAuthMessage("Phone verified. Your account is ready.", false);
      authDialog.close();
      return;
    }

    if (authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({ phone, password });
      if (error) throw error;
      if (data.session) {
        updateAuthSession(data.session);
        showAuthMessage("Your account is ready.", false);
        authDialog.close();
      } else {
        pendingPhone = phone;
        setAuthMode("verify");
        showAuthMessage("Enter the SMS code sent to your phone to finish creating your account.", false);
      }
      return;
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({ phone, password });
    if (error) throw error;
    updateAuthSession(data.session);
    authDialog.close();
  } catch (error) {
    console.error("Account authentication failed.", error);
    showAuthMessage(error.message || "We couldn't complete that request. Check your details and try again.", true);
  } finally {
    authSubmit.disabled = false;
  }
}

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (!addButton) return;
  const productId = addButton.dataset.add;
  const sizes = PRODUCT_SIZES[productId];
  const size = sizes ? productGrid.querySelector(`[data-product-size="${productId}"]`).value : "";
  if (sizes && !sizes.includes(size)) {
    showToast("Please select a shirt size (S, M or L).");
    return;
  }
  const existingItem = cart.find((item) => item.id === productId && (item.size || "") === size);
  if (existingItem) existingItem.quantity += 1;
  else cart.push({ id: productId, quantity: 1, ...(size ? { size } : {}) });
  updateCart();
  showToast("Added to your bag.");
});

categoryList.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-category]");
  if (chip) setCategory(chip.dataset.category);
});

document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.navCategory));
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  sortSelect.value = "featured";
  setCategory("All");
});
document.querySelector("#open-cart").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    const item = cart.find((entry) => entry.id === quantityButton.dataset.id && (entry.size || "") === quantityButton.dataset.size);
    if (!item) return;
    item.quantity += Number(quantityButton.dataset.quantity);
    if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== item.id);
    updateCart();
  }

  if (removeButton) {
    cart = cart.filter((entry) => entry.id !== removeButton.dataset.remove || (entry.size || "") !== removeButton.dataset.size);
    updateCart();
  }
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  document.querySelector("#checkout-error").textContent = "";
  updateCheckoutDiscount();
  checkoutDialog.showModal();
  document.querySelector("#customer-name").focus();
});

document.querySelector("#open-auth").addEventListener("click", () => {
  showAuthMessage("", false);
  document.querySelector("#auth-config-note").textContent = supabaseClient
    ? "Your password is handled securely by Supabase; wearvibex never stores it."
    : "Account access needs a Supabase project and SMS provider setup before it can work.";
  if (authDialog.open) return;
  authDialog.showModal();
  if (supabaseClient) {
    supabaseClient.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("Could not check the account session.", error);
        showAuthMessage("We couldn't check your account session. Please try again.", true);
        return;
      }
      updateAuthSession(data.session);
    });
  }
});
document.querySelector("#close-auth").addEventListener("click", () => authDialog.close());
authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) authDialog.close();
});
authModeToggle.addEventListener("click", () => {
  setAuthMode(authMode === "signup" ? "signin" : "signup");
});
authForm.addEventListener("submit", submitAuth);
document.querySelector("#sign-out").addEventListener("click", async () => {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    updateAuthSession(null);
    authDialog.close();
  } catch (error) {
    console.error("Could not sign out.", error);
    const accountMessage = document.querySelector("#account-message");
    accountMessage.textContent = "We couldn't sign you out. Please try again.";
    accountMessage.classList.add("is-error");
  }
});

if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange((_event, session) => updateAuthSession(session));
}

document.querySelector("#close-checkout").addEventListener("click", () => checkoutDialog.close());
checkoutDialog.addEventListener("click", (event) => {
  if (event.target === checkoutDialog) checkoutDialog.close();
});

const discountCodeInput = document.querySelector("#discount-code");
const discountCodeNote = document.querySelector("#discount-code-note");
const checkoutTotal = document.querySelector("#checkout-total");

function getCartSubtotal() {
  return cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
}

function updateCheckoutDiscount() {
  const code = discountCodeInput.value.trim();
  const isValid = code.toUpperCase() === DISCOUNT_CODE;
  const subtotal = getCartSubtotal();
  const discount = isValid ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  discountCodeNote.textContent = isValid
    ? `Referral discount applied — you save ${formatPrice(discount)} (10% off).`
    : code
      ? "That referral code isn't valid."
      : "Enter your referral code to get 10% off.";
  discountCodeNote.classList.toggle("is-applied", isValid);
  discountCodeNote.classList.toggle("is-error", Boolean(code) && !isValid);
  checkoutTotal.textContent = isValid
    ? `Subtotal ${formatPrice(subtotal)} · Discount −${formatPrice(discount)} · Total ${formatPrice(subtotal - discount)}`
    : `Order total: ${formatPrice(subtotal)}`;
}

discountCodeInput.addEventListener("input", updateCheckoutDiscount);

document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const errorMessage = document.querySelector("#checkout-error");
  const phoneNumber = STORE_WHATSAPP.replace(/\D/g, "");
  if (!phoneNumber) {
    errorMessage.textContent = "Store WhatsApp is not set up yet. Add your number to STORE_WHATSAPP in app.js before taking orders.";
    return;
  }

  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name")).trim();
  const phone = String(formData.get("phone")).trim();
  const address = String(formData.get("address")).trim();
  const discountCode = String(formData.get("discountCode")).trim();
  if (discountCode && discountCode.toUpperCase() !== DISCOUNT_CODE) {
    errorMessage.textContent = "That referral code isn't valid. Check it or leave it blank.";
    return;
  }
  const orderLines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return product.bundleQuantity ? "• " + product.name + " — " + item.quantity + " pair" + (item.quantity === 1 ? "" : "s") + " (" + item.quantity * product.bundleQuantity + " sweaters total, Buy 1 Get 1 Free) — " + formatPrice(product.price * item.quantity) : "• " + product.name + (item.size ? " (Size: " + item.size + ")" : "") + " × " + item.quantity + " — " + formatPrice(product.price * item.quantity);
  });
  const subtotal = getCartSubtotal();
  const discount = discountCode ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const message = [
    "Hi wearvibex! I'd like to place an order:",
    "",
    ...orderLines,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    ...(discountCode ? [`Referral discount (10%): −${formatPrice(discount)}`] : []),
    `Total: ${formatPrice(subtotal - discount)}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Delivery address: ${address}`,
  ].join("\n");
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});


document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletter-message").textContent =
    "Thanks for your interest! Email sign-ups need a mailing-list service to go live.";
  event.currentTarget.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
setAuthMode("signin");
updateAuthSession(null);
setCategory("All");
updateCart();

const productZoomDialog = document.createElement("dialog");
productZoomDialog.className = "product-zoom-dialog";
productZoomDialog.setAttribute("aria-label", "Zoomed product image");
productZoomDialog.innerHTML = '<div class="product-zoom-toolbar"><span class="product-zoom-label">PRODUCT IMAGE · <span id="product-zoom-level">100%</span></span><div class="product-zoom-controls"><button type="button" data-zoom="out" aria-label="Zoom out">−</button><button type="button" data-zoom="reset" aria-label="Reset zoom">RESET</button><button type="button" data-zoom="in" aria-label="Zoom in">+</button><button type="button" data-close-zoom aria-label="Close image">×</button></div></div><div class="product-zoom-viewport"><img class="product-zoom-image" alt="" /></div><p class="product-zoom-hint">USE + / − OR YOUR MOUSE WHEEL TO ZOOM</p>';
document.body.append(productZoomDialog);

const productZoomImage = productZoomDialog.querySelector(".product-zoom-image");
const productZoomViewport = productZoomDialog.querySelector(".product-zoom-viewport");
const productZoomLevel = productZoomDialog.querySelector("#product-zoom-level");
let productZoom = 1;

function setProductZoom(nextZoom) {
  productZoom = Math.min(3, Math.max(1, nextZoom));
  productZoomImage.style.transform = "scale(" + productZoom + ")";
  productZoomLevel.textContent = Math.round(productZoom * 100) + "%";
}

productGrid.addEventListener("click", (event) => {
  const thumbnail = event.target.closest(".product-image");
  if (!thumbnail) return;
  productZoomImage.src = thumbnail.currentSrc || thumbnail.src;
  productZoomImage.alt = thumbnail.alt;
  setProductZoom(1);
  productZoomDialog.showModal();
});

productZoomDialog.querySelector('[data-zoom="in"]').addEventListener("click", () => setProductZoom(productZoom + 0.25));
productZoomDialog.querySelector('[data-zoom="out"]').addEventListener("click", () => setProductZoom(productZoom - 0.25));
productZoomDialog.querySelector('[data-zoom="reset"]').addEventListener("click", () => setProductZoom(1));
productZoomDialog.querySelector("[data-close-zoom]").addEventListener("click", () => productZoomDialog.close());
productZoomViewport.addEventListener("wheel", (event) => {
  event.preventDefault();
  setProductZoom(productZoom + (event.deltaY < 0 ? 0.15 : -0.15));
}, { passive: false });
productZoomImage.addEventListener("click", () => setProductZoom(productZoom === 1 ? 1.5 : 1));
productZoomDialog.addEventListener("click", (event) => {
  if (event.target === productZoomDialog) productZoomDialog.close();
});
productZoomDialog.addEventListener("close", () => setProductZoom(1));
