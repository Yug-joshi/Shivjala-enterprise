/**
 * Shivjala International - Unified Core JavaScript
 * Features:
 * 1. Global Instant Bilingual translation (Gujarati / English) via data-gu
 * 2. Persistent Language State across all multi-pages using localStorage
 * 3. Rate Quote Modal handling & custom Lead Form Generation to WhatsApp
 * 5. Glassmorphic Sticky Header scroll dynamics & Mobile Navigation Menu
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- LANGUAGE TRANSLATION CONTROLLER ---
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const langToggleBtnMobile = document.getElementById('lang-toggle-btn-mobile');
    
    // Default system language is English ('en'), alternative is Gujarati ('gu')
    let currentLang = localStorage.getItem('shivjala_lang') || 'en';

    // Store original English texts on DOM load
    const translatableElements = document.querySelectorAll('[data-gu]');
    translatableElements.forEach(el => {
        // Save English content inside a custom attribute
        el.setAttribute('data-en', el.innerHTML.trim());
    });

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('shivjala_lang', lang);

        translatableElements.forEach(el => {
            const guText = el.getAttribute('data-gu');
            const enText = el.getAttribute('data-en');
            if (lang === 'gu') {
                el.innerHTML = guText;
            } else {
                el.innerHTML = enText;
            }
        });

        // Update Button visuals (Flags and texts)
        const flagText = lang === 'en' ? 'ગુજરાતી' : 'English';
        const flagEmoji = lang === 'en' ? '🇮🇳' : '🇬🇧';

        if (langToggleBtn) {
            const flagSpan = document.getElementById('lang-flag');
            const textSpan = document.getElementById('lang-text');
            if (flagSpan) flagSpan.textContent = flagEmoji;
            if (textSpan) textSpan.textContent = flagText;
        }

        if (langToggleBtnMobile) {
            const flagSpanVal = langToggleBtnMobile.querySelector('.lang-flag-val');
            const textSpanVal = langToggleBtnMobile.querySelector('.lang-text-val');
            if (flagSpanVal) flagSpanVal.textContent = flagEmoji;
            if (textSpanVal) textSpanVal.textContent = flagText;
        }
    }

    // Initialize Page Language
    applyLanguage(currentLang);

    // Event Listeners for language switches
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const targetLang = currentLang === 'en' ? 'gu' : 'en';
            applyLanguage(targetLang);
        });
    }

    if (langToggleBtnMobile) {
        langToggleBtnMobile.addEventListener('click', () => {
            const targetLang = currentLang === 'en' ? 'gu' : 'en';
            applyLanguage(targetLang);
        });
    }


    // --- QUOTE POPUP MODAL CONTROLLER ---
    const quoteModal = document.getElementById('quote-modal');
    const quoteModalContent = document.getElementById('quote-modal-content');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const triggerButtons = document.querySelectorAll('.trigger-quote-modal');
    
    function openModal() {
        if (!quoteModal) return;
        quoteModal.classList.remove('hidden');
        // Let UI render first before starting transitions
        setTimeout(() => {
            quoteModal.classList.remove('opacity-0');
            quoteModal.classList.add('opacity-100');
            if (quoteModalContent) {
                quoteModalContent.classList.remove('scale-95', 'opacity-0');
                quoteModalContent.classList.add('scale-100', 'opacity-100');
            }
        }, 10);
    }

    function closeModal() {
        if (!quoteModal) return;
        quoteModal.classList.remove('opacity-100');
        quoteModal.classList.add('opacity-0');
        if (quoteModalContent) {
            quoteModalContent.classList.remove('scale-100', 'opacity-100');
            quoteModalContent.classList.add('scale-95', 'opacity-0');
        }
        setTimeout(() => {
            quoteModal.classList.add('hidden');
        }, 300);
    }

    triggerButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Close when clicking outside content area
    if (quoteModal) {
        quoteModal.addEventListener('click', (e) => {
            if (e.target === quoteModal) {
                closeModal();
            }
        });
    }


    // --- LEAD INQUIRY FORM SUBMISSION TO WHATSAPP ---
    const quoteForm = document.getElementById('quote-form');
    const otherCheckbox = document.getElementById('checkbox-other');
    const otherText = document.getElementById('form-item-other-text');

    if (quoteForm) {
        // Toggle other checkbox text input
        if (otherCheckbox && otherText) {
            otherText.disabled = true;
            otherCheckbox.addEventListener('change', () => {
                otherText.disabled = !otherCheckbox.checked;
                if (otherCheckbox.checked) {
                    otherText.focus();
                }
            });
        }

        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract Values safely
            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const destination = document.getElementById('form-destination').value.trim();
            const weight = document.getElementById('form-weight').value.trim();
            const specialMsg = document.getElementById('form-message').value.trim() || 'None';

            // Gather Checked items
            const itemCheckboxes = document.querySelectorAll('input[name="parcel-items"]:checked');
            let selectedItems = [];
            itemCheckboxes.forEach(cb => {
                if (cb.value === 'Other' && otherText && otherText.value.trim() !== '') {
                    selectedItems.push(`Other (${otherText.value.trim()})`);
                } else {
                    selectedItems.push(cb.value);
                }
            });

            if (selectedItems.length === 0) {
                alert(currentLang === 'en' ? 'Please select at least one parcel item.' : 'કૃપા કરીને ઓછામાં ઓછી એક વસ્તુ પસંદ કરો.');
                return;
            }

            // Construct English & Gujarati WhatsApp Text
            const borderLine = "========================";
            let whatsappText = `*SHIVJALA INTERNATIONAL RATE QUOTE*\n${borderLine}\n`;
            whatsappText += `*Name:* ${name}\n`;
            whatsappText += `*Mobile / WhatsApp:* ${phone}\n`;
            whatsappText += `*Destination Country:* ${destination}\n`;
            whatsappText += `*Estimated Weight:* ${weight}\n`;
            whatsappText += `*Items Included:* ${selectedItems.join(', ')}\n`;
            whatsappText += `*Special Message:* ${specialMsg}\n`;
            whatsappText += `${borderLine}\n_Sent via Shivjala International Portal_`;

            // Create URL and open in new tab
            const encodedText = encodeURIComponent(whatsappText);
            const waLink = `https://wa.me/message/JCAJYDCCX75ZL1?text=${encodedText}`;
            
            // Open window, reset form, and close modal
            window.open(waLink, '_blank');
            quoteForm.reset();
            if (otherText) otherText.disabled = true;
            closeModal();
        });

        // WhatsApp direct call to action button in modal
        const waInquireBtn = document.getElementById('wa-inquire');
        if (waInquireBtn) {
            waInquireBtn.addEventListener('click', () => {
                const name = document.getElementById('form-name').value.trim() || 'Client';
                const destination = document.getElementById('form-destination').value.trim() || 'Abroad';
                const whatsappText = `Hello Shivjala International! My name is ${name}. I want to inquire about sending a parcel to ${destination}. Please guide me on rates and packaging guidelines.`;
                const encodedText = encodeURIComponent(whatsappText);
                window.open(`https://wa.me/message/JCAJYDCCX75ZL1?text=${encodedText}`, '_blank');
            });
        }
    }


    // --- DYNAMIC CONTACT PAGE FORM SUBMISSION ---
    const contactPageForm = document.getElementById('contact-page-form');
    if (contactPageForm) {
        const btnWa = document.getElementById('contact-submit-wa');
        const btnEmail = document.getElementById('contact-submit-email');

        if (btnWa) {
            btnWa.addEventListener('click', () => {
                if (contactPageForm.reportValidity()) {
                    const name = document.getElementById('contact-name').value.trim();
                    const phone = document.getElementById('contact-phone').value.trim();
                    const msg = document.getElementById('contact-message').value.trim();

                    const text = `*New Contact Message*\nName: ${name}\nPhone: ${phone}\nMessage: ${msg}`;
                    window.open(`https://wa.me/message/JCAJYDCCX75ZL1?text=${encodeURIComponent(text)}`, '_blank');
                    contactPageForm.reset();
                }
            });
        }

        if (btnEmail) {
            btnEmail.addEventListener('click', () => {
                if (contactPageForm.reportValidity()) {
                    const name = document.getElementById('contact-name').value.trim();
                    const phone = document.getElementById('contact-phone').value.trim();
                    const msg = document.getElementById('contact-message').value.trim();

                    const subject = `New Inquiry - Shivajala International`;
                    const body = `Name: ${name}\nPhone: ${phone}\n\nMessage Details:\n${msg}`;
                    
                    window.open(`mailto:shivjalainternational@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_self');
                    contactPageForm.reset();
                }
            });
        }
    }





    // --- MOBILE MENU HAMBURGER CONTROLLER ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
            mobileMenu.classList.toggle('hidden');
        });
    }


    // --- STICKY GLASSMORPHIC NAVIGATION EFFECT ---
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('bg-white/95', 'shadow-md');
                header.classList.remove('bg-white/80');
            } else {
                header.classList.add('bg-white/80', 'shadow-sm');
                header.classList.remove('bg-white/95', 'shadow-md');
            }
        });
    }

    // --- REVEAL ON SCROLL INTERSECTION OBSERVER ---
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target); // Unobserve to keep it visible
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '0px 0px -40px 0px'
        });

        reveals.forEach(reveal => {
            revealObserver.observe(reveal);
        });
    }
});
