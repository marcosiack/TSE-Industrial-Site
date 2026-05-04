import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { 
  Menu, X, Target, Zap, Shield, Users, Network, MonitorDot
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Sobre() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTimeline, setActiveTimeline] = useState<number | null>(null);

  // Parallax effect on hero scroll
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const timeline = [
    { year: "1990", title: "A Fundação", desc: "Nascimento da TSE em São Paulo, com foco inicial em montagens elétricas comerciais e industriais de pequeno porte." },
    { year: "1995", title: "Automação Industrial", desc: "Entrada forte no segmento de automação, desenvolvendo as primeiras malhas de controle complexas com CLPs nas indústrias químicas." },
    { year: "2003", title: "Setores Críticos", desc: "Expansão da expertise para os rigorosos setores farmacêutico e alimentício, implementando normas GMP e ISA-S88." },
    { year: "2010", title: "Indústria 4.0", desc: "Início da divisão de sistemas de manufatura (MES) e cálculo de OEE em tempo real integrados ao ERP." },
    { year: "2018", title: "Robótica Autônoma", desc: "Integração de AGVs, AMRs e robôs colaborativos ao portfólio, otimizando a logística de chão de fábrica." },
    { year: "2024", title: "Presença Nacional", desc: "Completamos 34 anos consolidando a TSE como parceira estratégica em plantas críticas de todo o Brasil." }
  ];

  const mvv = [
    { title: "Missão", icon: <Target className="w-8 h-8 text-[#018812]" />, desc: "Prover soluções de engenharia industrial com rigor técnico e comprometimento, elevando a produtividade e segurança das operações de nossos clientes." },
    { title: "Visão", icon: <Zap className="w-8 h-8 text-[#018812]" />, desc: "Ser a empresa de automação industrial mais confiável do Brasil, reconhecida pela excelência técnica e pela solidez das relações com clientes e parceiros." },
    { title: "Valores", icon: <Shield className="w-8 h-8 text-[#018812]" />, desc: "Ética no trato, comprometimento com prazo e resultado, excelência técnica em campo, e relações de longo prazo com nossos clientes." },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6F7] text-[#1A2B2D] font-sans selection:bg-[#018812] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#001E21] border-b border-[#336633]/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex-shrink-0 flex items-center cursor-pointer group">
              <img 
                src="https://tseengenharia.com.br/wp-content/uploads/2025/04/Logo-nova-branco.png" 
                alt="TSE Energia e Automação" 
                className="h-9 opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Início</Link>
              <Link href="/?scroll=solucoes" className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Soluções</Link>
              <Link href="/?scroll=setores" className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Setores</Link>
              <Link href="/?scroll=cases" className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Cases</Link>
              <span className="text-white font-bold text-sm tracking-wide border-b-2 border-[#018812] pb-1">Quem Somos</span>
              <Link href="/?scroll=contato">
                <Button 
                  className="bg-[#018812] hover:bg-[#006b0e] text-white rounded-none px-6 uppercase tracking-wider font-semibold text-xs h-10 border border-[#018812]"
                >
                  Fale com a TSE
                </Button>
              </Link>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#001E21] border-b border-[#336633]/30 px-4 pt-2 pb-6 overflow-hidden"
            >
              <div className="flex flex-col space-y-1">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold block">Início</Link>
                <div className="px-4 py-3 text-white uppercase tracking-wider text-xs font-bold bg-white/5 border-l-2 border-[#018812]">Quem Somos</div>
                <div className="pt-4 px-4">
                  <Link href="/?scroll=contato">
                    <Button 
                      className="w-full bg-[#018812] text-white rounded-none uppercase tracking-wider font-semibold text-xs h-12"
                    >
                      Fale com a TSE
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Quem Somos */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-20 bg-[#001E21]">
        <div className="absolute inset-0 bg-[#001E21] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#002e33] to-[#001E21]"></div>
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="inline-block border border-[#336633] px-4 py-1 text-[#018812] text-xs font-bold uppercase tracking-[0.3em]">
                Institucional
              </span>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-8 tracking-tight"
            >
              Três décadas construindo a indústria brasileira.
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto"
            >
              Fundada em 1990, a TSE Energia e Automação nasceu com uma missão clara: entregar soluções de engenharia industrial com rigor técnico, ética e comprometimento com os resultados do cliente.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#001E21] tracking-tight mb-6">Nossa História</h2>
            <div className="w-16 h-1 bg-[#018812] mx-auto"></div>
          </div>

          <div className="relative">
            {/* Linha central vertical */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 transform md:-translate-x-1/2"></div>
            
            <div className="space-y-12">
              {timeline.map((item, idx) => {
                const isEven = idx % 2 === 0;
                const isActive = activeTimeline === idx;
                
                return (
                  <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                    {/* Data (Esquerda no desktop, top no mobile) */}
                    <div className={`md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12'} mb-2 md:mb-0`}>
                      <span className="text-4xl font-heading font-black text-gray-200">{item.year}</span>
                    </div>

                    {/* Dot central */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-[#018812] rounded-full transform -translate-x-[5px] md:-translate-x-1.5 mt-3 md:mt-0 ring-4 ring-white"></div>

                    {/* Conteúdo (Direita no desktop, bottom no mobile) */}
                    <div className={`md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:order-2 md:pl-12' : 'md:pr-12 md:text-right'}`}>
                      <div 
                        className={`bg-[#F5F6F7] p-6 border-l-2 ${isActive ? 'border-[#018812] shadow-md' : 'border-transparent'} cursor-pointer hover:bg-gray-100 transition-all`}
                        onClick={() => setActiveTimeline(isActive ? null : idx)}
                      >
                        <h3 className="text-xl font-bold text-[#001E21] mb-2">{item.title}</h3>
                        <AnimatePresence>
                          {(isActive || idx === 0) && (
                            <motion.p 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="text-gray-600 text-sm leading-relaxed"
                            >
                              {item.desc}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MVV */}
      <section className="py-24 bg-[#F5F6F7] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mvv.map((item, idx) => (
              <div key={idx} className="bg-white p-10 border border-gray-200 hover:border-[#018812] transition-colors group">
                <div className="mb-6 bg-gray-50 w-16 h-16 flex items-center justify-center border border-gray-100 group-hover:bg-[#001E21] transition-colors">
                  <div className="group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-heading font-bold text-[#001E21] mb-4 uppercase tracking-wide">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe / Estrutura */}
      <section className="py-32 bg-[#001E21]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white tracking-tight mb-6">
              Engenheiros e especialistas dedicados à sua planta.
            </h2>
            <div className="w-16 h-1 bg-[#018812] mx-auto mb-6"></div>
            <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
              Nossa estrutura é pensada para garantir excelência técnica em todas as fases do projeto. Não terceirizamos o core business da engenharia.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Network />, num: "80+", title: "Engenharia de Automação", desc: "Especialistas em CLPs, SDCDs e SCADAs multimarca." },
              { icon: <Zap />, num: "120+", title: "Projetos Elétricos", desc: "Projetistas de força, controle e dimensionamento de painéis." },
              { icon: <MonitorDot />, num: "60+", title: "Software Industrial", desc: "Desenvolvedores focados em MES, PIMS e bancos de dados industriais." },
              { icon: <Users />, num: "400+", title: "Suporte e Campo", desc: "Técnicos de montagem, comissionamento e assistência 24/7." }
            ].map((area, idx) => (
              <div key={idx} className="bg-[#001416] p-8 border border-[#336633]/30 hover:border-[#018812] hover:-translate-y-2 transition-all duration-300">
                <div className="text-[#018812] mb-6">
                  {area.icon}
                </div>
                <div className="text-4xl font-mono font-bold text-white mb-2">{area.num}</div>
                <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4">{area.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed border-l-2 border-[#336633] pl-3">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-[#F5F6F7]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#001E21] mb-8 tracking-tight">
            Vamos conversar sobre o seu projeto?
          </h2>
          <Link href="/?scroll=contato">
            <Button 
              className="bg-[#018812] hover:bg-[#006b0e] text-white rounded-none px-10 py-8 h-auto uppercase tracking-widest text-sm font-bold transition-all shadow-[0_10px_30px_rgba(1,136,18,0.2)] hover:shadow-[0_15px_40px_rgba(1,136,18,0.4)]"
            >
              Fale com um Especialista
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001416] py-8 border-t border-[#336633]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
          <img 
            src="https://tseengenharia.com.br/wp-content/uploads/2025/04/Logo-nova-branco.png" 
            alt="TSE" 
            className="h-6 opacity-50 mb-4 md:mb-0 grayscale"
          />
          <p className="text-xs text-gray-500 font-mono tracking-tight mb-2 md:mb-0">
            Goiânia, GO | São Paulo, SP
          </p>
          <p className="text-xs text-gray-500 font-mono tracking-tight">
            © {new Date().getFullYear()} TSE Energia e Automação. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}