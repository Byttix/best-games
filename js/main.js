console.log('BestGames сайт загружен!');

document.addEventListener('DOMContentLoaded', function() {
  // Переключатель темы
  const themeSwitcher = document.querySelector('.theme-switcher');
  const html = document.documentElement;
  
  // Проверяем сохраненную тему
  if (localStorage.getItem('theme') === 'light') {
    html.classList.add('theme-light');
  }
  
  themeSwitcher.addEventListener('click', () => {
    html.classList.toggle('theme-light');
    localStorage.setItem('theme', html.classList.contains('theme-light') ? 'light' : 'dark');
  });
  
  // Бургер-меню
  const burgerMenu = document.querySelector('.burger-menu');
  const nav = document.querySelector('.nav');
  
  burgerMenu.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    burgerMenu.setAttribute('aria-expanded', nav.style.display === 'block');
  });
  
  // Закрытие меню при клике вне него
  document.addEventListener('click', (e) => {
    if (nav.style.display === 'block' && 
        !nav.contains(e.target) && 
        !burgerMenu.contains(e.target)) {
      nav.style.display = 'none';
      burgerMenu.setAttribute('aria-expanded', 'false');
    }
  });
});

// Слайдер
document.addEventListener('DOMContentLoaded', function() {
  const sliderTrack = document.querySelector('.slider__track');
  const slides = document.querySelectorAll('.slider__slide');
  const indicators = document.querySelectorAll('.slider__indicator');
  let currentSlide = 0;
  
  function goToSlide(index) {
    sliderTrack.style.transform = `translateX(-${index * 100}%)`;
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }
  
  // Автоматическое переключение слайдов
  setInterval(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, 5000);
  
  // Переключение по индикаторам
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => goToSlide(index));
  });
});