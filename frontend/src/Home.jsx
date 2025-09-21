import { motion } from 'framer-motion'

export default function Home(){
  return (
    <div className="text-center mt-12">
      <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="text-4xl font-bold text-purple-400 mb-10">
        Ingyenes Játékszerver Hosting
      </motion.h2>
      <div className="flex justify-center gap-8 flex-wrap">
        <motion.div whileHover={{ scale: 1.05, rotateY: 5 }} className="w-72 bg-black/40 rounded-2xl p-6 shadow-lg">
          <h3 className="text-2xl font-semibold text-green-400 mb-4">FiveM Szerver</h3>
          <p className="text-gray-300 mb-2">✅ 2 GB RAM</p>
          <p className="text-gray-300 mb-2">💾 5 GB Tárhely</p>
          <p className="text-gray-300 mb-2">👥 35 férőhely</p>
          <p className="text-green-500 font-bold">Státusz: Aktív</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.05, rotateY: -5 }} className="w-72 bg-black/40 rounded-2xl p-6 shadow-lg">
          <h3 className="text-2xl font-semibold text-yellow-400 mb-4">Minecraft Szerver</h3>
          <p className="text-gray-300 mb-2">✅ 2 GB RAM</p>
          <p className="text-gray-300 mb-2">💾 5 GB Tárhely</p>
          <p className="text-gray-300 mb-2">👥 20 férőhely</p>
          <p className="text-green-500 font-bold">Státusz: Aktív</p>
        </motion.div>
      </div>
    </div>
  )
}
