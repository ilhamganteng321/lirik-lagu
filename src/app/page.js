'use client';

import { useState, useEffect } from 'react';
import { Search, Music, Heart, User, Clock, ArrowLeft, Share, Download, Copy, Volume2 } from 'lucide-react';

export default function LirikLaguHomepage() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSong, setSelectedSong] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Format lirik dengan mengubah . menjadi baris baru
  const formatLyrics = (lyrics) => {
    return lyrics.replace(/\. /g, '.\n');
  };

  useEffect(() => {
    // Simulasi fetch API
    const fetchSongs = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/lirik');
        const data = await response.json();
        // Untuk demo, gunakan mock data
        setTimeout(() => {
          setSongs(data);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching songs:', error);
        // Fallback ke mock data jika error
        setSongs(mockApiData);
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const filteredSongs = songs.filter(song =>
    song.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (song) => {
    setSelectedSong(song);
    setShowModal(true);
    setCopied(false);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSong(null);
    setCopied(false);
  };

  const copyLyrics = async () => {
    if (selectedSong) {
      try {
        await navigator.clipboard.writeText(selectedSong.penuh);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy lyrics: ', err);
      }
    }
  };

  const shareSong = async () => {
    if (navigator.share && selectedSong) {
      try {
        await navigator.share({
          title: `${selectedSong.judul} - ${selectedSong.artis}`,
          text: `Lirik lagu "${selectedSong.judul}" oleh ${selectedSong.artis}`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback untuk browser yang tidak support Web Share API
      copyLyrics();
    }
  };

  const downloadLyrics = () => {
    if (selectedSong) {
      const element = document.createElement('a');
      const file = new Blob([`Lirik Lagu: ${selectedSong.judul}\nArtis: ${selectedSong.artis}\n\n${selectedSong.penuh}`], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `lirik-${selectedSong.judul.toLowerCase().replace(/\s+/g, '-')}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  const getEmotionColor = (emotion) => {
    switch (emotion.toLowerCase()) {
      case 'bahagia':
        return 'bg-yellow-100 text-yellow-800';
      case 'sedih':
        return 'bg-blue-100 text-blue-800';
      case 'cinta':
        return 'bg-pink-100 text-pink-800';
      case 'marah':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center">
        <div className="text-center text-white">
          <Music className="w-16 h-16 mx-auto mb-4 animate-spin" />
          <p className="text-xl">Memuat lirik lagu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Music className="w-8 h-8 text-white" />
              <h1 className="text-3xl font-bold text-white">LirikKu</h1>
            </div>
            <div className="flex items-center space-x-2 text-white/80">
              <Clock className="w-5 h-5" />
              <span>Koleksi {songs.length} Lagu</span>
            </div>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari judul lagu atau artis..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white/90 backdrop-blur-md rounded-full border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-800 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Songs Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer transform hover:scale-105"
              onClick={() => openModal(song)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white capitalize mb-2">
                    {song.judul}
                  </h3>
                  <div className="flex items-center text-white/80 mb-3">
                    <User className="w-4 h-4 mr-2" />
                    <span className="capitalize">{song.artis}</span>
                  </div>
                </div>
                <Heart className="w-6 h-6 text-white/60 hover:text-red-400 transition-colors" />
              </div>
              
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getEmotionColor(song.emosi)}`}>
                  {song.emosi}
                </span>
              </div>

              <div className="text-white/70 text-sm leading-relaxed">
                <p className="line-clamp-3">
                  {formatLyrics(song.penuh.substring(0, 150))}...
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-white/20">
                <button className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  Baca Selengkapnya →
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredSongs.length === 0 && (
          <div className="text-center py-12">
            <Music className="w-16 h-16 text-white/50 mx-auto mb-4" />
            <h3 className="text-xl text-white/80 mb-2">Tidak ada lagu ditemukan</h3>
            <p className="text-white/60">Coba kata kunci yang berbeda</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedSong && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50">
    <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col mx-2 sm:mx-auto">
      {/* Header Modal dengan Tombol Kembali */}
      <div className="sticky top-0 bg-white border-b p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
        <div className="flex items-center space-x-3 sm:space-x-4 w-full sm:w-auto">
          <button
            onClick={closeModal}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Kembali</span>
          </button>
          <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>
          <div className="flex-1 sm:flex-none">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 capitalize line-clamp-1">
              {selectedSong.judul}
            </h2>
            <p className="text-gray-600 capitalize text-sm sm:text-base">by {selectedSong.artis}</p>
          </div>
        </div>
        
        {/* Tombol Aksi */}
        <div className="flex items-center justify-end space-x-1 sm:space-x-2 w-full sm:w-auto">
          <button
            onClick={copyLyrics}
            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-black font-bold border border-gray-300"
            title="Salin lirik"
          >
            <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">{copied ? 'Tersalin!' : 'Salin'}</span>
            <span className="sm:hidden">{copied ? '✓' : 'Salin'}</span>
          </button>
          
          <button
            onClick={shareSong}
            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-black font-bold border border-gray-300"
            title="Bagikan"
          >
            <Share className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Bagikan</span>
          </button>
          
          <button
            onClick={downloadLyrics}
            className="flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-black font-bold border border-gray-300"
            title="Download lirik"
          >
            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Download</span>
          </button>
          
          <button
            onClick={closeModal}
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors ml-1 sm:ml-2 text-black font-bold border border-gray-300 text-sm sm:text-base"
          >
            ✕
          </button>
        </div>
      </div>
      
      {/* Content Modal */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6">
          {/* Info Lagu */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2 sm:gap-0">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <span className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getEmotionColor(selectedSong.emosi)}`}>
                Emosi: {selectedSong.emosi}
              </span>
              <div className="flex items-center space-x-1 text-gray-500">
                <Volume2 className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">Lirik tersedia</span>
              </div>
            </div>
            
            <div className="text-xs sm:text-sm text-gray-500">
              ID: {selectedSong.id}
            </div>
          </div>

          {/* Refrain Section */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">Bagian Refrain:</h3>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 sm:p-6 border-l-4 border-blue-400">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm sm:text-lg italic">
                {formatLyrics(selectedSong.refrain)}
              </p>
            </div>
          </div>

          {/* Full Lyrics Section */}
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 sm:mb-3 gap-1 sm:gap-0">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">Lirik Lengkap:</h3>
              <div className="text-xs sm:text-sm text-gray-500">
                {selectedSong.penuh.split(' ').length} kata
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 sm:p-6">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                {formatLyrics(selectedSong.penuh)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Modal */}
      <div className="sticky bottom-0 bg-gray-50 border-t p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0">
          <div className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
            © {new Date().getFullYear()} LirikKu - Koleksi Lirik Lagu Indonesia
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
}