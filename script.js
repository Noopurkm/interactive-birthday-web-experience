/* -------------------------
   GET ELEMENTS
------------------------- */
const backgroundMusic =
    document.getElementById(
        "backgroundMusic"
    );
const scenes = document.querySelectorAll(".scene");

const startBtn = document.getElementById("startBtn");
const memoryBtn = document.getElementById("memoryBtn");
const letterBtn = document.getElementById("letterBtn");
const finalBtn = document.getElementById("finalBtn");
const blowBtn = document.getElementById("blowBtn");
const cake = document.querySelector(".cake");
const blowText = document.getElementById("blowText");
const photoBtn = document.getElementById("photoBtn");


const letterText = document.getElementById("letterText");


/* -------------------------
   CHANGE SCENE
------------------------- */

function showScene(sceneId) {

    scenes.forEach(scene => {
        scene.classList.remove("active");
    });

    document.getElementById(sceneId).classList.add("active");
}


/* -------------------------
   START
------------------------- */

startBtn.addEventListener("click", () => {

    showScene("birthday");

    backgroundMusic.volume = 0.35;

    backgroundMusic.play()
        .catch(error => {

            console.log(
                "Music could not start:",
                error
            );

        });

});


/* -------------------------
   MEMORIES
------------------------- */

memoryBtn.addEventListener("click", () => {

    showScene("cake");

});


/* -------------------------
   LETTER
------------------------- */

letterBtn.addEventListener("click", () => {

    showScene("letter");

    typeLetter();

});


/* -------------------------
   LETTER CONTENT
------------------------- */

const message = `
Happy Birthday to you! ❤️

Wishing you a beautiful year filled with happiness, success, good health and lots of amazing memories!

We’ve shared so many random conversations, stupid jokes and unforgettable moments over the years, and I’m genuinely grateful to have a friend like you.

And a big CONGRATULATIONS on your new job! 🥳 I’m really happy and proud to see you start this new chapter.

I hope this job brings you lots of learning, growth, opportunities and success.

Keep believing in yourself, keep growing, and most importantly, keep being the same crazy Kartik we know. 😂

Happy Birthday once again! ❤️
`;


/* -------------------------
   TYPEWRITER EFFECT
------------------------- */

function typeLetter() {

    let index = 0;

    letterText.innerHTML = "";

    function type() {

        if (index < message.length) {

            letterText.innerHTML += message.charAt(index);

            index++;

            setTimeout(type, 18);

        } else {

            setTimeout(() => {

                finalBtn.classList.add("show");

            }, 800);

        }

    }

    type();
}


/* -------------------------
   FINAL SCENE
------------------------- */

finalBtn.addEventListener("click", () => {

    showScene("final");

    celebrationBurst();

});
blowBtn.addEventListener("click", () => {

    cake.classList.add("candles-out");

    blowText.innerHTML = "✨ Make a wish... ✨";

    blowBtn.style.display = "none";

    createBirthdayReveal();

});
function createBirthdayReveal() {

    const reveal = document.createElement("div");

    reveal.classList.add("happy-reveal");

    reveal.innerHTML = `
        <h1>
            HAPPY<br>
            <span>BIRTHDAY! 🎉</span>
        </h1>

        <p>
            May this year be your best one yet. ❤️
        </p>

        <button id="afterCakeBtn">
            Continue →
        </button>
    `;

    document.querySelector("#cake .cake-content")
        .appendChild(reveal);


    setTimeout(() => {

        document.getElementById("afterCakeBtn")
            .addEventListener("click", () => {

                showScene("things");

            });

    }, 100);

}

photoBtn.addEventListener("click", () => {

    showScene("memories");

});
/* =====================================================
   SPARKLE EFFECT
===================================================== */

function createSparkle() {

    const sparkle =
        document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.innerHTML =
        Math.random() > 0.5
            ? "✦"
            : "✧";


    sparkle.style.left =
        Math.random() * 100 + "%";


    sparkle.style.top =
        Math.random() * 100 + "%";


    sparkle.style.animationDuration =
        (1.5 + Math.random() * 2) + "s";


    document
        .getElementById("celebration-layer")
        .appendChild(sparkle);


    setTimeout(() => {

        sparkle.remove();

    }, 3000);

}


setInterval(createSparkle, 350);
function celebrationBurst() {

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            createSparkle();

        }, i * 40);

    }

}
const endBtn =
    document.getElementById("endBtn");


endBtn.addEventListener("click", () => {

    document.querySelector(".final-content")
        .innerHTML = `

            <div class="stars">
                ✦ ✧ ✦
            </div>

            <h1>
                That's it. ❤️
            </h1>

            <p class="final-message">

                No more surprises.<br>
                No more scrolling.<br><br>

                Just one last thing...

            </p>

            <h2>
                I'm really glad you exist.
            </h2>

            <p class="final-note">

                Happy Birthday once again. 🎂

            </p>

            <div class="stars">
                ✦ ✧ ✦
            </div>

        `;

    celebrationBurst();

});
/* =====================================================
   PHOTO GALLERY
===================================================== */

const photos = [

    {
        src: "images/Demo_photo1.jpeg",
        caption: "Some memories don't need an explanation."
    },

    {
        src: "images/Demo_photo2.jpeg",
        caption: "Some friendships just happen."
    },

    {
        src: "images/Demo_photo3.jpeg",
        caption: "And somehow, they stay."
    },

    {
        src: "images/Demo_photo4.jpeg",
        caption: "A lot of random moments..."
    },

    {
        src: "images/Demo_photo5.jpeg",
        caption: "that became really good memories."
    },

    {
        src: "images/Demo_photo6.jpeg",
        caption: "And here's to many more. ❤️"
    },

    {
        src: "images/Demo_photo7.jpeg",
        caption: "that became really good memories."
    },

    {
        src: "images/Demo_photo8.jpeg",
        caption: "that became really good memories."
    }

];


let currentPhoto = 0;


const memoryPhoto =
    document.getElementById("memoryPhoto");

const memoryCaption =
    document.getElementById("memoryCaption");

const photoCounter =
    document.getElementById("photoCounter");

const nextPhoto =
    document.getElementById("nextPhoto");

const prevPhoto =
    document.getElementById("prevPhoto");


function showPhoto(index) {

    memoryPhoto.classList.add(
        "photo-changing"
    );


    setTimeout(() => {

        memoryPhoto.src =
            photos[index].src;

        memoryCaption.textContent =
            photos[index].caption;

        photoCounter.textContent =
            `${index + 1} / ${photos.length}`;

        memoryPhoto.classList.remove(
            "photo-changing"
        );

    }, 300);

}


nextPhoto.addEventListener("click", () => {

    currentPhoto++;

    if (
        currentPhoto >= photos.length
    ) {

        currentPhoto = 0;

    }

    showPhoto(currentPhoto);

});


prevPhoto.addEventListener("click", () => {

    currentPhoto--;

    if (currentPhoto < 0) {

        currentPhoto =
            photos.length - 1;

    }

    showPhoto(currentPhoto);

});
const musicToggle =
    document.getElementById(
        "musicToggle"
    );


musicToggle.addEventListener(
    "click",
    () => {

        if (
            backgroundMusic.paused
        ) {

            backgroundMusic.play();

            musicToggle.textContent =
                "🎵";

        } else {

            backgroundMusic.pause();

            musicToggle.textContent =
                "🔇";

        }

    }
);