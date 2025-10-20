import React from 'react'
import { motion } from 'framer-motion'

export default function Hero({ title, kicker, subtitle, keyword }){
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 pt-16 pb-10 md:pt-24 md:pb-20">
        <motion.p initial={{opacity:0, y:6}} animate={{opacity:1,y:0}} transition={{delay:.05}} className="text-brand-200">{kicker}</motion.p>
        <motion.h1 initial={{opacity:0, y:6}} animate={{opacity:1,y:0}} transition={{delay:.1}} className="text-4xl md:text-6xl font-extrabold tracking-tight mt-3">
          {title}
        </motion.h1>
        <motion.p initial={{opacity:0, y:6}} animate={{opacity:1,y:0}} transition={{delay:.15}} className="text-white/80 mt-4 max-w-2xl">
          {subtitle}
        </motion.p>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}} className="mt-8 flex items-center gap-3">
          <a href="#cta" className="px-6 py-3 rounded-2xl bg-brand-500 hover:bg-brand-400 text-white shadow-premium">Try the {keyword} free</a>
          <a href="/dashboard" className="px-6 py-3 rounded-2xl glass hover:shadow-premium">Go to dashboard</a>
        </motion.div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 pointer-events-none bg-hero-gradient"></div>
    </section>
  )
}
