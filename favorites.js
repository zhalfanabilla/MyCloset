
// Mengambil data pakaian dari My Wardrobe
let clothingItems = JSON.parse(
    localStorage.getItem("myClosetItems")
) || [];

// Mengambil data outfit
let savedOutfits = JSON.parse(
    localStorage.getItem("myClosetOutfits")
) || [];

// Mengambil daftar outfit favorit
let favoriteOutfits = JSON.parse(
    localStorage.getItem("myClosetFavorites")
) || [];

// Mengambil elemen HTML
const favoriteContainer = document.getElementById("favoriteContainer");

// Menampilkan outfit favorit
function displayFavorites() {
    favoriteContainer.innerHTML = "";

    const favorites = savedOutfits.filter(function (outfit) {
        return favoriteOutfits.includes(outfit.id);
    });

    if (favorites.length === 0) {
        favoriteContainer.textContent =
            "You haven't added any favorite outfits yet.";
        return;
    }

    favorites.forEach(function (outfit) {
        const card = document.createElement("div");
        card.className = "saved-outfit-card";

        const title = document.createElement("h3");
        title.textContent = outfit.name;
        card.appendChild(title);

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

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "♥ Remove Favorite";
        removeBtn.className = "delete-btn";

        removeBtn.addEventListener("click", function () {
            removeFavorite(outfit.id);
        });

        card.appendChild(removeBtn);
        favoriteContainer.appendChild(card);
    });
}

// Menghapus outfit dari daftar favorit
function removeFavorite(id) {
    favoriteOutfits = favoriteOutfits.filter(function (favoriteId) {
        return favoriteId !== id;
    });

    localStorage.setItem(
        "myClosetFavorites",
        JSON.stringify(favoriteOutfits)
    );

    displayFavorites();
}

// Menampilkan data saat halaman dibuka
displayFavorites();
