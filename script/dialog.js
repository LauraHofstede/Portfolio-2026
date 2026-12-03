document.querySelectorAll("[data-dialog]").forEach(el => {
    el.addEventListener("click", () => document.getElementById(el.dataset.dialog).showModal());
  });
  document.querySelectorAll("dialog .close").forEach(btn => {
    btn.addEventListener("click", () => btn.closest("dialog").close());
  });
  document.querySelectorAll("dialog").forEach(d => {
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
  });