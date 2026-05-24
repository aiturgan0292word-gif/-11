window.addEventListener("load", () => {

    const intro = document.getElementById("intro");
    const music = document.getElementById("bg-music");
    const btn = document.getElementById("explore-btn");

    setTimeout(() => {
        if (intro) {
            intro.classList.add("open");
        }
    }, 2000);

    setTimeout(() => {
        if (intro) {
            intro.style.display = "none";
        }
    }, 5000);

    document.body.addEventListener("click", () => {

        if (music) {

            music.volume = 0.5;

            music.play().catch(err => {
                console.log("Музыка заблокирована:", err);
            });

        }

    }, { once: true });

    if (btn) {

        btn.addEventListener("click", () => {

            window.scrollTo({
                top: window.innerHeight,
                behavior: "smooth"
            });

        });

    }

});


function enterGame() {

    window.location.href = "game.html";

}

function goHome() {
    window.location.href = "index.html";
}


function choice(type) {

    const story = document.getElementById("story");
    const voice = document.getElementById("voice");

    if (voice) {
        voice.play();
    }

    if (type === "power") {

        story.innerHTML =
        "👑 Ты выбрала путь власти. Дворец склоняется перед тобой.";

    } else {

        story.innerHTML =
        "❤️ Ты выбрала любовь. Сердце султана теперь принадлежит тебе.";

    }

}


function goGallery() {

    window.location.href = "index.html";

}