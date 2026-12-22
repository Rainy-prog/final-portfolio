document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  document.querySelectorAll("#mainNav .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (nav.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(nav).hide();
    });
  });
  const topButton = document.getElementById("backToTop");
  const update = () => topButton.classList.toggle("show", window.scrollY > 480);
  window.addEventListener("scroll", update, {passive:true});
  update();
  topButton.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
});