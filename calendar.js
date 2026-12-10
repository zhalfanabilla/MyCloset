
let savedOutfits = JSON.parse(localStorage.getItem("myClosetOutfits")) || [];
let calendarSchedules = JSON.parse(localStorage.getItem("myClosetCalendar")) || [];

const calendarDate = document.getElementById("calendarDate");
const calendarOutfit = document.getElementById("calendarOutfit");
const saveCalendarBtn = document.getElementById("saveCalendarBtn");
const calendarContainer = document.getElementById("calendarContainer");

// Menampilkan pilihan outfit
function displayOutfitOptions() {
    calendarOutfit.innerHTML = '<option value="">Select an outfit</option>';

    savedOutfits.forEach(function (outfit) {
        const option = document.createElement("option");
        option.value = outfit.id;
        option.textContent = outfit.name;
        calendarOutfit.appendChild(option);
    });
}

// Menyimpan jadwal outfit
saveCalendarBtn.addEventListener("click", function () {
    const date = calendarDate.value;
    const outfitId = Number(calendarOutfit.value);

    if (date === "" || calendarOutfit.value === "") {
        alert("Please choose a date and outfit!");
        return;
    }

    const selectedOutfit = savedOutfits.find(function (outfit) {
        return outfit.id === outfitId;
    });

    if (!selectedOutfit) {
        alert("Outfit not found!");
        return;
    }

    const newSchedule = {
        id: Date.now(),
        date: date,
        outfitId: outfitId,
        outfitName: selectedOutfit.name
    };

    calendarSchedules.push(newSchedule);

    localStorage.setItem(
        "myClosetCalendar",
        JSON.stringify(calendarSchedules)
    );

    calendarDate.value = "";
    calendarOutfit.value = "";

    displaySchedules();

    alert("Your outfit schedule has been saved!");
});

// Menampilkan jadwal yang tersimpan
function displaySchedules() {
    calendarContainer.innerHTML = "";

    if (calendarSchedules.length === 0) {
        calendarContainer.textContent = "Your style schedule will appear here.";
        return;
    }

    calendarSchedules.sort(function (a, b) {
        return a.date.localeCompare(b.date);
    });

    calendarSchedules.forEach(function (schedule) {
        const card = document.createElement("div");
        card.className = "saved-outfit-card";

        const title = document.createElement("h3");
        title.textContent = schedule.outfitName;

        const dateText = document.createElement("p");
        dateText.textContent = "Date: " + schedule.date;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Schedule";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function () {
            deleteSchedule(schedule.id);
        });

        card.appendChild(title);
        card.appendChild(dateText);
        card.appendChild(deleteBtn);

        calendarContainer.appendChild(card);
    });
}

// Menghapus jadwal
function deleteSchedule(id) {
    if (confirm("Are you sure you want to delete this schedule?")) {
        calendarSchedules = calendarSchedules.filter(function (schedule) {
            return schedule.id !== id;
        });

        localStorage.setItem(
            "myClosetCalendar",
            JSON.stringify(calendarSchedules)
        );

        displaySchedules();
    }
}

displayOutfitOptions();
displaySchedules();
