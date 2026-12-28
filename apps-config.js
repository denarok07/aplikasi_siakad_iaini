/**
 * ============================================================================
 * KONFIGURASI PUSAT UNDUHAN RESMI APLIKASI SIAKAD IAI NURUL IMAN (S1 & S2)
 * ============================================================================
 * Petunjuk Pengisian:
 * 1. Username GitHub: denarok07.
 * 2. Ganti URL /exec S1 & S2 dengan URL deployment aktif Google Apps Script.
 * 3. Untuk link .apk dan .exe:
 *    - Jika repository aplikasi bersifat PUBLIC & sudah memiliki GitHub Release (tag v1.0.0),
 *      format link GitHub Releases di bawah ini langsung aktif otomatis.
 *    - Jika repository aplikasi bersifat PRIVATE, unggah file .apk dan .exe ke folder
 *      Google Drive ("Anyone with the link"), lalu tempel link unduhan Drive di sini.
 */

window.SIAKAD_APPS_CONFIG = {
  namaKampus: "Institut Agama Islam Nurul Iman (IAINI)",
  lokasiKampus: "Parung — Bogor, Jawa Barat",
  tahunAkademik: "2026/2027",
  websiteKampus: "https://iaini.ac.id",
  terakhirDiperbarui: "Desember 2026",

  // 1. PROGRAM SARJANA (S1 - HKI, PBA, IAT, IHA, MPI & KAMPUS MA'HAD)
  s1: {
    kode: "s1",
    labelPendek: "Sarjana (S1)",
    judulLengkap: "SIAKAD IAINI — Program Sarjana (S1 & Ma'had)",
    cakupanProdi: "HKI • PBA • IAT • IHA • MPI • Tata Usaha & Ormawa",
    ikon: "./assets/icon-s1.png",
    versi: "v1.0.0",
    packageId: "ac.id.iaini.siakad",
    sidMicrosite: "https://s.id/TU-IAINI",
    webExecUrl: "https://script.google.com/macros/s/AKfycbzv8qn8639J3feHlPL9qI26uTlPIwhgBedaLxOQWhanLyGkh-n4_Yx3cejF8lTM8Gr5Hg/exec",
    androidApkUrl: "https://github.com/denarok07/siakad-iaini-s1-apk/releases/latest/download/SIAKAD-IAINI-S1-v1.0.apk",
    iosWebAppUrl: "https://denarok07.github.io/siakad-iaini-s1-ios/",
    windowsSetupUrl: "https://github.com/denarok07/siakad-iaini-s1-desktop/releases/latest/download/SIAKAD-IAINI-S1-Setup-1.0.0.exe",
    windowsPortableUrl: "https://github.com/denarok07/siakad-iaini-s1-desktop/releases/latest/download/SIAKAD-IAINI-S1-Portable-1.0.0.exe"
  },

  // 2. PROGRAM PASCASARJANA (S2 - MAGISTER HUKUM KELUARGA ISLAM / MHKI)
  s2: {
    kode: "s2",
    labelPendek: "Pascasarjana (S2 MHKI)",
    judulLengkap: "SIAKAD S2 MHKI — Program Pascasarjana (Magister)",
    cakupanProdi: "Kelas A Luring • Kelas B Online • Kartu SPP & 5 Gerbang Tesis",
    ikon: "./assets/icon-s2.png",
    versi: "v1.0.0",
    packageId: "ac.id.iaini.mhki.siakad",
    sidMicrosite: "https://s.id/MHKI-IAINI",
    webExecUrl: "https://script.google.com/macros/s/AKfycbyP1VBohJKqlCEDqB6WCCZOaA9Y58kwcL5Crf7mK_GQm1R8tR-Vo-TwdVFKm9lmvKzuoQ/exec",
    androidApkUrl: "https://github.com/denarok07/siakad-mhki-apk/releases/latest/download/SIAKAD-S2-MHKI-v1.0.apk",
    iosWebAppUrl: "https://denarok07.github.io/siakad-mhki-ios/",
    windowsSetupUrl: "https://github.com/denarok07/siakad-mhki-desktop/releases/latest/download/SIAKAD-S2-MHKI-Setup-1.0.0.exe",
    windowsPortableUrl: "https://github.com/denarok07/siakad-mhki-desktop/releases/latest/download/SIAKAD-S2-MHKI-Portable-1.0.0.exe"
  }
};
