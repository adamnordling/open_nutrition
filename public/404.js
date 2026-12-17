const savedLang =
    localStorage.getItem('site_lang') || (navigator.languages?.some(l => l.startsWith('sv')) ? 'sv' : 'en');
document.documentElement.lang = savedLang;

let seconds = 6;
const cdEn = document.getElementById('countdown');
const cdSv = document.getElementById('countdown-sv');

const timer = setInterval(() => {
    seconds--;
    if (cdEn) cdEn.textContent = seconds;
    if (cdSv) cdSv.textContent = seconds;
    if (seconds <= 0) {
        clearInterval(timer);
        window.location.href = '/';
    }
}, 1000);
