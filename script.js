document.addEventListener("DOMContentLoaded", () => {
  const categoryMeta = {
    todo: {
      badge: "CATÁLOGO GENERAL (52 PRODUCTOS)",
      title: "¡BIENVENIDO A MI ENRIQUE MINIMARKET!",
      desc: "Explora 52 productos frescos y de abarrotes organizados por categoría para tu hogar en Ferreñafe.",
      heading: "Todos los Productos"
    },
    verduras: {
      badge: "CATEGORÍA · VERDURAS",
      title: "VERDURAS FRESCAS DEL DÍA",
      desc: "Hortalizas y verduras seleccionadas con frescura diaria para tus comidas.",
      heading: "Verduras"
    },
    frutas: {
      badge: "CATEGORÍA · FRUTAS",
      title: "FRUTAS DE TEMPORADA",
      desc: "Frutas dulces y nutritivas ideales para jugos, postres o consumo directo.",
      heading: "Frutas"
    },
    snacks: {
      badge: "CATEGORÍA · SNACKS",
      title: "SNACKS Y ANTOJOS",
      desc: "Galletas, tostadas, golosinas y frutos secos para compartir en cualquier momento.",
      heading: "Snacks"
    },
    carnes: {
      badge: "CATEGORÍA · CARNES",
      title: "CARNES Y PROTEÍNAS",
      desc: "Pollo, res, cerdo y huevos frescos con calidad garantizada.",
      heading: "Carnes y Proteínas"
    },
    bebidas: {
      badge: "CATEGORÍA · BEBIDAS",
      title: "BEBIDAS, LÁCTEOS Y REFRESCOS",
      desc: "Aguas, gaseosas, néctares, leches y cafés para acompañar tu día.",
      heading: "Bebidas y Lácteos"
    },
    abarrotes: {
      badge: "CATEGORÍA · ABARROTES",
      title: "CANASTA Y ABARROTES",
      desc: "Arroz, aceite, azúcar, menestras y conservas esenciales para tu despensa.",
      heading: "Abarrotes"
    },
    ofertas: {
      badge: "PROMOCIONES · OFERTAS",
      title: "OFERTAS DESTACADAS DEL DÍA",
      desc: "Aprovecha los productos seleccionados con precios especiales en Mi Enrique.",
      heading: "Productos en Oferta"
    }
  };

  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const categoriesNav = document.getElementById("categoriesNav");

  if (mobileMenuToggle && categoriesNav) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = categoriesNav.classList.toggle("is-open");
      mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
  }

  const modalOverlay = document.getElementById("modalOverlay");
  const modalBoxes = document.querySelectorAll(".modal-box");
  const modalTriggers = document.querySelectorAll("[data-modal-target]");
  const closeButtons = document.querySelectorAll("[data-close-modal]");
  const switchButtons = document.querySelectorAll("[data-switch-modal]");

  function openModal(modalId) {
    modalBoxes.forEach((box) => {
      box.hidden = box.id !== modalId;
    });
    modalOverlay.classList.add("is-visible");
    modalOverlay.setAttribute("aria-hidden", "false");
  }

  function closeAllModals() {
    modalOverlay.classList.remove("is-visible");
    modalOverlay.setAttribute("aria-hidden", "true");
    modalBoxes.forEach((box) => {
      box.hidden = true;
    });
  }

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(trigger.dataset.modalTarget);
    });
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", () => closeAllModals());
  });

  switchButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn.dataset.switchModal);
    });
  });

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeAllModals();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("is-visible")) {
      closeAllModals();
    }
  });

  const toast = document.getElementById("toastNotification");
  let toastTimeout;

  function showToast(message) {
    clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  const mainGrid = document.getElementById("mainGrid");
  const bannerBadge = document.getElementById("bannerBadge");
  const bannerTitle = document.getElementById("bannerTitle");
  const bannerDescription = document.getElementById("bannerDescription");
  const catalogTitle = document.getElementById("catalogTitle");
  const categoryLinks = document.querySelectorAll(".categories-nav a");
  const productsGrid = document.getElementById("productsGrid");
  const productCards = Array.from(document.querySelectorAll(".product-card"));
  productCards.forEach((card, idx) => {
    card.dataset.originalIndex = String(idx);
  });

  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const sortSelect = document.getElementById("sortSelect");
  const filterStatus = document.getElementById("filterStatus");
  const emptySearchMsg = document.getElementById("emptySearchMsg");
  const btnExploreOfertas = document.getElementById("btnExploreOfertas");
  const viewGridBtn = document.getElementById("viewGridBtn");
  const viewListBtn = document.getElementById("viewListBtn");

  let activeCategory = "todo";

  function applyCategoryScreen(catKey) {
    const meta = categoryMeta[catKey] || categoryMeta.todo;
    if (mainGrid) mainGrid.setAttribute("data-theme", catKey);
    if (bannerBadge) bannerBadge.textContent = meta.badge;
    if (bannerTitle) bannerTitle.textContent = meta.title;
    if (bannerDescription) bannerDescription.textContent = meta.desc;
    if (catalogTitle) catalogTitle.innerHTML = `${meta.heading} &rarr;`;
  }

  function sortProductCards() {
    const mode = sortSelect ? sortSelect.value : "default";
    const sorted = [...productCards].sort((a, b) => {
      if (mode === "price-asc") {
        return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
      }
      if (mode === "price-desc") {
        return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
      }
      if (mode === "name-asc") {
        return a.dataset.name.localeCompare(b.dataset.name, "es");
      }
      return parseInt(a.dataset.originalIndex, 10) - parseInt(b.dataset.originalIndex, 10);
    });
    sorted.forEach((card) => productsGrid.appendChild(card));
  }



  
//   ENGARGADO DE HACER EL FILTRADO DE LA BUSQUEDA 
  function filterProducts() {
    applyCategoryScreen(activeCategory);
    sortProductCards();
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach((card) => {
      const name = card.dataset.name.toLowerCase();
      const categories = card.dataset.category.toLowerCase();
      const matchesCategory =
        activeCategory === "todo" || categories.includes(activeCategory);
      const matchesSearch = name.includes(query);

      if (matchesCategory && matchesSearch) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    filterStatus.textContent = `Mostrando ${visibleCount} producto(s)`;
    emptySearchMsg.hidden = visibleCount > 0;
  }

  categoryLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      categoryLinks.forEach((l) => l.classList.remove("active-category"));
      link.classList.add("active-category");
      activeCategory = link.dataset.category;
      filterProducts();

      if (window.innerWidth < 768 && categoriesNav.classList.contains("is-open")) {
        categoriesNav.classList.remove("is-open");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        mobileMenuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    });
  });

  if (btnExploreOfertas) {
    btnExploreOfertas.addEventListener("click", (e) => {
      e.preventDefault();
      const ofertaLink = document.querySelector('[data-category="ofertas"]');
      if (ofertaLink) ofertaLink.click();
      document.getElementById("catalogoProductos").scrollIntoView({ behavior: "smooth" });
    });
  }

  if (viewGridBtn && viewListBtn && productsGrid) {
    viewGridBtn.addEventListener("click", () => {
      productsGrid.classList.remove("is-list-view");
      viewGridBtn.classList.add("is-active");
      viewListBtn.classList.remove("is-active");
    });

    viewListBtn.addEventListener("click", () => {
      productsGrid.classList.add("is-list-view");
      viewListBtn.classList.add("is-active");
      viewGridBtn.classList.remove("is-active");
    });
  }

  searchInput.addEventListener("input", filterProducts);
  searchBtn.addEventListener("click", filterProducts);
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      filterProducts();
      showToast("Catálogo ordenado");
    });
  }

  const STORAGE_KEY = "mi_enrique_cart_v1";
  let cart = [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) cart = JSON.parse(saved);
  } catch (err) {
    cart = [];
  }

  const cartBadge = document.getElementById("cartBadge");
  const cartList = document.getElementById("cartList");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutWaBtn = document.getElementById("checkoutWaBtn");

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {}
  }

  function renderCart() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    cartBadge.textContent = totalQty;
    cartTotal.textContent = `S/ ${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
      cartList.innerHTML =
        '<li class="cart-empty">Tu carrito está vacío. Agrega productos del catálogo.</li>';
      return;
    }

    cartList.innerHTML = cart
      .map(
        (item, index) => `
        <li class="cart-item">
          <span>${item.name}</span>
          <div>
            <span class="cart-qty-controls">
              <button type="button" class="cart-qty-btn" data-dec-index="${index}" aria-label="Disminuir cantidad">-</button>
              <strong>${item.qty}</strong>
              <button type="button" class="cart-qty-btn" data-inc-index="${index}" aria-label="Aumentar cantidad">+</button>
            </span>
            <strong>S/ ${(item.price * item.qty).toFixed(2)}</strong>
            <button class="cart-remove-btn" data-remove-index="${index}" aria-label="Eliminar">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </li>`
      )
      .join("");
  }

  document.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const name = card.dataset.name;
      const price = parseFloat(card.dataset.price);

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      saveCart();
      renderCart();
      showToast(`"${name}" agregado al carrito`);
    });
  });

  cartList.addEventListener("click", (e) => {
    const incBtn = e.target.closest("[data-inc-index]");
    const decBtn = e.target.closest("[data-dec-index]");
    const removeBtn = e.target.closest("[data-remove-index]");

    if (incBtn) {
      const idx = parseInt(incBtn.dataset.incIndex, 10);
      cart[idx].qty += 1;
      saveCart();
      renderCart();
    } else if (decBtn) {
      const idx = parseInt(decBtn.dataset.decIndex, 10);
      if (cart[idx].qty > 1) {
        cart[idx].qty -= 1;
      } else {
        cart.splice(idx, 1);
      }
      saveCart();
      renderCart();
    } else if (removeBtn) {
      const idx = parseInt(removeBtn.dataset.removeIndex, 10);
      cart.splice(idx, 1);
      saveCart();
      renderCart();
    }
  });

  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    saveCart();
    renderCart();
    showToast("Carrito vaciado");
  });

  checkoutWaBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Agrega al menos un producto antes de pedir");
      return;
    }
    const itemsText = cart
      .map((i) => `- ${i.name} x${i.qty} (S/ ${(i.price * i.qty).toFixed(2)})`)
      .join("%0A");
    const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0).toFixed(2);
    const msg = `Hola Mi Enrique Minimarket, deseo realizar el siguiente pedido:%0A${itemsText}%0A*Total: S/ ${total}*`;
    window.open(`https://wa.me/51919453235?text=${msg}`, "_blank", "noopener,noreferrer");
  });

  renderCart();
  filterProducts();

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("userEmail").value;
      closeAllModals();
      showToast(`Bienvenido, ${email}`);
      loginForm.reset();
    });
  }

  /* Envío del formulario de atención al cliente */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.reportValidity()) return;
      const formData = new FormData(contactForm);
      const message = [
        "Hola, Mi Enrique Minimarket. Envío mis datos desde el formulario de atención al cliente:",
        "",
        `Nombre completo: ${formData.get("contactName").trim()}`,
        `Celular / WhatsApp: ${formData.get("contactPhone").trim()}`,
        `Correo electrónico: ${formData.get("contactEmail")?.trim() || "No indicado"}`,
        `Motivo de contacto: ${formData.get("contactReason")}`,
        `Producto relacionado: ${formData.get("contactProduct")?.trim() || "No indicado"}`,
        `Mensaje: ${formData.get("contactMessage").trim()}`
      ].join("\n");
      const whatsappUrl = `https://wa.me/51919453235?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      closeAllModals();
      contactForm.reset();
      showToast("Tus datos están listos en WhatsApp para confirmar el envío");
    });
  }

  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 250) {
        scrollTopBtn.classList.add("is-visible");
      } else {
        scrollTopBtn.classList.remove("is-visible");
      }
    });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
