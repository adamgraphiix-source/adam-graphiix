console.log("Website running successfully");
let images = document.querySelectorAll(".gallery img");
let popup = document.getElementById("popup");
let popupImg = document.getElementById("popupImg");
let closePopup = document.getElementById("closePopup");

images.forEach(img => {
    img.addEventListener("click", () => {
        popup.style.display = "flex";
        popupImg.src = img.src;
    });
});

// إغلاق عند الضغط على X
closePopup.addEventListener("click", () => {
    popup.style.display = "none";
});

// إغلاق عند الضغط خارج الصورة
popup.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});