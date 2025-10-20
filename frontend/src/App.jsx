import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import AiWriter from './pages/AiWriter.jsx'
import WritingTool from './pages/WritingTool.jsx'
import SeoContent from './pages/SeoContent.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import HeadTags from './seo/HeadTags.jsx'

const Page = ({ children }) => (
  <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .35 }} className="min-h-screen">
    {children}
  </motion.main>
)

export default function App() {
  return (
    <div className="min-h-screen bg-hero-gradient bg-slate-950">
      <HeadTags />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Page><Home/></Page>} />
          <Route path="/ai-writer" element={<Page><AiWriter/></Page>} />
          <Route path="/writing-tool" element={<Page><WritingTool/></Page>} />
          <Route path="/seo-content" element={<Page><SeoContent/></Page>} />
          <Route path="/dashboard" element={<Page><Dashboard/></Page>} />
          <Route path="/login" element={<Page><Login/></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
