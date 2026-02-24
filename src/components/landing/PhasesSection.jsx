import React from 'react';
import { motion } from 'framer-motion';
import { Search, Rocket, Settings, Trophy, Video, Headphones, FileText } from 'lucide-react';

const phases = [
  {
    num: '01',
    icon: Search,
    title: 'Estruturação',
    desc: 'Definindo a base para o sucesso. Diagnóstico completo e planejamento estratégico.',
    color: '#c9a84c',
  },
  {
    num: '02',
    icon: Rocket,
    title: 'Implementação',
    desc: 'Colocando em prática as estratégias desenvolvidas com acompanhamento contínuo.',
    color: '#c9a84c',
  },
  {
    num: '03',
    icon: Settings,
    title: 'Otimização',
    desc: 'Refinando processos para melhor eficiência e maximização de resultados.',
    color: '#c9a84c',
  },
  {
    num: '04',
    icon: Trophy,
    title: 'Consolidação',
    desc: 'Estabelecendo resultados duradouros e sólidos para operação autônoma.',
    color: '#c9a84c',
  },
];

const features = [
  { icon: Video, title: 'Encontros Semanais', desc: 'Sessões regulares para alinhamento estratégico e acompanhamento contínuo.' },
  { icon: Headphones, title: 'Suporte Tático', desc: 'Assistência pontual para resolver desafios específicos do dia a dia.' },
  { icon: FileText, title: 'Entregáveis Práticos', desc: 'Planilhas, documentos e informações estratégicas para o gerenciamento.' },
];

export default function PhasesSection() {
  return (
    <section className="relative py-24 md:py-32" style={{ background: '#0d1b2e' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase">Como Funciona</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            As 4 Fases do Projeto
          </h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Ao longo de 12 meses, estruturamos sua operação em etapas claras para resultados duradouros.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2" style={{ background: 'linear-gradient(180deg, transparent, #c9a84c30, #c9a84c30, transparent)' }} />
          
          <div className="space-y-12 md:space-y-0">
            {phases.map((phase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative md:flex items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} mb-12 md:mb-16`}
              >
                {/* Content */}
                <div className={`md:w-[calc(50%-40px)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'}`}>
                  <div className={`p-8 rounded-2xl border border-[#c9a84c]/10 bg-[#c9a84c]/[0.02] ${i % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'} max-w-md`}>
                    <div className={`flex items-center gap-4 mb-4 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#c9a84c15' }}>
                        <phase.icon className="w-5 h-5 text-[#c9a84c]" />
                      </div>
                      <span className="text-[#c9a84c] font-mono text-sm">{phase.num}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{phase.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{phase.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-[80px] justify-center relative z-10">
                  <div className="w-4 h-4 rounded-full border-2 border-[#c9a84c] bg-[#0d1b2e]" />
                </div>

                {/* Spacer */}
                <div className="hidden md:block md:w-[calc(50%-40px)]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
        >
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-4 p-6 rounded-xl border border-white/5 bg-white/[0.02]">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#c9a84c10' }}>
                <f.icon className="w-5 h-5 text-[#c9a84c]" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">{f.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}