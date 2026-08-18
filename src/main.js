import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // 1. PRELOADER
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('loaded');
      }, 300);
    });
    // Fallback in case load already fired
    setTimeout(() => {
      preloader.classList.add('loaded');
    }, 1000);
  }

  // 2. MOBILE MENU TOGGLE
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 3. ANIMATED COUNTERUP
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let count = 0;
      const speed = target > 100 ? 15 : 40;
      const increment = Math.ceil(target / (1000 / speed));

      const updateCount = () => {
        count += increment;
        if (count < target) {
          counter.innerText = count;
          setTimeout(updateCount, speed);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  // Intersection Observer for counters
  if (counters.length > 0) {
    const counterSection = counters[0].closest('section') || counters[0].parentElement;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
        }
      });
    }, { threshold: 0.2 });

    observer.observe(counterSection);
  }

  // 4. ABOUT SECTION TAB SWITCHER
  const tabBtns = document.querySelectorAll('.about-tab-btn');
  const tabContents = document.querySelectorAll('.about-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update button styles
      tabBtns.forEach(b => {
        b.classList.remove('active', 'text-brand-primary', 'border-b-2', 'border-brand-primary');
        b.classList.add('text-slate-500');
      });
      btn.classList.add('active', 'text-brand-primary', 'border-b-2', 'border-brand-primary');
      btn.classList.remove('text-slate-500');

      // Show target content
      tabContents.forEach(content => {
        content.classList.add('hidden');
      });
      const activeContent = document.getElementById(`tab-${targetTab}`);
      if (activeContent) {
        activeContent.classList.remove('hidden');
      }
    });
  });

  // 5. ORGANIZACIONES DIRECTORY FILTER
  const filterBtns = document.querySelectorAll('.ngo-filter');
  const ngoCards = document.querySelectorAll('.ngo-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active filter button
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-brand-primary', 'text-white');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      btn.classList.add('active', 'bg-brand-primary', 'text-white');
      btn.classList.remove('bg-slate-100', 'text-slate-700');

      // Filter cards
      ngoCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 6. VIDEO MODAL LIGHTBOX
  const openVideoBtn = document.getElementById('open-video-btn');
  const closeVideoBtn = document.getElementById('close-video-btn');
  const videoModal = document.getElementById('video-modal');
  const videoFrame = document.getElementById('video-frame');
  const videoSrc = videoFrame ? videoFrame.getAttribute('src') : '';

  if (openVideoBtn && videoModal && closeVideoBtn) {
    openVideoBtn.addEventListener('click', () => {
      videoModal.classList.remove('opacity-0', 'pointer-events-none');
      videoModal.classList.add('opacity-100', 'pointer-events-auto');
    });

    const closeModal = () => {
      videoModal.classList.remove('opacity-100', 'pointer-events-auto');
      videoModal.classList.add('opacity-0', 'pointer-events-none');
      // Reset iframe to stop video playback
      if (videoFrame) {
        videoFrame.setAttribute('src', videoSrc);
      }
    };

    closeVideoBtn.addEventListener('click', closeModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        closeModal();
      }
    });
  }

  // 7. CONTACT / REGISTRATION FORM
  const contactForm = document.getElementById('coalicion-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('contact-email');
      const email = emailInput ? emailInput.value : '';
      
      alert(`¡Solicitud recibida con éxito!\nHemos registrado el correo: ${email}.\nUn coordinador de la Coalición se comunicará a la brevedad.`);
      if (emailInput) emailInput.value = '';
    });
  }
});
