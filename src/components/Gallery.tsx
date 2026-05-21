import { useState, useEffect } from 'react';
import { dbAPI } from '../lib/db';
import { GalleryImage, EventCategory } from '../types';
import { Filter, Calendar, ZoomIn, X, Clock, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const [galleryItems, setGalleryItems] = useState<GalleryImage[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    // Read images from simulated database
    setGalleryItems(dbAPI.getGallery());
  }, []);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'academic', label: 'Academic & Labs' },
    { id: 'sports', label: 'Sports & Drills' },
    { id: 'campus', label: 'Campus Infrastructure' },
    { id: 'innovation', label: 'Innovations & ATL' }
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="space-y-16 pb-20 select-none">
      
      {/* 1. Header Banner */}
      <section className="relative bg-primary-navy text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsjmmwg5SLe6spVOTilurDWntUdICgVU6ObW5nGQgv-1v7Yi5o2t1KRnu5OwZ1BEo-s7s_3EiQDlKiT0jpcrK7YUORavYsL6U2HsNbxnzZcsbkkCWaAtcMmceQcBXEdLCjfi5LZdEHNa32T6e_-CwrusP_QTcGQ9z3t_JDKMC9K28p90TYJoUCEviikxr1csrrYhXnmYhN9aWHaxxa3wZc2Nk7IxBlmG_1pqAzjwgkqNu5Xa5jBeMpvYStkMOidWUwiVZadYU2YaA" 
            alt="Admissions Workspace" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/95 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-4">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-display block">
            MEDIA ARCHIVE & SHOWCASE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight">
            Our Digital Gallery
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            See the records of our campus events, lab innovation, academic achievements, and collaborative workshops in vivid colors.
          </p>
        </div>
      </section>

      {/* 2. Photo categorization filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary-navy dark:bg-amber-400 text-white dark:text-primary-navy shadow-md shadow-primary-navy/10'
                    : 'bg-white dark:bg-primary-navy/50 text-slate-gray dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Image Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedImage(item)}
                className="group bg-white dark:bg-primary-navy rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between h-[380px]"
              >
                
                {/* Image layout container */}
                <div className="relative h-64 overflow-hidden shrink-0">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white">
                      <Eye size={22} />
                    </div>
                  </div>
                </div>

                {/* Info area */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-amber-600 dark:text-amber-400 font-display">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-sm text-primary-navy dark:text-white font-display mt-1 truncate">
                      {item.title}
                    </h4>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-gray dark:text-gray-400 font-medium font-sans">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {item.date}
                    </span>
                    <span>Click to Zoom</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-primary-navy rounded-3xl border border-gray-100 dark:border-gray-800">
            <span className="material-symbols-outlined text-gray-300 text-[64px] block mb-2">image_not_supported</span>
            <p className="text-sm font-bold text-slate-gray dark:text-gray-300">No photos registered under this category scale.</p>
          </div>
        )}

      </section>

      {/* 3. High Fidelity Fullscreen Lightbox Overlay Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            {/* Close Button hit area */}
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors active:scale-90"
              title="Close Showcase"
            >
              <X size={24} />
            </button>

            {/* Modal dialogue card */}
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-primary-navy text-white rounded-[28px] max-w-4xl w-full overflow-hidden border border-white/10 flex flex-col md:flex-row shadow-2xl"
            >
              {/* Image zoom block */}
              <div className="w-full md:w-3/5 relative min-h-[280px] md:min-h-[460px] bg-black">
                <img 
                  src={selectedImage.imageUrl} 
                  alt={selectedImage.title} 
                  className="w-full h-full object-contain absolute inset-0"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Informational plate */}
              <div className="w-full md:w-2/5 p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3.5 py-1 bg-amber-400 text-primary-navy font-extrabold text-[10px] uppercase rounded-full font-display">
                      {selectedImage.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1 font-sans">
                      <Calendar size={12} /> {selectedImage.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white leading-tight">
                    {selectedImage.title}
                  </h3>
                  <div className="w-12 h-0.5 bg-amber-400 rounded-full" />
                  
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                    {selectedImage.description}
                  </p>
                </div>

                <div className="pt-8 border-t border-white/10 flex justify-between items-center text-[10px] text-gray-400 font-sans">
                  <span>© Don Bosco Media Archive</span>
                  <button 
                    onClick={() => setSelectedImage(null)}
                    className="text-amber-400 font-bold hover:underline"
                  >
                    Back to Gallery List
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
