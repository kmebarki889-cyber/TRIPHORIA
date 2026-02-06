/* ============================================
   TRIPHORIA - Travel Agency Website
   Complete JavaScript Functionality
   ============================================ */

/* ============================================
   TABLE OF CONTENTS
   ============================================
   1. Configuration & Constants
   2. DOM Elements
   3. Language Switching
   4. Header Scroll Effect
   5. Mobile Navigation
   6. Hero Slider
   7. Search Tabs
   8. Dynamic Children Age Fields
   9. Flight Type Toggle
   10. Date Pickers
   11. Form Validation
   12. WhatsApp Integration
   13. Google Sheets Integration
   14. eVisa Modal
   15. Smooth Scroll
   16. Animations on Scroll
   17. Initialize
   ============================================ */

/* ============================================
   1. CONFIGURATION & CONSTANTS
   ============================================ */
const CONFIG = {
    // WhatsApp Configuration
    whatsapp: {
        number: '213549182590',
        baseUrl: 'https://wa.me/'
    },
    
    // Google Sheets Configuration (Web App URL)
    googleSheets: {
        // Replace with your Google Apps Script Web App URL
        webAppUrl: 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL'
    },
    
    // Email Configuration
    email: 'KMEBARKI889@GMAIL.COM',
    
    // Agency Information
    agency: {
        name: 'TRIPHORIA',
        phone: '213549182590',
        address: '420 Rue Oued Kouba, Annaba, 23000, Algeria'
    },
    
    // Hero Slider Configuration
    heroSlider: {
        autoPlay: true,
        interval: 5000 // 5 seconds
    },
    
    // Languages
    languages: {
        fr: 'Français',
        ar: 'العربية'
    },
    
    // Children Age Configuration
    childrenAge: {
        hotel: { min: 2, max: 12 },
        flight: { min: 2, max: 11 },
        infant: { min: 0, max: 2 }
    }
};

// Translations for dynamic content
const TRANSLATIONS = {
    fr: {
        formSuccess: 'Votre demande a été envoyée avec succès!',
        formError: 'Une erreur s\'est produite. Veuillez réessayer.',
        required: 'Ce champ est obligatoire',
        invalidEmail: 'Veuillez entrer une adresse email valide',
        invalidPhone: 'Veuillez entrer un numéro de téléphone valide',
        selectDate: 'Veuillez sélectionner une date',
        childAge: 'Âge de l\'enfant',
        years: 'ans',
        sending: 'Envoi en cours...',
        
        // WhatsApp Messages
        hotelRequest: '🏨 *NOUVELLE DEMANDE HÔTEL*',
        flightRequest: '✈️ *NOUVELLE DEMANDE VOL*',
        visaRequest: '🛂 *NOUVELLE DEMANDE VISA*',
        omraRequest: '🕋 *NOUVELLE DEMANDE OMRA*',
        evisaRequest: '⚡ *NOUVELLE DEMANDE eVISA*',
        tripRequest: '🗺️ *NOUVELLE DEMANDE VOYAGE*',
        contactRequest: '📞 *NOUVEAU MESSAGE CONTACT*'
    },
    ar: {
        formSuccess: 'تم إرسال طلبك بنجاح!',
        formError: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
        required: 'هذا الحقل مطلوب',
        invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح',
        invalidPhone: 'يرجى إدخال رقم هاتف صحيح',
        selectDate: 'يرجى اختيار تاريخ',
        childAge: 'عمر الطفل',
        years: 'سنة',
        sending: 'جاري الإرسال...',
        
        // WhatsApp Messages
        hotelRequest: '🏨 *طلب حجز فندق جديد*',
        flightRequest: '✈️ *طلب حجز رحلة جديد*',
        visaRequest: '🛂 *طلب تأشيرة جديد*',
        omraRequest: '🕋 *طلب عمرة جديد*',
        evisaRequest: '⚡ *طلب تأشيرة إلكترونية جديد*',
        tripRequest: '🗺️ *طلب رحلة جديد*',
        contactRequest: '📞 *رسالة اتصال جديدة*'
    }
};

/* ============================================
   2. DOM ELEMENTS
   ============================================ */
const DOM = {
    // Header
    header: document.getElementById('header'),
    nav: document.getElementById('nav'),
    mobileToggle: document.getElementById('mobileToggle'),
    
    // Language
    langSwitcher: document.getElementById('langSwitcher'),
    langBtns: document.querySelectorAll('.lang-btn'),
    
    // Hero
    heroSlides: document.querySelectorAll('.hero-slide'),
    heroDots: document.querySelectorAll('.dot'),
    heroPrev: document.querySelector('.hero-prev'),
    heroNext: document.querySelector('.hero-next'),
    
    // Search
    searchTabs: document.querySelectorAll('.search-tab'),
    searchForms: document.querySelectorAll('.search-form'),
    
    // Forms
    hotelSearchForm: document.getElementById('hotelSearchForm'),
    flightSearchForm: document.getElementById('flightSearchForm'),
    visaSearchForm: document.getElementById('visaSearchForm'),
    omraSearchForm: document.getElementById('omraSearchForm'),
    evisaApplicationForm: document.getElementById('evisaApplicationForm'),
    
    // Children Fields
    hotelChildren: document.getElementById('hotelChildren'),
    hotelChildrenAges: document.getElementById('hotelChildrenAges'),
    flightChildren: document.getElementById('flightChildren'),
    flightChildrenAges: document.getElementById('flightChildrenAges'),
    
    // Flight Type
    tripType: document.getElementById('tripType'),
    returnDateGroup: document.getElementById('returnDateGroup'),
    
    // Modal
    visaModal: document.getElementById('visaModal'),
    modalFlag: document.getElementById('modalFlag'),
    modalTitle: document.getElementById('modalTitle'),
    visaCountry: document.getElementById('visaCountry')
};

/* ============================================
   3. LANGUAGE SWITCHING
   ============================================ */
let currentLang = localStorage.getItem('triphoria_lang') || 'fr';

function initLanguage() {
    setLanguage(currentLang);
    
    DOM.langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setLanguage(lang);
        });
    });
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('triphoria_lang', lang);
    
    // Update body class for RTL
    if (lang === 'ar') {
        document.body.classList.add('ar');
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.body.classList.remove('ar');
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'fr');
    }
    
    // Update active button
    DOM.langBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // Update all translatable elements
    updatePageLanguage(lang);
}

function updatePageLanguage(lang) {
    const elements = document.querySelectorAll('[data-fr][data-ar]');
    
    elements.forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            if (el.tagName === 'INPUT' && el.type !== 'submit') {
                el.placeholder = text;
            } else {
                el.textContent = text;
            }
        }
    });
}

function t(key) {
    return TRANSLATIONS[currentLang][key] || key;
}

/* ============================================
   4. HEADER SCROLL EFFECT
   ============================================ */
function initHeaderScroll() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            DOM.header.classList.add('scrolled');
        } else {
            DOM.header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/* ============================================
   5. MOBILE NAVIGATION
   ============================================ */
function initMobileNav() {
    DOM.mobileToggle.addEventListener('click', () => {
        DOM.mobileToggle.classList.toggle('active');
        DOM.nav.classList.toggle('active');
        document.body.style.overflow = DOM.nav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close nav when clicking on a link
    const navLinks = DOM.nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                DOM.mobileToggle.classList.remove('active');
                DOM.nav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close nav on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            DOM.mobileToggle.classList.remove('active');
            DOM.nav.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ============================================
   6. HERO SLIDER
   ============================================ */
let currentSlide = 0;
let slideInterval;

function initHeroSlider() {
    if (!DOM.heroSlides.length) return;
    
    // Navigation buttons
    if (DOM.heroPrev) {
        DOM.heroPrev.addEventListener('click', () => {
            prevSlide();
            resetInterval();
        });
    }
    
    if (DOM.heroNext) {
        DOM.heroNext.addEventListener('click', () => {
            nextSlide();
            resetInterval();
        });
    }
    
    // Dots navigation
    DOM.heroDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetInterval();
        });
    });
    
    // Auto play
    if (CONFIG.heroSlider.autoPlay) {
        startInterval();
    }
    
    // Pause on hover
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopInterval);
        heroSection.addEventListener('mouseleave', startInterval);
    }
}

function goToSlide(index) {
    DOM.heroSlides[currentSlide].classList.remove('active');
    DOM.heroDots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    if (currentSlide >= DOM.heroSlides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = DOM.heroSlides.length - 1;
    
    DOM.heroSlides[currentSlide].classList.add('active');
    DOM.heroDots[currentSlide].classList.add('active');
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

function startInterval() {
    slideInterval = setInterval(nextSlide, CONFIG.heroSlider.interval);
}

function stopInterval() {
    clearInterval(slideInterval);
}

function resetInterval() {
    stopInterval();
    startInterval();
}

/* ============================================
   7. SEARCH TABS
   ============================================ */
function initSearchTabs() {
    DOM.searchTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.tab + 'Form';
            
            // Update tabs
            DOM.searchTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update forms
            DOM.searchForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === targetId) {
                    form.classList.add('active');
                }
            });
        });
    });
}

/* ============================================
   8. DYNAMIC CHILDREN AGE FIELDS
   ============================================ */
function initChildrenAgeFields() {
    // Hotel children
    if (DOM.hotelChildren) {
        DOM.hotelChildren.addEventListener('change', (e) => {
            generateChildrenAgeFields(
                parseInt(e.target.value),
                DOM.hotelChildrenAges,
                'hotel',
                CONFIG.childrenAge.hotel.min,
                CONFIG.childrenAge.hotel.max
            );
        });
    }
    
    // Flight children
    if (DOM.flightChildren) {
        DOM.flightChildren.addEventListener('change', (e) => {
            generateChildrenAgeFields(
                parseInt(e.target.value),
                DOM.flightChildrenAges,
                'flight',
                CONFIG.childrenAge.flight.min,
                CONFIG.childrenAge.flight.max
            );
        });
    }
}

function generateChildrenAgeFields(count, container, prefix, minAge, maxAge) {
    if (!container) return;
    
    container.innerHTML = '';
    
    if (count === 0) {
        container.style.display = 'none';
        return;
    }
    
    container.style.display = 'flex';
    
    for (let i = 1; i <= count; i++) {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        
        const label = document.createElement('label');
        label.textContent = `${t('childAge')} ${i}`;
        label.setAttribute('data-fr', `Âge enfant ${i}`);
        label.setAttribute('data-ar', `عمر الطفل ${i}`);
        
        const select = document.createElement('select');
        select.name = `${prefix}ChildAge${i}`;
        select.required = true;
        
        // Add options
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = `${t('years')}`;
        select.appendChild(defaultOption);
        
        for (let age = minAge; age <= maxAge; age++) {
            const option = document.createElement('option');
            option.value = age;
            option.textContent = `${age} ${t('years')}`;
            select.appendChild(option);
        }
        
        formGroup.appendChild(label);
        formGroup.appendChild(select);
        container.appendChild(formGroup);
    }
    
    // Update language
    updatePageLanguage(currentLang);
}

/* ============================================
   9. FLIGHT TYPE TOGGLE
   ============================================ */
function initFlightTypeToggle() {
    if (!DOM.tripType || !DOM.returnDateGroup) return;
    
    DOM.tripType.addEventListener('change', (e) => {
        if (e.target.value === 'oneway') {
            DOM.returnDateGroup.style.display = 'none';
            DOM.returnDateGroup.querySelector('input').required = false;
        } else {
            DOM.returnDateGroup.style.display = 'block';
            DOM.returnDateGroup.querySelector('input').required = true;
        }
    });
}

/* ============================================
   10. DATE PICKERS
   ============================================ */
function initDatePickers() {
    const today = new Date().toISOString().split('T')[0];
    
    // Set min date to today for all date inputs
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
    
    // Link check-in and check-out for hotels
    const checkinInput = document.querySelector('input[name="checkin"]');
    const checkoutInput = document.querySelector('input[name="checkout"]');
    
    if (checkinInput && checkoutInput) {
        checkinInput.addEventListener('change', () => {
            const checkinDate = new Date(checkinInput.value);
            checkinDate.setDate(checkinDate.getDate() + 1);
            checkoutInput.min = checkinDate.toISOString().split('T')[0];
            
            if (checkoutInput.value && new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
                checkoutInput.value = '';
            }
        });
    }
    
    // Link departure and return for flights
    const departInput = document.querySelector('input[name="departDate"]');
    const returnInput = document.querySelector('input[name="returnDate"]');
    
    if (departInput && returnInput) {
        departInput.addEventListener('change', () => {
            returnInput.min = departInput.value;
            
            if (returnInput.value && new Date(returnInput.value) < new Date(departInput.value)) {
                returnInput.value = '';
            }
        });
    }
}

/* ============================================
   11. FORM VALIDATION
   ============================================ */
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        removeError(field);
        
        if (!field.value.trim()) {
            showError(field, t('required'));
            isValid = false;
        } else if (field.type === 'email' && !isValidEmail(field.value)) {
            showError(field, t('invalidEmail'));
            isValid = false;
        } else if (field.type === 'tel' && !isValidPhone(field.value)) {
            showError(field, t('invalidPhone'));
            isValid = false;
        }
    });
    
    return isValid;
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function isValidPhone(phone) {
    const regex = /^[\d\s\-\+\(\)]{8,}$/;
    return regex.test(phone);
}

function showError(field, message) {
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #dc3545; font-size: 12px; margin-top: 4px;';
    
    field.parentNode.appendChild(errorDiv);
}

function removeError(field) {
    field.classList.remove('error');
    const errorMsg = field.parentNode.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

/* ============================================
   12. WHATSAPP INTEGRATION
   ============================================ */
function sendToWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `${CONFIG.whatsapp.baseUrl}${CONFIG.whatsapp.number}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

function formatHotelMessage(formData) {
    const message = `
${t('hotelRequest')}

📍 *Destination:* ${formData.get('destination')}
📅 *Arrivée:* ${formData.get('checkin')}
📅 *Départ:* ${formData.get('checkout')}
🚪 *Chambres:* ${formData.get('rooms')}
👥 *Adultes:* ${formData.get('adults')}
👶 *Enfants:* ${formData.get('children')}

👤 *Client:* ${formData.get('fullname')}
📞 *Téléphone:* ${formData.get('phone')}
📧 *Email:* ${formData.get('email')}

---
_Envoyé depuis TRIPHORIA_
    `.trim();
    
    return message;
}

function formatFlightMessage(formData) {
    const tripType = formData.get('tripType') === 'roundtrip' ? 'Aller-Retour' : 'Aller Simple';
    const returnDate = formData.get('returnDate') ? `\n📅 *Retour:* ${formData.get('returnDate')}` : '';
    
    const message = `
${t('flightRequest')}

✈️ *Type:* ${tripType}
🛫 *Départ:* ${formData.get('departure')}
🛬 *Destination:* ${formData.get('arrival')}
📅 *Date Départ:* ${formData.get('departDate')}${returnDate}
💺 *Classe:* ${formData.get('class')}

👥 *Adultes:* ${formData.get('adults')}
👶 *Enfants (2-11):* ${formData.get('children')}
🍼 *Bébés (0-2):* ${formData.get('infants')}

👤 *Client:* ${formData.get('fullname')}
📞 *Téléphone:* ${formData.get('phone')}
📧 *Email:* ${formData.get('email')}

---
_Envoyé depuis TRIPHORIA_
    `.trim();
    
    return message;
}

function formatVisaMessage(formData) {
    const message = `
${t('visaRequest')}

🌍 *Type de Visa:* ${formData.get('visaType')}

👤 *Client:* ${formData.get('fullname')}
📞 *Téléphone:* ${formData.get('phone')}

---
_Demande de consultation visa_
_Envoyé depuis TRIPHORIA_
    `.trim();
    
    return message;
}

function formatOmraMessage(formData) {
    const message = `
${t('omraRequest')}

📦 *Package:* ${formData.get('package')}
📅 *Durée:* ${formData.get('duration')} jours
👥 *Voyageurs:* ${formData.get('travelers')}
📅 *Date Souhaitée:* ${formData.get('travelDate')}

👤 *Client:* ${formData.get('fullname')}
📞 *Téléphone:* ${formData.get('phone')}
📧 *Email:* ${formData.get('email')}

---
_Envoyé depuis TRIPHORIA_
    `.trim();
    
    return message;
}

function formatEvisaMessage(formData) {
    const message = `
${t('evisaRequest')}

🌍 *Pays:* ${formData.get('country')}

👤 *Prénom:* ${formData.get('firstName')}
👤 *Nom:* ${formData.get('lastName')}
📧 *Email:* ${formData.get('email')}
📞 *Téléphone:* ${formData.get('phone')}

📎 *Documents:* Passeport et Photo joints

---
_Envoyé depuis TRIPHORIA_
    `.trim();
    
    return message;
}

/* ============================================
   13. GOOGLE SHEETS INTEGRATION
   ============================================ */
async function sendToGoogleSheets(formData, formType) {
    // Skip if no URL configured
    if (CONFIG.googleSheets.webAppUrl === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
        console.log('Google Sheets integration not configured');
        return;
    }
    
    try {
        const data = {
            formType: formType,
            timestamp: new Date().toISOString(),
            ...Object.fromEntries(formData)
        };
        
        const response = await fetch(CONFIG.googleSheets.webAppUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        console.log('Data sent to Google Sheets');
    } catch (error) {
        console.error('Error sending to Google Sheets:', error);
    }
}

/* ============================================
   14. EVISA MODAL
   ============================================ */
function openVisaModal(country, flag) {
    if (!DOM.visaModal) return;
    
    DOM.modalFlag.textContent = flag;
    DOM.modalTitle.textContent = `eVisa - ${country}`;
    DOM.visaCountry.value = country;
    
    DOM.visaModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVisaModal() {
    if (!DOM.visaModal) return;
    
    DOM.visaModal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset form
    if (DOM.evisaApplicationForm) {
        DOM.evisaApplicationForm.reset();
    }
}

function initModal() {
    // Close on overlay click
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) {
        overlay.addEventListener('click', closeVisaModal);
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVisaModal();
        }
    });
}

// Make functions globally available
window.openVisaModal = openVisaModal;
window.closeVisaModal = closeVisaModal;

/* ============================================
   15. SMOOTH SCROLL
   ============================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = DOM.header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   16. ANIMATIONS ON SCROLL
   ============================================ */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.service-card, .trip-card, .omra-card, .evisa-card, .why-card'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add animated class styles
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    .animated {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(styleSheet);

/* ============================================
   17. FORM HANDLERS
   ============================================ */
function initFormHandlers() {
    // Hotel Search Form
    if (DOM.hotelSearchForm) {
        DOM.hotelSearchForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!validateForm(DOM.hotelSearchForm)) return;
            
            const formData = new FormData(DOM.hotelSearchForm);
            const message = formatHotelMessage(formData);
            
            // Send to Google Sheets
            await sendToGoogleSheets(formData, 'hotel');
            
            // Send to WhatsApp
            sendToWhatsApp(message);
            
            // Reset form
            DOM.hotelSearchForm.reset();
            if (DOM.hotelChildrenAges) {
                DOM.hotelChildrenAges.innerHTML = '';
                DOM.hotelChildrenAges.style.display = 'none';
            }
        });
    }
    
    // Flight Search Form
    if (DOM.flightSearchForm) {
        DOM.flightSearchForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!validateForm(DOM.flightSearchForm)) return;
            
            const formData = new FormData(DOM.flightSearchForm);
            const message = formatFlightMessage(formData);
            
            // Send to Google Sheets
            await sendToGoogleSheets(formData, 'flight');
            
            // Send to WhatsApp
            sendToWhatsApp(message);
            
            // Reset form
            DOM.flightSearchForm.reset();
            if (DOM.flightChildrenAges) {
                DOM.flightChildrenAges.innerHTML = '';
                DOM.flightChildrenAges.style.display = 'none';
            }
            if (DOM.returnDateGroup) {
                DOM.returnDateGroup.style.display = 'block';
            }
        });
    }
    
    // Visa Search Form
    if (DOM.visaSearchForm) {
        DOM.visaSearchForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!validateForm(DOM.visaSearchForm)) return;
            
            const formData = new FormData(DOM.visaSearchForm);
            const message = formatVisaMessage(formData);
            
            // Send to Google Sheets
            await sendToGoogleSheets(formData, 'visa');
            
            // Send to WhatsApp
            sendToWhatsApp(message);
            
            // Reset form
            DOM.visaSearchForm.reset();
        });
    }
    
    // Omra Search Form
    if (DOM.omraSearchForm) {
        DOM.omraSearchForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!validateForm(DOM.omraSearchForm)) return;
            
            const formData = new FormData(DOM.omraSearchForm);
            const message = formatOmraMessage(formData);
            
            // Send to Google Sheets
            await sendToGoogleSheets(formData, 'omra');
            
            // Send to WhatsApp
            sendToWhatsApp(message);
            
            // Reset form
            DOM.omraSearchForm.reset();
        });
    }
    
    // eVisa Application Form
    if (DOM.evisaApplicationForm) {
        DOM.evisaApplicationForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!validateForm(DOM.evisaApplicationForm)) return;
            
            const formData = new FormData(DOM.evisaApplicationForm);
            const message = formatEvisaMessage(formData);
            
            // Send to Google Sheets
            await sendToGoogleSheets(formData, 'evisa');
            
            // Send to WhatsApp
            sendToWhatsApp(message);
            
            // Close modal and reset form
            closeVisaModal();
        });
    }
}

/* ============================================
   18. UTILITY FUNCTIONS
   ============================================ */

// Calculate number of nights
function calculateNights(checkin, checkout) {
    const start = new Date(checkin);
    const end = new Date(checkout);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Format date for display
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(
        currentLang === 'ar' ? 'ar-DZ' : 'fr-FR', 
        options
    );
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(notificationStyles);

/* ============================================
   19. DROPDOWN MENU FOR MOBILE
   ============================================ */
function initDropdownMobile() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        
        toggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                dropdown.classList.toggle('open');
            }
        });
    });
}

/* ============================================
   20. PRELOADER (Optional)
   ============================================ */
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        });
    }
}

/* ============================================
   21. BACK TO TOP BUTTON (Optional)
   ============================================ */
function initBackToTop() {
    // Create button
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 99;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(backToTop);
    
    // Show/hide on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    // Click handler
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    backToTop.addEventListener('mouseenter', () => {
        backToTop.style.transform = 'scale(1.1)';
    });
    
    backToTop.addEventListener('mouseleave', () => {
        backToTop.style.transform = 'scale(1)';
    });
}

/* ============================================
   22. INITIALIZE EVERYTHING
   ============================================ */
function init() {
    // Core functionality
    initLanguage();
    initHeaderScroll();
    initMobileNav();
    initHeroSlider();
    initSearchTabs();
    initChildrenAgeFields();
    initFlightTypeToggle();
    initDatePickers();
    initFormHandlers();
    initModal();
    initSmoothScroll();
    initScrollAnimations();
    initDropdownMobile();
    initBackToTop();
    
    console.log('🚀 TRIPHORIA website initialized successfully!');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

/* ============================================
   23. GOOGLE APPS SCRIPT CODE (For Google Sheets)
   ============================================
   
   Copy this code to Google Apps Script:
   
   function doPost(e) {
       try {
           var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
           var data = JSON.parse(e.postData.contents);
           
           // Add headers if first row is empty
           if (sheet.getLastRow() === 0) {
               var headers = Object.keys(data);
               sheet.appendRow(headers);
           }
           
           // Add data row
           var row = Object.values(data);
           sheet.appendRow(row);
           
           return ContentService.createTextOutput(JSON.stringify({
               'status': 'success',
               'message': 'Data saved successfully'
           })).setMimeType(ContentService.MimeType.JSON);
           
       } catch (error) {
           return ContentService.createTextOutput(JSON.stringify({
               'status': 'error',
               'message': error.toString()
           })).setMimeType(ContentService.MimeType.JSON);
       }
   }
   
   function doGet(e) {
       return ContentService.createTextOutput('TRIPHORIA API is running');
   }
   
   ============================================ */