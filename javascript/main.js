document.getElementById("year").textContent = new Date().getFullYear();
function RevealScroll() {
        var reveals = document.querySelectorAll(".reveal");
        for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible){
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
}}

function toggleExtra(id, btn) {
    const el = document.getElementById(id);
    const visivel = el.style.display === "block";
    el.style.display = visivel ? "none" : "block";
    btn.textContent = visivel ? "Leia mais" : "Leia menos";
}
window.addEventListener("scroll", RevealScroll);
