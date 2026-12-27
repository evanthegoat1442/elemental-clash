
const elements = [
    // PRIMARY ELEMENTS
    { id: "E001", name: "Plant", category: "Primary", icon: "🌿", unlocked: true },
    { id: "E002", name: "Ice", category: "Primary", icon: "❄️", unlocked: true },
    { id: "E003", name: "Fire", category: "Primary", icon: "🔥", unlocked: true },
    { id: "E004", name: "Water", category: "Primary", icon: "💧", unlocked: true },
    { id: "E005", name: "Storm", category: "Primary", icon: "⚡", unlocked: true },

    // SECONDARY ELEMENTS
    { id: "E006", name: "Wind", category: "Secondary", icon: "🌪️", unlocked: false },
    { id: "E007", name: "Mech", category: "Secondary", icon: "⚙️", unlocked: false },
    { id: "E008", name: "Time", category: "Secondary", icon: "⏳", unlocked: false },
    { id: "E009", name: "Light", category: "Secondary", icon: "✨", unlocked: false },
    { id: "E010", name: "Shadow", category: "Secondary", icon: "🌑", unlocked: false },

    // ADVANCED ELEMENTS
    { id: "E011", name: "Crystal", category: "Advanced", icon: "💎", unlocked: false },
    { id: "E012", name: "Venom", category: "Advanced", icon: "☠️", unlocked: false },
    { id: "E013", name: "Technology", category: "Advanced", icon: "🖥️", unlocked: false },
    { id: "E014", name: "Bone", category: "Advanced", icon: "🦴", unlocked: false },
    { id: "E015", name: "Space", category: "Advanced", icon: "🌌", unlocked: false },

    // SPECIAL ELEMENT
    { id: "E016", name: "Supersonic", category: "Special", icon: "💫", unlocked: false }
];

// LOAD SAVED PROGRESS
const savedElements = JSON.parse(
    localStorage.getItem("elementalClashElements")
);

if (Array.isArray(savedElements)) {
    elements.forEach(element => {
        if (savedElements.includes(element.id)) {
            element.unlocked = true;
        }
    });
}

// DISPLAY ELEMENTS
function displayElements() {
    const grid = document.getElementById("elementGrid");

    grid.innerHTML = "";

    elements.forEach(element => {
        const card = document.createElement("div");

        card.className = "element-card";

        card.innerHTML = `
            <div style="font-size: 35px;">
                ${element.icon}
            </div>
            <h3>${element.name}</h3>
            <p>${element.category}</p>
            <p>${element.unlocked ? "UNLOCKED" : "LOCKED"}</p>
            <p>ID: ${element.id}</p>
        `;

        grid.appendChild(card);
    });
}

// UNLOCK AN ELEMENT
function unlockElement(id) {
    const element = elements.find(item => item.id === id);

    if (!element || element.unlocked) return;

    element.unlocked = true;

    saveProgress();
    displayElements();

    console.log(`${element.name} unlocked!`);
}

// SAVE PROGRESS
function saveProgress() {
    const unlocked = elements
        .filter(element => element.unlocked)
        .map(element => element.id);

    localStorage.setItem(
        "elementalClashElements",
        JSON.stringify(unlocked)
    );
}

// PLAY BUTTON
document.getElementById("playButton").addEventListener("click", () => {
    document.getElementById("elements").scrollIntoView({
        behavior: "smooth"
    });
});

// INITIALIZE GAME
displayElements();

console.log("ELEMENTAL CLASH LOADED!");
console.log(`${elements.length} elements registered.`);
