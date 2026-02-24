import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calculator, ClipboardList, ShieldCheck } from 'lucide-react';

const pillars = [
  {
    num: '01',
    icon: Briefcase,
    title: 'Modelo Assertivo de Negócios',
    desc: 'Estruturação do modelo de negócio específico para turismo de grupos.',
  },
  {
    num: '02',
    icon: Calculator,
    title: 'Precificação Correta',
    desc: 'Metodologia precisa para garantir margens saudáveis em cada grupo.',
  },
  {
    num: '03',
    icon: ClipboardList,
    title: 'Planejamento e Operação',
    desc: 'Processos assertivos que não dependem de improviso ou pessoas.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Gestão de Riscos',
    desc: 'Controle financeiro e experiência do cliente com previsibilidade.',
  },
];

export default function MethodSection() {
  return (
    <section id="metodo" className="relative py-24 md:py-32 bg-gradient-to-br from-gray-50 to-white">
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c40, transparent)' }} />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase font-semibold">A Solução</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-4">
            Método <span style={{ color: '#c9a84c' }}>G.E.S.T.O.R.®</span>
          </h2>
          <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
            Um projeto de consultoria estratégica anual que organiza o turismo de grupos a partir de governança, gestão e tomada de decisão estruturada.
          </p>
          <p className="text-gray-700 mt-4 font-medium text-base italic">
            Não é mentoria. Não é execução. É estrutura para crescer com segurança.
          </p>
        </motion.div>

        {/* Featured image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[#c9a84c]/20 max-w-4xl mx-auto">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e0fc8b5db63006c72b82e/266d45aa6_AdobeStock_274407399.jpg"
              alt="Grupo de turistas explorando natureza"
              className="w-full h-[350px] md:h-[450px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/70 to-transparent" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl border border-[#c9a84c]/20 bg-white hover:border-[#c9a84c]/40 hover:shadow-lg transition-all duration-500">
                {/* Number background */}
                <div className="absolute top-4 right-6 text-6xl font-black text-[#c9a84c]/[0.08] select-none">
                  {p.num}
                </div>
                
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #c9a84c30, #c9a84c15)' }}>
                    <p.icon className="w-7 h-7 text-[#c9a84c]" />
                  </div>
                  <div>
                    <span className="text-[#c9a84c]/70 text-xs font-mono tracking-widest font-semibold">{p.num}</span>
                    <h3 className="text-xl font-semibold text-gray-900 mt-1 mb-3">{p.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}