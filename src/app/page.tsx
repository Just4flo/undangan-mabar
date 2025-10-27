"use client";

// Impor 'CSSProperties' dan 'FC' (Functional Component) dari React
import React, { useState, CSSProperties, FC } from 'react';

/**
 * Komponen 1: InvitationCover
 * Ini adalah layar penuh yang muncul pertama kali.
 * Saya membuatnya di file yang sama agar sesuai.
 */

// Tentukan tipe data untuk props InvitationCover
interface InvitationCoverProps {
  invitee: string;
  sender: string;
  onOpen: () => void;
  bgImageUrl: string;
}

// Terapkan tipe props ke komponen menggunakan React.FC
const InvitationCover: FC<InvitationCoverProps> = ({ invitee, sender, onOpen, bgImageUrl }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center text-white p-6 sm:p-8 text-center bg-gray-900" // p-8 -> p-6 sm:p-8
      // Menggunakan gradient gelap dan gambar placeholder sebagai background
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(${bgImageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="bg-black bg-opacity-60 p-6 sm:p-8 md:p-12 rounded-2xl shadow-2xl backdrop-blur-sm max-w-lg"> {/* p-8 -> p-6 sm:p-8 */}
        <span className="text-6xl sm:text-7xl mb-6 block">🎮</span> {/* text-7xl -> text-6xl sm:text-7xl */}
        <h2 className="text-xl sm:text-2xl font-sans text-gray-300 mb-2"> {/* text-2xl -> text-xl sm:text-2xl */}
          Sebuah Undangan Mabar Mendesak
        </h2>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-yellow-300 mb-6"> {/* text-5xl -> text-4xl sm:text-5xl */}
          {invitee}
        </h1>
        <p className="text-lg sm:text-xl font-sans mb-10"> {/* text-xl -> text-lg sm:text-xl */}
          Kamu ditantang oleh: <span className="font-bold">{sender}</span>
        </p>
        <button
          onClick={onOpen}
          className="bg-yellow-400 text-gray-900 font-bold py-3 px-8 sm:py-4 sm:px-10 rounded-full text-xl sm:text-2xl shadow-lg transform transition-transform hover:scale-105 hover:bg-yellow-300 animate-pulse" // py-4 px-10 text-2xl -> py-3 px-8 text-xl sm:py-4 sm:px-10 sm:text-2xl
        >
          Buka Undangan 💌
        </button>
      </div>
    </div>
  );
};

/**
 * Komponen 2: App (Halaman Utama)
 * Ini adalah komponen utama yang mengatur logika state.
 */
export default function Home() {
  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  // State untuk menyimpan posisi tombol "Nggak Mau"
  // Berikan tipe React.CSSProperties agar bisa menerima 'top', 'left', 'transition' dll.
  const [noButtonPosition, setNoButtonPosition] = useState<CSSProperties>({ position: 'relative' });

  // Fungsi untuk membuka undangan
  const handleOpenInvitation = () => {
    setIsCoverOpen(true);
    console.log("Undangan dibuka!");
  };

  // Fungsi saat menerima undangan
  const handleAccept = () => {
    setIsAccepted(true);
  };

  // Fungsi ajaib untuk tombol "Nggak Mau"
  const handleRejectMove = () => {
    // Dapatkan ukuran layar, kurangi sedikit untuk margin
    // Mengurangi margin agar lebih pas di mobile
    const newTop = Math.floor(Math.random() * (window.innerHeight - 100)); // 150 -> 100
    const newLeft = Math.floor(Math.random() * (window.innerWidth - 150)); // 200 -> 150

    // Set posisi baru menjadi 'absolute' dan acak
    setNoButtonPosition({
      position: 'absolute',
      top: `${newTop}px`,
      left: `${newLeft}px`,
      transition: 'all 0.3s ease-out' // Transisi biar mulus pindahnya
    });
  };

  // Mendapatkan tanggal hari ini dalam format Indonesia
  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <main className="font-sans bg-gray-900 text-white min-h-screen overflow-hidden">
      {/* Tampilkan Cover jika belum dibuka */}
      {!isCoverOpen && (
        <InvitationCover
          invitee="Faatihah (Zafaxx)"
          sender="Yex" // Saya pakai nama dari kode asli Anda
          onOpen={handleOpenInvitation}
          // Gambar placeholder bertema game
          bgImageUrl="https://placehold.co/1080x1920/1a202c/e2e8f0?text=Ayo+Mabar!"
        />
      )}

      {/* Tampilkan konten utama jika sudah dibuka */}
      {isCoverOpen && (
        <div className="min-h-screen flex items-center justify-center text-center p-4 sm:p-8 relative"> {/* p-8 -> p-4 sm:p-8 */}

          {/* Tampilkan layar pilihan jika belum diterima */}
          {!isAccepted ? (
            <div className="relative w-full max-w-lg p-6 sm:p-8"> {/* p-8 -> p-6 sm:p-8 */}
              <span className="text-6xl sm:text-7xl block mb-6">🕹️</span> {/* text-7xl -> text-6xl sm:text-7xl */}
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-yellow-300 mb-6">
                Mau mabar tidak adiiikkk? 🥳
              </h1>
              <p className="text-2xl md:text-3xl font-sans mb-12">
                JANGAN DITOLAK YAAA!!!
              </p>

              {/* Container tombol sudah responsif dengan flex-col sm:flex-row */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6 h-32">
                {/* Tombol Mau */}
                <button
                  onClick={handleAccept}
                  className="bg-green-500 text-white font-bold py-3 px-8 sm:py-4 sm:px-10 rounded-lg text-xl sm:text-2xl shadow-lg transform transition-transform hover:scale-105 hover:bg-green-400 z-10 order-1" // py-4 px-10 text-2xl -> py-3 px-8 text-xl sm:py-4 sm:px-10 sm:text-2xl
                >
                  MAU BANGET! 👍
                </button>

                {/* Tombol Nggak Mau yang Ajaib */}
                <button
                  className="bg-red-600 text-white font-bold py-3 px-8 sm:py-4 sm:px-10 rounded-lg text-xl sm:text-2xl shadow-lg transform hover:scale-105 order-2" // py-4 px-10 text-2xl -> py-3 px-8 text-xl sm:py-4 sm:px-10 sm:text-2xl
                  style={noButtonPosition}
                  onMouseEnter={handleRejectMove} // Bergerak saat di-hover
                  onClick={handleRejectMove}      // Bergerak saat di-klik (untuk mobile)
                >
                  Nggak Mau 👎
                </button>
              </div>
            </div>

          ) : (

            // Tampilkan layar sukses jika sudah diterima
            <div className="bg-gray-800 p-6 sm:p-10 rounded-2xl shadow-2xl max-w-lg animate-pulse"> {/* p-10 -> p-6 sm:p-10 */}
              <span className="text-6xl sm:text-7xl block mb-6">🎉🚀🎮</span> {/* text-7xl -> text-6xl sm:text-7xl */}
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-green-400 mb-6">
                GASSSS KITA MAIN SAMBIL VOICE, JANGAN TIDUR!!!
              </h1>
              <p className="text-xl sm:text-2xl font-sans mb-4"> {/* text-2xl -> text-xl sm:text-2xl */}
                Siap-siap nanti malam:
              </p>
              <div className="text-2xl sm:text-3xl font-bold text-yellow-300 bg-gray-900 px-6 py-4 rounded-lg"> {/* text-3xl -> text-2xl sm:text-3xl */}
                <p>{today}</p>
                <p>Jam 21.00 WIB</p>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

