/* Samarkand in Code - the four extra features
   1. Menu button on phones
   2. Light / dark theme switch that remembers the choice
   3. Project filter (Projects page)
   4. Lightbox preview of the screenshots (Projects page)
   Without JavaScript the site still works: the links are always visible,
   the filter stays hidden and a screenshot link simply opens the big image. */

"use strict";

/* ---------- 1. Menu button on phones ---------- */

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-nav");

function setMenu(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
}

if (menuButton && siteNav) {
    menuButton.addEventListener("click", function () {
        setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
            setMenu(false);
            menuButton.focus();
        }
    });
}

/* ---------- 2. Light / dark theme ---------- */

const themeButton = document.querySelector(".theme-toggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function savedTheme() {
    try {
        return localStorage.getItem("theme");
    } catch (error) {
        return null;                    // storage can be blocked: then we just follow the system
    }
}

function currentTheme() {
    return document.documentElement.dataset.theme || (systemDark.matches ? "dark" : "light");
}

function showThemeState() {
    themeButton.setAttribute("aria-pressed", String(currentTheme() === "dark"));
}

if (themeButton) {
    showThemeState();

    themeButton.addEventListener("click", function () {
        const next = currentTheme() === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem("theme", next);
        } catch (error) {
            /* the theme still changes for this visit */
        }
        showThemeState();
    });

    systemDark.addEventListener("change", function () {
        if (!savedTheme()) {
            showThemeState();
        }
    });
}

/* ---------- 3. Project filter ---------- */

const filterBar = document.querySelector(".filters");

if (filterBar) {
    const filterButtons = filterBar.querySelectorAll("button[data-filter]");
    const projectCards = document.querySelectorAll(".projects-grid .card");
    const status = filterBar.querySelector(".filter-status");
    filterBar.hidden = false;           // show the filter only when JavaScript works

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const tag = button.dataset.filter;
            let shown = 0;

            projectCards.forEach(function (card) {
                const match = tag === "all" || card.dataset.tags.split(" ").includes(tag);
                card.hidden = !match;
                if (match) {
                    shown += 1;
                }
            });

            filterButtons.forEach(function (other) {
                other.setAttribute("aria-pressed", String(other === button));
            });

            status.textContent = tag === "all"
                ? "Showing all " + shown + " projects"
                : "Showing " + shown + " of " + projectCards.length + " projects: " + button.textContent;
        });
    });
}

/* ---------- 4. Lightbox preview ---------- */

const lightbox = document.getElementById("lightbox");

if (lightbox && typeof lightbox.showModal === "function") {
    const bigImage = lightbox.querySelector("img");
    const bigTitle = lightbox.querySelector("#lightbox-title");
    const siteLink = lightbox.querySelector("#lightbox-link");
    let opener = null;

    document.querySelectorAll("a.preview").forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();         // without JavaScript the link just opens the image
            opener = link;
            bigImage.src = link.href;
            bigImage.alt = link.querySelector("img").alt;
            bigTitle.textContent = link.dataset.title;
            siteLink.href = link.dataset.site;
            lightbox.showModal();
        });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
        lightbox.close();
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {    // a click on the dark backdrop
            lightbox.close();
        }
    });

    lightbox.addEventListener("close", function () {
        if (opener) {
            opener.focus();                 // keyboard users return to the screenshot they opened
        }
    });
}
