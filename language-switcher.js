/*
 * Language Switcher for Omnimed Medical Recruitment
 * Handles English/Arabic translation with RTL support
 */

const LanguageSwitcher = (() => {
  const STORAGE_KEY = 'omnimed-language';
  let currentLanguage = localStorage.getItem(STORAGE_KEY) || 'en';

  // Initialize language on page load
  const init = () => {
    applyLanguage(currentLanguage);
    setupEventListeners();
  };

  // Setup language toggle button
  const setupEventListeners = () => {
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', toggleLanguage);
    }
  };

  // Toggle between English and Arabic
  const toggleLanguage = () => {
    currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    localStorage.setItem(STORAGE_KEY, currentLanguage);
    applyLanguage(currentLanguage);
  };

  // Apply language to entire document
  const applyLanguage = (lang) => {
    const htmlRoot = document.getElementById('html-root');
    
    // Set HTML lang and dir attributes
    htmlRoot.setAttribute('lang', lang);
    htmlRoot.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Translate all elements with data-en and data-ar attributes
    translateElements(lang);
    
    // Update language button text
    updateLanguageButton(lang);
    
    // Trigger any necessary reflows for RTL
    document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
  };

  // Translate all elements recursively
  const translateElements = (lang) => {
    const elements = document.querySelectorAll('[data-en][data-ar]');
    
    elements.forEach((el) => {
      const text = lang === 'en' ? el.dataset.en : el.dataset.ar;
      
      // For elements with nested HTML, only translate direct text content
      if (el.children.length === 0) {
        el.textContent = text;
      } else if (el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'H4' || el.tagName === 'P') {
        // For headings and paragraphs, handle text nodes carefully
        el.innerHTML = text;
      } else {
        // For other elements, try to preserve structure
        if (el.tagName !== 'SPAN' && el.tagName !== 'STRONG') {
          el.textContent = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // Update placeholders
    updatePlaceholders(lang);
  };

  // Update input placeholders and aria labels
  const updatePlaceholders = (lang) => {
    const inputs = document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]');
    
    inputs.forEach((input) => {
      const placeholder = lang === 'en' ? input.dataset.placeholderEn : input.dataset.placeholderAr;
      input.placeholder = placeholder;
      input.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    });
  };

  // Update language toggle button text
  const updateLanguageButton = (lang) => {
    const langText = document.querySelector('.lang-text');
    if (langText) {
      const text = lang === 'en' ? langText.dataset.en : langText.dataset.ar;
      langText.textContent = text;
    }
  };

  // Public API
  return {
    init,
    getCurrentLanguage: () => currentLanguage,
    setLanguage: (lang) => {
      if (lang === 'en' || lang === 'ar') {
        currentLanguage = lang;
        localStorage.setItem(STORAGE_KEY, currentLanguage);
        applyLanguage(currentLanguage);
      }
    }
  };
})();

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', LanguageSwitcher.init);
} else {
  LanguageSwitcher.init();
}
