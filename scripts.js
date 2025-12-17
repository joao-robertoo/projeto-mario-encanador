/* Javascript */
const form = document.querySelector(".form-fale-conosco")
const mascara = document.querySelector(".mascara-form")
const botaoFaleConosco = document.querySelector(".btn-fale-conosco")

function abrirFormulario() { 
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    mascara.style.visibility = "visible"
}

function fecharFormulario() {
  form.style.left = "-300px"
  form.style.transform = "translateX(0)"
  mascara.style.visibility = "hidden"
}
// Clique na máscara fecha o formulário
mascara.addEventListener("click", fecharFormulario)

// Impede o clique dentro do form de fechar
form.addEventListener("click", (event) => {
  event.stopPropagation()
})

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    fecharFormulario()
  }
})

botaoFaleConosco.addEventListener("click", (event) => {
  event.preventDefault() // impede o # de subir a página
  abrirFormulario()
})

// MENU MOBILE (imagem do Mario)
const mario = document.querySelector(".menu-mario")
const menu = document.querySelector(".menu-links")

mario.addEventListener("click", () => {
    menu.classList.toggle("ativo")
})
