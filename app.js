/**
 * داروخانه دامپزشکی نوریاقدی - دکتر فرهاد بازدار
 * Veterinary Pharmacy Landing Page - Interactive JavaScript Engine
 */

(function () {
  'use strict';

  const CONFIG = {
    phone: '09113075364',
    address: 'گلستان، مراوه‌تپه، شهر گلی‌داغ، خیابان فراغی، بالاتر از اورژانس ۱۱۵، داروخانه دامپزشکی نوریاقدی (دکتر فرهاد بازدار) — تلفن: ۰۹۱۱۳۰۷۵۳۶۴',
    categoryData: {
      livestock: {
        title: 'داروها و مکمل‌های دام سنگین و صنعتی',
        icon: 'fa-cow',
        colorClass: 'bg-teal-grad',
        description: 'فهرست جامع فرآورده‌های درمانی اختصاصی گاو شیری و پرواری، گوسفند، بز و فارم‌های پرورش اسب در داروخانه نوریاقدی:',
        items: [
          'آنتی‌بیوتیک‌های وسیع‌الطیف تزریقی (تایلوزین، اکسی‌تتراسایکلین LA، انروفلوکساسین، پنی‌سیلین-استرپتومایسین، فلورفنیکل)',
          'ضدالتهاب‌ها و مسکن‌های عضلانی-اسکلتی (فلونکسین مگلومین، ملوکسیکام، کتوپروفن، دگزامتازون)',
          'هورمون‌های بیوتکنولوژی تولیدمثل (PGF2a، گنادورلین، اوستادیول، پروژسترون اسفنج و CIDR)',
          'مکمل‌های فسفره، کلسیم تزریقی (کلسیم بوروگلوکونات)، ویتامین‌های AD3E، سلنیوم-E و آهن دکستران',
          'ضدانگل‌های فلوک‌کش و کرم‌کش (آلبندازول، تریکلابندازول، ایورمکتین ۱٪ و کلوزانتل)'
        ]
      },
      pets: {
        title: 'داروها و فرآورده‌های تخصصی سگ و گربه',
        icon: 'fa-cat',
        colorClass: 'bg-blue-grad',
        description: 'تأمین برترین برندهای درمانی، مراقبتی و مکمل‌های دامپزشکی سگ، گربه و حیوانات خانگی خاص:',
        items: [
          'ضدانگل‌های خوراکی و قطره‌ای (NextGard Spectra، Bravecto، Milbemycin، Drontal Plus، Advocate)',
          'داروهای تخصصی سیستم قلبی-کلیوی و فشار خون (Pimobendan، Enalapril، Benazepril، Semintra)',
          'مکمل‌های مفاصل و ضد آرتروز (غضروف‌ساز با گلوکزامین، کندروئیتین، MSM، روغن ماهی امگا ۳ خالص)',
          'قطره‌های تخصصی چشم و گوش (سایپروفلوکساسین، جنتامایسین، اوتوسنت و لوسیون‌های گوش)',
          'آنتی‌بیوتیک‌های طعم‌دار پالاتیبل (کلاواموکس، سفالکسین و مترونیدازول با پذیرش آسان توسط پت)'
        ]
      }
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initLiveWorkingHours();
    initHeaderScroll();
    initMobileMenu();
    initParallaxAndTilt();
    initParticleSystem();
    initCategoryFilter();
    initStatCounters();
    initBackToTop();
    initNavScrollSpy();
    initNavCatCompanion();
    initModalsAndEvents();
  });

  /* ==================== 1. LIVE WORKING HOURS CALCULATOR ==================== */
  function initLiveWorkingHours() {
    const badge = document.getElementById('live-hours-badge');
    const text = document.getElementById('live-hours-text');
    if (!badge || !text) return;

    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Tehran',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    });

    const parts = formatter.formatToParts(new Date());
    let weekday = '', hour = 0, minute = 0;
    
    parts.forEach(part => {
      if (part.type === 'weekday') weekday = part.value;
      if (part.type === 'hour') hour = parseInt(part.value, 10);
      if (part.type === 'minute') minute = parseInt(part.value, 10);
    });

    const currentTime = hour + minute / 60;
    let isOpen = false;
    let statusMessage = '';

    const weekdaysMap = {
      'Sat': 6, 'Sun': 0, 'Mon': 1, 'Tue': 2, 'Wed': 3, 'Thu': 4, 'Fri': 5
    };
    const day = weekdaysMap[weekday];

    if (day >= 6 || day <= 3) {
      if (currentTime >= 8.5 && currentTime < 21.5) {
        isOpen = true;
        statusMessage = 'هم‌اکنون داروخانه باز است (پذیرش تا ۲۱:۳۰)';
      } else {
        isOpen = false;
        statusMessage = 'داروخانه هم‌اکنون بسته است (شروع پذیرش: فردا ۸:۳۰ صبح)';
      }
    } else if (day === 4) {
      if (currentTime >= 8.5 && currentTime < 20.0) {
        isOpen = true;
        statusMessage = 'هم‌اکنون داروخانه باز است (پذیرش تا ۲۰:۰۰)';
      } else {
        isOpen = false;
        statusMessage = 'داروخانه هم‌اکنون بسته است (جمعه ۱۰:۰۰ الی ۱۴:۰۰)';
      }
    } else if (day === 5) {
      if (currentTime >= 10.0 && currentTime < 14.0) {
        isOpen = true;
        statusMessage = 'پذیرش نسخ اورژانسی (تا ساعت ۱۴:۰۰)';
      } else {
        isOpen = false;
        statusMessage = 'داروخانه بسته است (شروع فعالیت عادی: شنبه ۸:۳۰ صبح)';
      }
    }

    badge.className = 'live-pulse-badge ' + (isOpen ? 'open' : 'closed');
    text.textContent = statusMessage;
  }

  /* ==================== UTILS ==================== */
  function throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }

  /* ==================== 2. HEADER SCROLL & STICKY ==================== */
  function initHeaderScroll() {
    const header = document.getElementById('main-header');
    if (!header) return;
    
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 40) {
            header.classList.add('scrolled');
          } else {
            header.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* ==================== 3. MOBILE DRAWER MENU ==================== */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const links = document.querySelectorAll('.mobile-nav-link');

    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.classList.toggle('open');
      drawer.classList.toggle('active', isOpen);
      toggleBtn.setAttribute('aria-expanded', isOpen);
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        toggleBtn.classList.remove('open');
        drawer.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==================== 4. 3D TILT & PARALLAX EFFECT ==================== */
  function initParallaxAndTilt() {
    const heroCard = document.getElementById('hero-visual-card');
    if (!heroCard) return;
    
    let ticking = false;

    heroCard.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 992) return;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = heroCard.getBoundingClientRect();
          const cardCenterX = rect.left + rect.width / 2;
          const cardCenterY = rect.top + rect.height / 2;
          
          const x = (cardCenterX - e.clientX) / 25;
          const y = (cardCenterY - e.clientY) / 25;

          const wrapper = heroCard.querySelector('.hero-card-wrapper');
          if (wrapper) {
            wrapper.style.transform = `rotateY(${-x}deg) rotateX(${y}deg)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });

    heroCard.addEventListener('mouseleave', () => {
      const wrapper = heroCard.querySelector('.hero-card-wrapper');
      if (wrapper) {
        wrapper.style.transform = 'rotateY(0deg) rotateX(0deg)';
      }
    });
  }

  /* ==================== 5. AMBIENT PARTICLES SYSTEM ==================== */
  function initParticleSystem() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', throttle(() => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, 200));

    const particleCount = window.innerWidth < 768 ? 20 : 45;
    const particles = [];
    const colors = ['rgba(13, 148, 136, 0.4)', 'rgba(2, 132, 199, 0.35)', 'rgba(245, 158, 11, 0.3)'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4 - 0.2,
        alpha: Math.random() * 0.5 + 0.2
      });
    }

    let animationFrameId;
    let isVisible = true;

    function render() {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          render();
        } else {
          cancelAnimationFrame(animationFrameId);
        }
      });
    });

    observer.observe(canvas);
  }

  /* ==================== 6. CATEGORY FILTER TABS ==================== */
  function initCategoryFilter() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.service-card');

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category') || '';
          if (filter === 'all' || cat.includes(filter)) {
            card.classList.remove('is-hidden');
            card.classList.add('is-animated');
          } else {
            card.classList.add('is-hidden');
            card.classList.remove('is-animated');
          }
        });
      });
    });
  }

  /* ==================== 7. STATS COUNTER ANIMATION ==================== */
  function initStatCounters() {
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          animated = true;
          counters.forEach((counter) => {
            const target = +counter.getAttribute('data-target');
            let current = 0;
            const step = Math.ceil(target / 40);

            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                counter.textContent = target.toLocaleString('fa-IR');
                clearInterval(timer);
              } else {
                counter.textContent = current.toLocaleString('fa-IR');
              }
            }, 35);
          });
        }
      },
      { threshold: 0.5 }
    );

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) observer.observe(heroStats);
  }

  /* ==================== 8. BACK TO TOP BUTTON ==================== */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', throttle(() => {
      if (window.scrollY > 400) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }, 200));

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==================== 9. NAV SCROLL SPY & CAT COMPANION ==================== */
  let isNavClickScrolling = false;
  let navScrollTimeout = null;
  let lastActiveSectionId = '';
  let catPrevLeft = 0;

  function initNavScrollSpy() {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = document.querySelectorAll('.nav-link');
    let sectionCache = [];

    function updateSectionCache() {
      sectionCache = sections.map(section => ({
        id: section.getAttribute('id'),
        top: section.offsetTop,
        bottom: section.offsetTop + section.offsetHeight
      }));
    }

    updateSectionCache();
    window.addEventListener('resize', throttle(updateSectionCache, 200));

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (isNavClickScrolling) {
        clearTimeout(navScrollTimeout);
        navScrollTimeout = setTimeout(() => {
          isNavClickScrolling = false;
        }, 100);
        return; // Ignore scroll events while smooth scrolling from click
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          let currentId = '';
          const scrollPosition = window.scrollY + 200;

          sectionCache.forEach((section) => {
            if (scrollPosition >= section.top && scrollPosition < section.bottom) {
              currentId = section.id;
            }
          });

          if (currentId && currentId !== lastActiveSectionId) {
            navLinks.forEach((link) => {
              link.classList.remove('active');
              if (link.getAttribute('href') === `#${currentId}`) {
                link.classList.add('active');
              }
            });

            lastActiveSectionId = currentId;
            const activeLink = document.querySelector(`.nav-link[href="#${currentId}"]`);
            if (activeLink) moveCatToLink(activeLink, true);
          }
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  function moveCatToLink(link, animate) {
    const catCompanion = document.getElementById('nav-cat-companion');
    const catWrapper = document.getElementById('cat-jump-wrapper');
    const navList = document.getElementById('main-nav-list');

    if (!catCompanion || !catWrapper || !navList || window.innerWidth <= 900) return;

    const linkRect = link.getBoundingClientRect();
    const listRect = navList.getBoundingClientRect();

    const left = linkRect.left - listRect.left;
    const width = linkRect.width;

    if (animate && Math.abs(left - catPrevLeft) > 5) {
      const tilt = left > catPrevLeft ? '14deg' : '-14deg';
      catWrapper.style.setProperty('--cat-tilt', tilt);
      catWrapper.classList.remove('jumping');
      void catWrapper.offsetWidth; // force reflow
      catWrapper.classList.add('jumping');
      catWrapper.addEventListener('animationend', () => {
        catWrapper.classList.remove('jumping');
      }, { once: true });
    }

    catCompanion.style.left = left + 'px';
    catCompanion.style.width = width + 'px';
    catPrevLeft = left;
  }

  function initNavCatCompanion() {
    const navLinks = document.querySelectorAll('.nav-link');
    if (navLinks.length === 0) return;

    const activeLink = document.querySelector('.nav-link.active');
    if (activeLink) {
      requestAnimationFrame(() => moveCatToLink(activeLink, false));
      const href = activeLink.getAttribute('href');
      if (href) lastActiveSectionId = href.substring(1);
    }

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        isNavClickScrolling = true;
        
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const targetId = link.getAttribute('href').substring(1);
        lastActiveSectionId = targetId;

        setTimeout(() => moveCatToLink(link, true), 60);

        clearTimeout(navScrollTimeout);
        navScrollTimeout = setTimeout(() => {
          isNavClickScrolling = false;
        }, 800);
      });
    });

    window.addEventListener('resize', throttle(() => {
      const active = document.querySelector('.nav-link.active');
      if (active) moveCatToLink(active, false);
    }, 200));
  }

  /* ==================== 10. MODALS & EVENTS ==================== */
  function initModalsAndEvents() {
    // Expose needed methods securely if HTML inline handlers exist
    // However, it's better to attach events via JS. Let's expose to window safely since HTML uses onclick
    
    window.openConsultationModal = function () {
      const modal = document.getElementById('consultation-modal');
      if (modal) {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
      }
    };

    window.closeConsultationModal = function () {
      const modal = document.getElementById('consultation-modal');
      if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
      }
    };

    window.openCategoryModal = function (categoryKey) {
      const modal = document.getElementById('category-modal');
      const content = document.getElementById('category-modal-content');
      if (!modal || !content || !CONFIG.categoryData[categoryKey]) return;

      const data = CONFIG.categoryData[categoryKey];

      content.innerHTML = `
        <div class="category-modal-header">
          <div class="modal-icon-wrap ${data.colorClass}">
            <i class="fa-solid ${data.icon}"></i>
          </div>
          <div>
            <h3 class="modal-title">${data.title}</h3>
            <p class="modal-subtitle">اطلاعات داروها و فرآورده‌های درمانی موجود</p>
          </div>
        </div>
        <div class="category-modal-body">
          <p style="color: var(--text-main); font-size: 0.95rem; line-height: 1.7; margin-bottom: 1rem;">${data.description}</p>
          <h4>اقلام شاخص و پرکاربرد این رده:</h4>
          <ul>
            ${data.items.map(item => `<li>${item}</li>`).join('')}
          </ul>
          <div style="background: var(--light-bg); border-radius: 12px; padding: 1rem; margin-top: 1.5rem; border: 1px dashed var(--primary);">
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">
              <i class="fa-solid fa-circle-info" style="color: var(--primary);"></i>
              برای استعلام موجودی لحظه‌ای یا دوز دقیق هر قلم دارویی می‌توانید مستقیماً با دکتر بازدار به شماره ${CONFIG.phone} تماس گرفته یا در واتس‌اپ پیام ارسال فرمایید.
            </p>
          </div>
          <div style="margin-top: 1.5rem; display: flex; gap: 0.8rem;">
            <button class="btn btn-primary w-100" type="button" id="btn-modal-consult">
              <i class="fa-solid fa-file-prescription"></i> استعلام نسخه و موجودی
            </button>
          </div>
        </div>
      `;

      document.getElementById('btn-modal-consult').addEventListener('click', () => {
        window.closeCategoryModal();
        window.openConsultationModal();
      });

      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
    };

    window.closeCategoryModal = function () {
      const modal = document.getElementById('category-modal');
      if (modal) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
      }
    };

    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('active');
          overlay.setAttribute('aria-hidden', 'true');
        }
      });
    });

    const form = document.getElementById('consultation-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const petType = document.getElementById('pet-type').value;
        const medicine = document.getElementById('medicine-name').value;
        const phone = document.getElementById('user-phone').value;
        const note = document.getElementById('user-note').value;

        const textMsg = `درخواست استعلام داروخانه دامپزشکی نوریاقدی (دکتر فرهاد بازدار):
- گونه حیوان: ${petType}
- داروی درخواستی: ${medicine}
- شماره تماس: ${phone}
${note ? `- توضیحات: ${note}` : ''}`;

        const waUrl = `https://wa.me/98${CONFIG.phone.substring(1)}?text=${encodeURIComponent(textMsg)}`;

        window.closeConsultationModal();
        showToast('درخواست شما ثبت شد؛ در حال اتصال به واتس‌اپ دکتر بازدار...', 'success');

        // Removed setTimeout to avoid popup blocker
        window.location.href = waUrl;
      });
    }

    window.copyPharmacyAddress = function () {
      navigator.clipboard.writeText(CONFIG.address).then(() => {
        showToast('نشانی دقیق داروخانه نوریاقدی کپی شد.', 'success');
      }).catch(() => {
        showToast('امکان کپی خودکار نشانی فراهم نشد.', 'warning');
      });
    };
  }

  /* ==================== 12. TOAST NOTIFICATION ==================== */
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}" style="color: ${type === 'success' ? '#10b981' : '#f59e0b'};"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 50);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

})();
