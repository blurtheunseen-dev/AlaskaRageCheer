document.addEventListener("DOMContentLoaded", function () {
  // 1. Header HTML Structure
  const headerHTML = `
    <a class="skip-link" href="#main">Skip to main content</a>
    <nav class="navbar" aria-label="Main">
      <a href="index.html" class="logo">Alaska Rage Cheer</a>
      <button class="menu-toggle" aria-controls="navigation" aria-expanded="false">
        &#9776; MENU
      </button>
      <ul class="nav-menu" id="navigation">
        <li><a href="index.html">Home</a></li>
        <li class="dropdown">
          <button class="dropdown-toggle" aria-controls="teams-links" aria-expanded="false">Teams <span aria-hidden="true">&#9662;</span></button>
          <div class="dropdown-content" id="teams-links"><!-- begin programs teams -->
            <a href="AKTiny.html">Tiny (Ages 4-6)</a>
            <a href="AKMini.html">Mini (Ages 7-8)</a>
            <a href="AKYouth.html">Junior (Ages 9-16)</a>
            <!-- end programs teams --></div>
        </li>
        <li class="dropdown">
          <button class="dropdown-toggle" aria-controls="more-links" aria-expanded="false">More <span aria-hidden="true">&#9662;</span></button>
          <div class="dropdown-content" id="more-links"><!-- begin programs more -->
            <a href="AKTumble.html">Tumbling</a>
            <a href="AKPL.html">Private Lessons</a>
            <!-- end programs more --><a href="shop.html">Fundraiser</a>
            <a href="schedule.html">Schedule & Tuition</a>
          </div>
        </li>
        <li><a href="coaches.html">Coaches</a></li>
        <li><a href="events.html">Events</a></li>
        <li><a href="contact.html">Contact Us</a></li>
      </ul>
    </nav>
  `;

  // 2. Footer HTML Structure with Social Icons & @tag
  const footerHTML = `
    <p><strong>Call / Text:</strong> <a class="contact-link" href="tel:+19079826362">907-982-6362</a> | <strong>Email:</strong> <a class="contact-link" href="mailto:akragecheer@gmail.com">akragecheer@gmail.com</a></p>
    <div class="footer-social">
      <!-- Facebook Link & Icon -->
      <a href="https://www.facebook.com/alaskaragecheer" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
        </svg>
      </a>
      <!-- Instagram Link & Icon -->
      <a href="https://www.instagram.com/alaskaragecheer" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      </a>
      <!-- @tag Handles -->
      <span>@alaskaragecheer</span>
    </div>
    <p class="footer-motto">STRONGER SKILLS. STRONGER YOU. #BUILTINRAGE</p>
  `;

  // 3. Inject into DOM
  const headerElem = document.querySelector("header");
  const footerElem = document.querySelector("footer");

  if (headerElem) headerElem.innerHTML = headerHTML;
  if (footerElem) footerElem.innerHTML = footerHTML;

  if (!headerElem) return;
  const nav = headerElem.querySelector(".navbar");
  const teams = nav.querySelector("#teams-links");
  if (!teams.querySelector("a")) teams.closest(".dropdown").remove();
  const menu = nav.querySelector(".menu-toggle");
  const buttons = [...nav.querySelectorAll(".dropdown-toggle")];
  const mobile = window.matchMedia("(max-width: 960px)");
  const current = location.pathname.split("/").pop() || "index.html";

  for (const link of nav.querySelectorAll(".nav-menu a")) {
    if (link.getAttribute("href") === current) {
      link.setAttribute("aria-current", "page");
      link.closest(".dropdown")?.classList.add("current-group");
    }
  }

  const expanded = button => button.getAttribute("aria-expanded") === "true";
  function showDropdown(selected) {
    for (const button of buttons) {
      button.setAttribute("aria-expanded", String(button === selected));
    }
  }

  function closeMenu() {
    showDropdown(null);
    menu.setAttribute("aria-expanded", "false");
  }

  menu.addEventListener("click", () => {
    if (expanded(menu)) closeMenu();
    else menu.setAttribute("aria-expanded", "true");
  });

  for (const button of buttons) {
    const group = button.parentElement;
    let hoverOnly = false;
    button.addEventListener("click", event => {
      const pin = hoverOnly && event.detail > 0;
      hoverOnly = false;
      showDropdown(pin || !expanded(button) ? button : null);
    });
    group.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse" && !mobile.matches &&
          !nav.querySelector(".dropdown-content a:focus") && !expanded(button)) {
        hoverOnly = true;
        showDropdown(button);
      }
    });
    group.addEventListener("pointerleave", () => {
      hoverOnly = false;
      if (!mobile.matches && expanded(button) && !group.contains(document.activeElement)) {
        showDropdown(null);
      }
    });
  }

  nav.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const open = buttons.find(expanded);
    if (open) {
      showDropdown(null);
      open.focus();
    } else if (expanded(menu)) {
      closeMenu();
      menu.focus();
    }
  });

  document.addEventListener("click", event => {
    if (!nav.contains(event.target) || event.target.closest("a")) closeMenu();
  });
  document.addEventListener("focusin", event => {
    if (!nav.contains(event.target)) closeMenu();
    // Let taps finish before collapsing a group that would move the target.
    else if (event.target.matches(":focus-visible")) {
      const open = buttons.find(expanded);
      if (open && !open.parentElement.contains(event.target)) showDropdown(null);
    }
  });
  mobile.addEventListener("change", closeMenu);
});
