// firebase-logic.js

// 1. Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, doc, setDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 2. Konfigurasi (PASTE CONFIG DARI CONSOLE DI SINI)
const firebaseConfig = {
  apiKey: "AIzaSyALWI2tiHL_OJMPRY9B5-QbYi1NQrQEkE8",
  authDomain: "backend-gdgoc-d9bb4.firebaseapp.com",
  projectId: "backend-gdgoc-d9bb4",
  storageBucket: "backend-gdgoc-d9bb4.firebasestorage.app",
  messagingSenderId: "329161503617",
  appId: "1:329161503617:web:101ebe6905c3dabd512e80"
};

// 3. Inisialisasi
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
console.log("Firebase Connected!");

// 4. Logika Form JOIN (Pastikan ID form di HTML sudah ditambahkan: id="joinForm")
const joinForm = document.getElementById("joinForm"); 

if (joinForm) {
  joinForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    // Ubah teks tombol jadi loading
    const btn = joinForm.querySelector("button");
    const originalText = btn.innerText;
    btn.innerText = "Sending...";

    try {
      await addDoc(collection(db, "members"), {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        university: document.getElementById("university").value,
        timestamp: new Date()
      });

      alert("Berhasil Join! Selamat datang.");
      joinForm.reset();
      document.getElementById("myModal").style.display = "none";

    } catch (error) {
      console.error("Error:", error);
      alert("Gagal mengirim data.");
    } finally {
      btn.innerText = originalText;
    }
  });
}

// 5. Logika Form HELP (Pastikan ID form di HTML sudah ditambahkan: id="helpForm")
const helpForm = document.getElementById("helpForm");

if (helpForm) {
  helpForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const btn = helpForm.querySelector("button");
    const originalText = btn.innerText;
    btn.innerText = "Sending...";

    try {
      await addDoc(collection(db, "inquiries"), {
        name: document.getElementById("ask-name").value,
        question: document.getElementById("question").value,
        timestamp: new Date()
      });

      alert("Pertanyaan terkirim!");
      helpForm.reset();
      document.getElementById("helpModal").style.display = "none";

    } catch (error) {
      console.error("Error:", error);
      alert("Gagal mengirim pesan.");
    } finally {
      btn.innerText = originalText;
    }
  });
}


// Data Lengkap 19 Organizer
const fullOrganizersData = [
  {
    id: 1,
    name: "Bryan Jericho",
    role: "Lead",
    image: "image/KakJericho.webp",
    description: "Bryan is responsible for leading the GDGoc Unhas team, creating strategic plans, and ensuring all divisions work together effectively. He has a strong background in Mobile Development.",
  },
  {
    id: 2,
    name: "Eka Putri Difayanti",
    role: "Ex Co-Lead",
    image: "image/KakEkaPutriDifayanti.webp",
    description: "Eka previously served as Co-Lead, helping to manage community operations. She is an expert in UI/UX Design and loves mentoring new students.",
  },
  {
    id: 3,
    name: "Ikrar Gempur Tirani",
    role: "Head of Creative Media",
    image: "image/KakIkrarGempurTirani.webp",
    description: "Ikrar manages all creative outputs, from social media designs to video editing. His vision shapes the visual identity of our community.",
  },
  {
    id: 4,
    name: "Fathan Wibowo",
    role: "Head of Public Relation",
    image: "image/KakFathanWibowo.webp",
    description: "Fathan bridges the gap between GDGoc Unhas and external partners. He excels in communication and networking strategies.",
  },
  {
    id: 5,
    name: "Nabila Salsabila Akbar S",
    role: "Creative Media",
    image: "image/KakNabilaSalsabilaAkbarS.webp",
    description: "A creative soul who contributes to our social media designs and visual storytelling, ensuring every post captures the spirit of our community.",
  },
  {
    id: 6,
    name: "Imam Dza Khoir",
    role: "Technical Mentor",
    image: "image/KakImamDzaKhoir.webp",
    description: "Provides technical guidance and mentorship to members. An expert in software engineering who loves sharing knowledge about best coding practices.",
  },
  {
    id: 7,
    name: "Arya Gunavaro",
    role: "Technical Mobile",
    image: "image/arya_gunavaro.webp",
    description: "Specializes in Mobile Development. Arya is passionate about building seamless mobile applications and sharing insights on the latest Android & Flutter tech.",
  },
  {
    id: 8,
    name: "Gracia Aurelya",
    role: "Event Organizer",
    image: "image/gracia_aurelya.webp",
    description: "Ensures the operational success of our events. Gracia is detail-oriented and works behind the scenes to create a comfortable learning environment.",
  },
  {
    id: 9,
    name: "Ryandi Putra Anggara",
    role: "Event Organizer",
    image: "image/ryandi_putra_anggara.webp",
    description: "Energetic and resourceful, Ryandi helps in logistics and on-site management to make sure every attendee has a great experience.",
  },
  {
    id: 10,
    name: "Khaerunnisa Nur Mutmainna",
    role: "Public Relation",
    image: "image/khaerunnisa_nur_mutmainna_sQKtcdT.webp",
    description: "Helps maintain good relationships with our members and partners. Always ready to communicate our values and assist in public inquiries.",
  },
  {
    id: 11,
    name: "Nabiilah Juwairiyah Adudu",
    role: "Event Organizer",
    image: "image/nabiilah_juwairiyah_adudu_8KOrn6F.webp",
    description: "Dedicated to coordinating event schedules and resources. Nabiilah plays a key role in keeping our timeline on track during busy events.",
  },
  {
    id: 12,
    name: "Efraim Parasak",
    role: "Event Organizer",
    image: "image/efraim_parasak.webp",
    description: "Passionate about event management. Efraim assists in setting up venues and managing technical requirements for our workshops.",
  },
  {
    id: 13,
    name: "Athifah Tiara",
    role: "Public Relation",
    image: "image/athifah_tiara_6WVBum4.webp",
    description: "Active in networking and community outreach. Athifah works hard to expand our reach and ensure our events are known to a wider audience.",
  },
  {
    id: 14,
    name: "Nadia Indriani Sumardi",
    role: "Event Organizer",
    image: "image/nadia_indriani_sumardi_3nYxsLz.webp",
    description: "A team player who handles participant registration and inquiries, ensuring everyone feels welcome at our events.",
  },
  {
    id: 15,
    name: "Annisa Latifa Alquraini",
    role: "Creative Media",
    image: "image/annisa_alquraini.webp",
    description: "Focuses on content creation and graphic design. Annisa helps visualize complex tech topics into easy-to-understand and engaging visual content.",
  },
  {
    id: 16,
    name: "Admiral Zuhdi",
    role: "Technical Frontend",
    image: "image/zuhdi_ilal_I1VaaGc.webp",
    description: "Our Frontend Wizard. Admiral focuses on creating beautiful and responsive web interfaces, sharing tips on modern web frameworks and UI libraries.",
  },
  {
    id: 17,
    name: "Andi Muhammad Abigail",
    role: "Creative Media",
    image: "image/andi_muhammad_abigail_P8TsRKp.webp",
    description: "Talented in multimedia and design. Abigail ensures that all our event documentation and promotional materials are visually stunning.",
  },
  {
    id: 18,
    name: "Nahdah Fauziah Chaidir",
    role: "Event Organizer",
    image: "image/nahdah_chaidir_QJXZnF4.webp",
    description: "Contributes to creative event concepts and execution. Nahdah ensures that our events are not just educational, but also fun and memorable.",
  },
  {
    id: 19,
    name: "Ramadani",
    role: "Head of Event Organizer",
    image: "image/rezky_ramadani.webp",
    description: "The mastermind behind our events. Ramadani oversees the planning and execution of all activities, ensuring every Study Jam and Workshop runs smoothly.",
  },
];

async function uploadSemuaData() {
  console.log("🚀 Mulai upload 19 data organizer...");

  for (const orang of fullOrganizersData) {
    try {
      // Gunakan ID sebagai nama dokumen agar mudah dicari
      // setDoc akan menimpa data lama jika ID-nya sama (Update)
      await setDoc(doc(db, "organizers", orang.id.toString()), orang);
      console.log(✅ Berhasil: ${orang.name});
    } catch (error) {
      console.error(❌ Gagal: ${orang.name}, error);
    }
  }
  
  console.log("🎉 SELESAI! Semua data sudah di database.");
}

// Jalankan fungsi ini (HANYA SEKALI SAJA)
uploadSemuaData();