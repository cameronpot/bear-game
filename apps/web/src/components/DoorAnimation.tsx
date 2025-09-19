'use client'

import { motion } from 'framer-motion'

export function DoorAnimation() {
  return (
    <motion.div 
      className="max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <div className="relative bg-forest-800/50 backdrop-blur-sm rounded-lg p-8 border border-amber-500/20">
        <h3 className="text-xl font-bold text-amber-300 mb-6 text-center">
          Speakeasy Entrance
        </h3>
        
        {/* Door Animation */}
        <div className="relative h-64 flex justify-center items-center">
          <div className="relative w-32 h-48 bg-gradient-to-b from-amber-800 to-amber-900 rounded-t-lg border-4 border-amber-600">
            {/* Door Frame */}
            <div className="absolute inset-2 bg-forest-900 rounded-sm">
              {/* Door Panels */}
              <div className="absolute top-2 left-2 right-2 h-16 bg-amber-800 rounded-sm"></div>
              <div className="absolute bottom-2 left-2 right-2 h-16 bg-amber-800 rounded-sm"></div>
              
              {/* Door Handle */}
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-amber-400 rounded-full"></div>
            </div>
            
            {/* Chains (locked state) */}
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-4xl">⛓️</div>
            </motion.div>
          </div>
          
          {/* Lanterns */}
          <div className="absolute left-8 top-8">
            <motion.div
              animate={{ 
                opacity: [0.7, 1, 0.7],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-2xl"
            >
              🏮
            </motion.div>
          </div>
          
          <div className="absolute right-8 top-8">
            <motion.div
              animate={{ 
                opacity: [1, 0.7, 1],
                scale: [1.1, 1, 1.1]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="text-2xl"
            >
              🏮
            </motion.div>
          </div>
        </div>
        
        <div className="text-center text-amber-200 text-sm mt-4">
          🔒 Locked until community reaches 100,000 points
        </div>
        
        <motion.div 
          className="text-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="text-amber-300 font-semibold mb-2">
            Help unlock exclusive rewards for everyone!
          </div>
          <div className="text-amber-200 text-sm">
            Every game session contributes to the community progress
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
