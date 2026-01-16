// Burger menu functionality
document.addEventListener('DOMContentLoaded', function () {
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', function () {
      this.classList.toggle('header__burger--active');
      mobileMenu.classList.toggle('header__mobile-menu--active');

      // Блокируем скролл при открытом меню
      if (mobileMenu.classList.contains('header__mobile-menu--active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    // Закрытие меню при клике на ссылку
    const mobileLinks = mobileMenu.querySelectorAll('.header__mobile-link, .header__mobile-button');
    mobileLinks.forEach(link => {
      link.addEventListener('click', function () {
        burgerBtn.classList.remove('header__burger--active');
        mobileMenu.classList.remove('header__mobile-menu--active');
        document.body.style.overflow = '';
      });
    });

    // Закрытие меню при клике вне его области
    document.addEventListener('click', function (event) {
      if (!burgerBtn.contains(event.target) &&
        !mobileMenu.contains(event.target) &&
        mobileMenu.classList.contains('header__mobile-menu--active')) {
        burgerBtn.classList.remove('header__burger--active');
        mobileMenu.classList.remove('header__mobile-menu--active');
        document.body.style.overflow = '';
      }
    });

    // Закрытие меню при нажатии Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('header__mobile-menu--active')) {
        burgerBtn.classList.remove('header__burger--active');
        mobileMenu.classList.remove('header__mobile-menu--active');
        document.body.style.overflow = '';
      }
    });
  }

  // Плавный скролл к секциям
  function initSmoothScroll() {
    // Настройки плавного скролла
    const scrollSettings = {
      duration: 800, // длительность анимации в мс
      easing: 'ease-in-out', // функция плавности
      offset: 20, // отступ от верха секции (например, для фиксированного хедера)
    };

    // Функция плавного скролла
    function smoothScrollTo(targetElement) {
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - scrollSettings.offset;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      let startTime = null;

      function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / scrollSettings.duration, 1);

        // Применяем функцию плавности
        const ease = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2; // ease-in-out

        window.scrollTo(0, startPosition + distance * ease);

        if (timeElapsed < scrollSettings.duration) {
          requestAnimationFrame(animation);
        }
      }

      requestAnimationFrame(animation);
    }

    // Находим все ссылки для плавного скролла (добавьте нужные селекторы)
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

    smoothScrollLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId.length > 1) { // Проверяем, что это не просто "#"
          const targetElement = document.querySelector(targetId);

          if (targetElement) {
            // Закрываем мобильное меню если оно открыто
            if (burgerBtn && mobileMenu && burgerBtn.classList.contains('header__burger--active')) {
              burgerBtn.classList.remove('header__burger--active');
              mobileMenu.classList.remove('header__mobile-menu--active');
              document.body.style.overflow = '';
            }

            smoothScrollTo(targetElement);

            // Обновляем URL без перезагрузки страницы (опционально)
            history.pushState(null, null, targetId);
          }
        }
      });
    });
  }

  // Инициализируем плавный скролл
  initSmoothScroll();
});