/**
* Template Name: FlexBiz
* Template URL: https://bootstrapmade.com/flexbiz-bootstrap-business-template/
* Updated: Aug 04 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /*
   * Pricing Toggle
   */

  const pricingContainers = document.querySelectorAll('.pricing-toggle-container');

  pricingContainers.forEach(function(container) {
    const pricingSwitch = container.querySelector('.pricing-toggle input[type="checkbox"]');
    const monthlyText = container.querySelector('.monthly');
    const yearlyText = container.querySelector('.yearly');

    pricingSwitch.addEventListener('change', function() {
      const pricingItems = container.querySelectorAll('.pricing-item');

      if (this.checked) {
        monthlyText.classList.remove('active');
        yearlyText.classList.add('active');
        pricingItems.forEach(item => {
          item.classList.add('yearly-active');
        });
      } else {
        monthlyText.classList.add('active');
        yearlyText.classList.remove('active');
        pricingItems.forEach(item => {
          item.classList.remove('yearly-active');
        });
      }
    });
  });

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle, .faq-item .faq-header').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

// assets/js/main.js
// Robust Buy → Payment → Add to "My Collection" flow
// Paste this file and ensure it's loaded at the end of <body>:
// <script src="assets/js/main.js"></script>

document.addEventListener('DOMContentLoaded', () => {
  console.log('main.js loaded');

  // ===== Config / cached DOM nodes =====
  const paymentModal = document.getElementById('paymentModal');
  const closePaymentModalBtn = document.getElementById('closePaymentModal');
  const donePaymentBtn = document.getElementById('donePayment');
  const collectionSidebar = document.getElementById('collectionSidebar');
  const collectionListSelector = '.collection-list'; // ensure this exists inside sidebar
  let selectedNFT = null; // { name, img }

  // Helper: safe query
  function $id(id) { return document.getElementById(id); }
  function qs(selector, root = document) { return root.querySelector(selector); }
  function qsa(selector, root = document) { return Array.from(root.querySelectorAll(selector)); }

  // ===== Verify required elements =====
  if (!paymentModal) console.warn('paymentModal not found (id="paymentModal"). Payment modal will not open.');
  if (!collectionSidebar) console.warn('collectionSidebar not found (id="collectionSidebar"). Owned items will not be shown.');
  if (collectionSidebar && !qs(collectionListSelector, collectionSidebar)) {
    // create the container if missing
    const list = document.createElement('div');
    list.className = collectionListSelector.replace('.', '');
    list.style.minHeight = '20px';
    collectionSidebar.appendChild(list);
    console.log('Created missing .collection-list inside collectionSidebar.');
  }

  // ===== Open payment modal when any Buy button is clicked =====
  // Use delegation in case portfolio items are dynamically added
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.buy-now-btn, .buy-btn'); // support both class names
    if (!btn) return;

    // find the closest card (try portfolio-item or portfolio-wrap)
    const card = btn.closest('.portfolio-item, .portfolio-wrap, .nft-card');
    if (!card) {
      console.warn('Could not find parent card for Buy button; expected .portfolio-item or .portfolio-wrap.');
      return;
    }

    // Get NFT title and image safely
    const titleEl = card.querySelector('h4, .nft-name, .member-name');
    const imgEl = card.querySelector('img');

    const title = titleEl ? titleEl.innerText.trim() : (btn.dataset.nft || 'Untitled NFT');
    const imgSrc = imgEl ? imgEl.src : (btn.dataset.img || '');

    selectedNFT = { title, img: imgSrc };
    console.log('Selected NFT for purchase:', selectedNFT);

    // populate payment modal fields if present
    if (paymentModal) {
      const modalTitle = qs('.modal-title', paymentModal) || qs('.nft-name', paymentModal) || qs('h2', paymentModal);
      if (modalTitle) modalTitle.textContent = `Buy: ${selectedNFT.title}`;
      const modalImg = qs('img', paymentModal);
      if (modalImg && selectedNFT.img) modalImg.src = selectedNFT.img;
      paymentModal.classList.add('active');
    } else {
      alert('Payment modal not found. Check that you have an element with id="paymentModal".');
    }
  });

  // ===== Close payment modal =====
  if (closePaymentModalBtn) {
    closePaymentModalBtn.addEventListener('click', () => {
      if (paymentModal) paymentModal.classList.remove('active');
    });
  }

  // ===== Handle Done Payment: add to collection =====
  if (donePaymentBtn) {
    donePaymentBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!selectedNFT) {
        alert('No NFT selected for purchase.');
        return;
      }

      // Add to sidebar collection list
      const listContainer = qs(collectionListSelector, collectionSidebar);
      if (!listContainer) {
        console.error('Collection list container missing; cannot add purchased NFT.');
        return;
      }

      // Prevent duplicates by title
      const already = qsa('.collection-item', listContainer).some(item => {
        const t = item.querySelector('.collection-title');
        return t && t.innerText.trim() === selectedNFT.title;
      });
      if (already) {
        alert('You already own this NFT.');
        if (paymentModal) paymentModal.classList.remove('active');
        return;
      }

      const itemDiv = document.createElement('div');
      itemDiv.className = 'collection-item';
      itemDiv.style.margin = '10px 0';
      itemDiv.style.background = '#222';
      itemDiv.style.padding = '10px';
      itemDiv.style.borderRadius = '8px';
      itemDiv.style.cursor = 'pointer';
      itemDiv.innerHTML = `
        <img src="${selectedNFT.img}" alt="${selectedNFT.title}" style="width:100%; border-radius:6px; display:block; margin-bottom:8px;">
        <div class="collection-title" style="color:#fff; font-weight:600;">${selectedNFT.title}</div>
      `;

      // clicking an item opens price modal (if you have showPriceTrend function)
      itemDiv.addEventListener('click', () => {
        // if you have showPriceTrend(title, index) implemented, call it here
        if (typeof showPriceTrend === 'function') {
          const idx = Array.from(listContainer.children).indexOf(itemDiv);
          showPriceTrend(selectedNFT.title, idx);
        } else {
          console.log('showPriceTrend not defined. Item clicked:', selectedNFT.title);
        }
      });

      listContainer.appendChild(itemDiv);

      // Close payment modal and clear selection
      if (paymentModal) paymentModal.classList.remove('active');
      alert(`Payment simulated — "${selectedNFT.title}" added to your collection.`);
      selectedNFT = null;
    });
  } else {
    console.warn('donePayment button not found (id="donePayment").');
  }

  // Optional: allow Esc key to close modals
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (paymentModal) paymentModal.classList.remove('active');
    }
  });

}); // DOMContentLoaded end

  
})();

