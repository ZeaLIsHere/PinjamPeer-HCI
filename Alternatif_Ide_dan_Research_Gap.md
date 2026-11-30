# Alternatif Ide Solusi, Research Gap, dan Research Questions

---

## 1. Research Gap

Literatur mengenai *sharing economy* dan platform *peer-to-peer* (P2P) telah berkembang secara signifikan dalam dekade terakhir. Botsman dan Rogers (2010) meletakkan landasan konseptual tentang *collaborative consumption*, sementara Hamari *et al.* (2016) mengidentifikasi motivasi partisipasi pengguna dalam ekonomi berbagi, dan Möhlmann (2015) mengeksplorasi determinan kepuasan pengguna pada platform kolaboratif. Namun demikian, mayoritas studi tersebut berfokus pada platform komersial berskala besar seperti Airbnb dan Uber, yang beroperasi dalam konteks transaksi bernilai tinggi dan bersifat komersial.

Studi mengenai kepercayaan (*trust*) dan reputasi pada platform P2P juga telah banyak dilakukan. Ert *et al.* (2016) menunjukkan peran foto profil terhadap persepsi kepercayaan, Hawlitschek *et al.* (2018) mengembangkan kerangka *trust* multidimensi untuk *sharing economy*, dan Teubner *et al.* (2017) menganalisis pengaruh reputasi terhadap perilaku transaksi. Akan tetapi, studi-studi ini mengkaji transaksi bernilai tinggi (penyewaan properti, transportasi) dan belum menyentuh konteks peminjaman barang bernilai rendah (*low-value items*) yang bersifat frekuentif di antara sesama mahasiswa.

Dari sisi usabilitas mobile, Hoehle dan Venkatesh (2015) mengembangkan kerangka evaluasi usabilitas aplikasi mobile, dan Coursaris dan Kim (2011) menyajikan tinjauan sistematis terhadap penelitian usabilitas mobile. Meskipun kedua kerangka tersebut memberikan fondasi metodologis yang kuat, penerapannya belum diarahkan pada konteks spesifik kampus yang berbasis kedekatan lokasi (*proximity-based*) dan bersifat urgen — di mana mahasiswa membutuhkan barang dalam waktu singkat dari rekan yang berada di sekitar lingkungan kampus.

Hingga saat ini, **belum terdapat studi yang secara khusus mengkaji usabilitas platform peminjaman barang *peer-to-peer* yang dirancang untuk mahasiswa di lingkungan kampus Indonesia**. Irisan antara konteks kampus, peminjaman barang P2P, usabilitas mobile, dan desain mekanisme kepercayaan merupakan area yang belum dieksplorasi (*unstudied intersection*). Celah inilah yang menjadi *research gap* dalam penelitian ini.

---

## 2. Research Questions

Berdasarkan *research gap* yang telah diidentifikasi, dirumuskan dua pertanyaan penelitian sebagai berikut:

### RQ1
> *Faktor usabilitas apa yang memengaruhi niat mahasiswa untuk mengadopsi aplikasi peminjaman barang peer-to-peer di lingkungan kampus?*

**Derivasi dari gap:** Kerangka usabilitas mobile yang ada (Hoehle & Venkatesh, 2015; Coursaris & Kim, 2011) belum diuji pada konteks aplikasi peminjaman barang antar-mahasiswa yang bersifat *proximity-based* dan urgen. RQ1 bertujuan mengidentifikasi faktor-faktor usabilitas spesifik — seperti kemudahan pencarian, efisiensi alur peminjaman, dan kejelasan antarmuka — yang secara signifikan memengaruhi niat adopsi mahasiswa terhadap platform semacam ini.

### RQ2
> *Bagaimana mekanisme kepercayaan dan reputasi sebaiknya dirancang pada platform peminjaman P2P berbasis kampus agar menyeimbangkan usabilitas dan keamanan?*

**Derivasi dari gap:** Studi *trust* dan reputasi yang ada (Ert *et al.*, 2016; Hawlitschek *et al.*, 2018; Teubner *et al.*, 2017) mengkaji transaksi komersial bernilai tinggi. Peminjaman barang bernilai rendah antar-mahasiswa memiliki dinamika kepercayaan yang berbeda — risiko lebih rendah tetapi frekuensi lebih tinggi, dan relasi sosial kampus berperan. RQ2 bertujuan mengeksplorasi bagaimana elemen-elemen *trust* (rating, verifikasi identitas kampus, profil pengguna) dapat dirancang secara optimal tanpa mengorbankan kesederhanaan dan kecepatan interaksi.

---

## 3. Tiga Alternatif Ide Solusi

### Ide 1: PinjamPeer — Aplikasi Mobile Peminjaman Barang P2P Berbasis Kampus

**Deskripsi:**
Aplikasi mobile mandiri yang mempertemukan mahasiswa peminjam dan pemilik barang dalam radius lingkungan kampus. Fitur utama meliputi: pencarian barang berbasis lokasi dan fakultas, sistem *request* peminjaman dengan persetujuan pemilik, *in-app chat* antara peminjam dan pemilik, sistem rating dua arah (*two-way rating*), notifikasi pengingat pengembalian barang, serta verifikasi identitas melalui email kampus (.ac.id).

**Kelebihan:**
- Langsung menjawab kebutuhan spesifik mahasiswa dalam konteks peminjaman barang di kampus.
- Pendekatan *mobile-first* sesuai dengan kebiasaan dan preferensi pengguna mahasiswa.
- Memungkinkan evaluasi usabilitas secara langsung melalui *usability testing* pada prototipe.

**Kekurangan:**
- Membutuhkan *critical mass* pengguna agar platform berfungsi efektif sebagai *marketplace*.
- Rentan terhadap *cold start problem* — platform belum memiliki *listing* barang di awal peluncuran.

---

### Ide 2: Ekstensi/Fitur Tambahan pada Platform Kampus yang Sudah Ada

**Deskripsi:**
Menambahkan modul peminjaman barang pada platform kampus yang telah digunakan mahasiswa, misalnya sistem informasi akademik (SIAKAD), portal mahasiswa, atau grup kampus di platform media sosial. Pendekatan ini tidak membangun aplikasi baru, melainkan menyisipkan (*embed*) fitur pinjam-meminjam dalam ekosistem digital yang sudah diadopsi oleh mahasiswa.

**Kelebihan:**
- Tidak memerlukan akuisisi pengguna baru karena basis pengguna sudah tersedia.
- Memanfaatkan infrastruktur dan autentikasi yang sudah berjalan.

**Kekurangan:**
- Terbatas oleh arsitektur dan kebijakan platform *existing* yang mungkin tidak fleksibel.
- Kontrol terhadap desain *user experience* (UX) sangat terbatas.
- Sulit menerapkan fitur pencarian berbasis lokasi dan sistem *trust* yang optimal karena keterbatasan teknis platform induk.

---

### Ide 3: Chatbot-Based Lending System via WhatsApp/Telegram

**Deskripsi:**
Sistem peminjaman barang berbasis *chatbot* yang beroperasi pada platform *messaging* yang telah digunakan secara luas oleh mahasiswa, yaitu WhatsApp atau Telegram. Mahasiswa cukup mengirim pesan ke *bot* untuk melakukan *listing* barang, mencari barang yang tersedia, dan mengajukan *request* peminjaman — seluruh interaksi berlangsung dalam antarmuka percakapan.

**Kelebihan:**
- *Zero learning curve* — mahasiswa sudah terbiasa menggunakan WhatsApp dan Telegram dalam aktivitas sehari-hari.
- Tidak memerlukan instalasi aplikasi baru.
- Pengembangan (*development*) relatif lebih ringan dibandingkan membangun aplikasi mobile dari nol.

**Kekurangan:**
- Antarmuka pengguna (UI) sangat terbatas karena bersifat *text-based*.
- Sulit menampilkan foto dan katalog barang secara visual yang informatif.
- Fitur pencarian berbasis lokasi dan sistem rating sulit diimplementasikan secara intuitif dalam format percakapan.
- Pengalaman *browsing* dan eksplorasi barang menjadi buruk dan tidak efisien.

---

## 4. Pemilihan Ide dan Justifikasi

Dari ketiga alternatif yang telah diuraikan, **Ide 1 (PinjamPeer — Aplikasi Mobile Peminjaman Barang P2P Berbasis Kampus)** dipilih sebagai solusi yang akan dikembangkan. Berikut justifikasi pemilihan tersebut:

1. **Kontrol penuh atas UX.** Sebagai studi dalam bidang *Human-Computer Interaction* (HCI), peneliti memerlukan kontrol penuh terhadap desain antarmuka untuk dapat menerapkan dan mengevaluasi prinsip-prinsip usabilitas secara komprehensif (Nielsen, 1994). Ide 2 membatasi kontrol desain karena bergantung pada arsitektur platform induk, sedangkan Ide 3 membatasi kemungkinan desain visual karena antarmuka berbasis teks.

2. **Menjawab kedua Research Questions.** Hanya aplikasi mandiri yang memungkinkan perancangan mekanisme kepercayaan — meliputi sistem rating, verifikasi identitas kampus, dan profil pengguna — secara optimal dan terintegrasi (menjawab RQ2), sekaligus memungkinkan evaluasi usabilitas secara menyeluruh terhadap seluruh komponen antarmuka (menjawab RQ1).

3. **Evaluasi terukur.** Prototipe *high-fidelity* dari aplikasi mandiri memungkinkan pelaksanaan metode evaluasi yang terstandar, meliputi *usability testing* dengan protokol *think-aloud*, *heuristic evaluation* berdasarkan heuristik Nielsen, dan pengukuran skor usabilitas melalui *System Usability Scale* (SUS) questionnaire secara langsung kepada partisipan mahasiswa.

4. **Relevansi akademik.** Ide 1 secara langsung mengisi *research gap* yang telah diidentifikasi mengenai desain platform P2P yang dirancang khusus untuk konteks kampus — sebuah irisan yang belum dieksplorasi dalam literatur.

5. **Feasibility.** Prototipe *high-fidelity* dapat dikembangkan menggunakan Figma tanpa memerlukan pengembangan kode (*coding*), sehingga dapat langsung diujikan kepada mahasiswa dalam skenario *usability testing* yang realistis.

**Alasan eliminasi alternatif lain:** Ide 2 terlalu bergantung pada platform pihak ketiga sehingga membatasi ruang eksplorasi desain yang esensial bagi studi HCI. Ide 3 terlalu terbatas secara visual dan interaktif untuk menjadi objek studi usabilitas antarmuka grafis — elemen-elemen seperti tata letak, hierarki visual, navigasi, dan *affordance* tidak dapat dievaluasi secara memadai dalam antarmuka berbasis teks.

---

### Daftar Referensi

- Botsman, R., & Rogers, R. (2010). *What's Mine Is Yours: The Rise of Collaborative Consumption*. HarperBusiness.
- Coursaris, C. K., & Kim, D. J. (2011). A meta-analytical review of empirical mobile usability studies. *Journal of Usability Studies*, 6(3), 117–171.
- Ert, E., Fleischer, A., & Magen, N. (2016). Trust and reputation in the sharing economy: The role of personal photos in Airbnb. *Tourism Management*, 55, 62–73.
- Hamari, J., Sjöklint, M., & Ukkonen, A. (2016). The sharing economy: Why people participate in collaborative consumption. *Journal of the Association for Information Science and Technology*, 67(9), 2047–2059.
- Hawlitschek, F., Teubner, T., & Weinhardt, C. (2018). Trust in the sharing economy. *Die Unternehmung*, 70(1), 26–44.
- Hoehle, H., & Venkatesh, V. (2015). Mobile application usability: Conceptualization and instrument development. *MIS Quarterly*, 39(2), 435–472.
- Möhlmann, M. (2015). Collaborative consumption: Determinants of satisfaction and the likelihood of using a sharing economy option again. *Journal of Consumer Behaviour*, 14(3), 193–207.
- Nielsen, J. (1994). *Usability Engineering*. Morgan Kaufmann.
- Teubner, T., Hawlitschek, F., & Dann, D. (2017). Price determinants on Airbnb: How reputation pays off in the sharing economy. *Journal of Self-Governance and Management Economics*, 5(4), 53–80.
