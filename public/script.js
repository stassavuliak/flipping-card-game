const cardWrap = document.querySelector(".card-wrap");

cardWrap.addEventListener("click", (event) => {
  const card = event.target.closest(".card");

  if (!card) return;

  card.classList.add("flipped");

  setTimeout(() => {
    card.classList.remove("flipped");
  }, 2000);
});
