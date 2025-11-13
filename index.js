var current = 0;
var slides = document.querySelectorAll('#slider img');
var dotsContainer = document.getElementById('dots');
var timer = null;
var fullscreen = false;

function createDots() {
    for (var i = 0; i < slides.length; i++) {
        var dot = document.createElement('span');
        dot.className = 'dot';
        dot.setAttribute('data-index', i);
        dot.onclick = function() {
            stopAuto();
            showSlide(parseInt(this.getAttribute('data-index')));
        };
        dotsContainer.appendChild(dot);
    }
}

function showSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    for (var i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
        dotsContainer.children[i].classList.remove('active');
    }

    slides[index].classList.add('active');
    dotsContainer.children[index].classList.add('active');
    current = index;
}

function nextSlide() { showSlide(current + 1); }
function prevSlide() { showSlide(current - 1); }
function firstSlide() { showSlide(0); }
function lastSlide() { showSlide(slides.length - 1); }

function startAuto() {
    stopAuto();
    timer = setInterval(function() {
        if (current < slides.length - 1) {
            nextSlide();
        } else {
            stopAuto();
        }
    }, 2000);
}

function stopAuto() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

function toggleFullscreen() {
    var slider = document.getElementById('slider');
    if (!fullscreen) {
        slider.classList.add('fullscreen');
        fullscreen = true;
    } else {
        slider.classList.remove('fullscreen');
        fullscreen = false;
    }
}

// кнопки
document.getElementById('next').onclick = function() { stopAuto(); nextSlide(); };
document.getElementById('prev').onclick = function() { stopAuto(); prevSlide(); };
document.getElementById('first').onclick = function() { stopAuto(); firstSlide(); };
document.getElementById('last').onclick = function() { stopAuto(); lastSlide(); };
document.getElementById('play').onclick = function() { if (timer) stopAuto(); else startAuto(); };
document.getElementById('fullscreen').onclick = function() { toggleFullscreen(); };

// инициализация
createDots();
showSlide(0);
