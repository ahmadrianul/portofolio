document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. BILINGUAL LANGUAGE SWITCHER (EN / ID)
    // ==========================================
    const langData = {
        id: {
            "nav-home": "Home",
            "nav-about": "Tentang",
            "nav-skills": "Keahlian",
            "nav-experience": "Pengalaman",
            "nav-certifications": "Sertifikasi",
            "nav-contact": "Kontak",
            "hero-greeting": "Halo, saya",
            "hero-title": "Geofisika",
            "hero-desc": "Sarjana Geofisika Universitas Hasanuddin dengan fondasi teknis yang kuat dalam interpretasi data bawah permukaan, manajemen data spasial, dan analisis mitigasi risiko. Saat ini, secara aktif mencari peluang profesional di berbagai sektor, termasuk operasional teknis, pemetaan geospasial, industri energi, maupun manajemen risiko lingkungan, di mana dapat mengaplikasikan keahlian analisis dan eksekusi lapangan untuk mencapai tujuan strategis.",
            "hero-cta-contact": "Hubungi Saya",
            "hero-cta-projects": "Lihat Proyek",
            "visual-inversi": "Inversi",
            "visual-subsurface": "Model Bawah Permukaan",
            "visual-analisis": "Analisis",
            "visual-data": "Data Geofisika, Geologi & Spatial",
            "about-title": "Tentang Saya",
            "about-profile": "Profil",
            "about-profile-desc-1": "Profesional Geofisika dengan dedikasi tinggi pada eksplorasi bawah permukaan dan analisis risiko mitigasi. Memiliki keahlian teknis dalam mengoperasikan beberapa instrumen geofisika seperti mikrotremor, Ground Penetrating Radar (GPR), dan seismik, serta berpengalaman dalam melakukan interpretasi data bawah permukaan untuk berbagai proyek.",
            "about-profile-desc-2": "Selain keahlian instrumen geofisika, memiliki pengalaman lapangan sebagai asisten lapangan, bertanggung jawab atas akuisisi data spasial dari Total Station dan Drone untuk pemetaan. Saat ini secara aktif mencari peluang profesional di industri tambang, energi, maupun mitigasi bencana yang menantang kemampuan dan pengalaman yang lebih luas.",
            "about-character": "Karakter Kerja",
            "about-education": "Pendidikan",
            "about-edu-degree": "Sarjana Geofisika | GPA: 3,75",
            "about-edu-scholarship": "<strong>Beasiswa:</strong> Penerima Beasiswa Prestasi Akademik dari Pemerintah Kabupaten Luwu Timur.",
            "about-edu-book": "<strong>Buku:</strong> Co-author Buku <span class=\"text-italic\">\"Prediksi Lintasan dan Laju Pusaran Siklon Tropis\"</span> ISBN: 9789795304852 (Unhas Press, 2023).",
            "about-lang": "Bahasa",
            "lang-name-id": "Bahasa Indonesia",
            "lang-level-native": "Native",
            "lang-name-en": "Inggris",
            "lang-level-working": "Working Proficiency",
            "skills-title": "Keahlian & Kompetensi",
            "skills-tech": "Keahlian Teknis",
            "skills-software": "Software & Alat",
            "skills-programming": "Bahasa Pemrograman",
            "exp-title": "Pengalaman & Proyek Akademik",
            "filter-all": "Semua",
            "filter-project": "Proyek & Riset",
            "filter-fieldwork": "Pekerjaan Lapangan",
            "filter-org": "Organisasi",
            "t1-title": "Aplikasi Web Interaktif",
            "t1-desc": "Sebuah aplikasi web interaktif yang dibangun menggunakan Python untuk mengotomatisasi dan memvisualisasikan ekstraksi kurva dispersi gelombang Rayleigh dari data seismik pasif (mikrotremor) menggunakan metode SPAC (Spatial Autocorrelation). Mendukung geometri array umum (tata letak segitiga sama sisi dan melingkar hingga 20 sesi), aplikasi ini menyederhanakan pemrosesan sinyal geofisika yang kompleks, menawarkan alat yang andal dan mudah diakses bagi para geofisikawan untuk pembuatan profil kecepatan gelombang geser (Vs) 1D dan karakterisasi lokasi.",
            "t1-bullet-1": "Mengintegrasikan kontrol kualitas jendela waktu otomatis (berdasarkan deteksi outlier RMSE) dan algoritma penumpukan (stacking) dua tahap untuk memangkas waktu pemrosesan data dari jam menjadi menit.",
            "t1-bullet-2": "Memungkinkan pengguna untuk mengunggah file seismik mentah, menyaring jendela data yang bising (noisy), dan menyesuaikan batas pemotongan frekuensi secara real-time.",
            "t1-bullet-3": "Mengekspor kurva dispersi yang cocok secara instan melalui antarmuka visual yang intuitif dan sangat interaktif.",
            "t1-link-demo": "Buka Aplikasi Streamlit",
            "t1-gallery": "Lihat Screenshot Aplikasi",
            "t2-title": "Proyek Mahasiswa",
            "t2-bullet-1": "Menganalisis karakteristik gelombang seismik dan memetakan Gempa Palu 2018 menggunakan Python (ObsPy) serta mengimplementasikan algoritma dari repositori localmag.",
            "t2-bullet-2": "Memproses dan menyaring katalog data kegempaan regional yang besar untuk memfokuskan analisis secara spesifik pada 2 event utama.",
            "t2-bullet-3": "Menginterpretasikan data waveform dari stasiun pemantau untuk mengukur parameter sumber gempa dan berhasil mengestimasi durasi minimum rekahan (rupture duration) sebesar 42 detik.",
            "t2-bullet-4": "Membuat skrip untuk memvisualisasikan data episenter menjadi peta sebaran seismik guna mempermudah analisis pola patahan dan kondisi tektonik regional.",
            "t2-link-github": "Repositori GitHub",
            "t2-gallery": "Lihat Galeri Foto (4 Foto)",
            "t3-title": "Operator Data Akuisisi Geofisika & Teknisi Lapangan",
            "t3-bullet-1": "Melakukan akuisisi data lapangan dan memasang 2 sensor geophone dengan menggunakan metode mikrotremor (SPAC dan HVSR) di Kabupaten Gowa pada lintasan sepanjang 100 meter.",
            "t3-bullet-2": "Menganalisis struktur bawah permukaan dangkal dan kerentanan tanah untuk mendukung inisiatif pengurangan risiko bencana regional.",
            "t3-bullet-3": "Menyediakan data geofisika penting yang digunakan secara khusus untuk pemetaan kerentanan tanah longsor dan penilaian stabilitas lereng.",
            "t3-gallery": "Lihat Galeri Foto (4 Foto)",
            "t4-title": "Operator Data Akuisisi Geofisika",
            "t4-bullet-1": "Mengoperasikan Ground Penetrating Radar (GPR) untuk melakukan pemetaan bawah permukaan dangkal secara non-destruktif untuk mengidentifikasi dugaan sisa struktur bangunan di Benteng Somba Opu pada 14 lintasan pengukuran sepanjang 20 meter.",
            "t4-bullet-2": "Menganalisis dan menginterpretasikan anomali amplitudo tinggi pada penampang radargram untuk mengidentifikasi sisa struktur bata benteng pada kedalaman 0,30 hingga 3 meter dengan estimasi nilai permitivitas sebesar 5,5–5,7.",
            "t4-gallery": "Lihat Galeri Foto (2 Foto)",
            "t5-title": "Analisis Petrofisika (Studi Kasus)",
            "t5-bullet-1": "Mengoperasikan perangkat lunak Interactive Petrophysics V3.5 untuk mengevaluasi data Triple Combo Log dari sumur Wellington-KGS-1-32 dan berhasil mengidentifikasi zona prospek hidrokarbon pada kedalaman 3.422 kaki (ft) dengan nilai rata-rata Gamma Ray sebesar 41,399 API.",
            "t5-bullet-2": "Melakukan perhitungan kuantitatif parameter petrofisika pada zona target yang menghasilkan saturasi air (Sw) sebesar 0,839, porositas efektif (PHIE) sebesar 0,0657, dan porositas total (PHIT) sebesar 0,0842.",
            "t5-bullet-3": "Validasi litologi batuan dominan formasi menggunakan analisis crossplot NPHI/RHOB, yang secara akurat mengonfirmasi batupasir (0,19363%) dan dolomit (0,24281%) sebagai komponen utama reservoir bawah permukaan.",
            "t5-gallery": "Lihat Galeri Foto (3 Foto)",
            "t6-title": "Asisten Lapangan Metode Pemetaan dan Drone",
            "t6-bullet-1": "Mengawasi dan membimbing lebih dari 220 mahasiswa Geofisika dalam melaksanakan akuisisi data spasial menggunakan total station, theodolite dan drone.",
            "t6-bullet-2": "Memberikan pelatihan kepada para praktisi tentang penggunaan Agisoft Metashape untuk pemrosesan fotogrametri drone yang sesuai dan penggunaan ArcGIS/QGIS untuk manajemen data, digitalisasi, dan pembuatan peta.",
            "t6-bullet-3": "Memberikan pengarahan teknis tentang metodologi survei topografi, khususnya metode poligon untuk memastikan penentuan batas dan koordinat yang akurat.",
            "t6-bullet-4": "Mendemonstrasikan penerapan perangkat lunak Surfer untuk melakukan interpolasi berbasis grid, menghasilkan peta kontur terperinci dan model permukaan dua dimensi.",
            "t6-bullet-5": "Melaksanakan kontrol data (QA/QC) pada >70 data yang didapat di lapangan dan memberikan evaluasi kinerja serta skor penilaian untuk para praktisi.",
            "t6-gallery": "Lihat Galeri Foto (5 Foto)",
            "t7-title": "Ketua Divisi Akademik",
            "t7-bullet-1": "Menjadi pembicara di acara Learning Together I bersama member HAGI SC UH dengan lebih dari 15 anggota dengan tema \"Common Spatial Data in Python\".",
            "t7-bullet-2": "Bertanggung jawab untuk membuat dan mengerjakan program Learning Together II (Introduction to Basic Geoelectrics: Processing Geoelectrical Data with Res2Dinv) dengan lebih dari 10 peserta.",
            "t7-bullet-3": "Menyediakan 1 atau 2 konten edukasi setiap bulan di media sosial HAGI SC UH terkait Geofisika.",
            "t8-title": "Magang Geofisika",
            "t8-bullet-1": "Melakukan monitoring aktivitas seismik regional secara real-time menggunakan SeisComP untuk mengidentifikasi anomali struktural dengan cepat.",
            "t8-bullet-2": "Mengelola database pemantauan harian dari lebih dari 50 stasiun geofisika dengan merekam, memverifikasi, dan mengkatalogkan data kejadian gempa untuk menjaga integritas data.",
            "t8-bullet-3": "Melakukan pengolahan dan interpretasi awal data seismik dengan proses picking fase gelombang P dan S secara manual guna menentukan parameter hiposenter, episenter, kedalaman, dan magnitudo.",
            "t8-gallery": "Lihat Galeri Foto (6 Foto)",
            "t9-title": "Anggota Akademik",
            "t9-bullet-1": "Melaksanakan beberapa program divisi seperti Studi Instrumentasi Geofisika dan Geolistrik.",
            "t9-bullet-2": "Berhasil melaksanakan Geophysical Instrumental Studies (GIS) pada Automatic Weather Stations dengan lebih dari 30 peserta.",
            "t10-title": "KKN Tematik Kebencanaan Universitas Hasanuddin (Pengabdian Masyarakat)",
            "t10-bullet-1": "<strong>Pembuatan Peta Desa (PAPEDA):</strong> Menyusun peta administrasi infrastruktur Desa Limbong Wara berbasis data spasial spesifik menggunakan perangkat lunak GIS untuk penataan ruang desa yang akurat.",
            "t10-bullet-2": "<strong>Peta Risiko Kebencanaan:</strong> Menganalisis kondisi topografi daerah setempat untuk menghasilkan peta zonasi kerawanan bencana guna mendukung edukasi kesiapsiagaan bagi warga.",
            "t10-gallery": "Lihat Galeri Foto (2 Foto)",
            "t11-title": "Kartografer",
            "t11-bullet-1": "Mengolah data fotogrametri mentah dari hasil pemetaan drone kawasan lereng Gunung Bawakaraeng untuk menghasilkan model topografi 3D yang akurat pada area medan lereng.",
            "t11-bullet-2": "Melakukan rekonstruksi data spasial menggunakan sistem koordinat WGS 84 dan mengoperasikan perangkat lunak Agisoft Metashape untuk memproduksi Dense Clouds, Orthophotos, dan peta Orthomosaics.",
            "t11-bullet-3": "Menghasilkan dan menganalisis Digital Elevation Models (DEM) serta Digital Terrain Models (DTM) untuk merepresentasikan relief permukaan elevasi tanah.",
            "t11-gallery": "Lihat Galeri Foto (2 Foto)",
            "t12-date": "Agustus 2026 - Sekarang",
            "t12-title": "Intern Risk Engineering",
            "t12-bullet-1": "Terlibat dalam penyusunan Risk Management Partnership Report dan Desk Survey Report untuk klien korporasi strategis (MIND ID, SKK Migas, PERURI, dan perusahaan tertanggung lain), meliputi pengolahan data klaim/eksposur kerugian, dokumentasi kegiatan, serta penyajian laporan berbasis Microsoft Excel.",
            "t12-bullet-2": "Mendukung koordinasi kegiatan survei dan komunikasi lintas pihak antara tim surveyor dan pihak tertanggung guna memastikan layanan berjalan tepat waktu dan sesuai kebutuhan klien.",
            "t12-bullet-3": "Mendukung pengelolaan data, monitoring risiko, pengembangan dashboard operasional, serta identifikasi bahaya dan penilaian risiko (risk assessment) melalui site survey dan desk survey.",
            "t12-gallery": "Lihat Galeri Foto (5 Foto)",
            "t13-date": "Juni 2026 - Agustus 2026",
            "t13-title": "Kaderisasi Pertambangan (Mining Preparation Mentee)",
            "t13-bullet-1": "Menyelesaikan program mentorship pertambangan intensif, memperoleh wawasan eksklusif tentang operasi pertambangan, praktik terbaik industri, dan tantangan dunia nyata langsung dari praktisi pertambangan terkemuka.",
            "t13-bullet-2": "Memperdalam pemahaman praktis tentang Studi Kelayakan (FS) pertambangan dan analisis geoteknik, mempelajari bagaimana eksplorasi bawah permukaan dan data geofisika diterapkan dalam sektor pertambangan.",
            "t13-bullet-3": "Menjembatani latar belakang akademis dengan aplikasi industri dengan berpartisipasi aktif dalam sesi yang dipimpin para ahli, memperluas pengetahuan tentang bagaimana pemetaan spasial dan instrumen geofisika mendukung aktivitas pertambangan modern.",
            "cert-title": "Lisensi, Sertifikasi & Publikasi",
            "pub-journal-badge": "Jurnal Ilmiah · Penulis Kedua",
            "pub-journal-title": "Pemodelan Kurva Kerentanan Gempa Berbasis Data Klaim Asuransi",
            "pub-journal-meta": "Premium Insurance Business Journal Vol. 13 No. 2, Desember 2026 (STMA Trisakti; p-ISSN: 2086-8588, e-ISSN: 2746-3427)",
            "pub-badge": "Publikasi Buku Terbit",
            "pub-title": "Prediksi Lintasan dan Laju Pusaran Siklon Tropis",
            "pub-meta": "ISBN: 9789795304852 · Penerbit: Unhas Press (2023)",
            "pub-desc": "Buku kolaboratif (sebagai co-author) yang membahas tentang model pemodelan dan prediksi lintasan serta pergerakan siklon tropis menggunakan parameter meteorologi dan geofisika.",
            "pub-link": "Akses / Baca Buku",
            "cert-c3-title": "Diklat Pra POP (Pengawas Operasional Pertama)",
            "cert-c11-title": "Finalist Transfest Lomba Maket Nasional",
            "cert-c12-title": "Juara 3 OSN Kebumian Luwu Timur",
            "cert-year-2026": "Tahun 2026",
            "cert-year-2025": "Tahun 2025",
            "cert-year-2024": "Tahun 2024",
            "cert-year-2023": "Tahun 2023",
            "cert-year-2022": "Tahun 2022",
            "cert-year-2021": "Tahun 2021",
            "cert-year-2019": "Tahun 2019",
            "cert-year-2018": "Tahun 2018",
            "about-edu-gpa": "GPA (IPK)",
            "about-highlights-cert": "Lisensi & Sertifikasi Relevan",
            "about-highlights-assistant": "Asisten Praktikum & Riset",
            "about-highlights-book": "Publikasi (Jurnal & Buku)",
            "about-edu-tag": "Universitas",
            "skills-soft": "Soft Skills & Bahasa",
            "contact-title": "Kontak Hubung",
            "contact-subtitle-heading": "Ayo Terhubung!",
            "contact-subtitle": "Saya selalu terbuka untuk berdiskusi tentang peluang magang/kerja, proyek kolaboratif, atau sekadar bertukar pikiran mengenai geofisika dan industri energi.",
            "contact-info-title-location": "Lokasi",
            "contact-info-address": "Jakarta & Makassar, Indonesia",
            "contact-info-title-email": "Email",
            "contact-info-title-phone": "Telepon / WA",
            "contact-form-title": "Kirim Pesan",
            "form-label-name": "Nama Lengkap",
            "form-label-email": "Alamat Email",
            "form-label-message": "Pesan Anda",
            "form-submit": "Kirim Pesan",
            "footer-copyright": "&copy; 2026 Ahmad Rianul Qauliah. All rights reserved.",
            "footer-note": "Portofolio Geofisika & Analisis Spasial · Jakarta & Makassar, Indonesia.",
            "hero-meta-location": "Domisili",
            "nav-cv": "Lihat / Unduh CV",
            "hero-cta-cv": "Lihat / Unduh CV",
            "hero-caption-focus": "Inversi Bawah Permukaan · Analisis Geospasial · Risk Engineering",
            "seismo-pause": "Jeda",
            "seismo-play": "Putar",
            "featured-badge": "Proyek Unggulan",
            "timeline-empty": "Tidak ada pengalaman pada kategori ini.",
            "cv-modal-title": "Curriculum Vitae",
            "cv-download": "Unduh PDF",
            "cv-open-tab": "Buka Tab Baru"
        },
        en: {
            "nav-home": "Home",
            "nav-about": "About",
            "nav-skills": "Skills",
            "nav-experience": "Experience",
            "nav-certifications": "Certifications",
            "nav-contact": "Contact",
            "hero-greeting": "Hello, I am",
            "hero-title": "Geophysics",
            "hero-desc": "Geophysicist (B.Sc., Universitas Hasanuddin) with a strong technical foundation in subsurface data interpretation, spatial data management, and risk mitigation analysis. Actively pursuing professional opportunities in technical operations, geospatial mapping, the energy industry, and environmental risk management, applying analytical rigor and field execution to achieve strategic goals.",
            "hero-cta-contact": "Contact Me",
            "hero-cta-projects": "View Projects",
            "visual-inversi": "Inversion",
            "visual-subsurface": "Subsurface Model",
            "visual-analisis": "Analysis",
            "visual-data": "Geophysical, Geological & Spatial Data",
            "about-title": "About Me",
            "about-profile": "Profile",
            "about-profile-desc-1": "A dedicated Geophysicist focused on subsurface exploration and natural hazard mitigation. Proficient in operating geophysical instruments such as microtremors, Ground Penetrating Radar (GPR), and seismics, with experience performing subsurface data interpretation across diverse projects.",
            "about-profile-desc-2": "In addition to geophysical instrument expertise, possesses field experience as a field assistant, responsible for spatial data acquisition from Total Station and Drones for mapping. Currently seeking professional opportunities in the mining, energy, and disaster mitigation industries that challenge abilities and broader experience.",
            "about-character": "Work Character",
            "about-education": "Education",
            "about-edu-degree": "Bachelor of Geophysics | GPA: 3.75",
            "about-edu-scholarship": "<strong>Scholarship:</strong> Recipient of Academic Achievement Scholarship from East Luwu Regency Government.",
            "about-edu-book": "<strong>Book:</strong> Co-author of Book <span class=\"text-italic\">\"Prediksi Lintasan dan Laju Pusaran Siklon Tropis\"</span> ISBN: 9789795304852 (Unhas Press, 2023).",
            "about-lang": "Languages",
            "lang-name-id": "Indonesian",
            "lang-level-native": "Native",
            "lang-name-en": "English",
            "lang-level-working": "Working Proficiency",
            "skills-title": "Skills & Competencies",
            "skills-tech": "Technical Skills",
            "skills-software": "Software & Tools",
            "skills-programming": "Programming Languages",
            "exp-title": "Experience & Academic Projects",
            "filter-all": "All",
            "filter-project": "Projects & Research",
            "filter-fieldwork": "Fieldwork",
            "filter-org": "Organizations",
            "t1-title": "Interactive Web Application",
            "t1-desc": "An interactive web application built with Python to automate and visualize the extraction of Rayleigh wave dispersion curves from passive seismic (microtremor) data using the SPAC (Spatial Autocorrelation) method. Supporting generalized array geometries (equilateral triangular and circular layouts up to 20 sessions), the app simplifies complex geophysical signal processing, offering geophysicists a robust, accessible tool for 1D shear-wave velocity (Vs) profiling and site characterization.",
            "t1-bullet-1": "Integrates automated time-window quality control (based on RMSE outlier detection) and a two-stage stacking algorithm to reduce data processing time from hours to minutes.",
            "t1-bullet-2": "Allows users to upload raw seismic files, filter noisy windows, and adjust frequency-cut bounds in real-time.",
            "t1-bullet-3": "Instantly exports the fitted dispersion curves through an intuitive and highly interactive visual interface.",
            "t1-link-demo": "Open Streamlit App",
            "t1-gallery": "View App Screenshot",
            "t2-title": "Student Project",
            "t2-bullet-1": "Analyzed seismic wave characteristics and mapped the 2018 Palu earthquake using Python (ObsPy) and implemented algorithms from the localmag repository.",
            "t2-bullet-2": "Processed and filtered large regional seismicity data catalogs to focus analysis specifically on 2 main events.",
            "t2-bullet-3": "Interpreted waveform data from monitoring stations to measure earthquake source parameters, successfully estimating a minimum rupture duration of 42 seconds.",
            "t2-bullet-4": "Developed scripts to visualize epicenter data into seismicity distribution maps for simplified fault pattern and regional tectonic analysis.",
            "t2-link-github": "GitHub Repository",
            "t2-gallery": "View Photo Gallery (4 Photos)",
            "t3-title": "Geophysical Data Acquisition Operator & Field Technician",
            "t3-bullet-1": "Conducted field data acquisition and deployed 2 geophone sensors using microtremor methods (SPAC and HVSR) in Gowa Regency along a 100-meter survey line.",
            "t3-bullet-2": "Analyzed shallow subsurface structures and soil vulnerability to support regional disaster risk reduction initiatives.",
            "t3-bullet-3": "Provided critical geophysical data specifically used for landslide vulnerability mapping and slope stability assessment.",
            "t3-gallery": "View Photo Gallery (4 Photos)",
            "t4-title": "Geophysical Data Acquisition Operator",
            "t4-bullet-1": "Operated Ground Penetrating Radar (GPR) for non-destructive shallow subsurface mapping to identify suspected building structures at Somba Opu Fort across 14 survey lines of 20-meter length.",
            "t4-bullet-2": "Analyzed and interpreted high-amplitude anomalies on radargram sections to identify remaining fort brick structures at depths of 0.30 to 3 meters with an estimated permittivity value of 5.5–5.7.",
            "t4-gallery": "View Photo Gallery (2 Photos)",
            "t5-title": "Petrophysics Analysis (Case Study)",
            "t5-bullet-1": "Operated Interactive Petrophysics V3.5 software to evaluate Triple Combo Log data from the Wellington-KGS-1-32 well, successfully identifying hydrocarbon prospect zones at a depth of 3,422 feet (ft) with an average Gamma Ray value of 41.399 API.",
            "t5-bullet-2": "Conducted quantitative calculations of petrophysical parameters in target zones, yielding water saturation (Sw) of 0.839, effective porosity (PHIE) of 0.0657, and total porosity (PHIT) of 0.0842.",
            "t5-bullet-3": "Validated dominant formation lithology using NPHI/RHOB crossplot analysis, accurately confirming sandstone (0.19363%) and dolomite (0.24281%) as the main reservoir components.",
            "t5-gallery": "View Photo Gallery (3 Photos)",
            "t6-title": "Field Assistant for Mapping & Drone Methods",
            "t6-bullet-1": "Supervised and guided over 220 Geophysics students in executing spatial data acquisition using total station, theodolite, and drones.",
            "t6-bullet-2": "Provided training to practitioners on using Agisoft Metashape for drone photogrammetry processing and ArcGIS/QGIS for data management, digitization, and mapping.",
            "t6-bullet-3": "Provided technical guidance on topographic survey methodologies, specifically the traverse method, to ensure accurate boundaries and coordinate determination.",
            "t6-bullet-4": "Demonstrated the application of Surfer software for grid-based interpolation to produce detailed contour maps and 2D surface models.",
            "t6-bullet-5": "Executed QA/QC data control on >70 datasets acquired in the field and provided performance evaluations and scores for participants.",
            "t6-gallery": "View Photo Gallery (5 Photos)",
            "t7-title": "Head of Academic Division",
            "t7-bullet-1": "Guest speaker at Learning Together I with HAGI SC UH members (15+ attendees) on 'Common Spatial Data in Python'.",
            "t7-bullet-2": "Responsible for designing and executing Learning Together II (Introduction to Basic Geoelectrics: Processing Geoelectrical Data with Res2Dinv) with 10+ participants.",
            "t7-bullet-3": "Produced 1-2 monthly educational contents on Geophysics for HAGI SC UH social media.",
            "t8-title": "Geophysics Internship",
            "t8-bullet-1": "Monitored real-time regional seismic activity using SeisComP to quickly identify structural anomalies.",
            "t8-bullet-2": "Managed the daily monitoring database of 50+ geophysical stations by recording, verifying, and cataloging earthquake events to maintain data integrity.",
            "t8-bullet-3": "Processed and interpreted initial seismic data by manually picking P and S-wave phases to determine hypocenter, epicenter, depth, and magnitude parameters.",
            "t8-gallery": "View Photo Gallery (6 Photos)",
            "t9-title": "Academic Division Member",
            "t9-bullet-1": "Executed several division programs such as Geophysical Instrumentation Studies and Geoelectrical Surveys.",
            "t9-bullet-2": "Successfully executed Geophysical Instrumental Studies (GIS) on Automatic Weather Stations with 30+ participants.",
            "t10-title": "KKN Tematik Kebencanaan Universitas Hasanuddin (Community Service)",
            "t10-bullet-1": "<strong>Village Mapping (PAPEDA):</strong> Compiled administrative and infrastructural maps of Limbong Wara Village based on specific spatial data using GIS software for accurate village spatial planning.",
            "t10-bullet-2": "<strong>Disaster Risk Mapping:</strong> Analyzed local topography to generate disaster risk zoning maps to support preparedness education for residents.",
            "t10-gallery": "View Photo Gallery (2 Photos)",
            "t11-title": "Cartographer",
            "t11-bullet-1": "Processed raw photogrammetry data from drone mapping of the slopes of Mount Bawakaraeng to generate accurate 3D topographic models of the terrain.",
            "t11-bullet-2": "Performed spatial data reconstruction using the WGS 84 coordinate system and operated Agisoft Metashape software to produce Dense Clouds, Orthophotos, and Orthomosaic maps.",
            "t11-bullet-3": "Generated and analyzed Digital Elevation Models (DEM) and Digital Terrain Models (DTM) to represent terrain relief.",
            "t11-gallery": "View Photo Gallery (2 Photos)",
            "t12-date": "August 2026 - Present",
            "t12-title": "Risk Engineering Intern",
            "t12-bullet-1": "Involved in preparing Risk Management Partnership Reports and Desk Survey Reports for strategic corporate clients (MIND ID, SKK Migas, PERURI, and other insured companies), covering claims/loss exposure data processing, activity documentation, and Microsoft Excel-based reporting.",
            "t12-bullet-2": "Supported survey activity coordination and cross-party communication between the survey team and insured clients to ensure timely service delivery aligned with client needs.",
            "t12-bullet-3": "Supported data management, risk monitoring, operational dashboard development, as well as hazard identification and risk assessment through site surveys and desk surveys.",
            "t12-gallery": "View Photo Gallery (5 Photos)",
            "t13-date": "June 2026 - August 2026",
            "t13-title": "Kaderisasi Pertambangan (Mining Preparation Mentee)",
            "t13-bullet-1": "Completed an intensive mining mentorship program, gaining exclusive insights into mining operations, industry best practices, and real-world challenges directly from esteemed mining practitioners.",
            "t13-bullet-2": "Deepened practical understanding of mining Feasibility Studies (FS) and geotechnical analysis, learning how subsurface exploration and geophysical data are applied in the mining sector.",
            "t13-bullet-3": "Bridged academic background with industry applications by actively participating in expert-led sessions, expanding knowledge on how spatial mapping and geophysical instruments support modern mining activities.",
            "cert-title": "Licenses, Certifications & Publications",
            "pub-journal-badge": "Journal Article · Second Author",
            "pub-journal-title": "Pemodelan Kurva Kerentanan Gempa Berbasis Data Klaim Asuransi",
            "pub-journal-meta": "Premium Insurance Business Journal Vol. 13 No. 2, December 2026 (STMA Trisakti; p-ISSN: 2086-8588, e-ISSN: 2746-3427)",
            "pub-badge": "Published Book",
            "pub-title": "Prediksi Lintasan dan Laju Pusaran Siklon Tropis",
            "pub-meta": "ISBN: 9789795304852 · Publisher: Unhas Press (2023)",
            "pub-desc": "Collaborative book (as co-author) discussing modeling and predicting tracks and speed of tropical cyclones using meteorological and geophysical parameters.",
            "pub-link": "Access / Read Book",
            "cert-c3-title": "Pre-POP Training (First Line Operational Supervisor)",
            "cert-c11-title": "National Model Making Finalist - Transfest",
            "cert-c12-title": "3rd Place - National Science Olympiad (OSN) in Earth Science, East Luwu",
            "cert-year-2026": "2026",
            "cert-year-2025": "2025",
            "cert-year-2024": "2024",
            "cert-year-2023": "2023",
            "cert-year-2022": "2022",
            "cert-year-2021": "2021",
            "cert-year-2019": "2019",
            "cert-year-2018": "2018",
            "about-edu-gpa": "GPA (IPK)",
            "about-highlights-cert": "Relevant Licenses & Certifications",
            "about-highlights-assistant": "Practicum & Research Assistant",
            "about-highlights-book": "Publications (Journal & Book)",
            "about-edu-tag": "University",
            "skills-soft": "Soft Skills & Languages",
            "contact-title": "Contact Me",
            "contact-subtitle-heading": "Let's Connect!",
            "contact-subtitle": "I am always open to discussing internship/employment opportunities, collaborative projects, or simply exchanging thoughts on geophysics and the energy industry.",
            "contact-info-title-location": "Location",
            "contact-info-address": "Jakarta & Makassar, Indonesia",
            "contact-info-title-email": "Email",
            "contact-info-title-phone": "Phone / WA",
            "contact-form-title": "Send Message",
            "form-label-name": "Full Name",
            "form-label-email": "Email Address",
            "form-label-message": "Your Message",
            "form-submit": "Send Message",
            "footer-copyright": "&copy; 2026 Ahmad Rianul Qauliah. All rights reserved.",
            "footer-note": "Geophysics & Spatial Analysis Portfolio · Jakarta & Makassar, Indonesia.",
            "hero-meta-location": "Location",
            "nav-cv": "View / Download CV",
            "hero-cta-cv": "View / Download CV",
            "hero-caption-focus": "Subsurface Inversion · Geospatial Analysis · Risk Engineering",
            "seismo-pause": "Pause",
            "seismo-play": "Play",
            "featured-badge": "Featured Project",
            "timeline-empty": "No items in this category.",
            "cv-modal-title": "Curriculum Vitae",
            "cv-download": "Download PDF",
            "cv-open-tab": "Open in New Tab"
        }
    };

    const langToggleBtn = document.getElementById('lang-toggle');
    const langLabel = document.getElementById('lang-label');
    
    // Check URL parameters for language and theme first (useful for automated PDF generation)
    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get('lang');
    const paramTheme = urlParams.get('theme');
    
    // Check local storage for language preference, default is 'id' (Indonesian)
    let currentLang = paramLang || localStorage.getItem('portfolio-lang') || 'id';
    
    const setLanguage = (lang) => {
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if (langData[lang] && langData[lang][key]) {
                el.innerHTML = langData[lang][key];
            }
        });
        document.querySelectorAll('[data-placeholder-en]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if (langData[lang] && langData[lang][key]) {
                el.setAttribute('placeholder', langData[lang][key]);
            } else {
                // Fallbacks for placeholder translations
                const defaultPlaceholders = {
                    "form-placeholder-name": lang === 'en' ? 'Full Name' : 'Nama Lengkap',
                    "form-placeholder-email": lang === 'en' ? 'Email Address' : 'Alamat Email',
                    "form-placeholder-message": lang === 'en' ? 'Your Message' : 'Pesan Anda'
                };
                if (defaultPlaceholders[key]) {
                    el.setAttribute('placeholder', defaultPlaceholders[key]);
                }
            }
        });
        
        // Handle specific photo gallery captions if they have data-captions-en / data-captions-id
        document.querySelectorAll('[data-captions-en]').forEach(el => {
            el.setAttribute('data-captions', el.getAttribute(`data-captions-${lang}`));
        });

        // Set the active language label
        langLabel.textContent = lang.toUpperCase();
        
        // Save preference
        localStorage.setItem('portfolio-lang', lang);
        document.documentElement.setAttribute('lang', lang);
        currentLang = lang;

        // Keep seismogram pause button label synchronized with paused state
        const seismoToggleEl = document.getElementById('seismo-toggle');
        if (seismoToggleEl) {
            const isPaused = seismoToggleEl.getAttribute('aria-pressed') === 'true';
            seismoToggleEl.textContent = langData[lang][isPaused ? 'seismo-play' : 'seismo-pause'];
        }
    };
    
    // Initial load
    setLanguage(currentLang);
    
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const nextLang = currentLang === 'id' ? 'en' : 'id';
            setLanguage(nextLang);
        });
    }


    // ==========================================
    // 1C. LIGHT / DARK THEME TOGGLE
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    
    // Check local storage for theme preference (default: light editorial theme)
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        } else {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        }
    };

    const currentTheme = paramTheme || localStorage.getItem('portfolio-theme-atlas') || 'light';
    applyTheme(currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
            applyTheme(nextTheme);
            localStorage.setItem('portfolio-theme-atlas', nextTheme);
        });
    }

    // ==========================================
    // 2. SCROLL PROGRESS & HEADER SCROLL EFFECT
    // ==========================================
    const mainHeader = document.getElementById('main-header');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        // Update progress bar
        scrollProgress.style.width = `${scrollPercent}%`;

        // Update header background
        if (scrollTop > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 3. MOBILE MENU NAVIGATION
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNavPanel = document.getElementById('mobile-nav-panel');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMenu = () => {
        const isOpen = !mobileNavPanel.classList.contains('open');
        mobileMenuBtn.classList.toggle('active', isOpen);
        mobileNavPanel.classList.toggle('open', isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

        // Prevent body scrolling when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNavPanel.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // Close mobile menu when window is resized above tablet/mobile nav threshold
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024 && mobileNavPanel.classList.contains('open')) {
            toggleMenu();
        }
    });

    // ==========================================
    // 4. ACTIVE LINK ON SCROLL (PRECISE SCROLLSPY)
    // ==========================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mNavLinks = document.querySelectorAll('.mobile-nav-link');

    const updateActiveNav = () => {
        const scrollPos = window.scrollY + 160;
        let activeId = sections[0] ? sections[0].getAttribute('id') : '';

        sections.forEach(section => {
            if (scrollPos >= section.offsetTop) {
                activeId = section.getAttribute('id');
            }
        });

        // If scrolled to the very bottom, highlight the last section (contact)
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20 && sections.length > 0) {
            activeId = sections[sections.length - 1].getAttribute('id');
        }

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
        });

        mNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // ==========================================
    // 5. TIMELINE FILTERING LOGIC
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineEmpty = document.getElementById('timeline-empty');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            const filterValue = button.getAttribute('data-filter');
            let visibleCount = 0;

            timelineItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || itemCategory === filterValue) {
                    visibleCount++;
                    item.style.display = '';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 30);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(6px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 250);
                }
            });

            if (timelineEmpty) {
                timelineEmpty.hidden = visibleCount > 0;
            }
        });
    });

    // ==========================================
    // 6. STAGGERED SCROLL REVEAL ANIMATION
    // ==========================================
    const staggerGroups = [
        '.hero-content .animate-reveal',
        '.about-info, .about-education',
        '.skills-col',
        '.timeline-item',
        '.publication-highlight',
        '.cert-card',
        '.contact-info-panel, .contact-form-panel'
    ];

    staggerGroups.forEach(selector => {
        const els = document.querySelectorAll(selector);
        els.forEach((el, idx) => {
            if (!el.classList.contains('animate-reveal')) {
                el.classList.add('animate-reveal');
            }
            const delay = Math.min(idx * 65, 320);
            el.style.setProperty('--reveal-delay', `${delay}ms`);
        });
    });

    const revealElements = document.querySelectorAll('.animate-reveal');
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.08
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // 6B. COUNT-UP METRIC COUNTERS
    // ==========================================
    const metricNumbers = document.querySelectorAll('.highlight-number[data-count]');
    if (metricNumbers.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseFloat(el.getAttribute('data-count'));
                const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
                const suffix = el.getAttribute('data-suffix') || '';
                const pad = parseInt(el.getAttribute('data-pad') || '0', 10);
                const duration = 1100;
                const startTime = performance.now();

                const tick = (now) => {
                    const progress = Math.min(1, (now - startTime) / duration);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = target * eased;
                    let text = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
                    if (pad > 0) text = text.padStart(pad, '0');
                    el.textContent = text + suffix;
                    if (progress < 1) requestAnimationFrame(tick);
                };

                requestAnimationFrame(tick);
                observer.unobserve(el);
            });
        }, { threshold: 0.4 });

        metricNumbers.forEach(el => counterObserver.observe(el));
    }

    // ==========================================
    // 6D. TOPOGRAPHIC CONTOUR PARALLAX (HERO)
    // ==========================================
    const heroSection = document.getElementById('hero');
    const topoSvg = document.querySelector('.topo-svg');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (heroSection && topoSvg && !prefersReducedMotion) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            topoSvg.style.transform = `translateX(calc(-50% + ${nx * -14}px)) translateY(${ny * -10}px)`;
        });
        heroSection.addEventListener('mouseleave', () => {
            topoSvg.style.transform = 'translateX(-50%)';
        });
    }

    // ==========================================
    // 6E. LIVE INTERACTIVE SEISMOGRAM STRIP (WITH PAUSE CONTROL)
    // ==========================================
    const seismoCanvas = document.getElementById('hero-seismogram');
    const seismoToggleBtn = document.getElementById('seismo-toggle');
    if (seismoCanvas) {
        const ctx = seismoCanvas.getContext('2d');
        let phase = 0;
        let focusX = 0.5;
        let energy = 0.35;
        let seismoPaused = prefersReducedMotion;

        const updateSeismoButton = () => {
            if (!seismoToggleBtn) return;
            seismoToggleBtn.setAttribute('aria-pressed', seismoPaused ? 'true' : 'false');
            const key = seismoPaused ? 'seismo-play' : 'seismo-pause';
            if (langData[currentLang] && langData[currentLang][key]) {
                seismoToggleBtn.textContent = langData[currentLang][key];
            }
        };

        const resizeSeismo = () => {
            const rect = seismoCanvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            seismoCanvas.width = Math.max(200, Math.floor(rect.width * dpr));
            seismoCanvas.height = Math.max(36, Math.floor(rect.height * dpr));
        };

        const renderSeismoFrame = () => {
            const w = seismoCanvas.width;
            const h = seismoCanvas.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const styles = getComputedStyle(document.body);
            const accent = styles.getPropertyValue('--accent').trim() || '#1d4ed8';
            const secondary = styles.getPropertyValue('--secondary').trim() || '#b44318';
            const border = styles.getPropertyValue('--border-hairline').trim() || '#e2e8f0';

            ctx.clearRect(0, 0, w, h);

            ctx.strokeStyle = border;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();

            ctx.strokeStyle = secondary;
            ctx.globalAlpha = 0.36;
            ctx.lineWidth = 1.2 * dpr;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 3) {
                const t = x / w;
                const env = Math.exp(-Math.pow((t - focusX) * 5.2, 2));
                const amp = (h * 0.28) * (0.12 + env * energy * 0.7);
                const y = h / 2 + Math.sin(x * 0.045 - phase * 0.8) * Math.cos(x * 0.018 + phase * 0.3) * amp;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            ctx.strokeStyle = accent;
            ctx.globalAlpha = 0.92;
            ctx.lineWidth = 1.75 * dpr;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) {
                const t = x / w;
                const packet1 = Math.exp(-Math.pow((t - focusX) * 6.5, 2));
                const packet2 = 0.55 * Math.exp(-Math.pow((t - ((focusX + 0.35) % 1)) * 8.0, 2));
                const amp = (h * 0.42) * (0.1 + (packet1 + packet2) * energy);
                const y = h / 2 + Math.sin(x * 0.085 - phase) * Math.cos(x * 0.022 + phase * 0.45) * amp;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.globalAlpha = 1;
        };

        const tickSeismo = () => {
            renderSeismoFrame();
            if (!seismoPaused) {
                phase += 0.085;
                energy += (0.36 - energy) * 0.025;
                requestAnimationFrame(tickSeismo);
            }
        };

        resizeSeismo();
        updateSeismoButton();
        window.addEventListener('resize', () => {
            resizeSeismo();
            if (seismoPaused) renderSeismoFrame();
        });

        seismoCanvas.addEventListener('mousemove', (e) => {
            const rect = seismoCanvas.getBoundingClientRect();
            focusX = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
            energy = 1.0;
            if (seismoPaused) renderSeismoFrame();
        });

        seismoCanvas.addEventListener('mouseleave', () => {
            energy = 0.35;
            if (seismoPaused) renderSeismoFrame();
        });

        if (seismoToggleBtn) {
            seismoToggleBtn.addEventListener('click', () => {
                seismoPaused = !seismoPaused;
                updateSeismoButton();
                if (!seismoPaused) {
                    requestAnimationFrame(tickSeismo);
                }
            });
        }

        if (seismoPaused) {
            renderSeismoFrame();
        } else {
            requestAnimationFrame(tickSeismo);
        }
    }

    // ==========================================
    // 7. CONTACT FORM SUBMISSION HANDLING
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('name').value;
            const accessKeyInput = contactForm.querySelector('input[name="access_key"]').value;

            // Pastikan user sudah mengganti placeholder key
            if (accessKeyInput === 'YOUR_ACCESS_KEY_HERE') {
                formStatus.style.display = 'block';
                formStatus.className = 'form-status error';
                formStatus.innerHTML = currentLang === 'en'
                    ? `<i class="fas fa-exclamation-circle"></i> Please replace 'YOUR_ACCESS_KEY_HERE' with your Web3Forms Access Key in index.html first.`
                    : `<i class="fas fa-exclamation-circle"></i> Mohon ganti 'YOUR_ACCESS_KEY_HERE' dengan Access Key Web3Forms Anda di file index.html terlebih dahulu.`;
                return;
            }

            // Form Status: Loading state
            formStatus.style.display = 'block';
            formStatus.className = 'form-status';
            formStatus.textContent = currentLang === 'en' ? 'Sending message...' : 'Mengirim pesan...';
            
            const formData = new FormData(contactForm);
            
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    // Success
                    formStatus.className = 'form-status success';
                    formStatus.innerHTML = currentLang === 'en'
                        ? `<i class="fas fa-check-circle"></i> Thank you ${nameInput}, your message was sent successfully! I will contact you soon.`
                        : `<i class="fas fa-check-circle"></i> Terima kasih ${nameInput}, pesan Anda berhasil dikirim! Saya akan segera menghubungi Anda.`;
                    contactForm.reset();
                } else {
                    // API Error Response
                    console.log(response);
                    formStatus.className = 'form-status error';
                    formStatus.innerHTML = currentLang === 'en'
                        ? `<i class="fas fa-exclamation-circle"></i> Sorry, an error occurred: ${json.message}`
                        : `<i class="fas fa-exclamation-circle"></i> Maaf, terjadi kesalahan: ${json.message}`;
                }
            })
            .catch(error => {
                // Connection/Network Error
                console.log(error);
                formStatus.className = 'form-status error';
                formStatus.innerHTML = currentLang === 'en'
                    ? `<i class="fas fa-exclamation-circle"></i> Sorry, a network error occurred while sending the message.`
                    : `<i class="fas fa-exclamation-circle"></i> Maaf, terjadi kesalahan jaringan saat mengirim pesan.`;
            })
            .then(() => {
                // Sembunyikan status setelah 5 detik
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            });
        });
    }

    // ==========================================
    // 8. LIGHTBOX MODAL GALLERY
    // ==========================================
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const closeModal = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const openGalleryBtns = document.querySelectorAll('.open-gallery-btn');

    let currentImages = [];
    let currentCaptions = [];
    let currentIndex = 0;
    let lastGalleryFocus = null;

    const closeGalleryModal = () => {
        if (!modal) return;
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 250);
        document.body.style.overflow = '';
        if (lastGalleryFocus && typeof lastGalleryFocus.focus === 'function') {
            lastGalleryFocus.focus();
            lastGalleryFocus = null;
        }
    };

    if (modal && openGalleryBtns.length > 0) {
        openGalleryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const imagesStr = btn.getAttribute('data-images');
                const captionsStr = btn.getAttribute('data-captions') || '';

                if (imagesStr) {
                    lastGalleryFocus = document.activeElement;
                    currentImages = imagesStr.split(',').map(s => s.trim());
                    currentCaptions = captionsStr ? captionsStr.split(',').map(s => s.trim()) : [];
                    currentIndex = 0;

                    showImage(currentIndex);
                    modal.style.display = 'flex';
                    setTimeout(() => {
                        modal.classList.add('show');
                        if (closeModal) closeModal.focus();
                    }, 10);
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        const showImage = (index) => {
            modalImg.src = currentImages[index];

            if (currentCaptions[index]) {
                modalCaption.textContent = currentCaptions[index];
            } else {
                modalCaption.textContent = `Foto ${index + 1} dari ${currentImages.length}`;
            }

            if (currentImages.length <= 1) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'none';
            } else {
                prevBtn.style.display = 'flex';
                nextBtn.style.display = 'flex';
            }
        };

        const navigateImage = (direction) => {
            if (direction === 'next') {
                currentIndex = (currentIndex + 1) % currentImages.length;
            } else if (direction === 'prev') {
                currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
            }
            showImage(currentIndex);
        };

        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateImage('prev');
        });

        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateImage('next');
        });

        closeModal.addEventListener('click', closeGalleryModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-content')) {
                closeGalleryModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (modal.classList.contains('show')) {
                if (e.key === 'ArrowRight') navigateImage('next');
                if (e.key === 'ArrowLeft') navigateImage('prev');
                if (e.key === 'Escape') closeGalleryModal();
            }
        });
    }

    // ==========================================
    // 9. CV PREVIEW & DOWNLOAD MODAL
    // ==========================================
    const cvModal = document.getElementById('cv-modal');
    const cvIframe = document.getElementById('cv-iframe');
    const closeCvBtn = document.getElementById('close-cv-modal');
    const openCvBtns = document.querySelectorAll('.open-cv-modal-btn');
    let lastCvFocus = null;

    const closeCvModal = () => {
        if (!cvModal) return;
        cvModal.classList.remove('show');
        setTimeout(() => {
            cvModal.style.display = 'none';
        }, 250);
        document.body.style.overflow = '';
        if (lastCvFocus && typeof lastCvFocus.focus === 'function') {
            lastCvFocus.focus();
            lastCvFocus = null;
        }
    };

    if (cvModal && openCvBtns.length > 0) {
        openCvBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (mobileNavPanel && mobileNavPanel.classList.contains('open')) {
                    toggleMenu();
                }
                lastCvFocus = document.activeElement;
                if (cvIframe && !cvIframe.getAttribute('src')) {
                    cvIframe.src = cvIframe.getAttribute('data-src');
                }
                cvModal.style.display = 'flex';
                setTimeout(() => {
                    cvModal.classList.add('show');
                    if (closeCvBtn) closeCvBtn.focus();
                }, 10);
                document.body.style.overflow = 'hidden';
            });
        });

        if (closeCvBtn) {
            closeCvBtn.addEventListener('click', closeCvModal);
        }

        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) {
                closeCvModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && cvModal.classList.contains('show')) {
                closeCvModal();
            }
        });
    }

    // ==========================================
    // 10. PRIVACY-FRIENDLY ANALYTICS (GOATCOUNTER)
    // ==========================================
    const paramOwner = urlParams.get('owner');

    const showOwnerNotice = (message) => {
        const notice = document.createElement('div');
        notice.textContent = message;
        notice.style.cssText = [
            'position: fixed',
            'bottom: 20px',
            'right: 20px',
            'z-index: 2000',
            'background: var(--bg-surface)',
            'color: var(--text-primary)',
            'border: 1px solid var(--accent)',
            'border-radius: var(--radius-sm)',
            'padding: 0.75rem 1rem',
            'font-family: var(--font-mono)',
            'font-size: 0.78rem',
            'box-shadow: var(--shadow-md)',
            'max-width: 340px'
        ].join(';');
        document.body.appendChild(notice);
        setTimeout(() => {
            notice.remove();
        }, 4000);
    };

    const cleanOwnerParamFromUrl = () => {
        if (window.history && typeof window.history.replaceState === 'function') {
            const cleanedUrl = new URL(window.location.href);
            cleanedUrl.searchParams.delete('owner');
            const nextUrl = cleanedUrl.pathname + (cleanedUrl.search ? cleanedUrl.search : '') + cleanedUrl.hash;
            window.history.replaceState({}, '', nextUrl);
        }
    };

    if (paramOwner === '1' || paramOwner === 'true') {
        localStorage.setItem('gc-ignore-owner', '1');
        localStorage.setItem('skipgc', 't');
        cleanOwnerParamFromUrl();
        showOwnerNotice('Owner mode active: visits from this browser will not be counted.');
    } else if (paramOwner === '0' || paramOwner === 'false') {
        localStorage.removeItem('gc-ignore-owner');
        localStorage.removeItem('skipgc');
        cleanOwnerParamFromUrl();
        showOwnerNotice('Owner mode disabled: analytics tracking enabled on this browser.');
    }

    const isLocalEnv = window.location.protocol === 'file:'
        || window.location.hostname === 'localhost'
        || window.location.hostname === '127.0.0.1'
        || window.location.hostname === '';
    const isOwnerIgnored = localStorage.getItem('gc-ignore-owner') === '1'
        || localStorage.getItem('skipgc') === 't';

    if (!isLocalEnv && !isOwnerIgnored) {
        const gcScript = document.createElement('script');
        gcScript.async = true;
        gcScript.src = 'https://gc.zgo.at/count.js';
        gcScript.setAttribute('data-goatcounter', 'https://rianul.goatcounter.com/count');
        document.head.appendChild(gcScript);
    }

    const trackEvent = (path, title) => {
        if (isLocalEnv || isOwnerIgnored) return;
        if (window.goatcounter && typeof window.goatcounter.count === 'function') {
            window.goatcounter.count({ path, title, event: true });
        }
    };

    const eventBindings = [
        { selector: '.open-cv-modal-btn', path: 'event/cv-preview', title: 'CV Preview Opened' },
        { selector: '#cv-modal a[href*="/export?format=pdf"]', path: 'event/cv-download-pdf', title: 'CV PDF Downloaded' },
        { selector: '#cv-modal a[href*="/preview"]', path: 'event/cv-open-tab', title: 'CV Opened in New Tab' },
        { selector: 'a.social-btn.linkedin', path: 'event/click-linkedin', title: 'Clicked LinkedIn' },
        { selector: 'a.social-btn.github', path: 'event/click-github', title: 'Clicked GitHub' },
        { selector: 'a.social-btn.whatsapp', path: 'event/click-whatsapp', title: 'Clicked WhatsApp' },
        { selector: 'a[href*="spac-arq.streamlit.app"]', path: 'event/click-spac-app', title: 'Clicked SPAC-ARQ App' },
        { selector: 'a[href*="drive.google.com"]', path: 'event/click-book', title: 'Clicked Published Book' }
    ];

    eventBindings.forEach(({ selector, path, title }) => {
        document.querySelectorAll(selector).forEach(el => {
            el.addEventListener('click', () => trackEvent(path, title));
        });
    });
});

