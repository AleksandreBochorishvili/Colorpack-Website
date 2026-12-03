const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".mobile-menu-close");
const navigation = document.querySelector("#primary-navigation");
const menuBackdrop = document.querySelector(".menu-backdrop");
const mobileViewport = window.matchMedia("(max-width: 500px)");

function setMenuOpen(isOpen, returnFocus = false) {
  const shouldOpen = isOpen && mobileViewport.matches;

  navigation.classList.toggle("is-open", shouldOpen);
  navigation.inert = mobileViewport.matches && !shouldOpen;
  menuBackdrop.hidden = !shouldOpen;
  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
  menuToggle.setAttribute("aria-label", shouldOpen ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", shouldOpen);

  if (shouldOpen) {
    menuClose.focus();
  } else if (returnFocus && mobileViewport.matches) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

menuClose.addEventListener("click", () => setMenuOpen(false, true));
menuBackdrop.addEventListener("click", () => setMenuOpen(false, true));

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false, true);
  }
});

mobileViewport.addEventListener("change", (event) => {
  if (!event.matches) {
    setMenuOpen(false);
  }
});

setMenuOpen(false);
