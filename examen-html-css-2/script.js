// Botón CTA
const ctaBtn = document.getElementById("ctaBtn");


ctaBtn.addEventListener("click", () => {
alert("Gracias por tu interés 😄");
});


// Formulario
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");


form.addEventListener("submit", (e) => {
e.preventDefault();


msg.textContent = "Formulario enviado correctamente ✅";
msg.style.color = "green";


form.reset();
});