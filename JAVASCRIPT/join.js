const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = form.fullName.value;
    const email = form.email.value;

    alert(
        "Inscription réussie !\n\n" +
        "Nom : " + name + "\n" +
        "Email : " + email + "\n\n" +
        "Bienvenue chez Great Debaters 🎤"
    );

    form.reset();
    document.getElementById("photoPreview").style.display = "none";
});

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