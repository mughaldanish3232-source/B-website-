
document.addEventListener("DOMContentLoaded", function () {

    // Check website loading
    console.log("Birthday Website Loaded Successfully!");

    // Get Gift Button
    const giftButton = document.getElementById("openGift");

    // Get Gift Message
    const giftMessage = document.getElementById("giftMessage");

    // Open Gift Button
    if (giftButton && giftMessage) {

        giftButton.addEventListener("click", function () {

            giftMessage.style.display = "block";

            giftMessage.innerHTML =
                "🎁 Happy Birthday Tooba! 💖<br><br>" +
                "May Allah bless you with happiness, success and endless smiles! 🌸<br><br>" +
                "You are a wonderful friend. Stay blessed always! 💕";

            giftButton.textContent = "Gift Opened! 💝";

        });

    }

});
