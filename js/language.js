
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#language-toggle");

    if (!toggle) return;

    const savedLanguage = localStorage.getItem("ahya-language") || "ur";

    function setLanguage(language) {
        const isUrdu = language === "ur";

        document.documentElement.lang = language;
        document.documentElement.dir = isUrdu ? "rtl" : "ltr";

        document.querySelectorAll("[data-ur][data-en]").forEach(element => {
            element.textContent = isUrdu
                ? element.dataset.ur
                : element.dataset.en;
        });

        toggle.textContent = isUrdu ? "English" : "اردو";
        toggle.setAttribute(
            "aria-label",
            isUrdu ? "Switch to English" : "اردو میں دیکھیے"
        );

        localStorage.setItem("ahya-language", language);
    }

    toggle.addEventListener("click", () => {
        const currentLanguage = document.documentElement.lang;
        setLanguage(currentLanguage === "ur" ? "en" : "ur");
    });

    setLanguage(savedLanguage);
});
