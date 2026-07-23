import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b121e] text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Coluna 1: Contato */}
          <div>
            <h3 className="text-[#dec383] font-bold text-xl mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#dec383]" />
                <span>+55 21 98231-4473</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#dec383]" />
                <span className="break-all">
                  classicexecutivetransfer@gmail.com
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-[#dec383]" />
                <span>Rio de Janeiro, RJ - Brasil</span>
              </li>
            </ul>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div>
            <h3 className="text-[#dec383] font-bold text-xl mb-6">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Horário e Logo */}
          <div>
            <h3 className="text-[#dec383] font-bold text-xl mb-6">Horário</h3>
            <div className="mb-8">
              <p className="font-semibold text-white">Atendimento 24h</p>
              <p className="text-sm text-gray-400">Todos os dias</p>
            </div>

            {/* Placeholder para o Logo Circular */}
            <div className="w-16 h-16 rounded-full border-2 border-[#2e6b73] flex items-center justify-center bg-[#1a2b3c]">
              {/* Insira sua tag <img> aqui */}
              <div className="w-8 h-8 bg-[#dec383] rounded-sm rotate-45 flex items-center justify-center">
                <div className="w-full h-full border-t-2 border-l-2 border-[#0b121e]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Linha de Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>
            {currentYear} Classic Executive Transfer. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
