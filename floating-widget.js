
document.addEventListener("DOMContentLoaded", function () {
    const miniButton = document.getElementById("hsMiniButton");
    const rechargeCard = document.getElementById("hsRechargeCard");
    const closeButton = document.getElementById("hsCloseCard");

    if (!miniButton || !rechargeCard) {
        console.warn("Heavenly Shares floating widget elements were not found.");
        return;
    }

    function openRechargeCard() {
        rechargeCard.hidden = false;
        miniButton.hidden = true;
        miniButton.setAttribute("aria-expanded", "true");
    }

    function closeRechargeCard() {
        rechargeCard.hidden = true;
        miniButton.hidden = false;
        miniButton.setAttribute("aria-expanded", "false");
    }

    miniButton.addEventListener("click", openRechargeCard);

    if (closeButton) {
        closeButton.addEventListener("click", closeRechargeCard);
    }

    // Close the card with Escape on a keyboard.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !rechargeCard.hidden) {
            closeRechargeCard();
            miniButton.focus();
        }
    });

    // Keep the WhatsApp button available.
    const whatsappButton = document.querySelector(".hs-whatsapp-float");

    if (whatsappButton) {
        whatsappButton.hidden = false;
    }

    // Restore the correct initial state.
    rechargeCard.hidden = true;
    miniButton.hidden = false;
    miniButton.setAttribute("aria-expanded", "false");
});
