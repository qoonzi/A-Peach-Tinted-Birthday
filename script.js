

// NAVIGASI HALAMAN

const pages = document.querySelectorAll(".page");

function showPage(number) {
    pages.forEach((page, index) => {
        page.classList.toggle("active", index === number - 1);
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// SURAT

const openLetter = document.getElementById("openLetter");
const letterModal = document.getElementById("letterModal");

openLetter.addEventListener("click", () => {
    openLetter.classList.add("open");

    setTimeout(() => {
        letterModal.classList.add("show");
    }, 350);
});

function closeLetter() {
    letterModal.classList.remove("show");
}

document.getElementById("closeLetter")
    .addEventListener("click", closeLetter);

letterModal.addEventListener("click", (e) => {
    if (e.target === letterModal) {
        closeLetter();
    }
});

document.getElementById("toGame")
    .addEventListener("click", () => {
        closeLetter();
        showPage(2);
    });


// GAME JAEHYUN

const tiles = document.querySelectorAll(".tile");

const jaehyunTiles = [1, 3, 5];

let found = 0;

tiles.forEach((tile, index) => {

    tile.addEventListener("click", () => {

        if (tile.disabled || found === 3) return;

        tile.disabled = true;

        if (jaehyunTiles.includes(index)) {

            tile.innerHTML = `
                <img src="jaehyun-game.jpg"
                     alt="Jaehyun">
            `;

            tile.classList.add("found");

            found++;

            document.getElementById("score")
                .textContent = `${found} / 3`;

            const messages = [
                "You found Jaehyun!",
                "Two Jaehyun found!",
                "You found all three! ♡"
            ];

            document.getElementById("gameNote")
                .textContent = messages[found - 1];

            // JIKA SEMUA FOTO JAEHYUN DITEMUKAN
            if (found === 3) {

                document.getElementById("gameNote")
                    .textContent =
                    "Congratulations! You found all Jaehyun! ♡";

                setTimeout(() => {

                    document.getElementById("gameCard")
                        .classList.add("hidden");

                    document.getElementById("wishCard")
                        .classList.remove("hidden");

                }, 650);

            }

        } else {

            tile.textContent = "·";
            tile.classList.add("miss");

        }

    });

});


// NAVIGASI KE HADIAH BUNGA

document.getElementById("toFlowers")
    .addEventListener("click", () => {
        showPage(3);
    });


// NAVIGASI KE HADIAH KOPI

document.getElementById("toCoffee")
    .addEventListener("click", () => {
        showPage(4);
    });


// ULANGI WEBSITE

document.getElementById("restart")
    .addEventListener("click", () => {

        found = 0;

        tiles.forEach(tile => {
            tile.disabled = false;
            tile.textContent = "?";
            tile.className = "tile";
        });

        document.getElementById("score")
            .textContent = "0 / 3";

        document.getElementById("gameNote")
            .textContent = "Good luck, birthday! ♡";

        document.getElementById("gameCard")
            .classList.remove("hidden");

        document.getElementById("wishCard")
            .classList.add("hidden");

        openLetter.classList.remove("open");

        closeLetter();

        showPage(1);

    });
