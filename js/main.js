// 다크 모드 토글 초기화
// 초기 테마 적용은 index.html head의 동기 스크립트가 담당하므로, 여기서는 클릭 핸들러만 등록한다.
function initDarkMode() {
  var toggleButton = document.getElementById('dark-mode-toggle');
  var sunIcon = document.getElementById('icon-sun');
  var moonIcon = document.getElementById('icon-moon');
  if (!toggleButton) return;

  function syncIcons() {
    var isDark = document.documentElement.classList.contains('dark');
    sunIcon.classList.toggle('hidden', !isDark);
    moonIcon.classList.toggle('hidden', isDark);
    toggleButton.setAttribute('aria-pressed', String(isDark));
  }

  syncIcons();

  toggleButton.addEventListener('click', function () {
    var isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    syncIcons();
  });
}

// 모바일 햄버거 메뉴 열기/닫기 초기화
function initMobileMenu() {
  var menuButton = document.getElementById('mobile-menu-button');
  var menu = document.getElementById('mobile-menu');
  var hamburgerIcon = document.getElementById('icon-hamburger');
  var closeIcon = document.getElementById('icon-close');
  if (!menuButton || !menu) return;

  function closeMenu() {
    menu.classList.add('hidden');
    hamburgerIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    var isHidden = menu.classList.toggle('hidden');
    hamburgerIcon.classList.toggle('hidden', !isHidden);
    closeIcon.classList.toggle('hidden', isHidden);
    menuButton.setAttribute('aria-expanded', String(!isHidden));
  }

  menuButton.addEventListener('click', toggleMenu);

  // 메뉴 안의 링크를 클릭하면 자동으로 메뉴를 닫는다.
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });
}

// 네비게이션 앵커 클릭 시 고정 헤더 높이를 보정한 부드러운 스크롤 처리
function initSmoothScroll() {
  var header = document.querySelector('header');
  var headerOffset = header ? header.offsetHeight : 0;

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var targetId = link.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    });
  });
}

// 스크롤 위치에 따라 현재 섹션에 해당하는 네비 링크를 하이라이트 (scroll-spy)
function initScrollSpy() {
  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.nav-link');
  var header = document.querySelector('header');
  var headerOffset = header ? header.offsetHeight : 0;

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('text-teal-700', isActive);
      link.classList.toggle('dark:text-teal-400', isActive);
      link.classList.toggle('bg-teal-50', isActive);
      link.classList.toggle('dark:bg-teal-500/10', isActive);
      link.classList.toggle('font-semibold', isActive);
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    { rootMargin: '-' + headerOffset + 'px 0px -60% 0px' }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

// 섹션이 뷰포트에 처음 들어올 때 한 번만 페이드인 애니메이션 실행
function initScrollAnimations() {
  var revealElements = document.querySelectorAll('.reveal');
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    revealElements.forEach(function (el) {
      el.classList.add('revealed');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach(function (el) {
    observer.observe(el);
  });
}

// 맨 위로 이동 버튼
function initBackToTop() {
  var backToTopButton = document.getElementById('back-to-top');
  if (!backToTopButton) return;

  backToTopButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initDarkMode();
  initMobileMenu();
  initSmoothScroll();
  initScrollSpy();
  initScrollAnimations();
  initBackToTop();
});
