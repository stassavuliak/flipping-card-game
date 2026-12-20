const card = document.querySelector(".card");

card.addEventListener("click", function () {
  card.classList.toggle("flipped");

  setTimeout(() => {
    card.classList.remove("flipped");
  }, 2000);
});
