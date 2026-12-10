
// Mengambil elemen form
const profileForm = document.getElementById("profileForm");

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileBio = document.getElementById("profileBio");

// Mengambil data profil dari LocalStorage
const savedProfile = JSON.parse(
    localStorage.getItem("myClosetProfile")
);

// Menampilkan data profil yang sudah tersimpan
if (savedProfile) {
    profileName.value = savedProfile.name;
    profileEmail.value = savedProfile.email;
    profileBio.value = savedProfile.bio;
}

// Menyimpan data profil
profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const profileData = {
        name: profileName.value.trim(),
        email: profileEmail.value.trim(),
        bio: profileBio.value.trim()
    };

    if (profileData.name === "" || profileData.email === "") {
        alert("Please fill in your name and email!");
        return;
    }

    localStorage.setItem(
        "myClosetProfile",
        JSON.stringify(profileData)
    );

    alert("Profile successfully saved!");
});
