const baseUrl = "http://localhost:8089/projet_personne/api/persons";
let currentEditId = null;

// Charger toutes les personnes au démarrage
window.onload = getPersons;

// --- Affichage de toutes les personnes ---
function getPersons() {
    fetch(baseUrl)
        .then(res => res.json())
        .then(data => renderTable(data));
}

// --- Affichage de la table ---
function renderTable(data) {
    const tbody = document.querySelector("#personTable tbody");
    tbody.innerHTML = "";
    data.forEach(person => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${person.id}</td>
            <td>${person.name}</td>
            <td>${person.email}</td>
            <td>
                <button onclick="confirmDelete(${person.id})">Supprimer</button>
                <button onclick="openEditModal(${person.id}, '${person.name}', '${person.email}')">Modifier</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// --- Ajouter personne ---
function addPerson() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name) { showToast("Le nom est obligatoire !", "warning"); return; }
    if (!email || !validateEmail(email)) { showToast("Email invalide !", "error"); return; }

    fetch(baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
    })
    .then(() => {
        getPersons();
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        showToast("Personne ajoutée !", "success");
    });
}

// --- Validation email ---
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// --- Supprimer avec confirmation ---
function confirmDelete(id) {
    if (confirm("Voulez-vous vraiment supprimer cette personne ?")) {
        fetch(`${baseUrl}/${id}`, { method: "DELETE" })
            .then(() => {
                getPersons();
                showToast("Personne supprimée !", "success");
            });
    }
}

// --- Ouvrir modal modification ---
function openEditModal(id, name, email) {
    currentEditId = id;
    document.getElementById("editName").value = name;
    document.getElementById("editEmail").value = email;
    document.getElementById("editModal").style.display = "block";
}

// --- Fermer modal ---
function closeModal() {
    document.getElementById("editModal").style.display = "none";
    currentEditId = null;
}

// --- Enregistrer modification ---
function updatePerson() {
    const name = document.getElementById("editName").value.trim();
    const email = document.getElementById("editEmail").value.trim();

    if (!name) { showToast("Le nom est obligatoire !", "warning"); return; }
    if (!email || !validateEmail(email)) { showToast("Email invalide !", "error"); return; }

    fetch(`${baseUrl}/${currentEditId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
    })
    .then(() => {
        getPersons();
        closeModal();
        showToast("Personne modifiée !", "success");
    });
}

// --- Recherche ---
function searchPerson() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    if (!query) return getPersons();

    fetch(baseUrl)
        .then(res => res.json())
        .then(data => {
            const filtered = data.filter(p => 
                p.id.toString().includes(query) || p.name.toLowerCase().includes(query)
            );
            if (filtered.length === 0) { showToast("Aucune personne trouvée !", "warning"); }
            renderTable(filtered);
        });
}

// --- Toggle thème sombre/clair avec icône ---
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("themeBtn");

    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
        btn.textContent = "☀️"; // icône soleil
        showToast("Thème sombre activé", "info");
    } else {
        btn.textContent = "🌙"; // icône lune
        showToast("Thème clair activé", "info");
    }
}

// --- Toast notifications ---
function showToast(message, type="info") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.classList.add("toast");

    switch(type) {
        case "success": toast.style.backgroundColor = "#28a745"; break;
        case "error": toast.style.backgroundColor = "#dc3545"; break;
        case "warning": toast.style.backgroundColor = "#ffc107"; toast.style.color="#333"; break;
        default: toast.style.backgroundColor = "#333"; break;
    }

    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => toast.remove(), 3500);
}

// --- Fermer modal si clic en dehors ---
window.onclick = function(event) {
    const modal = document.getElementById("editModal");
    if (event.target === modal) closeModal();
};
