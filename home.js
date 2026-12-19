
// add the current year to the footer
const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// mark the home link as the current page
const homeLink = document.querySelector(".site-name");

if (
  homeLink &&
  window.location.pathname.endsWith("home.html")
) {
  homeLink.setAttribute("aria-current", "page");
}
