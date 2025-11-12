// =======================================
// Parallax for hero image
// =======================================
(function () {
  const media = document.querySelector(".hero-media .media");
  if (!media) return;

  const onScroll = () => {
    const rect = media.closest(".hero-media").getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = 1 - Math.min(Math.max(rect.top / vh, 0), 1);
    const translate = Math.round(progress * 10);
    media.style.transform = `translateY(${translate}px)`;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

// =======================================
// Universal Intersection Observer for fade/zoom effects
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(
    ".fade-left, .fade-right, .fade-left-zoom, .fade-right-zoom, .fade-up, .slide-in, .zoom-in"
  );

  if (!revealElements.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    revealElements.forEach((el) => el.classList.add("is-inview"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((el) => observer.observe(el));
});

// =======================================
// Typewriter effect for HERO headline
// =======================================
(function () {
  const el = document.getElementById("typewriter");
  if (!el) return;

  const text = el.getAttribute("data-text") || "";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    el.textContent = text;
    return;
  }

  let i = 0;
  el.textContent = "";
  const speed = 45;

  const timer = setInterval(() => {
    i++;
    el.textContent = text.slice(0, i);
    if (i >= text.length) clearInterval(timer);
  }, speed);
})();

// =======================================
// Fade-up scroll animation (global)
// =======================================
const fadeUps = document.querySelectorAll(".fade-up");
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.2 }
);
fadeUps.forEach((el) => fadeObserver.observe(el));

// =======================================
// Typewriter effect — "The Morphora Approach"
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const textElement = document.getElementById("typewriter-text");
  if (!textElement) return;

  const line1 = "THE MORPHORA";
  const line2 = "APPROACH";
  let i = 0,
    j = 0;
  let typed = false;

  function typeLine1() {
    if (i < line1.length) {
      textElement.innerHTML = `<span>${line1.slice(0, i + 1)}</span>`;
      i++;
      setTimeout(typeLine1, 100);
    } else {
      setTimeout(typeLine2, 400); // soft pause before second line
    }
  }

  function typeLine2() {
    if (j < line2.length) {
      textElement.innerHTML = `<span>${line1}</span><br><span>${line2.slice(0, j + 1)}</span>`;
      j++;
      setTimeout(typeLine2, 100);
    } else {
      textElement.style.borderRight = "none";
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !typed) {
          typed = true;
          textElement.innerHTML = "";
          typeLine1();
        }
      });
    },
    { threshold: 0.4 }
  );

  const aboutSection = document.querySelector(".about-morphora");
  if (aboutSection) observer.observe(aboutSection);
});


const items = document.querySelectorAll('.portfolio-item');
let current = 0;

window.addEventListener('scroll', () => {
  const section = document.querySelector('.portfolio-section');
  const rect = section.getBoundingClientRect();
  
  if(rect.top < window.innerHeight && rect.bottom > 0){
    let progress = 1 - (rect.bottom / (window.innerHeight + rect.height));
    let index = Math.floor(progress * items.length);
    if(index >= items.length) index = items.length - 1;
    
    if(index !== current){
      items[current].classList.remove('active');
      items[index].classList.add('active');
      current = index;
    }
  }
});


// Portfolio Scroll Switch
document.addEventListener("DOMContentLoaded", function() {
  const portfolioItems = document.querySelectorAll(".portfolio-item");
  let currentIndex = 0;

  // Show first item initially
  portfolioItems[currentIndex].classList.add("active");

  window.addEventListener("scroll", () => {
    // Get scroll position relative to portfolio section
    const portfolioSection = document.querySelector(".portfolio-section");
    const sectionTop = portfolioSection.offsetTop;
    const sectionHeight = portfolioSection.offsetHeight;
    const scrollY = window.scrollY + window.innerHeight / 2;

    // Only trigger when in portfolio section
    if (scrollY > sectionTop && scrollY < sectionTop + sectionHeight) {
      // Calculate which portfolio item to show (4 items in total)
      const itemHeight = sectionHeight / portfolioItems.length;
      const index = Math.floor((scrollY - sectionTop) / itemHeight);

      if (index !== currentIndex && index < portfolioItems.length) {
        portfolioItems[currentIndex].classList.remove("active");
        portfolioItems[index].classList.add("active");
        currentIndex = index;
      }
    }
  });
});


const portfolioItems = document.querySelectorAll('.portfolio-item');
let currentIndex = 0;

function showPortfolio(index) {
  portfolioItems.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });
}

// Scroll detection
window.addEventListener('wheel', (e) => {
  if (e.deltaY > 0) { // Scroll down
    currentIndex = (currentIndex + 1) % portfolioItems.length;
  } else { // Scroll up
    currentIndex = (currentIndex - 1 + portfolioItems.length) % portfolioItems.length;
  }
  showPortfolio(currentIndex);
});


const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    // Close other items
    faqItems.forEach(i => {
      if (i !== item) {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = null;
      }
    });

    // Toggle current
    if (item.classList.contains('active')) {
      item.classList.remove('active');
      answer.style.maxHeight = null;
    } else {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});
