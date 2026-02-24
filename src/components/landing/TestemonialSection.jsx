import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function TestimonialSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-white to-gray-50">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c30, transparent)' }} />
      
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.05]" style={{ background: 'radial-gradient(circle, #c9a84c, transparent 70%)' }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase font-semibold">Nosso Diferencial</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-4">
            Credibilidade & Experiência
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative p-8 md:p-12 rounded-3xl border border-[#c9a84c]/25 bg-white shadow-xl">
            <Quote className="w-12 h-12 text-[#c9a84c]/30 mb-6" />
            
            <div className="space-y-5 text-gray-600 text-base md:text-lg leading-relaxed">
              <p>
                Nós trabalhamos com empresas que já vendem turismo de grupos ou estão iniciando, mas sentem que a operação depende demais de pessoas, de operadoras, improviso e até mesmo de sua experiência individual.
              </p>
              <p>
                O problema é que, sem processo, o grupo deixa de ser um ativo e vira um risco — mesmo quando vende bem. <strong className="text-gray-900">O Método G.E.S.T.O.R.® nasceu exatamente para resolver isso.</strong>
              </p>
              <p>
                O objetivo não é criar dependência, mas autonomia. Ao final do projeto, a agência opera turismo de grupos com mais margem, segurança e previsibilidade.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-[#c9a84c] text-lg italic font-medium mb-6">
                "O Método G.E.S.T.O.R.® é para quem entende que crescer exige método."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold" style={{ background: 'linear-gradient(135deg, #c9a84c, #e0c068)' }}>
                  <span className="text-[#0a1628]">FL</span>
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-lg">Fabiana Lima</p>
                  <p className="text-gray-600 text-sm">Fundadora — Método G.E.S.T.O.R.® | Consultores Estratégicos</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}