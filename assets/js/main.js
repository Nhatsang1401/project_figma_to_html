const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.25,
  },
);

reveals.forEach((item) => observer.observe(item));

//cap nhat dot
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slider.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach((dot) => dot.classList.remove("active"));

  dots[index].classList.add("active");
}
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    current = index;

    showSlide(current);
  });
});

let timer = setInterval(nextSlide, 4000);

slider.addEventListener("mouseenter", () => {
  clearInterval(timer);
});

slider.addEventListener("mouseleave", () => {
  timer = setInterval(nextSlide, 4000);
});
