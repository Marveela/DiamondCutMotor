const slides = document.querySelector('.c-slides');
const prev = document.getElementById('c-prev');
const next = document.getElementById('c-next');
let index = 0;

function showSlide(i) {
    index += i;
    if (index < 0) {
        index = slides.children.length - 1;
    } else if (index >= slides.children.length) {
        index = 0;
    }
    slides.style.transform = `translateX(${-index * 100}%)`;
}

prev.addEventListener('click', (e) => {
    e.preventDefault();
    showSlide(-1);
});

next.addEventListener('click', (e) => {
    e.preventDefault();
    showSlide(1);
});

document.getElementById('hamburger').onclick = function () {
    var navbar = document.getElementById('navbar');
    if (navbar.classList.contains('show')) {
        navbar.classList.remove('show');
    } else {
        navbar.classList.add('show');
    }
};