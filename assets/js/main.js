const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        // Chỉ chạy một lần
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  },
);

reveals.forEach((item) => observer.observe(item));
