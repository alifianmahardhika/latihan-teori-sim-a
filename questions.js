// Bank soal Benar/Salah — latihan teori SIM A (Indonesia).
// Dasar: UU No. 22 Tahun 2009 (LLAJ), PM 111/2015 (batas kecepatan), dan praktik mengemudi aman.
// a: true = Benar, false = Salah. s: kunci gambar rambu (opsional).
const SIGNS = {
  stop: '<svg viewBox="0 0 100 100"><polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#d62828" stroke="#fff" stroke-width="4"/><text x="50" y="58" font-size="24" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial">STOP</text></svg>',
  dilarangMasuk: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#d62828"/><rect x="18" y="41" width="64" height="18" fill="#fff"/></svg>',
  dilarangParkir: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#d62828"/><circle cx="50" cy="50" r="38" fill="#1d4ed8"/><text x="50" y="68" font-size="52" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial">P</text><line x1="23" y1="77" x2="77" y2="23" stroke="#d62828" stroke-width="9"/></svg>',
  dilarangBerhenti: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#d62828"/><circle cx="50" cy="50" r="38" fill="#1d4ed8"/><line x1="26" y1="74" x2="74" y2="26" stroke="#d62828" stroke-width="9"/><line x1="26" y1="26" x2="74" y2="74" stroke="#d62828" stroke-width="9"/></svg>',
  beriKesempatan: '<svg viewBox="0 0 100 100"><polygon points="50,94 4,14 96,14" fill="#d62828" stroke="#d62828" stroke-width="4" stroke-linejoin="round"/><polygon points="50,76 21,24 79,24" fill="#fff"/></svg>',
  perintahLurus: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#1d4ed8"/><path d="M50 78V30M32 46l18-18 18 18" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  peringatan: '<svg viewBox="0 0 100 100"><polygon points="50,4 96,50 50,96 4,50" fill="#facc15" stroke="#111" stroke-width="4"/><text x="50" y="68" font-size="52" font-weight="800" text-anchor="middle" fill="#111" font-family="Arial">!</text></svg>'
};

const CATEGORIES = ["Rambu", "Marka & APILL", "Aturan Lalu Lintas", "Keselamatan", "Dokumen & Sanksi", "Teknik Mengemudi"];

const QUESTIONS = [
  // ---------- Rambu ----------
  {c:0, s:'stop', q:"Rambu pada gambar mewajibkan pengemudi berhenti sempurna, lalu melanjutkan perjalanan hanya jika situasi aman.", a:true, e:"Rambu STOP berarti berhenti total di garis henti, bukan sekadar memperlambat."},
  {c:0, s:'stop', q:"Pada rambu STOP, pengemudi boleh terus melaju pelan tanpa berhenti jika persimpangan terlihat sepi.", a:false, e:"Rambu STOP mewajibkan berhenti sempurna terlebih dahulu, sepi atau ramai."},
  {c:0, s:'dilarangMasuk', q:"Rambu pada gambar berarti dilarang masuk bagi semua kendaraan dari arah tersebut.", a:true, e:"Lingkaran merah dengan palang putih horizontal adalah rambu larangan masuk."},
  {c:0, s:'dilarangParkir', q:"Rambu pada gambar (huruf P dicoret) berarti dilarang parkir.", a:true, e:"Dilarang parkir artinya kendaraan tidak boleh ditinggalkan, tetapi masih boleh berhenti sebentar menaikkan/menurunkan orang atau barang."},
  {c:0, s:'dilarangBerhenti', q:"Rambu pada gambar (tanda silang merah di atas biru) berarti kendaraan dilarang berhenti.", a:true, e:"Rambu dilarang berhenti lebih ketat dari dilarang parkir: kendaraan tidak boleh berhenti sama sekali di area tersebut."},
  {c:0, s:'beriKesempatan', q:"Rambu segitiga terbalik berwarna merah-putih pada gambar berarti pengemudi harus memberi kesempatan kepada kendaraan dari arah lain.", a:true, e:"Itu rambu 'beri kesempatan' (give way) — dahulukan kendaraan yang berhak."},
  {c:0, s:'perintahLurus', q:"Rambu bulat berwarna biru dengan lambang putih termasuk rambu perintah.", a:true, e:"Rambu perintah berbentuk bulat, berlatar biru, berlambang putih; wajib dipatuhi."},
  {c:0, s:'peringatan', q:"Rambu peringatan berlatar kuning dengan lambang atau tulisan hitam.", a:true, e:"Rambu peringatan memberi tahu adanya bahaya atau kondisi tertentu di depan."},
  {c:0, q:"Rambu larangan umumnya berbentuk bulat dengan tepi atau coretan berwarna merah.", a:true, e:"Merah menandakan larangan; biru menandakan perintah atau petunjuk."},
  {c:0, q:"Rambu petunjuk arah jalan raya umumnya berlatar hijau atau biru, bukan kuning.", a:true, e:"Latar kuning dipakai untuk peringatan."},
  {c:0, q:"Pengemudi boleh mengabaikan rambu lalu lintas jika tidak ada petugas di lokasi.", a:false, e:"Rambu lalu lintas wajib dipatuhi setiap saat, dengan atau tanpa petugas."},

  // ---------- Marka & APILL ----------
  {c:1, q:"Marka jalan berupa garis putus-putus berarti kendaraan boleh melintasinya bila aman.", a:true, e:"Garis putus-putus bersifat anjuran/peringatan dan boleh dilewati bila aman."},
  {c:1, q:"Marka garis utuh di tengah jalan boleh dilintasi untuk mendahului bila jalan sepi.", a:false, e:"Garis utuh adalah larangan melintasi, termasuk untuk mendahului."},
  {c:1, q:"Lampu lalu lintas merah berarti kendaraan wajib berhenti di belakang garis henti.", a:true, e:"Berhenti sebelum garis henti agar tidak menghalangi pejalan kaki di zebra cross."},
  {c:1, q:"Lampu kuning menyala berarti pengemudi sebaiknya menambah kecepatan agar sempat lewat.", a:false, e:"Kuning adalah peringatan bahwa lampu akan merah: bersiap dan berhenti jika masih aman melakukannya."},
  {c:1, q:"Lampu hijau berarti pengemudi boleh jalan tetapi tetap harus waspada terhadap kendaraan dan pejalan kaki.", a:true, e:"Hijau tidak menggugurkan kewajiban berhati-hati."},
  {c:1, q:"Di persimpangan berlampu merah, kendaraan boleh langsung belok kiri kapan saja tanpa melihat rambu.", a:false, e:"Menurut UU 22/2009 belok kiri langsung hanya diperbolehkan bila ditentukan oleh rambu atau APILL (mis. rambu 'belok kiri langsung')."},
  {c:1, q:"Zebra cross adalah tempat penyeberangan yang harus didahulukan bagi pejalan kaki.", a:true, e:"Pengemudi wajib mengutamakan keselamatan pejalan kaki."},
  {c:1, q:"Berhenti di atas zebra cross saat lampu merah tidak masalah selama kendaraan lain tidak terhalang.", a:false, e:"Berhenti di atas zebra cross menghalangi pejalan kaki dan melanggar garis henti."},
  {c:1, q:"Isyarat tangan petugas Polri dalam mengatur lalu lintas dapat mengalahkan rambu dan lampu lalu lintas.", a:true, e:"Perintah petugas di lapangan didahulukan atas rambu dan APILL."},

  // ---------- Aturan Lalu Lintas ----------
  {c:2, q:"Mendahului kendaraan lain harus dilakukan melalui jalur kanan.", a:true, e:"Di Indonesia lalu lintas berjalan di sisi kiri, sehingga mendahului dari kanan."},
  {c:2, q:"Boleh mendahului di tikungan tajam jika jalan terlihat kosong.", a:false, e:"Dilarang mendahului pada tikungan, tanjakan, atau tempat jarak pandang terbatas."},
  {c:2, q:"Lajur kiri diperuntukkan bagi kendaraan yang mendahului.", a:false, e:"Lajur kiri untuk kendaraan lebih lambat; lajur kanan dipakai untuk mendahului lalu kembali ke kiri."},
  {c:2, q:"Kendaraan yang akan masuk ke jalan utama dari jalan kecil wajib memberi hak utama kepada kendaraan di jalan utama.", a:true, e:"Kendaraan di jalan utama didahulukan."},
  {c:2, q:"Di persimpangan, kendaraan yang akan belok kanan wajib mendahulukan kendaraan yang lurus.", a:true, e:"Belok memotong arus, jadi wajib memberi kesempatan kepada yang lurus."},
  {c:2, q:"Mobil pemadam kebakaran yang sedang bertugas, ambulans yang membawa orang sakit, dan iring-iringan jenazah termasuk yang berhak diutamakan.", a:true, e:"Pasal 134 UU 22/2009 mengatur urutan kendaraan yang mendapat hak utama, diawali pemadam kebakaran dan ambulans."},
  {c:2, q:"Saat mendengar sirene ambulans yang sedang membawa pasien, pengemudi wajib memberi jalan.", a:true, e:"Ambulans yang membawa orang sakit termasuk kendaraan hak utama."},
  {c:2, q:"Pengemudi boleh menerobos perlintasan kereta api asal kereta belum terlihat.", a:false, e:"Wajib berhenti saat sinyal berbunyi atau palang pintu mulai ditutup, dan dahulukan kereta api."},
  {c:2, q:"Pengemudi wajib mengutamakan keselamatan pejalan kaki dan pesepeda.", a:true, e:"Termasuk kewajiban dalam Pasal 106 UU 22/2009."},
  {c:2, q:"Batas kecepatan paling tinggi di kawasan permukiman adalah 50 km/jam.", a:false, e:"Di permukiman paling tinggi 30 km/jam (PM 111/2015). Perkotaan 50, antarkota 80, bebas hambatan maksimum 100 km/jam."},
  {c:2, q:"Batas kecepatan paling tinggi di kawasan perkotaan (jalan kota) adalah 50 km/jam.", a:true, e:"Kecuali ditentukan lain oleh rambu batas kecepatan."},
  {c:2, q:"Batas kecepatan paling tinggi di jalan antarkota adalah 120 km/jam.", a:false, e:"Di jalan antarkota paling tinggi 80 km/jam kecuali rambu menentukan lain; 100 km/jam hanya untuk jalan bebas hambatan."},
  {c:2, q:"Pada jalan bebas hambatan (tol), tidak ada batas kecepatan paling rendah.", a:false, e:"Di jalan bebas hambatan kecepatan paling rendah 60 km/jam dan paling tinggi 100 km/jam."},
  {c:2, q:"Bahu jalan boleh dipakai sebagai lajur tambahan untuk menyalip saat macet.", a:false, e:"Bahu jalan untuk keadaan darurat, bukan lajur kendaraan biasa."},
  {c:2, q:"Parkir di tikungan atau dekat perlintasan kereta api diperbolehkan selama hanya sebentar dan hazard menyala.", a:false, e:"Dilarang parkir atau berhenti di tikungan, tanjakan, dan dekat perlintasan kereta api, meski sebentar."},
  {c:2, q:"Kendaraan wajib berhenti total jika sinyal kereta api berbunyi dan palang mulai turun.", a:true, e:"Pasal 114 UU 22/2009 mewajibkan berhenti dan mendahulukan kereta."},

  // ---------- Keselamatan ----------
  {c:3, q:"Pengemudi mobil dan penumpang di sampingnya wajib mengenakan sabuk keselamatan.", a:true, e:"Pasal 106 ayat 6 UU 22/2009. Demi keselamatan, penumpang belakang juga sebaiknya memakainya."},
  {c:3, q:"Menggunakan ponsel sambil mengemudi diperbolehkan jika hanya sebentar.", a:false, e:"Pengemudi wajib mengemudi dengan wajar dan konsentrasi penuh; menggunakan ponsel dapat dipidana (Pasal 283)."},
  {c:3, q:"Mengemudi setelah minum alkohol aman asal tidak terasa mabuk.", a:false, e:"Alkohol menurunkan konsentrasi dan waktu reaksi meski belum terasa mabuk."},
  {c:3, q:"Saat mengantuk, pengemudi sebaiknya berhenti di tempat aman dan beristirahat.", a:true, e:"Mengantuk sama berbahayanya dengan mabuk; tidak bisa dilawan dengan musik atau kopi saja."},
  {c:3, q:"Lampu hazard dinyalakan sambil melaju biasa agar kendaraan lain memberi jalan.", a:false, e:"Hazard dipakai saat kondisi darurat atau berhenti darurat, bukan untuk meminta jalan."},
  {c:3, q:"Lampu sein dinyalakan sebelum berbelok atau pindah lajur, bukan saat sudah berbelok.", a:true, e:"Isyarat harus diberikan lebih dulu agar pengguna jalan lain bisa bersiap."},
  {c:3, q:"Lampu jauh harus diganti dengan lampu dekat saat berpapasan dengan kendaraan lain.", a:true, e:"Lampu jauh dapat menyilaukan pengemudi dari arah berlawanan."},
  {c:3, q:"Lampu utama hanya perlu dinyalakan pada malam hari, tidak perlu saat hujan lebat atau berkabut.", a:false, e:"Lampu utama juga wajib dinyalakan saat jarak pandang terbatas, mis. hujan lebat atau kabut."},
  {c:3, q:"Klakson boleh dibunyikan terus-menerus saat macet agar kendaraan di depan bergerak.", a:false, e:"Klakson dipakai seperlunya sebagai peringatan; membunyikannya terus-menerus tidak mengurai macet."},
  {c:3, q:"Bila kendaraan mogok di jalan, pengemudi wajib memasang segitiga pengaman dan menyalakan lampu hazard.", a:true, e:"Agar pengguna jalan lain mendapat peringatan dini."},
  {c:3, q:"Jika terlibat kecelakaan ringan, pengemudi boleh langsung pergi bila korban tidak mengeluh.", a:false, e:"Pengemudi wajib berhenti, menolong korban, dan melapor ke polisi; meninggalkan lokasi adalah pelanggaran."},
  {c:3, q:"Membawa penumpang melebihi kapasitas diperbolehkan jika jarak tempuh dekat.", a:false, e:"Kendaraan wajib sesuai daya angkut dan kapasitas penumpang yang ditentukan."},
  {c:3, q:"Mengemudi dengan kecepatan yang disesuaikan kondisi jalan, cuaca, dan lalu lintas lebih penting daripada sekadar mengikuti batas kecepatan maksimum.", a:true, e:"Batas kecepatan adalah batas atas, bukan target; hujan atau jalan ramai menuntut kecepatan lebih rendah."},

  // ---------- Dokumen & Sanksi ----------
  {c:4, q:"Usia minimal untuk memperoleh SIM A adalah 21 tahun.", a:false, e:"SIM A minimal 17 tahun. SIM B I minimal 20 tahun dan B II minimal 22 tahun."},
  {c:4, q:"SIM berlaku selama 10 tahun sejak diterbitkan.", a:false, e:"SIM berlaku 5 tahun dan dapat diperpanjang sebelum habis masa berlaku."},
  {c:4, q:"SIM A berlaku untuk mengemudikan mobil penumpang dan mobil barang perseorangan dengan berat maksimum 3.500 kg.", a:true, e:"Golongan SIM menentukan jenis kendaraan yang boleh dikemudikan."},
  {c:4, q:"SIM C dapat digunakan untuk mengemudikan mobil.", a:false, e:"SIM C untuk sepeda motor; mobil membutuhkan SIM A."},
  {c:4, q:"Pengemudi tidak wajib membawa STNK asalkan kendaraan terdaftar.", a:false, e:"SIM dan STNK wajib dibawa dan dapat diperiksa petugas sewaktu-waktu."},
  {c:4, q:"Mengemudi tanpa memiliki SIM dapat dikenai pidana kurungan atau denda.", a:true, e:"Pasal 281 UU 22/2009: kurungan paling lama 4 bulan atau denda paling banyak Rp1.000.000."},
  {c:4, q:"Kendaraan bermotor di jalan wajib memiliki STNK dan plat nomor yang sah dan terpasang.", a:true, e:"Termasuk kewajiban registrasi dan identifikasi kendaraan."},
  {c:4, q:"Kendaraan yang ban-nya sudah gundul tetap laik jalan selama masih bisa melaju.", a:false, e:"Ban termasuk persyaratan teknis dan laik jalan; ban gundul sangat berbahaya, terutama di jalan basah."},

  // ---------- Teknik Mengemudi ----------
  {c:5, q:"Saat hujan, jarak aman dengan kendaraan di depan perlu diperlebar.", a:true, e:"Jalan basah memperpanjang jarak pengereman."},
  {c:5, q:"Saat terjadi aquaplaning (mobil 'melayang' di atas air), pengemudi sebaiknya menginjak rem sekuat-kuatnya.", a:false, e:"Lepaskan gas perlahan, pegang kemudi lurus, dan hindari rem atau banting setir mendadak."},
  {c:5, q:"Pada mobil matic, menurunkan tuas ke posisi N (netral) saat menuruni turunan panjang bisa menghemat bahan bakar dan aman.", a:false, e:"Netral menghilangkan pengereman mesin dan merusak keamanan; gunakan posisi L/2/engine brake."},
  {c:5, q:"Spion dan posisi jok boleh diatur sambil kendaraan berjalan.", a:false, e:"Atur spion dan jok sebelum berjalan agar konsentrasi tidak terganggu."},
  {c:5, q:"Jika rem tidak berfungsi (blong), pengemudi sebaiknya tetap tenang, menurunkan gigi, dan memakai rem tangan secara bertahap.", a:true, e:"Gunakan pengereman mesin dan cari jalur penyelamat atau hambatan lunak jika perlu."},
  {c:5, q:"Mengemudi dengan satu tangan lebih lincah dan aman dibanding dua tangan.", a:false, e:"Gunakan dua tangan di kemudi untuk kontrol maksimal (posisi jam 9 dan 3, atau 10 dan 2)."},
  {c:5, q:"Pada jalan menurun, sebaiknya kecepatan dikendalikan dengan memakai gigi rendah dan tidak hanya mengandalkan rem.", a:true, e:"Rem yang dipakai terus-menerus bisa terlalu panas dan blong."},
  {c:5, q:"Menjaga jarak aman dengan kendaraan di depan tidak perlu dilakukan jika kendaraan memiliki rem ABS.", a:false, e:"ABS membantu menjaga kemudi saat mengerem, tetapi tidak menghilangkan jarak pengereman."},
  {c:5, q:"Pengemudi sebaiknya melihat jauh ke depan, bukan hanya ke kap mobil di depan.", a:true, e:"Memandang jauh memberi waktu bereaksi lebih panjang."}
];
