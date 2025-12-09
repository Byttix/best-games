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