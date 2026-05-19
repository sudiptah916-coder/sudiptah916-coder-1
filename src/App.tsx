/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight, Play, Clock, Globe } from 'lucide-react';
import FadingVideo from './components/FadingVideo';
import BlurText from './components/BlurText';

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white font-body selection:bg-white/20">
      
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: '120%', height: '120%' }}
        />
        
        {/* Navbar */}
        <nav className="fixed top-4 left-0 w-full px-8 lg:px-16 z-50 flex items-center justify-between">
          <div className="liquid-glass w-12 h-12 rounded-full flex items-center justify-center font-heading italic text-xl">a</div>
          <div className="hidden md:flex liquid-glass rounded-full p-1.5 gap-1">
            {['Home', 'Voyages', 'Worlds', 'Innovation', 'Plan Launch'].map((item) => (
              <a key={item} href="#" className="px-3 py-2 text-sm font-medium text-white/90 rounded-pill hover:bg-white/10 transition-colors">
                {item}
              </a>
            ))}
            <button className="bg-white text-black px-4 py-2 rounded-pill text-sm font-medium flex items-center gap-1">
              Claim a Spot <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
          <div className="w-12 h-12" /> {/* Spacer */}
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center pt-24 px-4 text-center">
          <motion.div initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }} animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }} transition={{ delay: 0.4, ease: 'easeOut' }} className="liquid-glass rounded-full flex items-center p-1 pl-4 gap-3 mb-6">
            <span className="bg-white text-black px-3 py-1 rounded-pill text-xs font-semibold">New</span>
            <span className="text-sm text-white/90 pr-3">Maiden Crewed Voyage to Mars Arrives 2026</span>
          </motion.div>

          <BlurText text="Venture Past Our Sky Across the Universe" className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-2xl tracking-[-4px]" />
          
          <motion.p initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }} animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }} transition={{ delay: 0.8, ease: 'easeOut' }} className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight">
            Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
          </motion.p>
          
          <motion.div initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }} animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }} transition={{ delay: 1.1, ease: 'easeOut' }} className="flex items-center gap-6 mt-6">
            <button className="liquid-glass-strong rounded-pill px-5 py-2.5 text-sm font-medium flex items-center gap-2">
              Start Your Voyage <ArrowUpRight className="h-5 w-5" />
            </button>
            <a href="#" className="text-white flex items-center gap-2 font-medium">
              View Liftoff <Play className="h-4 w-4 fill-white" />
            </a>
          </motion.div>

          <motion.div initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }} animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }} transition={{ delay: 1.3, ease: 'easeOut' }} className="flex items-stretch gap-4 mt-8">
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
              <Clock className="w-7 h-7 mb-3" />
              <div className="text-4xl font-heading italic tracking-[-1px] leading-none">34.5 Min</div>
              <div className="text-xs text-white/80 mt-2">Average Videos Watch Time</div>
            </div>
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left">
              <Globe className="w-7 h-7 mb-3" />
              <div className="text-4xl font-heading italic tracking-[-1px] leading-none">2.8B+</div>
              <div className="text-xs text-white/80 mt-2">Users Across the Globe</div>
            </div>
          </motion.div>
        </div>

        {/* Partners */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} className="absolute bottom-8 left-0 w-full flex flex-col items-center gap-4 z-10">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium">Collaborating with top aerospace pioneers globally</div>
          <div className="flex gap-8 md:gap-16 font-heading italic text-2xl md:text-3xl tracking-tight text-white/70">
            {['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno'].map(p => <span key={p}>{p}</span>)}
          </div>
        </motion.div>
      </section>

      {/* Capabilities Section */}
      <section className="relative min-h-screen w-full p-8 md:p-16 lg:p-20 pt-24 pb-10 flex flex-col">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-10 flex flex-col h-full">
          <header className="mb-auto">
            <div className="text-sm text-white/80 mb-6">// Capabilities</div>
            <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
              Production<br/>evolved
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {capabilities.map((cap, i) => (
              <div key={i} className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col items-start">
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="liquid-glass p-2 rounded-[0.75rem]">{cap.icon}</div>
                  <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                    {cap.tags.map(tag => (
                      <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 whitespace-nowrap">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex-1" />
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] mt-6">{cap.title}</h3>
                <p className="mt-3 text-sm text-white/90 font-light leading-snug max-w-[32ch]">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const capabilities = [
  {
    title: 'AI Scenery',
    description: 'AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.',
    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z"/></svg>,
    tags: ['Natural Context', 'Photo Realism', 'Infinite Settings', 'Eco-Vibe']
  },
  {
    title: 'Batch Production',
    description: 'Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.',
    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z"/></svg>,
    tags: ['Scale Fast', 'Visual Consistency', 'Time Saver', 'Ready to Post']
  },
  {
    title: 'Smart Lighting',
    description: 'Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.',
    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z"/></svg>,
    tags: ['Ray Tracing', 'Physical Shadows', 'Studio Quality', 'Sunlight Sync']
  }
];
