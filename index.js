// select h1 correctly
const title = document.querySelector(".wave-text h1");

// store original text
const text = title.innerText;

// clear h1
title.innerHTML = "";

// split text into spans (JS only)
text.split("").forEach((char) => {
  const span = document.createElement("span");
  span.innerText = char === " " ? "\u00A0" : char;

  // inline style (no CSS file)
  span.style.display = "inline-block";

  title.appendChild(span);
});

const letters = title.querySelectorAll("span");

// mouse wave effect
title.addEventListener("mousemove", (e) => {
  const rect = title.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;

  letters.forEach((letter) => {
    const letterX = letter.offsetLeft;
    const distance = Math.abs(mouseX - letterX);

    gsap.to(letter, {
      y: -Math.max(0, 30 - distance / 6),
      duration: 0.25,
      ease: "power3.out",
    });
  });
});

// reset on mouse leave
title.addEventListener("mouseleave", () => {
  gsap.to(letters, {
    y: 0,
    duration: 0.7,
    ease: "power3.out",
  });
});
