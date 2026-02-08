// 1. LOADING SCREEN
window.addEventListener('load', function() {
    const textProgress = document.getElementById("progress");
    let loadPercent = 0;
    
    const interval = setInterval(() => {
        loadPercent += Math.floor(Math.random() * 10) + 1;
        if(loadPercent >= 100) {
            loadPercent = 100;
            clearInterval(interval);
            setTimeout(selesaiLoading, 500);
        }
        if(textProgress) textProgress.innerText = loadPercent + "%";
    }, 50);
});

function selesaiLoading() {
    const screen = document.getElementById("loading-screen");
    if(screen) {
        screen.style.opacity = "0";
        setTimeout(() => {
            screen.style.display = "none";
            mulaiTimerUtama();
        }, 1000);
    }
}

// --- FUNGSI BARU: PAKSA MUSIK NYALA ---
function paksaPutarMusik() {
    const audio = document.getElementById("musik");
    if(audio && audio.paused) {
        audio.volume = 0.6; // Volume 60%
        audio.play().catch(e => console.log("Menunggu interaksi user"));
    }
}

// Tambahan: Musik akan nyala saat klik pertama dimanapun
document.addEventListener('click', function() {
    paksaPutarMusik();
}, { once: true });

function mulaiTimerUtama() {
    let timeLeft = 10;
    const timerElement = document.getElementById("seconds");
    const interval = setInterval(() => {
        timeLeft--;
        if(timerElement) timerElement.innerText = timeLeft;
        if(timeLeft <= 0) {
            clearInterval(interval);
            nextSlide(2);
        }
    }, 1000);
}

// 2. NAVIGASI SLIDE
function nextSlide(id) {
    document.querySelectorAll(".slide").forEach(s => s.classList.remove("active"));
    
    const target = document.getElementById("slide" + id);
    if(target) target.classList.add("active");

    // Setiap pindah slide, pastikan musik background nyala
    paksaPutarMusik();

    if(id === 3) initMemoryGame();
    if(id === 5) typeWriter();
}

// 3. CEK PIN (FIX: MUSIK NYALA DI SINI)
function cekPin() {
    const pin = document.getElementById("pin-input").value;
    
    // Saat tombol ditekan, kita paksa musik nyala!
    paksaPutarMusik();

    if(pin === "09022005") { // GANTI PIN JIKA PERLU
        nextSlide(25); // Ke slide HBD
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } else {
        document.getElementById("pin-error").innerText = "Salah! masukkan tanggal lahirmu bidadarikuw (09022005)";
    }
}

// 4. MEMORY GAME
function initMemoryGame() {
    const imgs = ['img/foto9.jpeg', 'img/foto2.jpeg', 'img/foto3.jpeg'];
    const board = document.getElementById("gameBoard");
    if(!board) return;
    
    let cards = [...imgs, ...imgs].sort(() => 0.5 - Math.random());
    board.innerHTML = "";
    let flipped = [];
    let matches = 0;

    cards.forEach(src => {
        const card = document.createElement("div");
        card.classList.add("card-game");
        card.innerHTML = `<img src="${src}">`;
        card.onclick = function() {
            paksaPutarMusik(); // Jaga-jaga musik nyala
            if(flipped.length < 2 && !this.classList.contains("open")) {
                this.classList.add("open");
                flipped.push(this);
                if(flipped.length === 2) {
                    const img1 = flipped[0].querySelector("img").src;
                    const img2 = flipped[1].querySelector("img").src;
                    if(img1 === img2) {
                        matches++;
                        flipped = [];
                        if(matches === 3) {
                            document.getElementById("game-msg").innerText = "Yeay! Berhasil! 🎉";
                            document.getElementById("btn-lanjut-game").style.display = "block";
                            confetti();
                        }
                    } else {
                        setTimeout(() => {
                            flipped.forEach(c => c.classList.remove("open"));
                            flipped = [];
                        }, 1000);
                    }
                }
            }
        };
        board.appendChild(card);
    });
}

// 5. PRANK KABUR
function kabur(btn) {
    paksaPutarMusik();
    btn.style.position = "absolute";
    btn.style.left = Math.random() * 80 + "%";
    btn.style.top = Math.random() * 80 + "%";
}

// 6. SURAT KETIK
function typeWriter() {
    const text = "Hai Sayangkuw! Selamat Ulang Tahun! 🎉🥳🥰😘💖 Maaf cuma bisa kasih website sederhana ini. Semoga kamu suka ya bidadariku, ehehehew. lopyuu cintakuw💖😘🥰😍💕💓💞❤️ (lihat untuk slide selanjutnya yahh rawrr)";
    let i = 0;
    const el = document.getElementById("typing-text");
    if(el) {
        el.innerHTML = "";
        function ngetik() {
            if(i < text.length) {
                el.innerHTML += text.charAt(i);
                i++;
                setTimeout(ngetik, 50);
            }
        }
        ngetik();
    }
}

// 7. CAROUSEL 3D
let carouselIndex = 0;
function rotateCarousel(direction) {
    const carousel = document.getElementById("carousel3d");
    if(carousel) {
        carouselIndex += direction;
        const angle = carouselIndex * -60;
        carousel.style.transform = `rotateY(${angle}deg)`;
    }
}

// 8. GAME LEMPAR KARTU (10 KARTU)
let cardsThrown = 0;
function throwCard(card) {
    paksaPutarMusik();
    const randomDir = Math.random() > 0.5 ? 'throw-right' : 'throw-left';
    card.classList.add(randomDir);
    card.style.pointerEvents = "none"; 
    cardsThrown++;
    
    // Hadiah muncul setelah 10 kartu
    if(cardsThrown >= 10) {
        setTimeout(() => {
            const btn = document.getElementById("btn-final-reward");
            if(btn) btn.style.display = "block";
            confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
        }, 800);
    }
}

// 9. MUSIC PLAYER
// GANTI FUNGSI toggleMusic dan stopAllMusic DENGAN INI:

function toggleMusic(id) {
    const song = document.getElementById("song" + id);
    const icon = document.getElementById("icon" + id);
    
    // Kita targetkan pembungkus gambar untuk efek equalizer
    // (Di HTML baru: cover1 adalah <img>, parentnya adalah .track-img-box)
    const imgElement = document.getElementById("cover" + id);
    const imgBox = imgElement ? imgElement.parentElement : null; 
    
    const bgMusic = document.getElementById("musik");

    if (!song.paused) {
        // PAUSE
        song.pause();
        icon.classList.remove("fa-pause");
        icon.classList.add("fa-play");
        
        // Matikan animasi equalizer
        if(imgBox) imgBox.classList.remove("spinning");
        
        // Nyalakan musik background
        if (bgMusic) { bgMusic.play(); bgMusic.volume = 0.6; }
    } else {
        // PLAY
        stopAllMusic(); 
        if (bgMusic) bgMusic.pause(); // Pause background
        
        song.play();
        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");
        
        // Nyalakan animasi equalizer
        if(imgBox) imgBox.classList.add("spinning");
    }
}

function stopAllMusic() {
    for (let i = 1; i <= 3; i++) {
        const s = document.getElementById("song" + i);
        const ic = document.getElementById("icon" + i);
        const imgElement = document.getElementById("cover" + i);
        const imgBox = imgElement ? imgElement.parentElement : null;
        
        if (s) { s.pause(); s.currentTime = 0; }
        if (ic) { ic.classList.remove("fa-pause"); ic.classList.add("fa-play"); }
        if (imgBox) { imgBox.classList.remove("spinning"); }
    }
}

// 10. TIUP LILIN
function tiupLilin() {
    document.getElementById("api-lilin").style.display = "none";
    document.getElementById("wish-text").innerText = "Yeay! HBD Sayang! 🥳";
    document.getElementById("btn-tiup").style.display = "none";
    
    const btnLanjut = document.getElementById("btn-lanjut-surat");
    btnLanjut.style.display = "inline-block";
    btnLanjut.classList.add("btn-glow");
    
    paksaPutarMusik();
    confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
}

// 11. ANIMASI BACKGROUND
function createBackgroundElement() {
    const container = document.getElementById('hearts-bg');
    if (!container) return;

    const el = document.createElement('div');
    el.classList.add('bg-element');
    const shapes = ['❤️', '💖', '💕', '🎂', '🎈', '🎉', '✨', '🎁', '🧁'];
    el.innerText = shapes[Math.floor(Math.random() * shapes.length)];
    el.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 30 + 20;
    el.style.fontSize = size + 'px';
    const duration = Math.random() * 15 + 10;
    el.style.animationDuration = duration + 's';
    el.style.animationDelay = Math.random() * 5 + 's';
    
    container.appendChild(el);
    setTimeout(() => { el.remove(); }, (duration + 5) * 1000);
}
setInterval(createBackgroundElement, 500);