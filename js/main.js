document.addEventListener('DOMContentLoaded', function() {
  // ========== БУРГЕР-МЕНЮ ==========
  const burgerMenu = document.querySelector('.burger-menu');
  const nav = document.querySelector('.nav');
  
  if (burgerMenu && nav) {
    burgerMenu.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      
      if (!isExpanded) {
        nav.style.display = 'block';
        document.body.style.overflow = 'hidden';
      } else {
        nav.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
    
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Если это внутренняя якорная ссылка (#)
      if (href && href.startsWith('#') && href !== '#') {
        e.preventDefault();
        
        // Закрываем меню на мобильных
        if (window.innerWidth < 768) {
          burgerMenu.setAttribute('aria-expanded', 'false');
          nav.style.display = 'none';
          document.body.style.overflow = '';
        }
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          setTimeout(() => {
            targetElement.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            });
            // Убираем фокус с кликнутой ссылки
            this.blur();
          }, window.innerWidth < 768 ? 100 : 0);
        }
      } 
      // Если это обычная ссылка (не якорь), то меню закроется и произойдет переход
      else if (href && href.startsWith('#') === false) {
        // Закрываем меню на мобильных
        if (window.innerWidth < 768) {
          burgerMenu.setAttribute('aria-expanded', 'false');
          nav.style.display = 'none';
          document.body.style.overflow = '';
        }
        // Убираем фокус с кликнутой ссылки
        this.blur();
      }
    });
  });
    
    window.addEventListener('resize', function() {
      if (window.innerWidth >= 768) {
        burgerMenu.setAttribute('aria-expanded', 'false');
        nav.style.display = '';
        document.body.style.overflow = '';
      } else {
        // На мобильных: если меню открыто, показываем
        if (burgerMenu.getAttribute('aria-expanded') === 'true') {
          nav.style.display = 'block';
        } else {
          nav.style.display = 'none';
        }
      }
    });
  }
  
  // ========== СЛАЙДЕР ==========
  const sliderTrack = document.querySelector('.slider__track');
  const slides = document.querySelectorAll('.slider__slide');
  const indicators = document.querySelectorAll('.slider__indicator');
  
  if (!sliderTrack || slides.length === 0) return;
  
  let currentSlide = 0;
  let slideInterval;
  
  // Создаем кнопки навигации
  function createNavigationButtons() {
    const sliderContainer = document.querySelector('.slider__container');
    
    const prevBtn = document.createElement('button');
    const nextBtn = document.createElement('button');
    
    prevBtn.className = 'slider__nav-btn slider__nav-btn--prev';
    prevBtn.innerHTML = '‹';
    prevBtn.setAttribute('aria-label', 'Предыдущий слайд');
    
    nextBtn.className = 'slider__nav-btn slider__nav-btn--next';
    nextBtn.innerHTML = '›';
    nextBtn.setAttribute('aria-label', 'Следующий слайд');
    
    sliderContainer.appendChild(prevBtn);
    sliderContainer.appendChild(nextBtn);
    
    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  }
  
  // Переход к слайду
  function goToSlide(index) {
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }
    
    // Сдвигаем трек слайдера
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    updateIndicators();
    
    resetInterval();
  }
  
  function updateIndicators() {
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === currentSlide);
    });
  }
  
  function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }
  
  // Инициализация слайдера
  function initSlider() {
    if (slides.length > 1) {
      createNavigationButtons();
      
      // Обработчики для индикаторов
      indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
      });
      
      // Автоматическое переключение
      slideInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 5000);
      
      // Пауза при наведении
      const slider = document.querySelector('.slider');
      slider.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
      });
      
      slider.addEventListener('mouseleave', () => {
        resetInterval();
      });
      
      // Обработчики свайпа для мобильных
      let startX = 0;
      let endX = 0;
      
      sliderTrack.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
      });
      
      sliderTrack.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            goToSlide(currentSlide + 1);
          } else {
            goToSlide(currentSlide - 1);
          }
        }
      });
    }
  }
  
  initSlider();
});