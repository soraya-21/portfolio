// I18n Logic
let currentLang = localStorage.getItem('lang') || 'fr';
let translations = {};

// Theme Logic
const themeBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
let currentTheme = localStorage.getItem('theme') || 'dark';
let particleColor = 'rgba(127, 184, 245, 0.35)';
let particleLineColor = '127, 184, 245';

// Thème « Marine » : particules discrètes, bleu ciel (sombre) / bleu roi (clair)
function updateParticleColor(theme) {
    if (theme === 'light') {
        particleColor = 'rgba(31, 79, 191, 0.22)';
        particleLineColor = '31, 79, 191';
    } else {
        particleColor = 'rgba(127, 184, 245, 0.35)';
        particleLineColor = '127, 184, 245';
    }
}

function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateParticleColor(theme);
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
    });
}

// Initialize theme
applyTheme(currentTheme);

const flags = {
    fr: "assets/flags/fr.png",
    en: "assets/flags/us.png",
    yo: "assets/flags/ng.png",
    zh: "assets/flags/cn.png",
    ja: "assets/flags/jp.png",
    ko: "assets/flags/kr.png"
};

const nativeLanguageNames = {
    fr: "Français",
    en: "English",
    yo: "Yorùbá",
    zh: "中文",
    ja: "日本語",
    ko: "한국어"
};

function updateLanguageSelector() {
    const customOptions = document.querySelector('.custom-options');
    const selectedFlag = document.getElementById('selected-flag');
    const selectedText = document.getElementById('selected-lang-text');
    
    if (!customOptions) return;

    if (selectedFlag) selectedFlag.src = flags[currentLang];
    if (selectedText) selectedText.textContent = nativeLanguageNames[currentLang] || currentLang;

    customOptions.innerHTML = '';
    Object.keys(nativeLanguageNames).forEach(langCode => {
        const option = document.createElement('div');
        option.classList.add('custom-option');
        if (langCode === currentLang) option.classList.add('selected');
        option.dataset.value = langCode;
        
        option.innerHTML = `
            <img src="${flags[langCode]}" alt="${langCode}" class="flag-icon">
            <span>${nativeLanguageNames[langCode]}</span>
        `;
        
        option.addEventListener('click', () => {
            if (langCode === currentLang) return;
            currentLang = langCode;
            localStorage.setItem('lang', currentLang);
            loadTranslations(currentLang);
            document.querySelector('.custom-select').classList.remove('open');
        });
        
        customOptions.appendChild(option);
    });
}


// Custom Dropdown Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const customSelectWrapper = document.querySelector('.custom-select');
    const customSelectTrigger = document.querySelector('.custom-select-trigger');

    if (customSelectTrigger && customSelectWrapper) {
        customSelectTrigger.addEventListener('click', () => {
            customSelectWrapper.classList.toggle('open');
        });
    }

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(section => {
        observer.observe(section);
    });

    // Close on click outside
    window.addEventListener('click', (e) => {
        if (customSelectWrapper && !customSelectWrapper.contains(e.target)) {
            customSelectWrapper.classList.remove('open');
        }
    });

    // Back-to-top button: appears once the visitor has scrolled down
    const backToTop = document.createElement('button');
    backToTop.type = 'button';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Retour en haut de page');
    backToTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(backToTop);

    const toggleBackToTop = () => {
        backToTop.classList.toggle('is-visible', window.scrollY > 500);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener('click', () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
});

async function loadTranslations(lang) {
    try {
        const response = await fetch(`./lang/${lang}.json`);
        translations = await response.json();
        updateText();
        updateProjects(); // Update projects when language changes
        updateLanguageSelector(); // Update language selector options
        
        // Dispatch event for other scripts (like side-quests.js)
        window.dispatchEvent(new CustomEvent('translationsLoaded', { 
            detail: { language: lang, translations: translations } 
        }));
    } catch (error) {
        console.error('Error loading translations:', error);
    }
}

function updateText() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = translations;
        
        for (const k of keys) {
            if (value) value = value[k];
        }
        
        if (value) {
            if (element.getAttribute('data-i18n-html') === 'true') {
                element.innerHTML = value;
            } else {

                if (value.includes('<br>') || value.includes('<strong>')) {
                     element.innerHTML = value;
                } else {
                     element.textContent = value;
                }
            }
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const keys = key.split('.');
        let value = translations;
        
        for (const k of keys) {
            if (value) value = value[k];
        }
        
        if (value) {
            element.placeholder = value;
        }
    });
}

const langSelect = document.getElementById('language-select');
if (langSelect) {
    langSelect.value = currentLang;
    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('lang', currentLang);
        loadTranslations(currentLang);
    });
}

// Initial load
loadTranslations(currentLang);

// Avatar aléatoire
const avatars = [
    "./assets/images/avatar_soraya_blue_1_portfolio.png",
    "./assets/images/avatar_soraya_blue_2_portfolio.png",
    "./assets/images/avatar_soraya_blue_portfolio.png",
    "./assets/images/avatar_soraya_portrait_1.png", // casque, code, café
    "./assets/images/avatar_soraya_portrait_2.png", // t-shirt bordeaux, tablette
    "./assets/images/avatar_soraya_portrait_3.png", // lecture au salon
    "./assets/images/avatar_soraya_portrait_4.png", // manette, ambiance violette
    "./assets/images/avatar_soraya_portrait_5.png", // blazer, bibliothèque
    "./assets/images/avatar_soraya_portrait_6.png", // lunettes de soleil, bougies
];
const imgAvatar = document.getElementById("profile-avatar");

// Function to set random avatar
function setRandomAvatar() {
    if (!imgAvatar) return;
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    imgAvatar.onload = () => imgAvatar.classList.add("loaded");
    imgAvatar.src = randomAvatar;
}
setRandomAvatar();

// CV Language Selector
const cvLanguageSelect = document.getElementById('cv-language-select');
const cvDownloadLink = document.getElementById('download-cv');
const cvIframe = document.getElementById('cv-iframe');

const cvFiles = {
    fr: './assets/files/CV-Soraya-Codo-Dev-IA-Backend.pdf',
    en: './assets/files/CV-Soraya-Codo-Dev-IA-Backend-EN.pdf'
};

let currentCvLang = localStorage.getItem('cvLang') || 'fr';

function updateCvFile() {
    const selectedCvFile = cvFiles[currentCvLang] || cvFiles.fr;

    if (cvDownloadLink) {
        cvDownloadLink.href = selectedCvFile;
    }

    if (cvIframe) {
        cvIframe.src = selectedCvFile;
    }

    if (cvLanguageSelect) {
        cvLanguageSelect.value = currentCvLang;
    }
}

if (cvLanguageSelect) {
    cvLanguageSelect.addEventListener('change', (e) => {
        currentCvLang = e.target.value;
        localStorage.setItem('cvLang', currentCvLang);
        updateCvFile();
    });
}

updateCvFile();

// Popup CV
const openCvBtn = document.getElementById('open-cv');
const closeCvBtn = document.getElementById('close-cv');
const cvPopup = document.getElementById('cv-popup');

if (openCvBtn && cvPopup) {
    openCvBtn.addEventListener('click', e => {
        e.preventDefault();
        cvPopup.classList.add('active');
    });
}

if (closeCvBtn && cvPopup) {
    closeCvBtn.addEventListener('click', () => {
        cvPopup.classList.remove('active');
    });
}

if (cvPopup) {
    cvPopup.addEventListener('click', e => {
        if (e.target === cvPopup) {
            cvPopup.classList.remove('active');
        }
    });
}

// Particules
const canvas = document.getElementById('particles');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; 
    canvas.height = window.innerHeight;
    
    let particles = []; 
    const num = 120;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.8;
            this.speedX = Math.random() * 0.6 - 0.3;
            this.speedY = Math.random() * 0.6 - 0.3;
        }
        update() {
            this.x += this.speedX; 
            this.y += this.speedY;
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = particleColor;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function initParticles() { 
        particles = []; 
        for (let i = 0; i < num; i++) particles.push(new Particle()); 
    }
    initParticles();
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${particleLineColor}, ${0.3 * (1 - distance/120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
    
    window.addEventListener('resize', () => { 
        canvas.width = window.innerWidth; 
        canvas.height = window.innerHeight; 
        initParticles(); 
    });
}

const container = document.getElementById('projects-container');
const modal = document.getElementById('project-modal');
const modalTitle = modal?.querySelector('.modal-title');
const modalDesc = modal?.querySelector('.modal-desc');
const modalTech = modal?.querySelector('.modal-tech');
const modalImages = modal?.querySelector('.modal-images');
const modalClose = modal?.querySelector('.close');

function updateProjects() {
    if (!container || !translations.projects || !translations.projects.list) return;
    
    container.innerHTML = ''; // Clear existing projects
    const projectsList = translations.projects.list;
    const clickDetailsText = translations.projects.click_details;
    const techLabel = translations.projects.tech_label;

    projectsList.forEach(proj => {
        const card = document.createElement('div');
        card.className = 'project-card';
                
        card.setAttribute('data-after', clickDetailsText);
        card.innerHTML = `<h4>${proj.title}</h4><p>${proj.short}</p>`;
        container.appendChild(card);

        card.onclick = () => {
            if (modalTitle) modalTitle.textContent = proj.title;
            if (modalDesc) modalDesc.textContent = proj.desc;
            if (modalTech) modalTech.textContent = techLabel + proj.tech;
            
            if (modalImages) {
                modalImages.innerHTML = ''; // Clear previous images
                if (proj.images && proj.images.length > 0) {
                    modalImages.style.display = "block";
                    proj.images.forEach(src => {
                        const img = document.createElement('img');
                        img.src = src;
                        img.alt = proj.title;
                        img.style.cssText = 'width:100%; border-radius:16px; margin:12px 0; transition:0.3s;';
                        img.onmouseover = () => img.style.transform = 'scale(1.03)';
                        img.onmouseout = () => img.style.transform = 'scale(1)';
                        modalImages.appendChild(img);
                    });
                } else {
                    modalImages.style.display = "none";
                }
            }
            
            modal.style.display = 'flex';
        };
    });
}

if (modalClose) {
    modalClose.onclick = () => {
        if (modal) modal.style.display = 'none';
    }
}

if (modal) {
    modal.onclick = e => { 
        if (e.target === modal) modal.style.display = 'none'; 
    };
}
