document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("darkModeToggle");
    const icon = toggleBtn.querySelector("i");

    // Kullanıcı tercihini uygula
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        icon.classList.remove("bi-sun");
        icon.classList.add("bi-moon");
    } else {
        document.body.classList.add("light-mode");
        icon.classList.remove("bi-moon");
        icon.classList.add("bi-sun");
    }

    // Mod değiştir
    toggleBtn.addEventListener("click", function () {
        if (document.body.classList.contains("dark-mode")) {
            document.body.classList.remove("dark-mode");
            document.body.classList.add("light-mode");
            icon.classList.remove("bi-moon");
            icon.classList.add("bi-sun");
            localStorage.setItem("theme", "light");
        } else {
            document.body.classList.remove("light-mode");
            document.body.classList.add("dark-mode");
            icon.classList.remove("bi-sun");
            icon.classList.add("bi-moon");
            localStorage.setItem("theme", "dark");
        }
    });
});
