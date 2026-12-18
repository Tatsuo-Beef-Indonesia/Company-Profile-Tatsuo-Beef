export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  takeaway: string;
  /** ISO date the article was published (used in Article structured data). */
  publishedAt: string;
};

/** Journal articles, newest first. The homepage shows the first three. */
export const articles: Article[] = [
  {
    slug: "menyimpan-dan-mencairkan-daging-beku",
    category: "Kenali Bahan",
    title: "Daging beku yang terjaga, dari freezer sampai wajan.",
    excerpt:
      "Cara menyimpan dan mencairkan daging beku ikut menentukan hasil di piring. Beberapa kebiasaan sederhana membantu menjaga mutu bahan sejak diterima hingga dimasak.",
    readTime: "4 menit baca",
    image: "/images/catalog/client-20261104/slice-brisket.webp",
    imageAlt: "Irisan tipis brisket sapi tertata rapi di atas nampan putih",
    intro:
      "Daging beku memberi dapur keleluasaan: stok bisa direncanakan, pemborosan berkurang, dan menu tetap konsisten. Namun keuntungan itu hanya terasa bila rantai dinginnya dijaga, mulai dari freezer hingga saat daging siap dimasak.",
    sections: [
      {
        heading: "Simpan dengan suhu yang stabil.",
        paragraphs: [
          "Segera masukkan daging beku ke freezer begitu barang diterima. Freezer sebaiknya bekerja pada suhu -18°C atau lebih dingin, dan suhunya tetap stabil. Pintu yang terlalu sering dibuka atau freezer yang terlalu penuh membuat suhu naik-turun, dan perubahan ini dapat memengaruhi tekstur daging.",
          "Biarkan daging tetap di kemasan aslinya selama masih utuh, lalu beri label tanggal penerimaan. Terapkan prinsip first in, first out: stok yang datang lebih dulu dipakai lebih dulu. Pisahkan daging mentah dari bahan yang sudah matang atau siap saji.",
        ],
      },
      {
        heading: "Cairkan perlahan di chiller.",
        paragraphs: [
          "Cara paling aman untuk mencairkan daging adalah memindahkannya ke chiller atau kulkas bersuhu sekitar 0–4°C. Prosesnya memang lebih lama—potongan besar bisa membutuhkan waktu semalam hingga sehari penuh—tetapi suhu daging tetap terkendali sepanjang waktu.",
          "Bila waktunya mendesak, rendam daging yang masih tertutup rapat dalam air dingin dan ganti airnya secara berkala. Hindari mencairkan daging di suhu ruang, misalnya dibiarkan di meja dapur, karena bagian luarnya bisa terlalu lama berada di suhu hangat sebelum bagian dalamnya mencair.",
        ],
      },
      {
        heading: "Rencanakan agar tidak perlu membekukan ulang.",
        paragraphs: [
          "Cairkan hanya sebanyak yang akan dipakai. Daging yang sudah dicairkan di luar chiller sebaiknya langsung dimasak dan tidak dibekukan kembali dalam keadaan mentah. Membekukan ulang juga cenderung membuat daging kehilangan lebih banyak cairan saat dimasak.",
          "Masukkan jadwal thawing ke dalam persiapan harian dapur. Dengan perkiraan porsi untuk esok hari, tim bisa memindahkan jumlah yang tepat dari freezer ke chiller sehari sebelumnya, sehingga bahan siap tepat ketika dibutuhkan.",
        ],
      },
    ],
    takeaway:
      "Suhu stabil, thawing perlahan di chiller, dan jumlah yang direncanakan menjaga daging beku tetap dalam kondisi terbaiknya.",
    publishedAt: "2026-12-18",
  },
  {
    slug: "halal-dan-kualitas-daging-saat-diterima",
    category: "Halal & Kualitas",
    title: "Halal dan layak: dua hal yang diperiksa sejak barang datang.",
    excerpt:
      "Kepastian halal dan mutu bahan bukan hanya urusan pemasok. Dapur juga bisa ikut menjaganya lewat pemeriksaan sederhana setiap kali barang diterima.",
    readTime: "4 menit baca",
    image: "/images/story-selection-v2.webp",
    imageAlt:
      "Butcher bersarung tangan memotong daging sapi bermarbling di atas talenan kayu",
    intro:
      "Pelanggan mempercayakan apa yang mereka makan kepada usaha kuliner yang mereka pilih. Kepercayaan itu dibangun dari banyak hal, dan dua di antaranya dimulai jauh sebelum makanan disajikan: kepastian halal dan kondisi bahan saat tiba di dapur.",
    sections: [
      {
        heading: "Sertifikat halal, bukan sekadar label.",
        paragraphs: [
          "Di Indonesia, sertifikasi halal untuk produk makanan dan minuman—termasuk bahan bakunya—diatur dalam regulasi jaminan produk halal dan diberlakukan secara bertahap. Sertifikat halal diterbitkan oleh Badan Penyelenggara Jaminan Produk Halal (BPJPH) dan memiliki nomor yang dapat diperiksa.",
          "Saat memilih pemasok, tanyakan nomor sertifikat halalnya dan cocokkan dengan produk yang Anda beli. Tatsuo Beef memiliki sertifikat halal bernomor ID33210029677961025, yang informasinya dapat dilihat di halaman Tentang Kami.",
        ],
      },
      {
        heading: "Periksa kondisi barang saat diterima.",
        paragraphs: [
          "Luangkan beberapa menit untuk memeriksa setiap pengiriman sebelum barang masuk ke penyimpanan. Pastikan kemasan utuh dan tidak bocor, label produk terbaca, serta jumlah dan spesifikasinya sesuai pesanan.",
          "Untuk produk beku, rasakan apakah daging masih membeku keras. Kristal es yang berlebihan di dalam kemasan atau bagian yang terasa lunak bisa menjadi tanda produk pernah mencair. Perhatikan juga warna dan aroma yang tidak wajar. Jika ada yang meragukan, pisahkan barang tersebut sebelum disimpan bersama stok lainnya.",
        ],
      },
      {
        heading: "Catat dan sampaikan segera.",
        paragraphs: [
          "Siapkan catatan penerimaan sederhana: tanggal, nama produk, jumlah, kondisi, dan nama petugas yang menerima. Kebiasaan ini membantu tim menelusuri asal masalah bila ada keluhan, sekaligus menjadi bahan evaluasi pemasok.",
          "Jika ada barang yang tidak sesuai, ambil foto dan sampaikan kepada pemasok saat itu juga. Laporan yang cepat dan jelas memudahkan kedua pihak mencari solusi, dibandingkan baru menyadari masalahnya ketika bahan akan dipakai.",
        ],
      },
    ],
    takeaway:
      "Pastikan nomor sertifikat halal pemasok, periksa setiap pengiriman, dan catat kondisinya. Kepercayaan pelanggan dimulai dari pintu penerimaan barang.",
    publishedAt: "2026-12-18",
  },
  {
    slug: "menghitung-kebutuhan-daging-per-porsi",
    category: "Catatan Usaha",
    title: "Menghitung kebutuhan daging, porsi demi porsi.",
    excerpt:
      "Pesanan yang tepat jumlahnya dimulai dari hitungan sederhana: berat per porsi, penyusutan saat diolah, dan perkiraan jumlah pesanan.",
    readTime: "4 menit baca",
    image: "/images/catalog/daging-sapi.webp",
    imageAlt: "Potongan dadu daging sapi segar di atas permukaan batu gelap",
    intro:
      "Kekurangan bahan di tengah jam ramai sama merepotkannya dengan stok yang menumpuk di freezer. Keduanya bisa dikurangi dengan menghitung kebutuhan daging dari porsi yang disajikan, bukan dari perkiraan kasar.",
    sections: [
      {
        heading: "Mulai dari berat per porsi.",
        paragraphs: [
          "Tentukan berat daging dalam satu porsi untuk setiap menu, lalu jadikan standar yang dipakai seluruh tim. Timbangan di area persiapan membantu menjaga porsi tetap konsisten, sehingga pelanggan mendapatkan sajian yang sama setiap kali datang dan biaya bahan lebih mudah diperkirakan.",
          "Perhatikan apakah standar itu mengacu pada berat mentah atau berat matang. Perbedaan ini penting, karena daging akan menyusut ketika dibersihkan dan dimasak.",
        ],
      },
      {
        heading: "Hitung penyusutan saat diolah.",
        paragraphs: [
          "Daging kehilangan sebagian beratnya karena lemak atau bagian yang dibuang saat trimming, serta cairan yang keluar ketika dimasak. Besarnya berbeda untuk setiap potongan dan metode masak, jadi cara paling akurat adalah mengujinya di dapur Anda: timbang sebelum diolah, timbang lagi setelah matang, lalu hitung selisihnya.",
          "Setelah persentase susut diketahui, kebutuhan daging mentah per porsi dapat dihitung dengan rumus: berat matang per porsi ÷ (1 − persentase susut). Sebagai contoh, jika satu porsi membutuhkan 150 gram daging matang dan susutnya 25%, maka kebutuhan daging mentah adalah 150 ÷ 0,75 = 200 gram per porsi.",
        ],
      },
      {
        heading: "Ubah menjadi rencana pemesanan.",
        paragraphs: [
          "Kalikan kebutuhan per porsi dengan perkiraan jumlah porsi. Melanjutkan contoh tadi, 80 porsi per hari membutuhkan 80 × 200 gram = 16 kg daging mentah. Tambahkan cadangan secukupnya untuk hari yang lebih ramai, dengan tetap memperhitungkan kapasitas penyimpanan Anda.",
          "Gunakan data penjualan beberapa minggu terakhir untuk memperbaiki perkiraan dari waktu ke waktu. Sampaikan pola kebutuhan ini kepada pemasok, misalnya kebutuhan mingguan dan hari-hari yang biasanya lebih ramai, agar pengiriman dapat direncanakan bersama.",
        ],
      },
    ],
    takeaway:
      "Berat porsi yang konsisten, persentase susut yang diuji sendiri, dan data penjualan yang dicatat membuat pesanan daging lebih tepat jumlahnya.",
    publishedAt: "2026-12-18",
  },
  {
    slug: "satu-bahan-banyak-cerita",
    category: "Inspirasi Menu",
    title: "Satu bahan, banyak cerita di meja.",
    excerpt:
      "Ide menu yang berkesan tidak selalu dimulai dari bahan baru. Kadang, cukup melihat bahan yang sudah Anda kenal dengan cara berbeda.",
    readTime: "3 menit baca",
    image: "/images/craft-chef-plating-v1.webp",
    imageAlt: "Chef menata sajian dengan teliti di dapur bercahaya hangat",
    intro:
      "Di dapur yang sibuk, bahan yang serbaguna memberi ruang untuk berkreasi. Satu potongan daging bisa menjadi titik awal untuk beberapa sajian dengan karakter yang berbeda.",
    sections: [
      {
        heading: "Mulai dari karakter, bukan sekadar nama menu.",
        paragraphs: [
          "Sebelum memikirkan tampilan piring, kenali pengalaman yang ingin Anda hadirkan. Apakah menu itu hangat dan akrab, ringan untuk makan siang, atau menjadi sajian utama untuk dinikmati perlahan? Jawabannya membantu menentukan potongan, bumbu, dan cara penyajian.",
          "Irisan tipis daging sapi, misalnya, bisa tampil sebagai rice bowl dengan bawang, sajian panggang untuk dinikmati bersama, atau isian sandwich. Bahan dasarnya serupa, tetapi pendamping dan cara menyajikannya membangun cerita yang berbeda.",
        ],
      },
      {
        heading: "Beri setiap sajian identitasnya sendiri.",
        paragraphs: [
          "Keserbagunaan bahan bukan berarti semua menu harus terasa sama. Bedakan arah rasa dan teksturnya: pendamping yang renyah, saus yang menjadi ciri khas, atau sentuhan asam yang membuat sajian terasa lebih segar.",
          "Mulailah dengan dua atau tiga ide yang paling dekat dengan identitas usaha Anda. Uji dalam porsi kecil dan catat bahan pendampingnya. Pilih kombinasi yang mudah dijelaskan kepada pelanggan sekaligus masuk akal untuk dikerjakan oleh tim dapur.",
        ],
      },
      {
        heading: "Menu yang menarik juga perlu nyaman dikerjakan.",
        paragraphs: [
          "Bayangkan bagaimana sajian itu dibuat pada jam pelayanan paling ramai. Peralatan apa yang dipakai? Apakah persiapannya berbagi langkah dengan menu lain? Bagian mana yang baru diselesaikan ketika pesanan masuk? Pertanyaan sederhana ini membantu menyaring ide sebelum menu diperkenalkan.",
          "Akhirnya, ide terbaik adalah yang punya rasa, karakter, dan alur kerja yang dapat diulangi. Bahan pilihan memberi titik awal; perhatian tim dapur membuatnya menjadi pengalaman yang ingin dipesan kembali.",
        ],
      },
    ],
    takeaway:
      "Bahan yang sama bisa membuka banyak kemungkinan. Beri setiap menu alasan yang jelas untuk hadir di meja pelanggan.",
    publishedAt: "2026-12-18",
  },
  {
    slug: "memilih-potongan-untuk-menu-andalan",
    category: "Kenali Bahan",
    title: "Potongan yang tepat untuk menu andalan.",
    excerpt:
      "Dari steak hingga irisan untuk grill, setiap potongan membawa karakter tersendiri. Mulai pilihan Anda dari cara bahan itu akan disajikan.",
    readTime: "3 menit baca",
    image: "/images/catalog/client-20261104/tenderloin-meltique.webp",
    imageAlt: "Potongan tenderloin bermarbling di atas slate gelap",
    intro:
      "Memilih daging untuk usaha kuliner bukan hanya soal menemukan nama potongan yang populer. Pilihan yang tepat berawal dari hubungan antara bahan, metode pengolahan, dan pengalaman makan yang Anda inginkan.",
    sections: [
      {
        heading: "Mulai dari bentuk sajian.",
        paragraphs: [
          "Steak utuh, irisan untuk grill, dan potongan untuk masakan berkuah memiliki kebutuhan yang berbeda. Tentukan dulu bentuk sajian, perkiraan porsi, serta cara pelanggan menikmatinya. Setelah itu, barulah bandingkan pilihan bahan yang tersedia.",
          "Jika Anda menyiapkan menu berbasis irisan, konsistensi bentuk dan ketebalan menjadi bagian penting dari pengalaman di meja. Untuk sajian utuh, ukuran tiap porsi dan penampilannya ketika disajikan mungkin menjadi perhatian yang lebih besar.",
        ],
      },
      {
        heading: "Perjelas spesifikasi sebelum memesan.",
        paragraphs: [
          "Nama produk saja belum selalu menggambarkan seluruh kebutuhannya. Tanyakan bentuk produk, ukuran kemasan, kondisi penyimpanan yang tercantum pada label, serta pilihan pemotongan bila tersedia. Sampaikan juga metode pengolahan yang akan dipakai oleh tim Anda.",
          "Untuk produk meltique, pahami keterangan produknya dan bedakan dari potongan daging lainnya. Informasi yang jelas membantu dapur mengembangkan menu dan menyampaikan deskripsi yang tepat kepada pelanggan.",
        ],
      },
      {
        heading: "Uji di dapur Anda sendiri.",
        paragraphs: [
          "Peralatan, resep, dan urutan kerja setiap dapur berbeda. Jika memungkinkan, lakukan percobaan sebelum menetapkan bahan untuk menu utama. Catat bentuk sajian, kemudahan persiapan, dan tanggapan tim terhadap hasilnya.",
          "Gunakan catatan itu sebagai bahan diskusi dengan pemasok. Percakapan yang spesifik tentang kebutuhan menu biasanya lebih berguna daripada hanya menanyakan produk mana yang paling banyak dicari.",
        ],
      },
    ],
    takeaway:
      "Mulai dari menu yang ingin Anda sajikan, lalu cari spesifikasi bahan yang mendukungnya. Nama potongan hanyalah awal percakapan.",
    publishedAt: "2026-12-18",
  },
  {
    slug: "ritme-pasokan-dapur",
    category: "Catatan Usaha",
    title: "Dapur yang tenang dimulai dari pasokan yang terencana.",
    excerpt:
      "Catatan kebutuhan yang rapi dan komunikasi yang jelas membantu tim dapur lebih siap menghadapi hari-hari yang ramai.",
    readTime: "3 menit baca",
    image: "/images/craft-butcher-hands-v1.webp",
    imageAlt: "Butcher mempersiapkan potongan daging di meja kerja kayu",
    intro:
      "Di balik pelayanan yang terasa lancar, sering kali ada kebiasaan sederhana yang dilakukan sebelum dapur mulai sibuk: mencatat kebutuhan, memeriksa persediaan, dan menyamakan informasi dengan pemasok.",
    sections: [
      {
        heading: "Kenali pola kebutuhan Anda.",
        paragraphs: [
          "Mulai dengan melihat menu yang paling sering dipesan dan hari yang biasanya lebih ramai. Pisahkan kebutuhan rutin dari kebutuhan khusus, seperti pesanan katering atau acara yang sudah dijadwalkan. Catatan ini memberi gambaran yang lebih jelas daripada mengandalkan ingatan.",
          "Libatkan orang yang menerima barang dan orang yang menggunakannya. Perbedaan informasi antara kedua pihak sering baru terlihat ketika bahan akan dipakai. Satu catatan bersama membantu mengurangi kebingungan tersebut.",
        ],
      },
      {
        heading: "Buat pesanan mudah dipahami.",
        paragraphs: [
          "Sampaikan nama produk, jumlah, satuan, spesifikasi, lokasi, dan kebutuhan jadwal dalam satu pesan yang rapi. Bila ada perubahan, tandai bagian yang berubah agar tim pemasok tidak perlu menebak pesanan mana yang menjadi acuan terakhir.",
          "Konfirmasikan ketersediaan dan pengiriman bersama tim pemasok. Hindari menganggap jadwal sebelumnya otomatis berlaku untuk pesanan berikutnya, terutama ketika kebutuhan atau lokasi penerimaan berubah.",
        ],
      },
      {
        heading: "Sediakan ruang untuk penyesuaian.",
        paragraphs: [
          "Menu baru, acara mendadak, dan pola kunjungan pelanggan dapat mengubah kebutuhan dapur. Karena itu, komunikasi tidak berhenti setelah barang dipesan. Beri tahu pemasok jika ada rencana yang memerlukan persiapan berbeda.",
          "Evaluasi catatan pemesanan secara berkala bersama tim. Pertahankan kebiasaan yang membantu dan sederhanakan bagian yang menyulitkan. Perencanaan yang baik seharusnya membuat pekerjaan sehari-hari lebih jelas, bukan menambah kerumitan.",
        ],
      },
    ],
    takeaway:
      "Pasokan yang terencana dibangun dari informasi yang jelas dan percakapan yang berkelanjutan.",
    publishedAt: "2026-12-18",
  },
];

export const getArticle = (slug: string) =>
  articles.find((article) => article.slug === slug);
