function goToPage2() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
}

function checkPassword() {
    const pass = document.getElementById("password").value;
    if (pass.toLowerCase() === "love") {
        document.getElementById("page2").classList.remove("active");
        document.getElementById("page3").classList.add("active");
    } else {
        document.getElementById("error").textContent = "Wrong word, try again ❤️";
    }
}

function goToPage4() {
    document.getElementById("page3").classList.remove("active");
    document.getElementById("page4").classList.add("active");
}

function yesClicked() {
    document.getElementById("page4").classList.remove("active");
    document.getElementById("page5").classList.add("active");
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 6000);
}

setInterval(createHeart, 300);
