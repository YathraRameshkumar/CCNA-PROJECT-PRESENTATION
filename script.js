document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const progress = document.getElementById('progress');
  let currentSlide = 0;

  function updateSlides() {
    slides.forEach((slide, index) => {
      slide.classList.remove('active', 'prev', 'next');
      
      if (index === currentSlide) {
        slide.classList.add('active');
        // Reset scroll position on active slide
        slide.scrollTop = 0;
      } else if (index < currentSlide) {
        slide.classList.add('prev');
      } else {
        slide.classList.add('next');
      }
    });

    // Update buttons
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;

    // Update progress bar
    const progressPercent = (currentSlide / (slides.length - 1)) * 100;
    progress.style.width = `${progressPercent}%`;
  }

  function goNext() {
    if (currentSlide < slides.length - 1) {
      currentSlide++;
      updateSlides();
    }
  }

  function goPrev() {
    if (currentSlide > 0) {
      currentSlide--;
      updateSlides();
    }
  }

  // Event Listeners for buttons
  nextBtn.addEventListener('click', goNext);
  prevBtn.addEventListener('click', goPrev);

  // Event Listeners for keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault(); // Prevent default page scroll for spacebar
      goNext();
    } else if (e.key === 'ArrowLeft') {
      goPrev();
    }
  });

  // Touch support for swiping
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, false);

  document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, false);

  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      goNext();
    }
    if (touchEndX > touchStartX + swipeThreshold) {
      goPrev();
    }
  }

  // Initialize
  updateSlides();
});
