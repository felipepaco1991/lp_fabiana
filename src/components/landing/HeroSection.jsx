import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0f1f3a 50%, #0a1628 100%)' }}>
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />
        
        {/* Glowing orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, #c9a84c 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, #c9a84c 0%, transparent 70%)' }}
        />

        {/* Geometric lines */}
        <svg className="absolute top-0 right-0 w-1/2 h-full opacity-[0.04]" viewBox="0 0 600 800">
          <line x1="100" y1="0" x2="500" y2="800" stroke="#c9a84c" strokeWidth="1" />
          <line x1="200" y1="0" x2="600" y2="800" stroke="#c9a84c" strokeWidth="1" />
          <line x1="300" y1="0" x2="700" y2="800" stroke="#c9a84c" strokeWidth="0.5" />
          <circle cx="350" cy="400" r="150" stroke="#c9a84c" strokeWidth="0.5" fill="none" />
          <circle cx="350" cy="400" r="250" stroke="#c9a84c" strokeWidth="0.3" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/5 text-[#c9a84c] text-sm tracking-[0.2em] uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-[#c9a84c] animate-pulse" />
            Consultores Estratégicos
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white mb-4"
        >
          <span className="block text-4xl md:text-6xl lg:text-7xl font-light tracking-tight">Método</span>
          <span className="block text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mt-2" style={{ color: '#c9a84c' }}>
            G.E.S.T.O.R.®
          </span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-24 h-[2px] mx-auto my-8"
          style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-gray-300 mb-4 tracking-wide">
            Governança Estratégica em<br />
            <span className="text-white font-medium">Serviços de Turismo de Grupos</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mt-6">
            Consultoria estratégica anual que transforma sua operação de turismo de grupos com mais margem, segurança e previsibilidade.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
        >
          <a
            href="https://wa.me/5511982470461?text=Ol%C3%A1!%20Tenho%20interesse%20no%20M%C3%A9todo%20G.E.S.T.O.R.%20e%20gostaria%20de%20solicitar%20um%20diagn%C3%B3stico."
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 rounded-lg font-semibold text-[#0a1628] overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.3)]"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #e0c068)' }}
          >
            <span className="relative z-10">Solicitar Diagnóstico</span>
          </a>
          <a
            href="#metodo"
            className="px-8 py-4 rounded-lg font-semibold text-[#c9a84c] border border-[#c9a84c]/40 hover:bg-[#c9a84c]/10 transition-all duration-300"
          >
            Conhecer o Método
          </a>
        </motion.div>

        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[#c9a84c]/20">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e0fc8b5db63006c72b82e/e87fa6691_AdobeStock_550821201.jpg"
              alt="Grupo de turistas celebrando no topo da montanha"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 to-transparent" />
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-16"
        >
          {[
            { number: '+20', label: 'Anos de Experiência' },
            { number: '12', label: 'Meses de Projeto' },
            { number: '4', label: 'Fases Estruturadas' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl md:text-3xl font-bold" style={{ color: '#c9a84c' }}>{stat.number}</div>
              <div className="text-xs md:text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-6 h-6 text-[#c9a84c]/40" />
      </motion.div>
    </section>
  );
}