// ========================================
// ELEMENTS
// ========================================

const noButton =
    document.getElementById("noButton");

const yesButton =
    document.getElementById("yesButton");

const flowerContainer =
    document.getElementById("flower-container");

const buttonContainer =
    document.querySelector(".button-container");


// ========================================
// YES BUTTON
// ========================================

if (yesButton) {

    yesButton.addEventListener("click", () => {

        window.location.href =
            "pages/yes.html";

    });

}


// ========================================
// NO BUTTON
// ========================================

if (
    noButton &&
    buttonContainer
) {

    function moveNoButton() {

        // Pastikan posisi absolute
        noButton.style.position =
            "absolute";


        // Ukuran area tombol
        const areaWidth =
            buttonContainer.clientWidth;

        const areaHeight =
            buttonContainer.clientHeight;


        // Ukuran NO
        const buttonWidth =
            noButton.offsetWidth;

        const buttonHeight =
            noButton.offsetHeight;


        // Jarak aman
        const padding = 8;


        // Batas gerakan
        const maxX =
            areaWidth -
            buttonWidth -
            padding;

        const maxY =
            areaHeight -
            buttonHeight -
            padding;


        // Random position
        const randomX =
            Math.random() *
            Math.max(
                0,
                maxX - padding
            ) + padding;


        const randomY =
            Math.random() *
            Math.max(
                0,
                maxY - padding
            ) + padding;


        // Apply position
        noButton.style.left =
            `${randomX}px`;

        noButton.style.top =
            `${randomY}px`;


        // Animasi kecil
        noButton.animate(
            [
                {
                    transform:
                        "scale(0.85)"
                },
                {
                    transform:
                        "scale(1.08)"
                },
                {
                    transform:
                        "scale(1)"
                }
            ],
            {
                duration: 200,
                easing: "ease-out"
            }
        );

    }


    // Desktop
    noButton.addEventListener(
        "mouseenter",
        moveNoButton
    );


    // Mobile
    noButton.addEventListener(
        "touchstart",
        (event) => {

            event.preventDefault();

            moveNoButton();

        },
        {
            passive: false
        }
    );


    // Click
    noButton.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            moveNoButton();

        }
    );

}


// ========================================
// FLOWER SYSTEM 🌸
// ========================================

function createFlower() {

    // Kalau container tidak ada,
    // hentikan fungsi
    if (!flowerContainer) {
        return;
    }


    const flower =
        document.createElement("div");


    flower.className =
        "falling-flower";


    // Variasi bunga
    const flowers = [
        "🌸",
        "🌷",
        "🌺",
        "🌼"
    ];


    flower.textContent =
        flowers[
            Math.floor(
                Math.random() *
                flowers.length
            )
        ];


    // Posisi horizontal
    flower.style.left =
        `${Math.random() * 100}vw`;


    // Ukuran
    const size =
        Math.random() * 14 + 16;


    flower.style.fontSize =
        `${size}px`;


    // Kecepatan
    const duration =
        Math.random() * 5 + 5;


    flower.style.animationDuration =
        `${duration}s`;


    // Delay
    flower.style.animationDelay =
        `${Math.random() * 1.5}s`;


    // Rotasi random
    flower.style.transform =
        `rotate(${Math.random() * 360}deg)`;


    // Masukkan ke halaman
    flowerContainer.appendChild(
        flower
    );


    // Hapus setelah selesai
    setTimeout(() => {

        flower.remove();

    }, (duration + 2) * 1000);

}


// ========================================
// START FLOWERS
// ========================================

// Bunga muncul setiap 350ms
setInterval(
    createFlower,
    350
);


// ========================================
// INITIAL FLOWERS
// ========================================

for (
    let i = 0;
    i < 15;
    i++
) {

    setTimeout(
        createFlower,
        i * 200
    );

}