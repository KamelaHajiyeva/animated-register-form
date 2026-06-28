const character = document.getElementById("character");
const form = document.getElementById("registerForm");
const inputs = document.querySelectorAll(".input-group input");
const inputGroups = document.querySelectorAll(".input-group");
const button = document.querySelector(".btn-next");

inputs.forEach((input, index) => {
  input.addEventListener("focus", () => {
    inputGroups[index].style.transform = "scale(1.03)";
    inputGroups[index].style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";

    gsap.to(character, {
      x: index === 0 ? 25 : 45,
      rotation: index === 0 ? -8 : 8,
      duration: 0.4,
      ease: "power2.out"
    });
  });

  input.addEventListener("blur", () => {
    inputGroups[index].style.transform = "scale(1)";
    inputGroups[index].style.boxShadow = "none";

    gsap.to(character, {
      x: 0,
      rotation: 0,
      duration: 0.4,
      ease: "power2.out"
    });
  });
});

button.addEventListener("mouseenter", () => {
  gsap.to(character, {
    scale: 1.12,
    rotation: 10,
    duration: 0.3
  });
});

button.addEventListener("mouseleave", () => {
  gsap.to(character, {
    scale: 1,
    rotation: 0,
    duration: 0.3
  });
});

form.addEventListener("submit", function(e) {
  e.preventDefault();

  button.textContent = "REGISTERED!";

  gsap.to(character, {
    y: -60,
    rotation: 360,
    duration: 0.8,
    ease: "back.out(2)",
    onComplete: () => {
      gsap.to(character, {
        y: 0,
        rotation: 0,
        duration: 0.5,
        ease: "bounce.out"
      });
    }
  });
});