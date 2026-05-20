'use client';

import { motion } from 'framer-motion';
import { MousePointer2, Image as ImageIcon, Wand2 } from 'lucide-react';

export function DemoVideo() {
  return (
    <div className="w-full h-full bg-[#0a0a1a] relative overflow-hidden flex items-center justify-center font-sans">
      {/* Editor UI Frame */}
      <div className="w-[80%] h-[70%] bg-[#1a1a2e] rounded-xl border border-white/10 shadow-2xl relative overflow-hidden flex">
        
        {/* Left Sidebar Mock */}
        <div className="w-16 h-full border-r border-white/10 flex flex-col items-center py-4 gap-4 bg-[#111122]">
          <div className="p-2 rounded-md bg-purple-500/20 text-purple-400">
            <MousePointer2 className="w-5 h-5" />
          </div>
          <div className="p-2 rounded-md text-gray-500">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div className="p-2 rounded-md text-gray-500">
            <Wand2 className="w-5 h-5" />
          </div>
        </div>

        {/* Canvas Area Mock */}
        <div className="flex-1 bg-[#0a0a1a] relative overflow-hidden flex items-center justify-center">
          {/* Main Image Subject (e.g. a car or person) */}
          <motion.div
            className="w-48 h-48 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg shadow-lg relative z-10 flex items-center justify-center text-white font-bold"
            animate={{
              x: [0, 0, 50, 50, 0],
              y: [0, 0, -20, -20, 0],
              scale: [1, 1, 1.05, 1.05, 1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Subject Layer
          </motion.div>

          {/* Background Layer (extracted) */}
          <motion.div
            className="w-64 h-64 border-2 border-dashed border-gray-600 rounded-lg absolute z-0 flex items-end justify-center pb-4 text-gray-500"
            animate={{
              opacity: [1, 1, 0.3, 0.3, 1],
              scale: [1, 1, 0.95, 0.95, 1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Background
          </motion.div>
        </div>

        {/* Right Panel Mock */}
        <div className="w-48 h-full border-l border-white/10 bg-[#111122] p-4">
          <div className="h-4 w-24 bg-white/10 rounded mb-6"></div>
          
          <motion.div 
            className="w-full h-12 rounded bg-purple-500/20 border border-purple-500/50 mb-2 flex items-center px-3"
            animate={{ backgroundColor: ["rgba(168, 85, 247, 0.1)", "rgba(168, 85, 247, 0.4)", "rgba(168, 85, 247, 0.4)", "rgba(168, 85, 247, 0.1)"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-3 h-3 rounded-full bg-purple-400 mr-2"></div>
            <div className="h-2 w-16 bg-white/20 rounded"></div>
          </motion.div>

          <div className="w-full h-12 rounded bg-white/5 border border-white/10 flex items-center px-3">
            <div className="w-3 h-3 rounded-full bg-gray-500 mr-2"></div>
            <div className="h-2 w-20 bg-white/10 rounded"></div>
          </div>
        </div>

      </div>

      {/* Animated Cursor */}
      <motion.div
        className="absolute z-50 pointer-events-none"
        animate={{
          x: [100, 300, 450, 480, 100],
          y: [300, 250, 180, 150, 300],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.5 3.21V20.8C5.5 21.43 6.24 21.76 6.71 21.34L11.44 17.15H17.5C18.05 17.15 18.5 16.7 18.5 16.15V15.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5.5 3.21L18.5 15.5" fill="black"/>
        </svg>
      </motion.div>
      
      {/* Fake Video Player Controls */}
      <div className="absolute bottom-4 left-4 right-4 h-10 bg-black/50 backdrop-blur-md rounded-full border border-white/10 flex items-center px-4 gap-4">
        <div className="w-3 h-3 rounded-full bg-white animate-pulse"></div>
        <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-purple-500"
            animate={{ width: ["0%", "100%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="text-xs text-white font-medium">0:08</div>
      </div>
    </div>
  );
}
