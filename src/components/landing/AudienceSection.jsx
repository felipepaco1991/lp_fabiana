import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Flame, Shield, BarChart3, Cog, CheckCircle } from 'lucide-react';

const audiences = [
  { icon: Building2, title: 'Empresas de Turismo', desc: 'Já operam ou estão iniciando no turismo de grupos e precisam de estrutura.' },
  { icon: Flame, title: 'Profissionais Ambiciosos', desc: 'Querem criar marca própria e se destacar no mercado de turismo.' },
  { icon: Shield, title: 'Busca por Segurança', desc: 'Buscam segurança financeira e previsibilidade no setor.' },
  { icon: BarChart3, title: 'Gestão Profissional', desc: 'Valorizam práticas profissionais, processos e dados para decisões.' },
  { icon: Cog, title: 'Operação Assertiva', desc: 'Querem garantir que seus processos são eficientes e replicáveis.' },
  { icon: CheckCircle, title: 'Zero Riscos', desc: 'Preferem trabalhar com planejamento ao invés de improviso.' },
];

export default function AudienceSection() {
  return (
    <section className="relative py-24 md:py-32" style={{ background: '#0d1b2e' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase">Público-Alvo</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            Para quem é o Método <span style={{ color: '#c9a84c' }}>G.E.S.T.O.R.®</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#c9a84c]/20">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e0fc8b5db63006c72b82e/d330e9a2e_AdobeStock_279326592.jpg"
                alt="Grupo de turistas em viagem"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2e]/60 to-transparent" />
            </div>
          </motion.div>

          {/* Text highlight */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              Transforme sua operação de turismo de grupos em um negócio <span style={{ color: '#c9a84c' }}>previsível e lucrativo</span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Com processos estruturados, precificação correta e gestão de riscos, sua empresa cresce com segurança e autonomia.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#c9a84c]/20 hover:bg-[#c9a84c]/[0.03] transition-all duration-500"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: '#c9a84c10' }}>
                <a.icon className="w-5 h-5 text-[#c9a84c]" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{a.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}