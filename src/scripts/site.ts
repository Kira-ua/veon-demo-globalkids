// Mobile menu (focus returns to the button), bottom dock visibility. Without JS the menu is a static list and the dock is hidden.
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
if (menuBtn && menu) {
  const open = () => {
    menu.classList.add("is-open");
    menuBtn.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("menu-open");
    menu.querySelector<HTMLElement>("a")?.focus();
  };
  const close = (returnFocus = true) => {
    menu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("menu-open");
    if (returnFocus) menuBtn.focus();
  };
  menuBtn.addEventListener("click", () => (menu.classList.contains("is-open") ? close() : open()));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) close(); });
  menu.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t === menu || t.closest("a")) close(t.closest("a") ? false : true);
  });
  window.matchMedia("(min-width: 1100px)").addEventListener("change", (m) => { if (m.matches) close(false); });
}

const dock = document.querySelector<HTMLElement>("[data-dock]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("kontakty");
if (dock && hero && contacts && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => dock.classList.toggle("is-on", !heroVisible && !contactsVisible);
  new IntersectionObserver((e) => { heroVisible = e[0].isIntersecting; update(); }, { rootMargin: "-120px 0px 0px 0px" }).observe(hero);
  new IntersectionObserver((e) => { contactsVisible = e[0].isIntersecting; update(); }).observe(contacts);
}
