function showPage(page) {
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.add("d-none");
  });

  document.getElementById(page).classList.remove("d-none");

  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.remove("active");
  });

  event.target.classList.add("active");
}
