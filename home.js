(() => {
  const menu = document.getElementById("site-menu");
  const opener = document.querySelector("[data-menu-open]");
  const close = document.querySelector("[data-menu-close]");
  if (!menu || !opener || !close) return;
  opener.addEventListener("click", () => menu.showModal());
  close.addEventListener("click", () => menu.close());
})();
