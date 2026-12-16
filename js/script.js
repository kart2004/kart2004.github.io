// Typewriter effect
const words = ["Machine Learning Engineer", "ML Researcher", "Software Engineer"];
let i = 0;
let timer;

function typingEffect() {
    const el = document.getElementById('typewriter');
    if (!el) return;
    let word = words[i].split("");
    var loopTyping = function() {
        if (word.length > 0) {
            el.innerHTML += word.shift();
        } else {
            deletingEffect();
            return false;
        }
        timer = setTimeout(loopTyping, 100);
    };
    loopTyping();
}

function deletingEffect() {
    const el = document.getElementById('typewriter');
    if (!el) return;
    let word = words[i].split("");
    var loopDeleting = function() {
        if (word.length > 0) {
            word.pop();
            el.innerHTML = word.join("");
        } else {
            if (words.length > (i + 1)) {
                i++;
            } else {
                i = 0;
            }
            typingEffect();
            return false;
        }
        timer = setTimeout(loopDeleting, 50);
    };
    setTimeout(loopDeleting, 2000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    if (window.scrollY > 50) {
        nav.classList.add('navbar-scrolled', 'py-2');
        nav.classList.remove('py-4');
    } else {
        nav.classList.remove('navbar-scrolled', 'py-2');
        nav.classList.add('py-4');
    }
});

// Mobile menu toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    });
}

// Research archive category filter (research.html)
function initResearchFilters() {
    const filterButtons = document.querySelectorAll('.research-filter-btn');
    const sections = document.querySelectorAll('[data-section]');
    if (!filterButtons.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');

            filterButtons.forEach(b => {
                b.classList.remove('bg-primary', 'text-white');
                b.classList.add('bg-gray-800/80', 'text-gray-300', 'border', 'border-gray-700');
            });
            button.classList.add('bg-primary', 'text-white');
            button.classList.remove('bg-gray-800/80', 'text-gray-300', 'border', 'border-gray-700');

            sections.forEach(sec => {
                const secType = sec.getAttribute('data-section');
                if (filter === 'all' || filter === secType) {
                    sec.classList.remove('hidden');
                } else {
                    sec.classList.add('hidden');
                }
            });
        });
    });
}

// Initialize scripts
document.addEventListener('DOMContentLoaded', () => {
    typingEffect();
    initResearchFilters();
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.add('py-4');
});
