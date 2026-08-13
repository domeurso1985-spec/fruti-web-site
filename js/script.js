// früTI & verdüra — shared behaviour

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Sticky header shadow on scroll
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav toggle
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("is-open");
      navLinks.classList.toggle("is-open");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        toggle.classList.remove("is-open");
        navLinks.classList.remove("is-open");
      });
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // Product filters (prodotti pages)
  const filterButtons = document.querySelectorAll(".filter-row button");
  const productCards = document.querySelectorAll(".product-card");
  if (filterButtons.length && productCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        productCards.forEach((card) => {
          const show = filter === "tutti" || card.dataset.category === filter;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  // Cut-size guide gallery lightbox (taglio-4-gamma pages).
  // Clicking any thumbnail in .misura-grid opens it enlarged in an overlay
  // so visitors can read the small mm labels printed on the reference photos.
  const misuraGrid = document.querySelector(".misura-grid");
  if (misuraGrid) {
    const lightbox = document.createElement("div");
    lightbox.className = "misura-lightbox";
    lightbox.innerHTML =
      '<button class="misura-lightbox-close" type="button" aria-label="Chiudi">&times;</button><img alt="">';
    document.body.appendChild(lightbox);
    const lightboxImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".misura-lightbox-close");

    const openLightbox = (src, alt) => {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      lightbox.classList.add("is-open");
    };
    const closeLightbox = () => lightbox.classList.remove("is-open");

    misuraGrid.querySelectorAll(".misura-item img").forEach((img) => {
      img.addEventListener("click", () => openLightbox(img.src, img.alt));
    });
    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // Registration form — client-side only.
  // NOTE: to actually receive submissions, connect this form to a backend
  // or a form service (e.g. Formspree, EmailJS, Netlify Forms) and replace
  // the code below with a real fetch()/submit call.
  const form = document.getElementById("registrazione-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.style.display = "none";
      document.getElementById("form-success").style.display = "block";
    });
  }

  // Contact form (Dove siamo) — wired to Netlify Forms.
  // Netlify auto-detects this form at deploy time (data-netlify="true" +
  // hidden form-name field) and stores submissions / can email them to you —
  // no extra account or service is needed beyond the Netlify site itself.
  // If the site is ever moved off Netlify, swap the fetch() target below
  // for another form backend (Formspree, EmailJS, your own API, etc.).
  const contactForm = document.getElementById("contatto-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const data = new FormData(contactForm);
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      })
        .then(() => {
          contactForm.style.display = "none";
          document.getElementById("contatto-form-success").style.display = "block";
        })
        .catch(() => {
          // Still shown even if the network request fails (e.g. running
          // locally, off Netlify) so the demo/preview keeps working.
          contactForm.style.display = "none";
          document.getElementById("contatto-form-success").style.display = "block";
        });
    });
  }
});
