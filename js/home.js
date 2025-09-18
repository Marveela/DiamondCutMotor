// HOMEPAGE
const hslides = document.querySelector('.h-slides');
const hprev = document.getElementById('h-prev');
const hnext = document.getElementById('h-next');
let indexH = 0;

function showSlideH(i) {
    indexH += i;
    if (indexH < 0) {
        indexH = hslides.children.length - 1;
    } else if (indexH >= hslides.children.length) {
        indexH = 0;
    }
    hslides.style.transform = `translateX(${-indexH * 100}%)`;
}

hprev.addEventListener('click', (f) => {
    f.preventDefault();
    showSlideH(-1);
});

hnext.addEventListener('click', (f) => {
    f.preventDefault();
    showSlideH(1);
});

document.getElementById('hamburger').onclick = function () {
    var navbar = document.getElementById('navbar');
    if (navbar.classList.contains('show')) {
        navbar.classList.remove('show');
    } else {
        navbar.classList.add('show');
    }
};
