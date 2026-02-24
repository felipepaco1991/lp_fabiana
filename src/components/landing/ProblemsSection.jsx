import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, Users, Dice5, PiggyBank, Link2 } from 'lucide-react';

const problems = [
  {
    icon: TrendingDown,
    title: 'Sem Resultados Reais',
    desc: 'Empresas vendem bem, mas não conseguem transformar volume em lucro consistente.',
  },
  {
    icon: Users,
    title: 'Dependência de Pessoas',
    desc: 'A operação depende de indivíduos, não de processos estruturados e replicáveis.',
  },
  {
    icon: Dice5,
    title: 'Decisões no Improviso',
    desc: 'Sem dados e planejamento, cada decisão é um risco desnecessário.',
  },
  {
    icon: PiggyBank,
    title: 'Margens Baixas',
    desc: 'Prejuízos ocultos e precificação incorreta corroem a rentabilidade.',
  },
  {
    icon: Link2,
    title: 'Dependência Excessiva',
    desc: 'Excesso de dependência de operadoras e terceiros fragiliza o negócio.',
  },
];

export default function ProblemsSection() {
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
          <span className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase">O cenário atual</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            Oportunidade <span className="font-light">&</span> Riscos
          </h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            O turismo de grupos pode ser altamente lucrativo. Mas, sem estrutura, ele se transforma em risco. <strong className="text-gray-300">Crescimento sustentável vem de estruturar melhor.</strong>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-[#c9a84c]/20 hover:bg-[#c9a84c]/[0.03] transition-all duration-500 ${i >= 3 ? 'lg:col-span-1' : ''}`}
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-5 group-hover:bg-[#c9a84c]/10 transition-colors duration-500">
                <p.icon className="w-6 h-6 text-red-400 group-hover:text-[#c9a84c] transition-colors duration-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}