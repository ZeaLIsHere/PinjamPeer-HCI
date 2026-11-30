# Outline Slide Presentasi — PinjamPeer

**Judul:** Usabilitas Platform Peminjaman Barang Peer-to-Peer untuk Mahasiswa: Studi Desain dan Evaluasi Aplikasi PinjamPeer  
**Mata Kuliah:** Interaksi Manusia dan Komputer (HCI)  
**Total Durasi:** ~18 menit (15–20 menit)

---

## Slide 1: Cover

**Durasi:** 30 detik  
**Isi:**

- Judul: "Usabilitas Platform Peminjaman Barang Peer-to-Peer untuk Mahasiswa: Studi Desain dan Evaluasi Aplikasi PinjamPeer"
- Anggota Kelompok:
  1. Ahmad Fazri Berutu — 2414010115
  2. Tariq Rahmadari — 241401021
  3. Blessly Victory Deo Silaban — 241401060
  4. Argha Niqie Wijaksono — 241401096
- Mata kuliah: Interaksi Manusia dan Komputer
- Nama dosen pengampu
- Logo universitas & semester berjalan

**Visual:** Slide bersih dengan judul besar di tengah, identitas di bawah, logo universitas di pojok kanan atas.  
**Catatan presenter:** "Selamat pagi/siang, Bapak/Ibu dan teman-teman. Perkenalkan, saya [nama], dan hari ini saya akan mempresentasikan proposal penelitian saya tentang desain dan evaluasi aplikasi peminjaman barang peer-to-peer untuk mahasiswa, yang saya beri nama PinjamPeer."

---

## Slide 2: Latar Belakang Masalah

**Durasi:** 2 menit  
**Isi:**

- Mahasiswa sering membutuhkan barang secara temporer — jas laboratorium, kalkulator scientific, buku referensi, kabel charger, tripod, alat presentasi — tetapi hanya untuk waktu singkat
- Enggan membeli baru karena keterbatasan biaya dan barang hanya dipakai sesekali
- Solusi yang ada saat ini: bertanya di grup WhatsApp atau LINE — tidak terstruktur, sulit dicari, tidak ada jaminan keamanan atau akuntabilitas
- Barang menganggur milik mahasiswa lain sebenarnya bisa dimanfaatkan — ada supply dan demand yang belum terhubung secara efisien
- Peluang: konsep sharing economy sudah terbukti di sektor komersial (Airbnb, Grab), namun belum diadaptasi secara serius untuk konteks mikro di lingkungan kampus

**Visual:** Ilustrasi dua kolom — kolom kiri: screenshot percakapan grup WA yang kacau (banyak chat, permintaan tenggelam); kolom kanan: gambaran solusi ideal yang terstruktur. Di bawah: ikon barang-barang yang sering dipinjam (jas lab, buku, kalkulator).  
**Catatan presenter:** "Kita semua pasti pernah mengalami ini — butuh jas lab mendadak, atau kalkulator scientific untuk ujian besok, tapi nggak punya dan malas beli karena cuma dipakai sekali. Biasanya kita lempar pertanyaan ke grup WA. Tapi pesannya tenggelam, nggak ada yang jawab, atau kalau ada yang nawarin, kita nggak yakin apakah orangnya bisa dipercaya. Padahal sebetulnya banyak teman kita yang punya barang itu dan lagi nggak dipakai. Masalahnya bukan ketersediaan barang — masalahnya adalah tidak ada platform yang menghubungkan secara terstruktur dan aman."

---

## Slide 3: Tujuan Penelitian

**Durasi:** 1 menit  
**Isi:**

- **Tujuan 1:** Mendesain dan mengevaluasi prototype aplikasi peminjaman barang peer-to-peer (P2P) yang dirancang khusus untuk mahasiswa di lingkungan kampus
- **Tujuan 2:** Mengidentifikasi faktor-faktor usabilitas yang memengaruhi niat adopsi mahasiswa terhadap platform peminjaman barang berbasis mobile
- **Tujuan 3:** Merancang mekanisme trust dan reputasi yang menyeimbangkan antara kemudahan penggunaan (usabilitas) dan keamanan transaksi peminjaman

**Visual:** Tiga kartu vertikal berdampingan, masing-masing berisi satu tujuan dengan ikon representatif — (1) ikon prototype/smartphone, (2) ikon usability/checklist, (3) ikon trust/shield. Panah dari ketiga kartu mengarah ke satu kotak di bawah: "Kontribusi: Framework usabilitas P2P lending untuk konteks kampus."  
**Catatan presenter:** "Secara ringkas, ada tiga hal yang ingin saya capai. Pertama, membuat prototype aplikasinya. Kedua, memahami faktor usabilitas apa yang bikin mahasiswa mau pakai. Ketiga, merancang sistem kepercayaan yang nggak ribet tapi tetap aman. Ketiga tujuan ini saling terkait — hasilnya nanti diharapkan menjadi framework yang bisa digunakan untuk pengembangan platform serupa."

---

## Slide 4: Tinjauan Pustaka — Sharing Economy

**Durasi:** 1,5 menit  
**Isi:**

- **Botsman & Rogers (2010):** Memperkenalkan konsep *collaborative consumption* — sistem ekonomi berbasis akses, bukan kepemilikan. Individu dapat meminjamkan, menyewakan, atau berbagi aset yang underutilized melalui platform teknologi
- **Belk (2014):** Membedakan antara *true sharing* (tanpa kompensasi, berbasis komunitas) dan *pseudo-sharing* (bermotif komersial). Konteks kampus lebih mendekati true sharing karena relasi peer dan nilai transaksi rendah
- **Hamari, Sjöklint, & Ukkonen (2016):** Motivasi partisipasi dalam sharing economy meliputi faktor intrinsik (sustainability, enjoyment) dan ekstrinsik (economic benefit, reputasi). Pada mahasiswa, faktor ekonomi dan kepraktisan cenderung dominan
- **Möhlmann (2015):** Kepuasan pengguna platform sharing ditentukan oleh utility, trust, cost saving, dan familiarity. Implikasi: desain harus memaksimalkan perceived usefulness sekaligus membangun rasa familiar

**Visual:** Diagram alur horizontal yang menunjukkan evolusi konsep: "Kepemilikan tradisional → Collaborative Consumption (Botsman & Rogers) → True vs Pseudo-Sharing (Belk) → Motivasi & Kepuasan (Hamari; Möhlmann)." Di bawah setiap node, kutipan singkat dari masing-masing paper.  
**Catatan presenter:** "Fondasi teori kita dimulai dari sharing economy. Botsman dan Rogers pada 2010 menggagas collaborative consumption — intinya, kita nggak perlu memiliki barang, cukup punya akses. Belk lalu memperhalus ini dengan membedakan sharing yang murni berbasis komunitas versus yang pseudo alias bermotif komersial. Untuk konteks kampus, kita lebih dekat ke true sharing. Hamari dan kawan-kawan menemukan bahwa motivasi partisipasi itu campuran — ada yang idealis soal sustainability, ada yang memang butuh hemat. Lalu Möhlmann menunjukkan bahwa kepuasan pengguna sangat dipengaruhi oleh trust dan perceived usefulness. Ini semua jadi pondasi desain kita."

---

## Slide 5: Tinjauan Pustaka — Trust & Reputation di P2P

**Durasi:** 1,5 menit  
**Isi:**

- **Ert, Fleischer, & Magen (2016):** Pada platform P2P, foto profil dan informasi personal memengaruhi persepsi trustworthiness lebih kuat daripada rating numerik. Implikasi: identitas visual penting dalam desain profil pengguna
- **Teubner, Hawlitschek, & Dann (2017):** Desain sistem reputasi harus mempertimbangkan granularitas rating, transparansi riwayat transaksi, dan mekanisme feedback dua arah. Sistem yang terlalu sederhana (bintang 1–5 saja) tidak cukup membangun kepercayaan
- **Hawlitschek, Teubner, & Weinhardt (2018):** Mengidentifikasi tiga kategori anteseden trust di sharing economy: (1) terkait platform — desain UI, kebijakan, garansi; (2) terkait peer — profil, reputasi, verifikasi; (3) terkait produk — deskripsi, foto, kondisi. Ketiganya harus diperhatikan secara holistik
- Relevansi untuk PinjamPeer: peminjaman barang bernilai rendah antar teman sekampus membutuhkan mekanisme trust yang ringan namun memadai — tidak seberat verifikasi KTP seperti di Airbnb, tapi lebih dari sekadar chat biasa

**Visual:** Diagram segitiga trust dengan tiga sisi: "Trust terhadap Platform", "Trust terhadap Peer", dan "Trust terhadap Produk" (berdasarkan framework Hawlitschek et al., 2018). Di tengah segitiga: logo PinjamPeer. Setiap sisi diberi contoh fitur yang relevan (rating, verifikasi email kampus, foto barang).  
**Catatan presenter:** "Sekarang soal kepercayaan — ini krusial di platform P2P. Ert menemukan bahwa orang lebih percaya berdasarkan foto profil daripada angka rating. Teubner menekankan bahwa sistem reputasi harus dirancang dengan hati-hati, bukan asal kasih bintang. Dan Hawlitschek memberikan framework yang sangat berguna — trust itu tiga dimensi: terhadap platform-nya sendiri, terhadap orang yang kita transaksikan, dan terhadap barangnya. Untuk PinjamPeer, tantangannya unik: barangnya bernilai rendah, jadi mekanisme trust-nya harus proporsional. Kita nggak bisa minta scan KTP hanya untuk pinjam kalkulator — tapi juga nggak bisa tanpa verifikasi sama sekali."

---

## Slide 6: Tinjauan Pustaka — Mobile Usability & Adopsi Teknologi

**Durasi:** 1,5 menit  
**Isi:**

- **Nielsen (1994):** 10 heuristik usabilitas — standar evaluasi yang masih relevan hingga kini. Akan digunakan sebagai instrumen heuristic evaluation pada prototype PinjamPeer
- **Hoehle & Venkatesh (2015):** Mengembangkan framework khusus mobile app usability yang mencakup: application design, user interface (input/output), mobility (context-aware), dan navigasi. Lebih spesifik dibanding heuristik umum Nielsen untuk konteks mobile
- **Coursaris & Kim (2011):** Meta-analisis dari 121 studi mobile usability — menemukan bahwa efektivitas, efisiensi, dan kepuasan tetap menjadi tiga dimensi utama, namun konteks penggunaan (on-the-go vs duduk) secara signifikan memoderasi hasilnya
- **Venkatesh, Thong, & Xu (2012):** UTAUT2 — model adopsi teknologi yang memasukkan hedonic motivation, price value, dan habit sebagai prediktor tambahan. Relevan karena adopsi PinjamPeer bergantung pada motivasi dan kebiasaan mahasiswa

**Visual:** Framework gabungan berupa diagram berlapis: lapisan atas "Evaluasi Usabilitas" (Nielsen + Hoehle & Venkatesh), lapisan bawah "Model Adopsi" (UTAUT2). Panah dua arah menghubungkan keduanya — menunjukkan bahwa usabilitas mempengaruhi adopsi dan sebaliknya.  
**Catatan presenter:** "Pilar ketiga adalah usabilitas dan adopsi teknologi. Nielsen tetap jadi patokan evaluasi usabilitas, tapi Hoehle dan Venkatesh menunjukkan bahwa untuk aplikasi mobile, kita butuh kriteria tambahan seperti mobility dan context-awareness. Ini penting karena PinjamPeer akan digunakan on-the-go di kampus. Coursaris dan Kim menegaskan bahwa konteks penggunaan memengaruhi hasil usability — mahasiswa yang buru-buru sebelum kelas beda kebutuhannya dengan yang santai di kos. Dan untuk memahami adopsi, kita pakai UTAUT2 dari Venkatesh yang memasukkan faktor kebiasaan dan motivasi hedonik — ini relevan untuk target pengguna mahasiswa."

---

## Slide 7: Sintesis Literatur (Tabel/Diagram)

**Durasi:** 2 menit  
**Isi:**

- Ringkasan 15 paper dikelompokkan dalam tiga tema utama:

| Tema | Paper Utama | Temuan Kunci | Status Penelitian |
|------|------------|--------------|-------------------|
| Sharing Economy | Botsman & Rogers (2010), Belk (2014), Hamari et al. (2016), Möhlmann (2015) | Collaborative consumption, motivasi partisipasi, faktor kepuasan | Banyak diteliti pada platform komersial besar |
| Trust & Reputasi P2P | Ert et al. (2016), Teubner et al. (2017), Hawlitschek et al. (2018) | Trust multidimensi, peran foto profil, desain sistem reputasi | Fokus pada high-value transaction |
| Mobile Usability & Adopsi | Nielsen (1994), Hoehle & Venkatesh (2015), Coursaris & Kim (2011), Venkatesh et al. (2012) | Heuristik, usabilitas mobile, UTAUT2 | Belum diaplikasikan khusus pada P2P lending kampus |

- Koneksi antar tema: sharing economy → butuh trust → trust dipengaruhi usabilitas → usabilitas memengaruhi adopsi
- Area yang sudah matang vs area yang masih kosong (gap)

**Visual:** Venn diagram tiga lingkaran: "Sharing Economy", "Trust & Reputasi", dan "Mobile Usability." Irisan tengah ketiga lingkaran diberi label "PinjamPeer — Area Belum Diteliti." Di bawah Venn diagram: tabel ringkasan seperti di atas. Beri warna hijau untuk area yang sudah banyak diteliti, kuning untuk yang sedikit, dan merah untuk yang belum ada.  
**Catatan presenter:** "Di slide ini saya merangkum seluruh tinjauan pustaka. Tiga tema besar — sharing economy, trust, dan usabilitas — masing-masing sudah cukup banyak diteliti secara terpisah. Tapi kalau kita lihat irisannya, khususnya di konteks kampus dan peminjaman barang bernilai rendah, area ini masih kosong. Itulah yang jadi titik berangkat penelitian ini. Perhatikan tabelnya — kolom paling kanan menunjukkan bahwa riset yang ada dominan di platform komersial besar dan transaksi bernilai tinggi."

---

## Slide 8: Research Gap

**Durasi:** 2 menit  
**Isi:**

- **Gap 1 — Konteks platform:**
  Studi sharing economy dan P2P dominan meneliti platform komersial berskala besar seperti Airbnb, Uber, dan TaskRabbit. Konteks mikro seperti peminjaman barang antar mahasiswa di satu kampus belum mendapat perhatian akademis yang memadai. Dinamika komunitas kampus (homogenitas pengguna, kedekatan fisik, norma sosial) berbeda secara fundamental dari platform komersial.

- **Gap 2 — Skala trust:**
  Mekanisme trust dan reputasi yang ada dirancang untuk transaksi bernilai tinggi (sewa properti, transportasi). Untuk peminjaman barang bernilai rendah antar peer yang kemungkinan saling kenal, mekanisme ini bisa menjadi over-engineered dan justru menghambat adopsi. Belum ada studi yang merancang trust mechanism yang proporsional untuk low-value peer lending.

- **Gap 3 — Usabilitas berbasis proximity:**
  Framework mobile usability yang ada bersifat general-purpose. Belum diaplikasikan pada konteks lending yang unik — berbasis kedekatan lokasi (proximity), urgensi tinggi (butuh sebelum kelas), dan durasi singkat. Konteks ini menciptakan kebutuhan UX yang spesifik: pencarian cepat, negosiasi instan, dan konfirmasi sederhana.

- **Gap 4 — Konteks Indonesia:**
  Studi usabilitas platform P2P lending secara spesifik di lingkungan kampus Indonesia belum ada. Faktor budaya (sungkan, gotong royong, gengsi), infrastruktur (ketersediaan internet kampus), dan perilaku digital mahasiswa Indonesia perlu diteliti secara kontekstual.

**Visual:** Empat kotak gap disusun vertikal, masing-masing dengan ikon berbeda. Dari setiap kotak, panah mengarah ke kanan menunjukkan implikasi penelitian. Di bagian bawah, satu kotak besar: "Keempat gap ini secara kolektif menunjukkan kebutuhan akan studi desain dan evaluasi usabilitas platform P2P lending khusus konteks kampus Indonesia."  
**Catatan presenter:** "Inilah empat celah yang saya temukan dari tinjauan pustaka. Pertama, riset yang ada fokus ke platform raksasa — Airbnb, Uber — bukan ke konteks kecil seperti kampus. Kedua, mekanisme trust yang ada dirancang untuk transaksi mahal; untuk pinjam-meminjam kalkulator, itu berlebihan. Ketiga, framework usabilitas mobile yang ada belum memperhitungkan kebutuhan unik lending di kampus — misalnya butuh barang dalam 30 menit sebelum kelas. Dan keempat, belum ada studi serupa di Indonesia, padahal budaya kita berbeda — ada faktor sungkan, gotong royong, dan perilaku digital yang khas. Keempat gap ini yang menjadi fondasi mengapa penelitian ini perlu dilakukan."

---

## Slide 9: Research Questions

**Durasi:** 1,5 menit  
**Isi:**

- **RQ1:** Faktor usabilitas apa saja yang memengaruhi niat mahasiswa untuk mengadopsi aplikasi peminjaman barang peer-to-peer di lingkungan kampus?
  - Menjawab Gap 1 (konteks kampus) dan Gap 3 (usabilitas proximity-based)
  - Pendekatan: survei kuantitatif + usability testing

- **RQ2:** Bagaimana mekanisme kepercayaan dan reputasi sebaiknya dirancang pada platform peminjaman barang antar mahasiswa agar menyeimbangkan kemudahan penggunaan (usabilitas) dan keamanan transaksi?
  - Menjawab Gap 2 (trust proporsional) dan Gap 4 (konteks Indonesia)
  - Pendekatan: desain iteratif + evaluasi heuristik + wawancara

- Pemetaan RQ → Gap → Metode → Output:

| Research Question | Gap yang Dijawab | Metode Utama | Output |
|---|---|---|---|
| RQ1 | Gap 1, Gap 3 | Survei, Usability Testing (SUS) | Faktor usabilitas teridentifikasi |
| RQ2 | Gap 2, Gap 4 | Desain iteratif, Heuristic Evaluation, Wawancara | Framework trust mechanism |

**Visual:** Diagram pemetaan dua arah: di kiri kolom Research Questions, di tengah kolom Gap, di kanan kolom Metode. Garis berwarna menghubungkan setiap RQ ke gap yang relevan dan metode yang akan digunakan. Warna berbeda untuk RQ1 (biru) dan RQ2 (hijau).  
**Catatan presenter:** "Dari empat gap tadi, saya merumuskan dua research questions. RQ1 berfokus pada usabilitas — faktor apa saja yang bikin mahasiswa mau pakai aplikasi ini. RQ2 berfokus pada trust — bagaimana merancang mekanisme kepercayaan yang pas, nggak kebanyakan tapi nggak kurang juga. Perhatikan tabelnya: setiap RQ punya jalur yang jelas — dari gap mana dia berangkat, metode apa yang dipakai, dan output apa yang dihasilkan. Ini memastikan penelitian ini terstruktur dan setiap pertanyaan bisa dijawab secara empiris."

---

## Slide 10: Alternatif Ide Solusi

**Durasi:** 1,5 menit  
**Isi:**

- **Ide 1: PinjamPeer — Aplikasi Mobile Standalone**
  - Aplikasi mobile khusus yang dirancang dari nol
  - Kontrol penuh terhadap UX dan fitur
  - Bisa dievaluasi secara terukur

- **Ide 2: Ekstensi pada Platform Kampus Existing**
  - Menambahkan fitur lending ke portal/aplikasi kampus yang sudah ada
  - Keuntungan: basis pengguna sudah ada, verifikasi otomatis
  - Kelemahan: terbatas oleh arsitektur dan kebijakan platform existing

- **Ide 3: Chatbot-Based Lending via WhatsApp/Telegram**
  - Bot otomatis di platform chat yang sudah familiar
  - Keuntungan: tidak perlu install aplikasi baru, kurva belajar rendah
  - Kelemahan: kemampuan UX terbatas, tidak bisa menampilkan katalog visual, sulit membangun trust system yang komprehensif

- **Tabel Perbandingan:**

| Kriteria | Ide 1: Mobile App | Ide 2: Ekstensi Kampus | Ide 3: Chatbot |
|---|---|---|---|
| Kontrol UX | ★★★ Penuh | ★☆☆ Terbatas | ★☆☆ Sangat terbatas |
| Kemampuan menjawab RQ | ★★★ Kedua RQ | ★★☆ Parsial | ★☆☆ Hanya RQ1 sebagian |
| Evaluasi terukur | ★★★ SUS + Heuristic | ★★☆ Terbatas | ★☆☆ Sulit |
| Trust mechanism | ★★★ Fleksibel | ★★☆ Bergantung platform | ★☆☆ Minimal |
| Feasibility prototype | ★★★ Figma | ★☆☆ Perlu akses sistem | ★★☆ Sedang |
| Adopsi awal | ★★☆ Perlu install | ★★★ Sudah ada pengguna | ★★★ Tanpa install |

**Visual:** Tiga kolom card berisi ringkasan setiap ide (ikon, nama, kelebihan, kekurangan). Di bawah: tabel perbandingan dengan penilaian bintang. Ide 1 di-highlight sebagai pilihan terpilih.  
**Catatan presenter:** "Sebelum langsung ke solusi, saya mempertimbangkan tiga alternatif. Pertama, bikin aplikasi standalone — kontrol penuh tapi butuh effort lebih di adopsi awal. Kedua, nebeng di platform kampus yang sudah ada — praktis tapi kita nggak bisa kontrol UX-nya. Ketiga, pakai chatbot di WhatsApp — familiar tapi terlalu terbatas untuk riset usabilitas yang mendalam. Dari tabel perbandingan ini, Ide 1 unggul di hampir semua kriteria yang penting untuk menjawab research questions kita."

---

## Slide 11: Ide Terpilih — PinjamPeer

**Durasi:** 2 menit  
**Isi:**

- **Justifikasi pemilihan:**
  - Kontrol UX penuh — memungkinkan desain yang dapat diiterasi berdasarkan temuan riset
  - Mampu menjawab kedua RQ secara komprehensif
  - Evaluasi terukur melalui instrumen standar (SUS, heuristic evaluation)
  - Mengisi gap literatur — menjadi studi pertama tentang usabilitas P2P lending di kampus Indonesia
  - Feasible sebagai prototype — cukup dibangun di Figma tanpa perlu development full-stack

- **Fitur utama yang direncanakan:**
  - 🔍 **Pencarian berbasis lokasi:** cari barang berdasarkan proximity di kampus (gedung, fakultas terdekat)
  - 📩 **Request system:** ajukan permintaan peminjaman dengan detail waktu dan durasi
  - 💬 **In-app chat:** komunikasi langsung antara peminjam dan pemilik barang
  - ⭐ **Rating & review dua arah:** peminjam menilai pemilik, dan sebaliknya
  - 🎓 **Verifikasi kampus:** login menggunakan email kampus (.ac.id) sebagai lapisan trust dasar
  - 📋 **Riwayat transaksi:** catatan lengkap peminjaman sebagai basis reputasi

- **Prinsip desain:**
  - Simplicity-first: mahasiswa harus bisa meminjam barang dalam ≤3 langkah
  - Trust proporsional: verifikasi cukup dengan email kampus + rating, tanpa scan ID
  - Context-aware: mempertimbangkan urgensi dan proximity

**Visual:** Wireframe atau mockup kasar (low-fidelity) dari 3–4 layar utama PinjamPeer: (1) halaman pencarian/beranda dengan daftar barang terdekat, (2) halaman detail barang + tombol request, (3) halaman chat, (4) halaman profil dengan rating. Di samping mockup: daftar fitur dengan ikon.  
**Catatan presenter:** "PinjamPeer terpilih karena memberikan keleluasaan paling besar untuk riset ini. Secara fitur, fokus utamanya ada enam. Yang paling kritis adalah pencarian berbasis lokasi — bayangkan, Anda butuh jas lab dalam 20 menit, Anda buka PinjamPeer, dan langsung lihat siapa saja di gedung sebelah yang punya jas lab tersedia. Kemudian request system yang simpel — klik, isi waktu pengembalian, kirim. Ada chat untuk koordinasi. Ada rating dua arah untuk membangun reputasi. Dan yang penting, verifikasi kampus pakai email .ac.id — ini jadi trust layer dasar yang ringan tapi efektif. Prinsipnya: tiga langkah atau kurang untuk meminjam barang."

---

## Slide 12: Rencana Metodologi

**Durasi:** 2 menit  
**Isi:**

- **Fase 1 — Riset Pengguna (Minggu 1–2):**
  - Survei online kepada 30–50 mahasiswa: perilaku pinjam-meminjam, kebutuhan, concern, preferensi fitur
  - Wawancara semi-terstruktur dengan 5–8 mahasiswa: eksplorasi mendalam tentang pengalaman, pain point, dan harapan
  - Output: persona pengguna, daftar kebutuhan tervalidasi

- **Fase 2 — Desain (Minggu 3–5):**
  - Persona → user flow → wireframe (low-fidelity) → high-fidelity prototype
  - Tool: Figma untuk seluruh proses desain
  - Iterasi internal berdasarkan peer review sebelum evaluasi formal

- **Fase 3 — Evaluasi (Minggu 6–7):**
  - **Heuristic evaluation:** 3 evaluator ahli menggunakan 10 heuristik Nielsen — mengidentifikasi masalah usabilitas tanpa pengguna
  - **Usability testing (think-aloud):** 5 peserta mahasiswa menyelesaikan task skenario sambil verbalisasi pemikiran — mengidentifikasi masalah dari perspektif pengguna
  - **SUS questionnaire:** kuesioner standar 10 item setelah usability testing — menghasilkan skor usabilitas terukur (skala 0–100)
  - Output: daftar temuan usabilitas, skor SUS, rekomendasi perbaikan

- **Fase 4 — Iterasi & Pelaporan (Minggu 8):**
  - Revisi prototype berdasarkan temuan evaluasi
  - Dokumentasi seluruh proses dan temuan dalam laporan akhir

**Visual:** Diagram alur horizontal empat fase dengan ikon representatif: (1) 🔍 Riset → (2) ✏️ Desain → (3) 🧪 Evaluasi → (4) 🔄 Iterasi. Di bawah setiap fase: detail aktivitas, jumlah partisipan, dan output. Panah feedback dari Fase 3 kembali ke Fase 2 menunjukkan siklus iteratif.  
**Catatan presenter:** "Metodologinya terbagi empat fase dalam delapan minggu. Fase pertama adalah riset pengguna — survei ke 30–50 mahasiswa untuk data kuantitatif, ditambah wawancara mendalam ke 5–8 orang untuk memahami konteks dan nuansa. Dari sini kita buat persona. Fase kedua, desain di Figma — dari wireframe kasar sampai prototype high-fidelity yang bisa diklik. Fase ketiga, evaluasi tiga lapis: heuristic evaluation oleh tiga evaluator ahli, usability testing think-aloud dengan lima mahasiswa, dan kuesioner SUS untuk skor kuantitatif. Fase keempat, iterasi berdasarkan temuan dan penulisan laporan. Perhatikan ada panah balik dari evaluasi ke desain — ini menunjukkan pendekatan iteratif yang jadi inti dari HCI."

---

## Slide 13: Timeline

**Durasi:** 1 menit  
**Isi:**

| Minggu | Aktivitas | Deliverable |
|--------|-----------|-------------|
| Minggu 1 | Penyusunan instrumen survei & panduan wawancara | Kuesioner final, panduan wawancara |
| Minggu 2 | Pelaksanaan survei & wawancara, analisis data | Persona, daftar kebutuhan |
| Minggu 3 | User flow & wireframe (low-fidelity) | Sketsa alur, wireframe |
| Minggu 4 | Desain UI high-fidelity | Mockup Figma |
| Minggu 5 | Prototype interaktif & internal review | Prototype Figma (clickable) |
| Minggu 6 | Heuristic evaluation (3 evaluator) | Laporan temuan heuristik |
| Minggu 7 | Usability testing (5 peserta) + SUS | Transkrip, skor SUS, daftar temuan |
| Minggu 8 | Iterasi prototype, penulisan laporan akhir | Prototype revisi, laporan final |

- Total: 8 minggu
- Titik kritis: Minggu 2 (ketersediaan responden) dan Minggu 6–7 (koordinasi jadwal evaluator dan peserta testing)
- Mitigasi: mulai rekrutmen partisipan sejak Minggu 1

**Visual:** Gantt chart horizontal 8 minggu, setiap fase diberi warna berbeda. Milestone diamond di akhir Minggu 2 (persona selesai), Minggu 5 (prototype selesai), dan Minggu 7 (evaluasi selesai). Titik kritis ditandai dengan ikon warning.  
**Catatan presenter:** "Ini timeline delapan minggu. Dua minggu pertama untuk riset pengguna, tiga minggu untuk desain dari wireframe sampai prototype clickable, dua minggu untuk evaluasi, dan minggu terakhir untuk iterasi dan laporan. Ada dua titik kritis yang perlu diantisipasi: ketersediaan responden di awal dan koordinasi jadwal evaluator di akhir. Untuk mitigasinya, rekrutmen partisipan sudah dimulai dari minggu pertama supaya di minggu keenam kita tinggal eksekusi."

---

## Slide 14: Referensi

**Durasi:** 30 detik  
**Isi:**

1. Belk, R. (2014). You are what you can access: Sharing and collaborative consumption online. *Journal of Business Research*, 67(8), 1595–1600.
2. Botsman, R., & Rogers, R. (2010). *What's Mine Is Yours: The Rise of Collaborative Consumption*. HarperBusiness.
3. Coursaris, C. K., & Kim, D. J. (2011). A meta-analytical review of empirical mobile usability studies. *Journal of Usability Studies*, 6(3), 117–171.
4. Ert, E., Fleischer, A., & Magen, N. (2016). Trust and reputation in the sharing economy: The role of personal photos in Airbnb. *Tourism Management*, 55, 62–73.
5. Hamari, J., Sjöklint, M., & Ukkonen, A. (2016). The sharing economy: Why people participate in collaborative consumption. *Journal of the Association for Information Science and Technology*, 67(9), 2047–2059.
6. Hawlitschek, F., Teubner, T., & Weinhardt, C. (2018). Trust in the sharing economy. *Die Unternehmung*, 70(1), 26–44.
7. Hoehle, H., & Venkatesh, V. (2015). Mobile application usability: Conceptualization and instrument development. *MIS Quarterly*, 39(2), 435–472.
8. Möhlmann, M. (2015). Collaborative consumption: Determinants of satisfaction and the likelihood of using a sharing economy option again. *Journal of Consumer Behaviour*, 14(3), 193–207.
9. Nielsen, J. (1994). *Usability Engineering*. Morgan Kaufmann.
10. Nielsen, J. (1994). Enhancing the explanatory power of usability heuristics. *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*, 152–158.
11. Teubner, T., Hawlitschek, F., & Dann, D. (2017). Price determinants on Airbnb: How reputation pays off in the sharing economy. *Journal of Self-Governance and Management Economics*, 5(4), 53–80.
12. Venkatesh, V., Thong, J. Y. L., & Xu, X. (2012). Consumer acceptance and use of information technology: Extending the unified theory of acceptance and use of technology. *MIS Quarterly*, 36(1), 157–178.
13. Brooke, J. (1996). SUS — A quick and dirty usability scale. *Usability Evaluation in Industry*, 189(194), 4–7.
14. Lewis, J. R. (2018). The System Usability Scale: Past, present, and future. *International Journal of Human–Computer Interaction*, 34(7), 577–590.
15. Sauro, J. (2011). *A Practical Guide to the System Usability Scale*. Measuring Usability LLC.

**Visual:** Daftar referensi dalam format APA, font kecil, dua kolom jika perlu agar muat satu slide. Nomor urut dengan font bold untuk memudahkan rujukan.  
**Catatan presenter:** "Ini daftar 15 referensi utama yang menjadi landasan penelitian ini. Saya tidak akan membacakan semuanya — slide ini sebagai dokumentasi. Jika ada yang ingin mendalami salah satu paper, silakan catat nomornya dan bisa kita diskusikan nanti."

---

## Slide 15: Terima Kasih & Q&A

**Durasi:** 1 menit (+ waktu tanya jawab)  
**Isi:**

- "Terima kasih atas perhatiannya."
- Ringkasan satu kalimat: "PinjamPeer bertujuan merancang dan mengevaluasi platform peminjaman barang P2P yang usable dan trustworthy untuk mahasiswa."
- Informasi kontak:
  - Nama lengkap
  - Email kampus
  - ID mahasiswa / NIM
- "Ada pertanyaan, masukan, atau saran?"

**Visual:** Slide bersih dan minimalis. Teks "Terima Kasih" besar di tengah. Di bawah: ringkasan satu kalimat. Di bawah lagi: informasi kontak. Opsional: QR code mengarah ke draft prototype Figma (jika sudah ada) atau ke dokumen proposal.  
**Catatan presenter:** "Demikian presentasi proposal saya tentang PinjamPeer. Singkatnya, penelitian ini ingin merancang dan mengevaluasi aplikasi peminjaman barang peer-to-peer yang mudah digunakan dan bisa dipercaya oleh mahasiswa. Saya sangat terbuka untuk pertanyaan, kritik, atau masukan — baik soal metodologi, scope, maupun ide fiturnya. Silakan."

---

## Catatan Tambahan

**Distribusi waktu keseluruhan:**

| Segmen | Durasi |
|--------|--------|
| Slide 1: Cover | 0:30 |
| Slide 2: Latar Belakang | 2:00 |
| Slide 3: Tujuan Penelitian | 1:00 |
| Slide 4: Tinjauan Pustaka — Sharing Economy | 1:30 |
| Slide 5: Tinjauan Pustaka — Trust & Reputation | 1:30 |
| Slide 6: Tinjauan Pustaka — Mobile Usability | 1:30 |
| Slide 7: Sintesis Literatur | 2:00 |
| Slide 8: Research Gap | 2:00 |
| Slide 9: Research Questions | 1:30 |
| Slide 10: Alternatif Ide Solusi | 1:30 |
| Slide 11: Ide Terpilih — PinjamPeer | 2:00 |
| Slide 12: Rencana Metodologi | 2:00 |
| Slide 13: Timeline | 1:00 |
| Slide 14: Referensi | 0:30 |
| Slide 15: Terima Kasih & Q&A | 1:00 |
| **Total** | **~21:30** |

> **Tips:** Jika perlu mempersingkat ke 15 menit, gabungkan Slide 4–6 menjadi satu slide ringkasan tinjauan pustaka (hemat ~2 menit), dan persingkat catatan presenter di Slide 10 (hemat ~1 menit). Slide 7 (Sintesis) dan Slide 8 (Gap) juga bisa digabung dengan menyajikan gap langsung dari tabel sintesis.
