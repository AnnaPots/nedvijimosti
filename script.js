// POPUP

const popup = document.getElementById("popupForm")
const openButtons = document.querySelectorAll(".open-popup")
const closeButton = document.querySelector(".close-popup")

openButtons.forEach(button => {
button.addEventListener("click", () => {
popup.style.display = "flex"
})
})

closeButton.addEventListener("click", () => {
popup.style.display = "none"
})

window.addEventListener("click", (e) => {
if (e.target === popup) {
popup.style.display = "none"
}
})



// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault()

const target = document.querySelector(this.getAttribute("href"))

target.scrollIntoView({
behavior: "smooth"
})

})

})



// SCROLL TO TOP BUTTON

const scrollTopBtn = document.getElementById("scrollTop")

window.addEventListener("scroll", () => {

if (window.scrollY > 400) {

scrollTopBtn.style.display = "block"

} else {

scrollTopBtn.style.display = "none"

}

})

scrollTopBtn.addEventListener("click", () => {

window.scrollTo({
top: 0,
behavior: "smooth"
})

})



// SCROLL ANIMATION

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("show")

}

})

})

const hiddenElements = document.querySelectorAll(
".service-card, .advantage, .step, .stat"
)

hiddenElements.forEach(el => {

el.classList.add("hidden")
observer.observe(el)

})
