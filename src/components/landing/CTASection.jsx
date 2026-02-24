import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section id="diagnostico" className="relative py-24 md:py-32 overflow-hidden" style={{ background: '#0a1628' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c20, transparent)' }} />
      
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full" style={{ background: 'radial-gradient(ellipse, #c9a84c08, transparent 60%)' }} />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Image showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[#c9a84c]/20 max-w-3xl mx-auto">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e0fc8b5db63006c72b82e/f089157b9_AdobeStock_204482737.jpg"
              alt="Grupo de turistas em destino turístico"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <span className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase">Próximo Passo</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 leading-tight">
            Convite para <br />
            <span style={{ color: '#c9a84c' }}>Diagnóstico</span>
          </h2>
          <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-xl mx-auto">
            Se sua agência já trabalha com turismo de grupos e precisa de estrutura estratégica, solicite um diagnóstico.
          </p>
          <p className="text-gray-300 mt-4 text-base font-medium">
            Trabalhamos com um número limitado de agências por ano. Não perca esta oportunidade.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="https://wa.me/5511982470461?text=Ol%C3%A1!%20Tenho%20interesse%20no%20M%C3%A9todo%20G.E.S.T.O.R.%20e%20gostaria%20de%20solicitar%20um%20diagn%C3%B3stico."
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-xl font-bold text-lg text-[#0a1628] transition-all duration-300 hover:shadow-[0_0_60px_rgba(201,168,76,0.3)] hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #e0c068)' }}
          >
            Solicitar Diagnóstico
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}