const whatsappNumber = "243000000000"; // Remplace par ton numéro WhatsApp

    const products = [
      {
        id: 1,
        name: "Sac à main Élégance",
        price: 25,
        category: "Mode",
        image: "images/photo_1_2026-03-23_13-58-22.jpg",
        description: "Un sac chic et pratique pour vos sorties quotidiennes.",
        details: ["Couleur : Beige", "Matière : Similicuir", "Fermeture zippée", "Très léger"]
      },
      {
        id: 2,
        name: "Montre Classique",
        price: 18,
        category: "Accessoires",
        image: "images/photo_2_2026-03-23_13-58-22.jpg",
        description: "Une montre simple et élégante, parfaite pour un style raffiné.",
        details: ["Bracelet : Cuir", "Affichage analogique", "Style mixte", "Très confortable"]
      },
      {
        id: 3,
        name: "Chaussures Urban",
        price: 32,
        category: "Chaussures",
        image: "images/photo_3_2026-03-23_13-58-22.jpg",
        description: "Des chaussures modernes pour un look décontracté et tendance.",
        details: ["Tailles : 39 à 45", "Semelle résistante", "Couleur : Blanc/Rouge", "Usage quotidien"]
      },
      {
        id: 4,
        name: "Casque Bluetooth",
        price: 40,
        category: "Électronique",
        image: "images/photo_4_2026-03-23_13-58-22.jpg",
        description: "Profitez de votre musique avec un son clair et un grand confort.",
        details: ["Connexion sans fil", "Bonne autonomie", "Micro intégré", "Son immersif"]
      },
      {
        id: 5,
        name: "Robe Fleurie",
        price: 22,
        category: "Vêtements",
        image: "images/photo_5_2026-03-23_13-58-22.jpg",
        description: "Une robe légère et élégante idéale pour les journées ensoleillées.",
        details: ["Tissu doux", "Style féminin", "Plusieurs tailles", "Confortable"]
      },
      {
        id: 6,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_6_2026-03-23_13-58-22.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
      {
        id: 7,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_7_2026-03-23_13-58-22.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 8,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-06-44.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 9,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-15-37.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 10,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-15-54.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 11,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-03.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 12,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-08.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 13,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-12.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 14,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-17.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 15,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-21.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 16,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-28.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 17,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-32.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 18,
        name: "Lunettes Soleil",
        price: 18,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-37.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 19,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-43.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 20,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-47.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 21,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-52.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 22,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-16-56.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      },
        {
        id: 23,
        name: "Lunettes Soleil",
        price: 15,
        category: "Accessoires",
        image: "images/photo_2026-03-23_14-17-02.jpg",
        description: "Des lunettes stylées pour compléter parfaitement votre tenue.",
        details: ["Protection UV", "Monture légère", "Design moderne", "Unisexe"]
      }
    ];

    const productsGrid = document.getElementById("productsGrid");
    const searchInput = document.getElementById("searchInput");

    const productModal = document.getElementById("productModal");
    const closeModal = document.getElementById("closeModal");

    const modalImage = document.getElementById("modalImage");
    const modalCategory = document.getElementById("modalCategory");
    const modalName = document.getElementById("modalName");
    const modalPrice = document.getElementById("modalPrice");
    const modalDescription = document.getElementById("modalDescription");
    const modalDetails = document.getElementById("modalDetails");
    const whatsappOrderBtn = document.getElementById("whatsappOrderBtn");

    function formatPrice(price) {
      return "$" + price;
    }

    function renderProducts(items) {
      productsGrid.innerHTML = "";

      if (items.length === 0) {
        productsGrid.innerHTML = `
          <div class="col-span-full">
            <div class="glass rounded-3xl p-10 text-center text-slate-600">
              Aucun article trouvé.
            </div>
          </div>
        `;
        return;
      }

      items.forEach(product => {
        const card = document.createElement("div");
        card.className = "glass rounded-[2rem] overflow-hidden p-4 hover:-translate-y-1 transition duration-300";

        card.innerHTML = `
          <div class="overflow-hidden rounded-3xl">
            <img src="${product.image}" alt="${product.name}" class="w-full h-60 object-cover">
          </div>

          <div class="pt-5">
            <div class="flex items-center justify-between gap-3">
              <span class="text-xs font-medium px-3 py-1 rounded-full bg-white/50 text-sky-700">
                ${product.category}
              </span>
              <span class="font-bold text-sky-700">${formatPrice(product.price)}</span>
            </div>

            <h3 class="text-xl font-semibold mt-4">${product.name}</h3>
            <p class="text-slate-600 mt-2 line-clamp-2">
              ${product.description}
            </p>

            <div class="mt-5 flex gap-3">
              <button
                class="view-details flex-1 rounded-2xl bg-white/60 hover:bg-white px-4 py-3 font-medium text-slate-700 transition"
                data-id="${product.id}"
              >
                Voir détails
              </button>

              <a
                href="${buildWhatsAppLink(product)}"
                target="_blank"
                class="flex-1 text-center rounded-2xl bg-green-500 hover:bg-green-600 px-4 py-3 font-medium text-white transition"
              >
                Commander
              </a>
            </div>
          </div>
        `;

        productsGrid.appendChild(card);
      });

      document.querySelectorAll(".view-details").forEach(button => {
        button.addEventListener("click", () => {
          const productId = Number(button.dataset.id);
          const product = products.find(p => p.id === productId);
          openModal(product);
        });
      });
    }

    function buildWhatsAppLink(product) {
      const message = `Bonjour, je souhaite commander cet article : ${product.name} - ${formatPrice(product.price)}`;
      return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    }

    function openModal(product) {
      modalImage.src = product.image;
      modalImage.alt = product.name;
      modalCategory.textContent = product.category;
      modalName.textContent = product.name;
      modalPrice.textContent = formatPrice(product.price);
      modalDescription.textContent = product.description;

      modalDetails.innerHTML = "";
      product.details.forEach(detail => {
        const li = document.createElement("li");
        li.className = "rounded-xl bg-white/40 px-4 py-3";
        li.textContent = detail;
        modalDetails.appendChild(li);
      });

      whatsappOrderBtn.href = buildWhatsAppLink(product);

      productModal.classList.remove("hidden");
      productModal.classList.add("flex");
    }

    function closeModalFn() {
      productModal.classList.add("hidden");
      productModal.classList.remove("flex");
    }

    closeModal.addEventListener("click", closeModalFn);

    productModal.addEventListener("click", (e) => {
      if (e.target === productModal) {
        closeModalFn();
      }
    });

    searchInput.addEventListener("input", (e) => {
      const value = e.target.value.toLowerCase().trim();

      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value) ||
        product.category.toLowerCase().includes(value) ||
        product.description.toLowerCase().includes(value)
      );

      renderProducts(filtered);
    });

    renderProducts(products);