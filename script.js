
// Variabel untuk menyimpan ID pakaian yang sedang diedit
let editingItemId = null;

// Mengambil elemen HTML
const addItemBtn = document.getElementById("addItemBtn");
const addItemForm = document.getElementById("addItemForm");
const cancelItemBtn = document.getElementById("cancelItemBtn");
const clothingForm = document.getElementById("clothingForm");
const wardrobeContainer = document.getElementById("wardrobeContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const itemImage = document.getElementById("itemImage");
const currentImagePreview = document.getElementById("currentImagePreview");
const previewImage = document.getElementById("previewImage");

// Mengambil data pakaian dari LocalStorage
let clothingItems = JSON.parse(
    localStorage.getItem("myClosetItems")
) || [];

// Mengatur tombol form
function setFormButton(text) {
    document.querySelector(
        "#clothingForm button[type='submit']"
    ).textContent = text;
}

// Menyembunyikan preview foto
function hideImagePreview() {
    currentImagePreview.hidden = true;
    previewImage.src = "";
}

// Menampilkan form tambah pakaian
addItemBtn.addEventListener("click", function () {
    editingItemId = null;
    clothingForm.reset();
    hideImagePreview();

    setFormButton("Save Item");
    addItemForm.hidden = false;
});

// Membatalkan pengisian form
cancelItemBtn.addEventListener("click", function () {
    addItemForm.hidden = true;
    clothingForm.reset();

    editingItemId = null;
    hideImagePreview();
    setFormButton("Save Item");
});

// Menyimpan dan memperbarui pakaian
clothingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const itemName = document.getElementById("itemName").value.trim();
    const itemCategory = document.getElementById("itemCategory").value;
    const selectedImage = itemImage.files[0];

    if (itemName === "") {
        alert("Please enter clothing name!");
        return;
    }

    // Proses edit pakaian
    if (editingItemId !== null) {
        const item = clothingItems.find(function (clothing) {
            return clothing.id === editingItemId;
        });

        if (!item) return;

        item.name = itemName;
        item.category = itemCategory;

        // Mengganti foto hanya jika memilih foto baru
        if (selectedImage) {
            const reader = new FileReader();

            reader.onload = function () {
                item.image = reader.result;
                finishEditing();
            };

            reader.readAsDataURL(selectedImage);
        } else {
            // Mempertahankan foto lama
            finishEditing();
        }

    } else {
        // Proses tambah pakaian baru
        if (!selectedImage) {
            alert("Please select a clothing photo!");
            return;
        }

        const reader = new FileReader();

        reader.onload = function () {
            const newItem = {
                id: Date.now(),
                name: itemName,
                category: itemCategory,
                image: reader.result
            };

            clothingItems.push(newItem);

            localStorage.setItem(
                "myClosetItems",
                JSON.stringify(clothingItems)
            );

            clothingForm.reset();
            addItemForm.hidden = true;
            hideImagePreview();

            displayClothes();

            alert("Clothing item successfully saved!");
        };

        reader.readAsDataURL(selectedImage);
    }
});

// Menyelesaikan proses edit
function finishEditing() {
    localStorage.setItem(
        "myClosetItems",
        JSON.stringify(clothingItems)
    );

    clothingForm.reset();
    addItemForm.hidden = true;

    editingItemId = null;
    hideImagePreview();
    setFormButton("Save Item");

    displayClothes();

    alert("Clothing item successfully updated!");
}

// Mencegah teks input dibaca sebagai HTML
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

// Menampilkan koleksi pakaian
function displayClothes() {
    wardrobeContainer.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredItems = clothingItems.filter(function (item) {
        const matchesName = item.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    if (filteredItems.length === 0) {
        wardrobeContainer.innerHTML =
            "<p>No clothing items found.</p>";
        return;
    }

    filteredItems.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "clothing-card";

        card.innerHTML = `
            <img src="${item.image}" alt="Clothing">
            <div class="clothing-info">
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(item.category)}</p>

                <button class="edit-btn" onclick="editClothing(${item.id})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteClothing(${item.id})">
                    Delete
                </button>
            </div>
        `;

        wardrobeContainer.appendChild(card);
    });
}

// Mengedit pakaian
function editClothing(id) {
    const item = clothingItems.find(function (clothing) {
        return clothing.id === id;
    });

    if (!item) return;

    document.getElementById("itemName").value = item.name;
    document.getElementById("itemCategory").value = item.category;

    itemImage.value = "";

    // Menampilkan foto lama
    previewImage.src = item.image;
    currentImagePreview.hidden = false;

    addItemForm.hidden = false;
    setFormButton("Update Item");

    editingItemId = id;
}

// Menghapus pakaian
function deleteClothing(id) {
    if (confirm("Are you sure you want to delete this item?")) {
        clothingItems = clothingItems.filter(function (item) {
            return item.id !== id;
        });

        localStorage.setItem(
            "myClosetItems",
            JSON.stringify(clothingItems)
        );

        displayClothes();
    }
}

// Menampilkan data saat halaman dibuka
displayClothes();

// Menjalankan fitur pencarian
searchInput.addEventListener("input", displayClothes);

// Menjalankan fitur filter kategori
categoryFilter.addEventListener("change", displayClothes);
