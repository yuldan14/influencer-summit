// components/loading.tsx
'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-center mb-8"
      >
        <Image
          src="/influencer.png"
          alt="Influencer Logo"
          width={180}
          height={180}
          priority
          unoptimized
          className='w-50 h-auto md:w-90'
        />
      </motion.div>

      {/* <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full bg-blue-500"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: 'linear' }}
        />
      </div> */}

      <div className="flex space-x-2">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            className="w-3 h-3 bg-blue-500 rounded-full"
            animate={{
              opacity: [0.2, 1, 0.2],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: dot * 0.2,
            }}
          />
        ))}
      </div>
    </div>
  )
}
