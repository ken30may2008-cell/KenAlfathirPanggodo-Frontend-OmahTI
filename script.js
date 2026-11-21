document.addEventListener("DOMContentLoaded", () => {
  // 1. Toggle Portofolio (Show More / Show Less)
  const portfolioBtn = document.getElementById("portfolioToggleBtn");
  const portfolioExtra = document.getElementById("portfolioExtra");
  let isExpanded = false;

  if (portfolioBtn && portfolioExtra) {
    portfolioBtn.addEventListener("click", () => {
      isExpanded = !isExpanded;
      portfolioExtra.classList.toggle("is-open", isExpanded);

      portfolioBtn.innerHTML = isExpanded
        ? 'Show Less <span aria-hidden="true">&uarr;</span>'
        : 'Show More <span aria-hidden="true">&darr;</span>';
    });
  }

  // 2. Testimonials Carousel Slider
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");

  if (track && prevBtn && nextBtn) {
    const cards = track.querySelectorAll(".testimonial-card");
    const visibleCards = 4;
    const maxIndex = Math.max(0, cards.length - visibleCards);
    let currentIndex = 0;

    const updateSlider = () => {
      const cardWidth = cards[0].offsetWidth;
      const gap = 16;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
    };

    nextBtn.addEventListener("click", () => {
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateSlider();
    });

    prevBtn.addEventListener("click", () => {
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      updateSlider();
    });

    window.addEventListener("resize", updateSlider);
  }

  // 3. FAQ Accordion (klik pertanyaan/panah untuk buka-tutup)
  const faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq__question");
    if (!questionBtn) return;

    questionBtn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");

      // Tutup semua item FAQ terlebih dahulu
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("is-open");
        const otherBtn = otherItem.querySelector(".faq__question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      // Kalau sebelumnya tertutup, sekarang buka
      if (!wasOpen) {
        item.classList.add("is-open");
        questionBtn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 4. Validasi Form Contact Us
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const firstName = document.getElementById("firstName").value.trim();
      const lastName = document.getElementById("lastName").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formFeedback.classList.remove("is-error", "is-success");

      if (!firstName || !lastName || !email || !message) {
        formFeedback.textContent = "Harap lengkapi semua kolom sebelum mengirim.";
        formFeedback.classList.add("is-error");
        return;
      }

      if (!emailRegex.test(email)) {
        formFeedback.textContent = "Format email tidak valid.";
        formFeedback.classList.add("is-error");
        return;
      }

      formFeedback.textContent =
        "Pesan berhasil dikirim! Terima kasih sudah menghubungi OmahFE.";
      formFeedback.classList.add("is-success");
      contactForm.reset();
    });
  }
});