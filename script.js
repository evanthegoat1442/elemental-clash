
const ELEMENTS = [
    { id: "E001", name: "Plant", category: "Primary" },
    { id: "E002", name: "Ice", category: "Primary" },
    { id: "E003", name: "Fire", category: "Primary" },
    { id: "E004", name: "Water", category: "Primary" },
    { id: "E005", name: "Storm", category: "Primary" },

    { id: "E006", name: "Wind", category: "Secondary" },
    { id: "E007", name: "Mech", category: "Secondary" },
    { id: "E008", name: "Time", category: "Secondary" },
    { id: "E009", name: "Light", category: "Secondary" },
    { id: "E010", name: "Shadow", category: "Secondary" },

    { id: "E011", name: "Crystal", category: "Advanced" },
    { id: "E012", name: "Venom", category: "Advanced" },
    { id: "E013", name: "Technology", category: "Advanced" },
    { id: "E014", name: "Bone", category: "Advanced" },
    { id: "E015", name: "Space", category: "Advanced" },

    { id: "E016", name: "Supersonic", category: "Special" }
];

const STORAGE_KEY = "elementalClashElements";

let attacks = [];
let selectedElement = "All";
let searchQuery = "";

const elementGrid = document.getElementById("elementGrid");
const playButton = document.getElementById("playButton");

function getUnlockedElements() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (Array.isArray(saved)) {
            return saved;
        }
    } catch (error) {
        console.warn("Could not load saved elements:", error);
    }

    return ELEMENTS
        .filter(element => element.category === "Primary")
        .map(element => element.id);
}

let unlockedElements = getUnlockedElements();

function saveUnlockedElements() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(unlockedElements)
    );
}

function displayElements() {
    if (!elementGrid) return;

    elementGrid.replaceChildren();

    ELEMENTS.forEach(element => {
        const unlocked = unlockedElements.includes(element.id);

        const card = document.createElement("div");
        card.className = "element-card";

        const name = document.createElement("h3");
        name.textContent = element.name;

        const category = document.createElement("p");
        category.textContent = element.category;

        const status = document.createElement("p");
        status.textContent = unlocked ? "UNLOCKED" : "LOCKED";
        status.className = unlocked ? "unlocked" : "locked";

        card.append(name, category, status);

        if (!unlocked) {
            const button = document.createElement("button");
            button.textContent = "Unlock (Test)";
            button.addEventListener("click", () => {
                unlockElement(element.id);
            });

            card.appendChild(button);
        }

        elementGrid.appendChild(card);
    });
}

function unlockElement(id) {
    if (unlockedElements.includes(id)) return;

    unlockedElements.push(id);
    saveUnlockedElements();
    displayElements();
    displayAttacks();
}

// ------------------------------
// ATTACK DATABASE
// ------------------------------

async function loadAttacks() {
    const status = document.getElementById("attackStatus");

    try {
        if (status) {
            status.textContent = "Loading attack database...";
        }

        const response = await fetch("data/attacks.json");

        if (!response.ok) {
            throw new Error(
                `Could not load attacks.json (${response.status})`
            );
        }

        const database = await response.json();

        if (!Array.isArray(database.attacks)) {
            throw new Error("The attack database has no attacks array.");
        }

        attacks = database.attacks;

        if (status) {
            status.textContent =
                `Loaded ${attacks.length} attacks successfully!`;
        }

        displayAttacks();
    } catch (error) {
        console.error("Attack database error:", error);

        if (status) {
            status.textContent =
                "Could not load attacks. Check that data/attacks.json exists.";
        }
    }
}

// ------------------------------
// ATTACK COLLECTION
// ------------------------------

function createAttackSection() {
    if (document.getElementById("attackCollection")) return;

    const section = document.createElement("section");
    section.id = "attackCollection";
    section.className = "attack-section";

    const heading = document.createElement("h2");
    heading.textContent = "ATTACK COLLECTION";

    const description = document.createElement("p");
    description.textContent =
        "Explore attacks, discover their powers, and master every element.";

    const status = document.createElement("p");
    status.id = "attackStatus";
    status.textContent = "Preparing attack database...";

    const controls = document.createElement("div");
    controls.className = "attack-controls";

    const search = document.createElement("input");
    search.type = "search";
    search.id = "attackSearch";
    search.placeholder = "Search attacks by name or ID...";
    search.setAttribute("aria-label", "Search attacks");

    search.addEventListener("input", event => {
        searchQuery = event.target.value.toLowerCase().trim();
        displayAttacks();
    });

    const filter = document.createElement("select");
    filter.id = "elementFilter";
    filter.setAttribute("aria-label", "Filter attacks by element");

    const allOption = document.createElement("option");
    allOption.value = "All";
    allOption.textContent = "All Elements";
    filter.appendChild(allOption);

    ELEMENTS.forEach(element => {
        const option = document.createElement("option");
        option.value = element.name;
        option.textContent = element.name;
        filter.appendChild(option);
    });

    filter.addEventListener("change", event => {
        selectedElement = event.target.value;
        displayAttacks();
    });

    controls.append(search, filter);

    const results = document.createElement("div");
    results.id = "attackGrid";
    results.className = "attack-grid";

    section.append(heading, description, status, controls, results);

    const battlesSection = document.getElementById("battles");

    if (battlesSection) {
        battlesSection.before(section);
    } else {
        document.querySelector("main")?.appendChild(section);
    }
}

function displayAttacks() {
    const attackGrid = document.getElementById("attackGrid");

    if (!attackGrid) return;

    attackGrid.replaceChildren();

    const filteredAttacks = attacks.filter(attack => {
        const matchesElement =
            selectedElement === "All" ||
            attack.element === selectedElement;

        const matchesSearch =
            attack.name.toLowerCase().includes(searchQuery) ||
            attack.id.toLowerCase().includes(searchQuery);

        return matchesElement && matchesSearch;
    });

    const count = document.createElement("p");
    count.className = "attack-count";
    count.textContent =
        `Showing ${filteredAttacks.length} of ${attacks.length} attacks`;

    attackGrid.appendChild(count);

    if (filteredAttacks.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "No attacks found.";
        attackGrid.appendChild(empty);
        return;
    }

    filteredAttacks.forEach(attack => {
        const card = document.createElement("div");
        card.className = "attack-card";

        const name = document.createElement("h3");
        name.textContent = attack.name;

        const id = document.createElement("p");
        id.textContent = `ID: ${attack.id}`;

        const element = document.createElement("p");
        element.textContent = `Element: ${attack.element}`;

        const damage = document.createElement("p");
        damage.textContent = `Damage: ${attack.damage}`;

        const type = document.createElement("p");
        type.textContent = `Type: ${attack.type}`;

        const rarity = document.createElement("p");
        rarity.textContent = `Rarity: ${attack.rarity}`;

        card.append(name, id, element, damage, type, rarity);
        attackGrid.appendChild(card);
    });
}

// ------------------------------
// PLAY BUTTON
// ------------------------------

if (playButton) {
    playButton.addEventListener("click", () => {
        document.getElementById("elements")?.scrollIntoView({
            behavior: "smooth"
        });
    });
}

// ------------------------------
// START GAME
// ------------------------------

displayElements();
createAttackSection();
loadAttacks();
