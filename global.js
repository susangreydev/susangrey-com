const INTRO_MS = 1800;

const banner = document.querySelector("#banner-img");
const portrait = document.querySelector("#portrait");
const portraitLink = document.querySelector("#portrait-link");

function onImageError(image, fallback) {
  image.addEventListener("error", fallback, { once: true });
  if (image.complete && !image.naturalWidth) fallback();
}
onImageError(banner, () => { banner.hidden = true; });
onImageError(portrait, () => { portraitLink.hidden = true; });

function playIntro() {
  const intro = document.querySelector("#intro");
  const image = document.querySelector("#intro-img");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || banner.hidden || location.hash || !intro.showModal) return;

  intro.showModal();
  let timer;// = setTimeout(closeIntro, 1800);
  function closeIntro() {
    if (intro.open) intro.close();
  }
  function fadeOut() {
    if (!intro.open || motion.matches || !intro.animate) return closeIntro();
    intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: "ease-out", fill: "forwards" })
      .finished.then(closeIntro, closeIntro);
  }
  function onMotionChange(event) {
    if (event.matches) closeIntro();
  }
  intro.addEventListener("close", () => {
    clearTimeout(timer);
    motion.removeEventListener("change", onMotionChange);
  }, { once: true });
  //document.querySelector("#skip").addEventListener("click", closeIntro);
  motion.addEventListener("change", onMotionChange);
  image.addEventListener("error", closeIntro, { once: true });
  image.addEventListener("load", () => {
    if (!intro.open) return;
    //clearTimeout(timer);
    timer = setTimeout(fadeOut, INTRO_MS);
  }, { once: true });
  image.src = banner.currentSrc || banner.src;
}
playIntro();

const lightbox = document.querySelector("#lightbox");
if (lightbox.showModal) {
  portraitLink.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lightbox.querySelector("img").src = portraitLink.href;
    lightbox.showModal();
  });
  lightbox.addEventListener("click", () => lightbox.close());
}

const copyEmail = document.querySelector("#copy-email");
const email = document.querySelector("#email");
const statusText = document.querySelector("#copy-status");
if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      statusText.textContent = "Email address copied.";
    } catch {
      statusText.textContent = "Select the email address to copy it.";
    }
  });
}

document.getElementById("fb").addEventListener("click", () => {
  window.open("https://www.facebook.com/susangreymusic/");
});
