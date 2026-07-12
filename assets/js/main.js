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

// //Hieu ung dem
// const counters = document.querySelectorAll(".counter");

// function animateCounter(counter) {
//   const target = Number(counter.dataset.target);
//   const suffix = counter.dataset.suffix || "";
//   const duration = 1500;
//   const startTime = performance.now();

//   function update(currentTime) {
//     const progress = Math.min((currentTime - startTime) / duration, 1);
//     const value = Math.floor(progress * target);

//     counter.textContent = value + suffix;

//     if (progress < 1) {
//       requestAnimationFrame(update);
//     }
//   }

//   requestAnimationFrame(update);
// }

// const observer = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         animateCounter(entry.target);
//         observer.unobserve(entry.target);
//       }
//     });
//   },
//   {
//     threshold: 0.5,
//   },
// );

// counters.forEach((counter) => observer.observe(counter));
