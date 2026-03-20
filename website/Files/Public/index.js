document.addEventListener("DOMContentLoaded", function () {
  let navToggle = document.getElementById("nav-toggle"),
    navLinks = document.getElementById("nav-links"),
    navbar = document.querySelector(".navbar"),
    sections = document.querySelectorAll("section");

  function updateNavbar() {
    let scrollPosition = window.pageYOffset;
    sections.forEach((section) => {
      let sectionHeight = section.offsetHeight,
        sectionTop = section.offsetTop - navbar.offsetHeight,
        sectionId = section.getAttribute("id"),
        link = document.querySelector(`.nav-link[href*=${sectionId}]`);
      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        link && link.classList.add("active");
        navbar.classList.toggle("scrolled", sectionId !== "home");
      } else {
        link && link.classList.remove("active");
      }
    });
  }

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.classList.contains("nav-link")) {
      navLinks.classList.remove("active");
    }
  });

  window.addEventListener("scroll", updateNavbar);
  updateNavbar();
});

$(document).ready(function () {
  let e = 0,
    t = $(".cards .card_W, .cards .card_M").length,
    n = $(".card_W").outerWidth(!0);
  function r() {
    let t = -e * n;
    $(".cards").css("transform", `translateX(${t}px)`),
      $(".dot").removeClass("active"),
      $(".dot")
        .eq(Math.floor(e / 1))
        .addClass("active");
  }
  $(".arrow.left").click(function () {
    (e = Math.max(0, e - 1)), r();
  }),
    $(".arrow.right").click(function () {
      (e = Math.min(t - 1, e + 1)), r();
    });
}),
  document.addEventListener("DOMContentLoaded", () => {
    let e = document.querySelector(".arrow.left"),
      t = document.querySelector(".arrow.right"),
      n = document.querySelector(".gallery"),
      r = document.querySelector(".box").offsetWidth + 15,
      o = 0,
      l = document.querySelectorAll(".box"),
      a = l.length;
    function d() {
      let e = -o * r;
      n.style.transform = `translateX(${e}px)`;
    }
    e.addEventListener("click", () => {
      o > 0 && (o--, d());
    }),
      t.addEventListener("click", () => {
        o < a - 1 && (o++, d());
      });
  }),
  document.addEventListener("DOMContentLoaded", () => {
    let e = document.querySelector(".slider"),
      t = document.querySelectorAll(".slide"),
      n = document.querySelector(".next"),
      r = document.querySelector(".prev"),
      o = 0;
    function l(n) {
      let r = t.length;
      (o = n >= r ? 0 : n < 0 ? r - 1 : n),
        (e.style.transform = `translateX(-${100 * o}%)`);
    }
    n.addEventListener("click", () => {
      l(o + 1);
    }),
      r.addEventListener("click", () => {
        l(o - 1);
      });
  });
const cardList = document.querySelector(".card-lists"),
  prevButton = document.querySelector(".prev-button"),
  nextButton = document.querySelector(".next-button"),
  cardWidth = document.querySelector(".card").offsetWidth,
  cardContainerWidth = document.querySelector(".card-container").offsetWidth;
let currentIndex = 0;
function updatePosition() {
  cardList.scrollWidth,
    (cardList.style.transform = `translateX(-${currentIndex * cardWidth}px)`);
}
prevButton.addEventListener("click", () => {
  currentIndex > 0 && (currentIndex--, updatePosition());
}),
  nextButton.addEventListener("click", () => {
    let e =
      Math.ceil(cardList.scrollWidth / cardWidth) -
      Math.floor(cardContainerWidth / cardWidth);
    currentIndex < e && (currentIndex++, updatePosition());
  }),
  document.addEventListener("DOMContentLoaded", function () {
    let e = document.querySelector(".prev-button"),
      t = document.querySelector(".next-button"),
      n = document.querySelector(".card-lists"),
      r = Array.from(document.querySelectorAll(".card"));
    r.length;
    let o = 0,
      l;
    function a() {
      let e = r[0].offsetWidth;
      n.style.width = `${e * r.length * 2}px`;
    }
    function d() {
      let e = r[0].offsetWidth;
      n.style.transform = `translateX(-${o * e}px)`;
    }
    function i() {
      l = setInterval(function () {
        o < r.length - 2 ? o++ : (o = 0), d();
      }, 3e3);
    }
    function c() {
      clearInterval(l);
    }
    e.addEventListener("click", function () {
      c(), o > 0 ? o-- : (o = r.length - 2), d(), i();
    }),
      t.addEventListener("click", function () {
        c(), o < r.length - 2 ? o++ : (o = 0), d(), i();
      }),
      window.addEventListener("resize", function () {
        a(), d();
      }),
      r.forEach((e) => {
        let t = e.cloneNode(!0);
        n.appendChild(t);
      }),
      a(),
      d(),
      i();
  }),
  document.addEventListener("DOMContentLoaded", function () {
    new Typed(".text", {
      strings: [
        "Frontend Web Development",
        "Full Stack Web Development",
        "UI/UX Design",
        "Blockchain Development",
        "Cyber Security",
        "Graphic Designing",
      ],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1e3,
      loop: !0,
    });
  }),
  document.addEventListener("DOMContentLoaded", function () {
    new Typed(".text3", {
      strings: [
        "Clone of Amazon",
        "Clone of youtube",
        "Portfolio",
        "Clone of Netflix",
      ],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1e3,
      loop: !0,
    });
  }),
  document.addEventListener("DOMContentLoaded", function () {
    new Typed(".text4", {
      strings: [
        "TECHON 0.1",
        "TECHHON 0.2",
        " OOP IN C++",
        "Master C Labnguage",
      ],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1e3,
      loop: !0,
    });
  }),
  document.addEventListener("DOMContentLoaded", function () {
    new Typed(".text5", {
      strings: [
        "Haider Bukhari",
        "Fareha Ilayas",
        "Aneeba Waseem",
        "Muhammad Ahsan",
        "Muhammad Raz Ali",
        "Muhammad Arslan",
        "Muhammad Hamza Javed",
        "Umair Ismail",
      ],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1e3,
      loop: !0,
    });
  }),
  document.addEventListener("DOMContentLoaded", function () {
    new Typed(".text6", {
      strings: ["Techon 1.0", "Techon 2.0"],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1e3,
      loop: !0,
    });
  }),
  document.addEventListener("DOMContentLoaded", function () {
    let e = document.querySelector(".events-prev-button"),
      t = document.querySelector(".events-next-button"),
      n = document.querySelector(".events-card-lists"),
      r = Array.from(document.querySelectorAll(".events-item")),
      o = 0,
      l;
    function a() {
      let e = r[0].offsetWidth;
      n.style.width = `${e * r.length * 2}px`;
    }
    function d() {
      let e = r[0].offsetWidth;
      n.style.transform = `translateX(-${o * e}px)`;
    }
    function i() {
      l = setInterval(function () {
        o < r.length &&
          ++o === r.length &&
          setTimeout(() => {
            (o = 0),
              (n.style.transition = "none"),
              d(),
              setTimeout(() => {
                n.style.transition = "transform 0.5s ease-in-out";
              }, 20);
          }, 500),
          d();
      }, 3e3);
    }
    function c() {
      clearInterval(l);
    }
    e.addEventListener("click", function () {
      c(), o > 0 ? o-- : (o = r.length - 4), d(), i();
    }),
      t.addEventListener("click", function () {
        c(), o < r.length - 4 ? o++ : (o = 0), d(), i();
      }),
      window.addEventListener("resize", function () {
        a(), d();
      }),
      r.forEach((e) => {
        let t = e.cloneNode(!0);
        n.appendChild(t);
      }),
      a(),
      d(),
      i();
  }),
  document.addEventListener("DOMContentLoaded", function () {
    let e = document.getElementById("card-lists"),
      t = document.getElementById("prev-btn"),
      n = document.getElementById("next-btn"),
      r = document.querySelector(".card").offsetWidth + 40,
      o = 0,
      l = document.querySelectorAll(".card").length;
    function a() {
      let a = -o * r;
      (e.style.transform = `translateX(${a}px)`),
        (t.disabled = 0 === o),
        (n.disabled = o === l - 1);
    }
    n.addEventListener("click", function e() {
      o < l - 1 && (o++, a());
    }),
      t.addEventListener("click", function e() {
        o > 0 && (o--, a());
      }),
      a();
  });
window.onload = function () {
  setTimeout(function () {
    document.getElementById("loader").style.display = "none";
    const elements = document.querySelectorAll("nav, section, footer");
    elements.forEach((element) => {
      element.style.visibility = "visible";
      element.style.opacity = "1";
      
    });
  }, 2000); 
};

