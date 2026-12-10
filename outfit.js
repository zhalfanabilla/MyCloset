// Mengambil data pakaian dari My Wardrobe
let clothingItems = JSON.parse(
    localStorage.getItem("myClosetItems")
) || [];

// Mengambil data outfit yang sudah disimpan
let savedOutfits = JSON.parse(
    localStorage.getItem("myClosetOutfits")
) || [];

let favoriteOutfits = JSON.parse(
    localStorage.getItem("myClosetFavorites")
) || [];

// Mengambil elemen HTML
const outfitSelection = document.getElementById("outfitSelection");
const outfitName = document.getElementById("outfitName");
const saveOutfitBtn = document.getElementById("saveOutfitBtn");
const outfitContainer = document.getElementById("outfitContainer");

// Menampilkan pakaian yang tersedia
function displayClothingOptions() {
    outfitSelection.innerHTML = "";

    if (clothingItems.length === 0) {
        outfitSelection.innerHTML =
            "<p>Belum ada pakaian. Tambahkan pakaian di My Wardrobe terlebih dahulu.</p>";
        return;
    }

    clothingItems.forEach(function (item) {
        const label = document.createElement("label");
        label.className = "outfit-item-option";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = item.id;
        checkbox.className = "outfit-checkbox";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = "Clothing";

        const name = document.createElement("span");
        name.textContent = item.name;

        const category = document.createElement("small");
        category.textContent = item.category;

        label.appendChild(checkbox);
        label.appendChild(image);
        label.appendChild(name);
        label.appendChild(category);

        outfitSelection.appendChild(label);
    });
}

// Menyimpan outfit
saveOutfitBtn.addEventListener("click", function () {
    const name = outfitName.value.trim();

    const selectedItems = document.querySelectorAll(
        ".outfit-checkbox:checked"
    );

    if (name === "") {
        alert("Please enter your outfit name!");
        return;
    }

    if (selectedItems.length === 0) {
        alert("Please select at least one clothing item!");
        return;
    }

    const selectedIds = Array.from(selectedItems).map(function (checkbox) {
        return Number(checkbox.value);
    });

    const newOutfit = {
        id: Date.now(),
        name: name,
        items: selectedIds
    };

    savedOutfits.push(newOutfit);

    localStorage.setItem(
        "myClosetOutfits",
        JSON.stringify(savedOutfits)
    );

    outfitName.value = "";

    displayClothingOptions();
    displaySavedOutfits();

    alert("Your outfit has been saved!");
});

// Menampilkan outfit yang sudah disimpan
function displaySavedOutfits() {
    outfitContainer.innerHTML = "";

    if (savedOutfits.length === 0) {
        outfitContainer.textContent =
            "Your outfit collection will appear here.";
        return;
    }

    savedOutfits.forEach(function (outfit) {
        const card = document.createElement("div");
        card.className = "saved-outfit-card";

        const title = document.createElement("h3");
        title.textContent = outfit.name;
        card.appendChild(title);

        // Tombol untuk menambahkan outfit ke Favorites
        const favoriteBtn = document.createElement("button");

        favoriteBtn.className = "favorite-btn";

        favoriteBtn.textContent = favoriteOutfits.includes(outfit.id)
            ? "♥ Remove from Favorites"
            : "♡ Add to Favorites";

        favoriteBtn.addEventListener("click", function () {
            if (favoriteOutfits.includes(outfit.id)) {
                favoriteOutfits = favoriteOutfits.filter(function (id) {
                    return id !== outfit.id;
                });
            } else {
            favoriteOutfits.push(outfit.id);
            }

            localStorage.setItem(
             "myClosetFavorites",
            JSON.stringify(favoriteOutfits)
        );

            displaySavedOutfits();
        });

        card.appendChild(favoriteBtn);

        const images = document.createElement("div");
        images.className = "saved-outfit-images";

        outfit.items.forEach(function (itemId) {
            const item = clothingItems.find(function (clothing) {
                return clothing.id === itemId;
            });

            if (item) {
                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.name;
                images.appendChild(image);
            }
        });

        card.appendChild(images);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Outfit";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function () {
            deleteOutfit(outfit.id);
        });

        card.appendChild(deleteBtn);
        outfitContainer.appendChild(card);
    });
}

// Menghapus outfit
function deleteOutfit(id) {
    if (confirm("Are you sure you want to delete this outfit?")) {
        savedOutfits = savedOutfits.filter(function (outfit) {
            return outfit.id !== id;
        });

        localStorage.setItem(
            "myClosetOutfits",
            JSON.stringify(savedOutfits)
        );

        displaySavedOutfits();
    }
}

// Menjalankan fungsi saat halaman dibuka
displayClothingOptions();
displaySavedOutfits();