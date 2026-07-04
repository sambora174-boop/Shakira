const SECRET_PIN = "0707";
let currentPinInput = "";


const photos = [
    { src: "img1.JPG", caption: "My absolute favorite view in the whole world 🤍" },
    { src: "img2.JPG", caption: "The prettiest face I’ve ever seen 🌸" },
    { src: "img3.JPG", caption: "Your smile is my absolute favorite thing in the world ✨" }
];
let currentPhotoIndex = 0;


// 2. Navigasi Halaman Kartu
function nextPage(pageNum) {
    document.querySelectorAll('.page-card').forEach(card => card.classList.remove('active'));
    document.getElementById(`page-${pageNum}`).classList.add('active');
}


// 3. Logika Sistem Keamanan PIN
function pressKey(num) {
    if (currentPinInput.length < 4) {
        currentPinInput += num;
        updatePinDots();

        if (currentPinInput.length === 4) {
            setTimeout(() => {
                if (currentPinInput === SECRET_PIN) {
                    nextPage(3);
                } else {
                    alert("❌ Wrong PIN. Think about a date that's very special...");
                    clearPin();
                }
            }, 250);
        }
    }
}


function clearPin() {
    currentPinInput = "";
    updatePinDots();
}


function updatePinDots() {
    const dots = document.querySelectorAll('.pin-dot');
    dots.forEach((dot, index) => {
        if (index < currentPinInput.length) {
            dot.classList.add('bg-rose-400', 'border-rose-400');
            dot.classList.remove('bg-transparent');
        } else {
            dot.classList.remove('bg-rose-400', 'border-rose-400');
            dot.classList.add('bg-transparent');
        }
    });
}

function updateGallery() {
    const galleryImg = document.getElementById('gallery-img');

    galleryImg.style.opacity = '0';

    setTimeout(() => {
        if (photos[currentPhotoIndex].src.includes('picsum.photos')) {
            galleryImg.src = `${photos[currentPhotoIndex].src}&cachebust=${Date.now()}`;
        } else {
            galleryImg.src = photos[currentPhotoIndex].src;
        }

        document.getElementById('gallery-caption').innerText = photos[currentPhotoIndex].caption;
        galleryImg.style.opacity = '1';
    }, 150);
}


function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    updateGallery();
}


function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    updateGallery();
}


// 5. Logika Tombol 'No Way' Menghindar & Tombol 'Yes' Membesar
let yesScale = 1; // Ukuran awal tombol Yes


function moveNoButton() {
    const btnNo = document.getElementById('btn-no');
    const btnYes = document.getElementById('btn-yes'); // Memanggil tombol Yes

    // Logika tombol No menghindar
    if (btnNo.style.position !== 'absolute') {
        btnNo.style.position = 'absolute';
    }

    const randomX = Math.random() * (window.innerWidth - 160) - (window.innerWidth / 2 - 80);
    const randomY = Math.random() * (window.innerHeight - 80) - (window.innerHeight / 2 - 40);

    btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;


    // Logika tombol Yes membesar
    yesScale += 0.2; // Ukuran bertambah 20% setiap kali tombol No disentuh
    btnYes.style.transform = `scale(${yesScale})`;
}


// 6. Aksi jika Menerima Proposal (Hanya pindah slide & confetti)
function acceptProposal() {
    nextPage(7);
    triggerConfetti();
}


// Fungsi Baru: Mengambil input alasan Crafie lalu dikirim ke Telegram
function kirimPesanCrafie() {
    const alasanCrafie = document.getElementById('crafie-message').value.trim();
    const btnSend = document.getElementById('btn-send-tele');

    // Konfigurasi Telegram Bot (Ganti pakai data kamu yang tadi)
    const TELEGRAM_BOT_TOKEN = "C";
    const TELEGRAM_CHAT_ID = "1587458517";

    // Menyusun teks pesan (jika kolomnya kosong, ada pesan default)
    let pesan = "*Crafie berkata: Iya, aku mau jadi pacar kamu! 💖✨*\n\n";
    if (alasanCrafie !== "") {
        pesan += `*Alasan/Pesan tambahan:* _"${alasanCrafie}"_`;
    } else {
        pesan += `_(Crafie tidak meninggalkan pesan tambahan)_`;
    }

    // Ubah status tombol biar kelihatan sedang mengirim
    btnSend.innerText = "Mengirim... ⌛";
    btnSend.disabled = true;
    btnSend.style.opacity = "0.7";


    const urlTelegram = `https://api.telegram.org/bot${"8990311955:AAHUDTmjSoWAvn0XmVAdFwf5SfrUTSDtQNA"}/sendMessage`;

    fetch(urlTelegram, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: 1587458517,
            text: pesan,
            parse_mode: "Markdown"
        })
    })
        .then(response => {
            if (response.ok) {
                btnSend.innerText = "Terkirim! 🥰✨";
                btnSend.style.backgroundColor = "#10B981"; // Berubah jadi hijau sukses (emerald-500)
                alert("Pesan kamu sudah meluncur langsung ke Telegram Gilang! 💖");
            } else {
                alert("Gagal mengirim ke Telegram. Coba cek koneksi atau konfigurasi token ya!");
                resetTombolKirim();
            }
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Terjadi error saat mengirim pesan.");
            resetTombolKirim();
        });
}


// Fungsi pembantu jika pengiriman gagal agar tombol bisa diklik lagi
function resetTombolKirim() {
    const btnSend = document.getElementById('btn-send-tele');
    btnSend.innerText = "Kirim ke Telegram Gilang 🚀";
    btnSend.disabled = false;
    btnSend.style.opacity = "1";
}


// Efek Confetti Kelopak Bunga
function triggerConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.innerText = ['🌸', '✨', '💖', '🌹', '🤍'][Math.floor(Math.random() * 5)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-5vh';
        confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
        confetti.style.zIndex = '999';
        confetti.style.pointerEvents = 'none';

        const fallDuration = Math.random() * 3 + 2;
        confetti.style.transition = `transform ${fallDuration}s linear, opacity ${fallDuration}s ease-out`;

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.style.transform = `translateY(105vh) rotate(${Math.random() * 360}deg)`;
            confetti.style.opacity = '0';
        }, 100);

        setTimeout(() => {
            confetti.remove();
        }, fallDuration * 1000);
    }
}
const bgMusic = document.getElementById('backsound');
const musicBtn = document.getElementById('music-toggle');


function startJourney() {
    bgMusic.play().catch(error => console.log("Autoplay dicegah oleh browser, musik akan menyala setelah interaksi user."));
    musicBtn.classList.add('music-spinning');
    nextPage(2);
}


function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.innerText = "🎵";
        musicBtn.classList.add('music-spinning');
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🔇";
        musicBtn.classList.remove('music-spinning');
    }
}

