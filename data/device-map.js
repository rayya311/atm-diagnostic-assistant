// Pemetaan nama perangkat DEVLOG -> nama device baku di knowledge base
// (56XX Diagnostic Status Code Note Book / tabel kb_entries).
//
// Kunci = kode depan Device Name sebelum "-" atau "_" (huruf besar),
//   mis. "MCRW-01-USBMotorised" -> "MCRW", "CASH-01-UsbDispenser" -> "CASH".
//   Device Name tanpa "-"/"_" (mis. "System Application") dipakai utuh.
// Nilai = nama device PERSIS seperti di knowledge base, atau null bila belum
//   dipastikan (TODO). Entri null TIDAK dipakai untuk lookup; teknisi akan
//   mendapat pesan "belum dipetakan".
//
// JANGAN MENEBAK: isi hanya bila sudah dipastikan (teknisi / dokumentasi NCR).

export const DEVICE_MAP = Object.freeze({
  // Ditetapkan user (2026-12-13).
  MCRW: 'MCR/MCRW/CIM 86/SCRW',
  CASH: 'CURRENCY DISPENSER',

  // TODO: tanyakan ke user/teknisi.
  //   Muncul di DEVLOG sebagai RECEIPT_UPRINTER :: RPNT-01-UsbThermal.
  //   Kandidat: "RECEIPT AND JOURNAL PRINTERS" (belum dipastikan).
  RPNT: null,

  // TODO: tanyakan ke user/teknisi.
  //   Muncul sebagai ENCRYPTOR :: KEYB-01-USBEPP2 (EPP).
  //   Kandidat: "ENCRYPTOR (EKC)", "ENCRYPTOR (BAPE)", atau "CARDHOLDER KEYBOARD".
  KEYB: null,

  // TODO: tanyakan ke user/teknisi.
  //   Muncul sebagai APTRAXFS :: System Application.
  //   Belum ada padanan di knowledge base (PROCESSOR AND SYSTEM tidak punya tabel M-STATUS).
  'SYSTEM APPLICATION': null
});
