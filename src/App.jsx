import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Flame, Award, TrendingUp, Calendar, Target } from 'lucide-react';
import Toast from './components/Toast';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  // State untuk menyimpan daftar hafalan
  const [hafalans, setHafalans] = useState(() => {
    const saved = localStorage.getItem('hafalans');
    return saved ? JSON.parse(saved) : [
      { id: 1, surah: 'Al-Fatiha', ayat: '1-7', date: new Date().toISOString(), quality: 'lancar' },
      { id: 2, surah: 'Al-Baqarah', ayat: '1-50', date: new Date(Date.now() - 86400000).toISOString(), quality: 'lancar' },
      { id: 3, surah: 'Ali Imran', ayat: '1-30', date: new Date(Date.now() - 172800000).toISOString(), quality: 'harus diulang' },
    ];
  });

  const [input, setInput] = useState({ surah: '', ayat: '', quality: 'lancar' });

  // Simpan ke localStorage setiap ada perubahan
  useEffect(() => {
    localStorage.setItem('hafalans', JSON.stringify(hafalans));
  }, [hafalans]);

  // Hitung statistik
  const calculateStats = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayHafalans = hafalans.filter(item => {
      const itemDate = new Date(item.date);
      itemDate.setHours(0, 0, 0, 0);
      return itemDate.getTime() === today.getTime();
    });

    // Hitung streak
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    const hafalansByDate = {};
    hafalans.forEach(item => {
      const date = new Date(item.date);
      date.setHours(0, 0, 0, 0);
      const dateStr = date.toISOString().split('T')[0];
      hafalansByDate[dateStr] = true;
    });

    while (hafalansByDate[currentDate.toISOString().split('T')[0]]) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    }

    // Hitung kualitas hafalan
    const lancar = hafalans.filter(h => h.quality === 'lancar').length;
    const harusUlang = hafalans.filter(h => h.quality === 'harus diulang').length;

    return {
      total: hafalans.length,
      todayCount: todayHafalans.length,
      streak,
      lancar,
      harusUlang,
    };
  };

  const stats = calculateStats();

  const handleSave = () => {
    if (!input.surah) return;
    const newEntry = {
      id: Date.now(),
      surah: input.surah,
      ayat: input.ayat,
      quality: input.quality,
      date: new Date().toISOString(),
    };
    setHafalans([newEntry, ...hafalans]);
    setInput({ surah: '', ayat: '', quality: 'lancar' });
    setIsOpen(false);
    setToastMessage('✨ Hafalan berhasil disimpan!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const deleteItem = (id) => {
    setHafalans(hafalans.filter(item => item.id !== id));
    setToastMessage('🗑️ Hafalan dihapus');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  // Format tanggal
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const itemDate = new Date(date);
    itemDate.setHours(0, 0, 0, 0);
    
    if (itemDate.getTime() === today.getTime()) return 'Hari ini';
    if (itemDate.getTime() === today.getTime() - 86400000) return 'Kemarin';
    
    return date.toLocaleDateString('id-ID', { month: 'short', day: 'numeric' });
  };

  // Animasi container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 pb-20">
      <Toast message={toastMessage} isVisible={showToast} />

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 max-w-4xl mx-auto"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">📖 Hafalan Tracker</h1>
            <p className="text-purple-200 mt-2">
              {new Date().toLocaleDateString('id-ID', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <div className="text-right text-purple-300">
            <p className="text-sm font-semibold">Status</p>
            <p className="text-2xl font-bold">🔥 Aktif</p>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto">
        {/* Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {/* Total Hafalan */}
          <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-sm font-semibold opacity-90">Total Hafalan</p>
            <h3 className="text-4xl font-bold mt-2">{stats.total}</h3>
            <p className="text-xs opacity-75 mt-1">📚 Surah/Materi</p>
          </motion.div>

          {/* Hari Ini */}
          <motion.div variants={itemVariants} className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-sm font-semibold opacity-90">Hari Ini</p>
            <h3 className="text-4xl font-bold mt-2">{stats.todayCount}</h3>
            <p className="text-xs opacity-75 mt-1">✅ Selesai</p>
          </motion.div>

          {/* Streak */}
          <motion.div variants={itemVariants} className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold opacity-90">Streak</p>
                <h3 className="text-4xl font-bold mt-2">{stats.streak}</h3>
              </div>
              <Flame size={32} className="opacity-80" />
            </div>
            <p className="text-xs opacity-75 mt-1">🔥 Hari berturut-turut</p>
          </motion.div>

          {/* Lancar */}
          <motion.div variants={itemVariants} className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-sm font-semibold opacity-90">Lancar</p>
            <h3 className="text-4xl font-bold mt-2">{stats.lancar}</h3>
            <p className="text-xs opacity-75 mt-1">⭐ Mahir</p>
          </motion.div>
        </motion.div>

        {/* Progress Section */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 mb-8 shadow-xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="text-green-400" />
              Progress Minggu Ini
            </h2>
            <span className="text-purple-300 text-sm font-semibold">{Math.round((stats.lancar / Math.max(stats.total, 1)) * 100)}% lancar</span>
          </div>
          
          {/* Progress Bar */}
          <div className="bg-white/10 rounded-full h-4 overflow-hidden mb-4">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(stats.lancar / Math.max(stats.total, 1)) * 100}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
            />
          </div>

          {/* Stats Detail */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
              <p className="text-green-300 font-semibold">{stats.lancar}</p>
              <p className="text-white/60 text-sm">Lancar</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
              <p className="text-yellow-300 font-semibold">{stats.harusUlang}</p>
              <p className="text-white/60 text-sm">Perlu Ulang</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
              <p className="text-purple-300 font-semibold">{stats.total}</p>
              <p className="text-white/60 text-sm">Total</p>
            </div>
          </div>
        </motion.div>

        {/* Daftar Hafalan */}
        <motion.div variants={itemVariants} initial="hidden" animate="visible">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Award className="text-yellow-400" />
              Hafalan Terbaru
            </h2>
            <span className="bg-white/10 text-white/70 text-xs font-semibold px-3 py-1 rounded-full">
              {hafalans.length} entri
            </span>
          </div>

          <div className="space-y-3">
            <AnimatePresence>
              {hafalans.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <p className="text-white/40 text-lg">Belum ada hafalan. Mulai sekarang! 🎯</p>
                </motion.div>
              ) : (
                hafalans.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-gradient-to-r from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 p-5 rounded-2xl hover:border-white/30 hover:from-white/10 hover:to-white/5 transition-all group cursor-pointer"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                            {item.surah}
                          </h3>
                          {item.quality === 'lancar' ? (
                            <span className="px-2 py-1 bg-green-500/30 text-green-200 text-xs font-semibold rounded-full border border-green-400/30">
                              ✓ Lancar
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-yellow-500/30 text-yellow-200 text-xs font-semibold rounded-full border border-yellow-400/30">
                              ⚠ Perlu Diulang
                            </span>
                          )}
                        </div>
                        <p className="text-white/60 text-sm mb-2">Ayat: {item.ayat}</p>
                        <p className="text-white/40 text-xs flex items-center gap-1">
                          <Calendar size={14} />
                          {formatDate(item.date)}
                        </p>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => deleteItem(item.id)}
                        className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/40 text-red-300 transition-colors"
                      >
                        <X size={18} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Tips Section */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 rounded-2xl p-6"
        >
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            💡 Tips Hari Ini
          </h3>
          <p className="text-white/70 text-sm leading-relaxed">
            Jangan lupa untuk melakukan murojaah (pengulangan) hafalan yang sudah dihafal. Konsistensi adalah kunci kesuksesan. Pertahankan streak Anda! 🔥
          </p>
        </motion.div>
      </div>

      {/* FAB Button */}
      <motion.button 
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all"
      >
        <Plus size={28} strokeWidth={3} />
      </motion.button>

      {/* Modal Input */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 400 }}
              className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 to-slate-800 border-t border-white/10 rounded-t-3xl p-8 z-50 max-h-[90vh] overflow-y-auto"
            >
              <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-white">➕ Tambah Hafalan</h3>
                  <motion.button 
                    whileHover={{ rotate: 90 }}
                    onClick={() => setIsOpen(false)}
                    className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                <div className="space-y-5">
                  {/* Input Surah */}
                  <div>
                    <label className="block text-white/70 text-sm font-semibold mb-2">Nama Surah/Materi</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Al-Baqarah" 
                      value={input.surah}
                      onChange={(e) => setInput({...input, surah: e.target.value})}
                      className="w-full p-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all"
                    />
                  </div>

                  {/* Input Ayat */}
                  <div>
                    <label className="block text-white/70 text-sm font-semibold mb-2">Ayat/Range</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: 1-50 atau Hadits 1-10" 
                      value={input.ayat}
                      onChange={(e) => setInput({...input, ayat: e.target.value})}
                      className="w-full p-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all"
                    />
                  </div>

                  {/* Quality Select */}
                  <div>
                    <label className="block text-white/70 text-sm font-semibold mb-2">Kualitas Hafalan</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: 'lancar', label: '✓ Lancar', color: 'from-green-500 to-green-600' },
                        { value: 'harus diulang', label: '⚠ Perlu Diulang', color: 'from-yellow-500 to-yellow-600' },
                      ].map(option => (
                        <motion.button
                          key={option.value}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setInput({...input, quality: option.value})}
                          className={`p-4 rounded-xl font-semibold transition-all border ${
                            input.quality === option.value 
                              ? `bg-gradient-to-r ${option.color} text-white border-white/40 shadow-lg` 
                              : 'bg-white/5 text-white/60 border-white/10 hover:border-white/20'
                          }`}
                        >
                          {option.label}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Info Box */}
                  <div className="bg-blue-500/10 border border-blue-400/30 rounded-xl p-4 mt-6">
                    <p className="text-blue-200 text-sm">
                      <span className="font-semibold">💡 Tips:</span> Selalu tandai hafalan yang sudah lancar untuk tracking progress yang lebih baik!
                    </p>
                  </div>

                  {/* Save Button */}
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    disabled={!input.surah}
                    className="w-full mt-8 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-all"
                  >
                    Simpan Hafalan 🎯
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}