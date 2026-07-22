export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "cara-download-video-instagram",
    title: "Cara Download Video Instagram Tanpa Aplikasi Tambahan",
    excerpt: "Panduan singkat menyimpan video, reels, dan foto dari Instagram langsung lewat browser.",
    date: "2026-06-01",
    readTime: "4 menit",
    tags: ["Instagram", "Panduan"],
    content: [
      "Menyimpan video atau Reels dari Instagram sebenarnya tidak butuh aplikasi pihak ketiga yang macam-macam. Yang kamu perlukan hanya link dari konten tersebut dan sebuah alat downloader berbasis web seperti re. downloader.",
      "Langkah pertama, buka konten yang ingin disimpan di aplikasi atau situs Instagram, lalu ketuk ikon titik tiga dan pilih 'Salin Tautan'. Setelah itu, tempel link tersebut ke kolom input di halaman Downloader kami dan klik 'Proses Link'.",
      "Sistem akan menampilkan pratinjau judul, thumbnail, dan pilihan format yang tersedia. Kamu tinggal memilih format yang diinginkan untuk mulai mengunduh.",
      "Penting untuk diingat: hanya unduh konten milik sendiri atau yang kamu memiliki izin eksplisit untuk menyimpannya. Menyimpan dan membagikan ulang karya orang lain tanpa izin dapat melanggar hak cipta dan ketentuan layanan Instagram.",
    ],
  },
  {
    slug: "cara-download-video-tiktok-tanpa-watermark",
    title: "Cara Download Video TikTok Tanpa Watermark",
    excerpt: "Tips menyimpan video TikTok dengan kualitas bersih, langsung dari link.",
    date: "2026-06-08",
    readTime: "3 menit",
    tags: ["TikTok", "Panduan"],
    content: [
      "Video TikTok yang diunduh langsung dari aplikasi biasanya membawa watermark berupa username pembuatnya. Untuk kebutuhan seperti arsip pribadi atau konten milik sendiri, kamu bisa mencoba mengunduh versi yang lebih bersih lewat downloader berbasis web.",
      "Caranya: buka video di TikTok, ketuk tombol 'Bagikan', pilih 'Salin Tautan', lalu tempel di halaman Downloader re. Sistem akan menampilkan opsi format yang tersedia dari sumbernya — ketersediaan versi tanpa watermark tergantung pada apa yang disediakan platform saat itu.",
      "Selalu cantumkan kredit kepada pembuat asli bila kamu membagikan ulang konten, dan pastikan kamu memiliki izin untuk menggunakannya di luar TikTok.",
    ],
  },
  {
    slug: "apakah-download-video-sosmed-legal",
    title: "Apakah Mengunduh Video dari Media Sosial Itu Legal?",
    excerpt: "Penjelasan singkat soal hak cipta, ketentuan layanan platform, dan penggunaan yang bertanggung jawab.",
    date: "2026-06-15",
    readTime: "5 menit",
    tags: ["Legal", "Edukasi"],
    content: [
      "Pertanyaan ini sering muncul, dan jawabannya tidak hitam-putih. Secara umum, mengunduh konten untuk kebutuhan pribadi — misalnya menyimpan video milik sendiri sebagai cadangan — biasanya tidak menimbulkan masalah.",
      "Namun, mengunduh lalu membagikan ulang, memonetisasi, atau mengklaim karya orang lain sebagai milik sendiri dapat melanggar hak cipta dan ketentuan layanan (Terms of Service) masing-masing platform, terlepas dari alat apa yang digunakan untuk mengunduhnya.",
      "re. downloader disediakan sebagai alat bantu teknis. Tanggung jawab atas bagaimana konten yang diunduh digunakan sepenuhnya berada di tangan pengguna. Bila kamu pemegang hak cipta dan menemukan kontenmu digunakan tanpa izin melalui layanan kami, silakan lihat halaman DMCA untuk mengajukan permintaan penghapusan.",
      "Sebagai prinsip umum: unduh apa yang kamu buat sendiri, atau yang secara eksplisit boleh diunduh (misalnya berlisensi Creative Commons atau berasal dari akun sendiri).",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
