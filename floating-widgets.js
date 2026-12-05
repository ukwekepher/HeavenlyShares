document.addEventListener("DOMContentLoaded", function () {
  const card = document.getElementById("hsRechargeCard");
  const miniButton = document.getElementById("hsMiniButton");
  const closeButton = document.getElementById("hsCloseCard");

  if (!card || !miniButton) return;

  function setCardOpen(isOpen) {
    card.hidden = !isOpen;
    miniButton.classList.toggle("hs-visible", !isOpen);
    miniButton.setAttribute("aria-expanded", String(isOpen));
  }

  setCardOpen(false);

  miniButton.addEventListener("click", function () {
    setCardOpen(true);
    if (closeButton) closeButton.focus();
  });

  if (closeButton) {
    closeButton.addEventListener("click", function () {
      setCardOpen(false);
      miniButton.focus();
    });
  }
});
