// ===== LOGIN =====
const correctPassword = "26122004";

const loginBtn = document.getElementById("btn-login");
const errorMsg = document.getElementById("error-msg");

loginBtn.addEventListener("click", () => {
    const input = document.getElementById("pass").value;

    if (input === correctPassword) {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("slide-container").classList.remove("hidden");
        updateSlide();
    } else {
        errorMsg.textContent = "coba lagi yaa, jangan lah sampe salah lagiii";
    }
});

// ===== SLIDE LOGIC =====
let currentSlide = 1;
const totalSlides = 4;

const video = document.querySelector("#slide2 video");  // ambil video
const audio = document.getElementById("lagu");          // musik slide 3-4

function updateSlide() {

    // tampilkan hanya slide aktif
    document.querySelectorAll(".slide").forEach((slide, index) => {
        slide.style.display = (index + 1 === currentSlide) ? "block" : "none";
    });

    // ===== ATUR VIDEO (SLIDE 2 SAJA) =====
    if (currentSlide === 2) {
        video.currentTime = 0;   // mulai ulang video
        video.muted = false;     // hidupkan suara
        video.play().catch(()=>{});
    } else {
        video.pause();           
        video.muted = true;      // matikan suara di slide lain
    }

    // ===== ATUR MUSIK UNTUK SLIDE 3 & 4 =====
    if (currentSlide === 3 || currentSlide === 4) {
        audio.play().catch(()=>{});
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
}

// Pindah slide
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

// Klik untuk lanjut slide
document.addEventListener("click", () => {
    if (document.getElementById("login-container").classList.contains("hidden")) {
        nextSlide();
    }
});