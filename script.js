feather.replace();

const navbarNav = document.querySelector(".navbar-nav");
document.querySelector("#menu-btn").onclick = (e) => {
  e.preventDefault(); // <--- INI KUNCINYA (Mencegah loncat ke atas)
  navbarNav.classList.toggle("active");
};

const menu = document.querySelector("#menu-btn");

document.addEventListener("click", function (event) {
  if (!menu.contains(event.target) && !navbarNav.contains(event.target)) {
    navbarNav.classList.remove("active");
  }
});

// === LOGIKA TUTUP MENU SAAT LINK DITEKAN (MOBILE) ===
// Ambil semua link yang ada di dalam navbar
const navLinks = document.querySelectorAll(".navbar-nav a");

// Untuk setiap link, tambahkan perintah:
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    // Hilangkan class 'active' agar menu tertutup kembali
    navbarNav.classList.remove("active");
  });
});

let posisiSlide = 0;
const totalSlides = 2;

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const track = document.getElementById("sliderTrack");
const eventSection = document.getElementById("menu"); // Target yang dipantau

// === 1. FUNGSI UPDATE TOMBOL ===
function updateButtons() {
  if (posisiSlide === 0) {
    prevBtn.style.display = "none";
  } else {
    prevBtn.style.display = "block";
  }

  if (posisiSlide === totalSlides - 1) {
    nextBtn.style.display = "none";
  } else {
    nextBtn.style.display = "block";
  }
}

// === 2. FUNGSI GESER (Sama seperti sebelumnya) ===
function geserKanan() {
  if (posisiSlide < totalSlides - 1) {
    posisiSlide++;
    updateSlider();
  }
}

function geserKiri() {
  if (posisiSlide > 0) {
    posisiSlide--;
    updateSlider();
  }
}

function updateSlider() {
  // Jika user klik manual, hapus efek nudge agar tidak ganggu
  track.classList.remove("nudge-effect");

  const translateValue = -posisiSlide * 100;
  track.style.transform = `translateX(${translateValue}%)`;
  updateButtons();
}

// === 3. LOGIKA BARU: DETEKSI SCROLL ===
// Kita buat "Observer" (Pengamat)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // Jika section #menu terlihat di layar (isIntersecting = true)
      if (entry.isIntersecting) {
        // Jalankan timer 3 detik
        setTimeout(() => {
          // Cek lagi: Apakah masih di slide 0?
          if (posisiSlide === 0) {
            track.classList.add("nudge-effect");

            // Bersihkan class setelah animasi selesai (0.8s)
            setTimeout(() => {
              track.classList.remove("nudge-effect");
            }, 800);
          }
        }, 5000); // Tunggu 3 detik setelah terlihat

        // PENTING: Matikan pengamat setelah terpicu sekali
        // Agar animasi tidak berulang-ulang setiap kali scroll naik-turun
        observer.unobserve(eventSection);
      }
    });
  },
  { threshold: 0.5 }
); // threshold 0.5 artinya: Trigger saat 50% section terlihat

// Mulai memantau section Events
observer.observe(eventSection);

// Inisialisasi tombol saat load
updateButtons();

// === HERO BACKGROUND SLIDER ===
const heroImages = document.querySelectorAll(".hero-slider img");
let currentHeroIndex = 0;
const slideInterval = 5000; // 3000ms = 3 detik

function changeHeroBackground() {
  // 1. Hapus class 'active' dari gambar yang sedang tampil
  heroImages[currentHeroIndex].classList.remove("active");

  // 2. Pindah ke index berikutnya (looping kembali ke 0 jika sudah habis)
  currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;

  // 3. Tambahkan class 'active' ke gambar baru
  heroImages[currentHeroIndex].classList.add("active");
}

// Jalankan fungsi changeHeroBackground setiap 3 detik
setInterval(changeHeroBackground, slideInterval);

// === LOGIKA UNTUK MULTIPLE MODALS ===

const profileModal = document.getElementById("profileModal");
const closeProfile = profileModal.querySelector(".close-profile");

const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalRole = document.getElementById("modal-role");
const modalDesc = document.getElementById("modal-desc");

const profileButtons = document.querySelectorAll(".see-profile-btn");

profileButtons.forEach((btn) => {
  btn.onclick = function (e) {
    e.preventDefault();

    // 1. Ambil ID tombol
    const id = btn.getAttribute("data-id");

    // 2. Ambil data yang sudah ditarik oleh firebase-logic.js
    // Gunakan variabel global window.dataOrganizersDariFirebase
    const databaseOrganizers = window.dataOrganizersDariFirebase; 

    // Cek apakah data sudah siap
    if (!databaseOrganizers || databaseOrganizers.length === 0) {
      alert("Data sedang diambil dari server... Coba sesaat lagi.");
      return;
    }

    // 3. Cari orang yang ID-nya cocok
    const data = databaseOrganizers.find((person) => person.id == id);

    // 4. Tampilkan jika ketemu
    if (data) {
      modalImg.src = data.image;
      modalName.innerText = data.name;
      modalRole.innerText = data.role;
      modalDesc.innerText = data.description;
      
      profileModal.style.display = "block";
    }
  };
});

// Tutup modal
closeProfile.onclick = function () {
  profileModal.style.display = "none";
};

// Klik di luar modal
window.onclick = function (event) {
    // ... (Logika modal lain biarkan saja) ...
    if (event.target == profileModal) {
        profileModal.style.display = "none";
    }
};