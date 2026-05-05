const form = document.getElementById("registrationForm");

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {
    // 1. On retire event.preventDefault(); pour laisser le formulaire s'envoyer
    
    const name = form.fullName.value;
    const email = form.email.value;

    alert(
        "Inscription réussie !\n\n" +
        "Nom : " + name + "\n" +
        "Email : " + email + "\n\n" +
        "Envoi des données au serveur en cours..."
    );

    // 2. On NE FAIT PAS form.reset() ici, sinon les données envoyées seront vides.
    // Le serveur s'occupera de changer de page.
});

// ... gardez le reste du code pour le professeur et la photo ...

 
// Professeur bloqué
const professorSelect = document.getElementById("professor");
const fixedProfessor = "Hassan-Farsi";

professorSelect.addEventListener("change", function () {
    alert("Sérieusement 😐 tu ne peux pas changer ce professeur.");
    professorSelect.value = fixedProfessor;
});

// Aperçu photo
const photoInput = document.getElementById("photo");
const photoPreview = document.getElementById("photoPreview");

photoInput.addEventListener("change", function () {
    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Veuillez télécharger un fichier image.");
        photoInput.value = "";
        photoPreview.style.display = "none";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
        photoPreview.src = e.target.result;
        photoPreview.style.display = "block";
    };

    reader.readAsDataURL(file);
});