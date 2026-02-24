import React from 'react';
import { Globe, Mail, Phone } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="relative py-16 border-t border-white/5" style={{ background: '#080f1e' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Método <span style={{ color: '#c9a84c' }}>G.E.S.T.O.R.®</span>
            </h3>
            <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
              Governança Estratégica em Serviços de Turismo de Grupos. Consultoria estratégica para empresas que querem crescer com método.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <a href="https://metodogestor.com.br/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-[#c9a84c] transition-colors text-sm">
                <Globe className="w-4 h-4" />
                metodogestor.com.br
              </a>
              <a href="mailto:mentoria.fabianalima@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-[#c9a84c] transition-colors text-sm">
                <Mail className="w-4 h-4" />
                mentoria.fabianalima@gmail.com
              </a>
              <a href="tel:+5511982470461" className="flex items-center gap-3 text-gray-400 hover:text-[#c9a84c] transition-colors text-sm">
                <Phone className="w-4 h-4" />
                (11) 98247-0461
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Método G.E.S.T.O.R.® — Consultores Estratégicos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}