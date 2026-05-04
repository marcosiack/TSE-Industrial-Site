import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link, useLocation } from "wouter";
import { 
  Menu, X, Cpu, LayoutGrid, Cable, Ruler, BarChart3, 
  FlaskConical, Bot, Headset, ChevronRight,
  ChevronDown, X as XIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// Images
import heroImg from "../assets/hero-real.jpg";
import sectorFoodImg from "../assets/sectorFood-real.jpg";
import sectorPharmaImg from "../assets/sectorPharma-real.jpg";
import sectorCosmeticsImg from "../assets/sectorCosmetics-real.jpg";
import sectorAgroImg from "../assets/sectorAgro-real.jpg";
import sectorIndustryImg from "../assets/sectorIndustry-real.jpg";
import caseCargillImg from "../assets/caseCargill-real.jpg";
import caseNestleImg from "../assets/caseNestle-real.jpg";
import caseBiolabImg from "../assets/caseBiolab-real.jpg";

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

const AnimatedCounter = ({ value, label }: { value: number, label: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing out function
        const easeOutQuad = progress * (2 - progress);
        
        setCount(Math.floor(easeOutQuad * end));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center px-4 flex flex-col items-center justify-center">
      <div className="text-5xl md:text-6xl font-heading font-bold text-white mb-2 tracking-tighter">
        {count}{value > 30 ? '+' : ''}
      </div>
      <div className="text-[#018812] font-medium text-xs md:text-sm uppercase tracking-widest">{label}</div>
    </div>
  );
};

export default function Home() {
  const [location, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const [activeSolution, setActiveSolution] = useState(0);
  const [activeSector, setActiveSector] = useState("Todos");
  const [expandedCase, setExpandedCase] = useState<number | null>(0);
  const [modalCase, setModalCase] = useState<any | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const scrollId = params.get("scroll");
    if (scrollId) {
      setTimeout(() => {
        const element = document.getElementById(scrollId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }
  }, [location]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensagem enviada com sucesso",
        description: "Um de nossos engenheiros entrará em contato em breve.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const solutions = [
    { id: 0, icon: <Cpu className="h-10 w-10" />, title: "Automação Industrial", desc: "Controle de processos contínuos e discretos com precisão absoluta.", fullDesc: "Projetamos arquiteturas de controle abertas e escaláveis, utilizando CLPs e SDCDs de ponta. Nossa engenharia garante que cada malha de controle responda com a precisão exigida por processos críticos.", benefits: ["Redução de variabilidade do processo", "Maior disponibilidade da planta", "Rastreabilidade completa"], tag: "Controle de Processo" },
    { id: 1, icon: <LayoutGrid className="h-10 w-10" />, title: "Painéis Elétricos", desc: "Projeto e montagem de painéis de força, controle e automação com certificação.", fullDesc: "Centro de montagem próprio com rigorosos testes de qualidade (TAF/TAI). Montamos CCMs, painéis de automação, remotas e quadros de distribuição em conformidade com as normas NBR IEC.", benefits: ["Certificação NBR IEC 61439", "Testes de isolação e funcionalidade", "Documentação AS-BUILT precisa"], tag: "Infraestrutura" },
    { id: 2, icon: <Cable className="h-10 w-10" />, title: "Montagem Elétrica", desc: "Infraestrutura industrial completa e comissionamento de campo.", fullDesc: "Equipes de campo altamente treinadas para execução de infraestrutura, lançamento de cabos, testes de malha e start-up. Atuamos em paradas programadas com planejamento minucioso para minimizar o tempo de máquina parada.", benefits: ["Gestão de segurança SMS rigorosa", "Equipes certificadas (NR-10, etc)", "Comissionamento estruturado"], tag: "Campo" },
    { id: 3, icon: <Ruler className="h-10 w-10" />, title: "Projetos de Engenharia", desc: "Concepção básica e detalhada para sistemas elétricos e de controle.", fullDesc: "Da viabilidade ao detalhamento executivo, desenvolvemos diagramas unifilares, trifilares, matrizes de causa e efeito, e memoriais descritivos que balizam o sucesso da implementação.", benefits: ["Engenharia conceitual e detalhada", "Especificação de instrumentação", "Estudos de seletividade e curto-circuito"], tag: "Consultoria" },
    { id: 4, icon: <BarChart3 className="h-10 w-10" />, title: "MES & OEE", desc: "Inteligência de manufatura para visibilidade e eficiência em tempo real.", fullDesc: "Conectamos o chão de fábrica ao ERP corporativo. Implementamos sistemas MES para controle de ordens de produção, apontamento automático, gestão de qualidade e cálculo de OEE em tempo real.", benefits: ["Integração nativa IT/OT", "Eliminação de apontamentos manuais", "Visibilidade global de perdas"], tag: "Indústria 4.0" },
    { id: 5, icon: <FlaskConical className="h-10 w-10" />, title: "CIP & Bateladas", desc: "Sistemas complexos de preparo e higienização seguindo normas S88/S95.", fullDesc: "Especialistas em processos que exigem alta repetibilidade e sanitização. Desenvolvemos lógicas de batelada (ISA-S88) modulares e sistemas de Cleaning In Place (CIP) validados e seguros.", benefits: ["Aderência às normas ISA-S88", "Otimização de tempo e recursos do CIP", "Validação e conformidade (21 CFR Part 11)"], tag: "Processo" },
    { id: 6, icon: <Bot className="h-10 w-10" />, title: "Robôs Autônomos", desc: "Integração de robótica avançada para logística interna e produção.", fullDesc: "Aplicações de robótica industrial para paletização, manipulação e sistemas AGV/AMR para logística intralogística, eliminando gargalos e aumentando a segurança nas operações de movimentação de carga.", benefits: ["Sistemas AGV e AMR", "Células robotizadas seguras", "Ganhos expressivos de produtividade"], tag: "Robótica" },
    { id: 7, icon: <Headset className="h-10 w-10" />, title: "Assistência Técnica", desc: "Suporte especializado 24/7 para minimizar paradas não programadas.", fullDesc: "Contratos de manutenção preventiva e corretiva com SLAs agressivos. Contamos com plantão técnico 24/7 e acesso remoto seguro para diagnósticos instantâneos e intervenções rápidas.", benefits: ["SLA de atendimento garantido", "Acesso remoto VPN industrial", "Manutenção preventiva inteligente"], tag: "Serviços" }
  ];

  const sectors = [
    { title: "Alimentos & Bebidas", img: sectorFoodImg, desc: "Ambev · Arcor · Bauducco · Bonduelle · Bunge · Cargill · Heineken · Heinz · Lesaffre · Mondelez · Nestlé · Rousselot · Unilever · Café Iguaçu · Natural One · Savoy · Dafruta Britvic" },
    { title: "Farmacêutico", img: sectorPharmaImg, desc: "Biolab · Biolab Pet Nutrition · Brainfarma · Eurofarma · Fresenius · Hypera Pharma · Johnson & Johnson · Unither Farma · Pro Vida · Rich" },
    { title: "Cosméticos & Higiene", img: sectorCosmeticsImg, desc: "L'Oreal · P&G · Unilever · Cosmed · Carta Fabril" },
    { title: "Agroindústria", img: sectorAgroImg, desc: "ADM · Bunge · Cargill · Caramuru Alimentos · CJ Selecta · Corteva · FMC · FS Bioenergia · Ingredion · Kerry · Louis Dreyfus · Syngenta · Boa Safra Sementes · Terranuts" },
    { title: "Indústria Geral", img: sectorIndustryImg, desc: "Air Liquide · Anglo American · Ball Can · Eaton · JBS · Lundin Mining · Novelis · Royal Canin · Saint-Gobain · Volvo · West Pharmaceutical · Grupo Moura · Ontex · Serra Verde Mineração" }
  ];

  const cases = [
    {
      id: 0,
      img: caseCargillImg,
      client: "Cargill",
      previewDesc: "Modernização do sistema de controle de processo na unidade de processamento de grãos.",
      fullDesc: "Projeto completo de migração do sistema de controle legado para uma nova plataforma SDCD de alta disponibilidade. A TSE foi responsável pela engenharia detalhada, substituição a quente (hot cut-over) em paradas programadas curtas, e integração da nova malha com os painéis de força existentes.",
      tags: ["Automação", "Integração", "Hot Cut-over"],
      solutions: ["Engenharia Detalhada", "SDCD / DCS", "Redes Industriais", "Comissionamento"],
      impact: "Redução de 15% nas paradas não programadas e melhoria substancial na estabilidade da malha de controle principal."
    },
    {
      id: 1,
      img: caseNestleImg,
      client: "Nestlé",
      previewDesc: "Implementação de sistema MES e controle de bateladas (S88) para linha de chocolates.",
      fullDesc: "Desenvolvimento e integração de um sistema de inteligência de manufatura (MES) rodando sob normas ISA-S88. O projeto conectou as receitas do ERP corporativo diretamente ao chão de fábrica, automatizando dosagens e fornecendo rastreabilidade lote a lote, desde a matéria-prima até a embalagem.",
      tags: ["MES", "ISA-S88", "Indústria 4.0"],
      solutions: ["Arquitetura de Software", "Sistema Batelada (Batch)", "Integração ERP", "Painéis de Controle"],
      impact: "Eliminação de erros de dosagem por apontamento manual, aumento do OEE global da linha em 8% e rastreabilidade total."
    },
    {
      id: 2,
      img: caseBiolabImg,
      client: "Biolab Farmacêutica",
      previewDesc: "Automação de processo CIP e adequação às normas GMP para nova planta fabril.",
      fullDesc: "Engenharia e execução da automação dos sistemas utilidades limpas (PW, WFI) e rotinas de Cleaning In Place (CIP) para as novas instalações. O projeto exigiu documentação estrita para validação (DQ, IQ, OQ, PQ) e uso de instrumentação sanitária conectada via rede de campo redundante.",
      tags: ["Sistemas CIP", "GMP", "Validação"],
      solutions: ["Lógicas de Higienização (CIP/SIP)", "Documentação de Validação", "Painéis Inox Sanitários", "Instrumentação Analítica"],
      impact: "Conformidade imediata em auditorias regulatórias (ANVISA) e redução do tempo de ciclo de limpeza entre lotes."
    },
    {
      id: 3,
      img: sectorFoodImg,
      client: "Heineken Brasil",
      previewDesc: "Projeto de modernização e integração de sistemas de controle nas linhas de envase.",
      fullDesc: "A TSE entregou a engenharia elétrica e de automação para as linhas de alta velocidade, com implementação de sistemas de visão e controle de qualidade em processo.",
      tags: ["Envase", "Controle de Qualidade", "Alta Velocidade"],
      solutions: ["Engenharia Elétrica", "Automação de Linha", "Sistemas de Visão", "Comissionamento"],
      impact: "Aumento da disponibilidade das linhas de envase com redução de paradas por falha elétrica e de controle."
    },
    {
      id: 4,
      img: sectorAgroImg,
      client: "Bunge Alimentos",
      previewDesc: "Automação e infraestrutura elétrica para unidade de processamento de óleos vegetais.",
      fullDesc: "A TSE foi responsável pela modernização do sistema de controle distribuído e integração com sistemas corporativos.",
      tags: ["Processamento", "SDCD", "Integração"],
      solutions: ["SDCD", "Redes Industriais", "Painéis de Força", "Integração MES/ERP"],
      impact: "Melhoria da estabilidade operacional e redução de consumo de energia na unidade processadora."
    }
  ];

  const filteredSectors = activeSector === "Todos" ? sectors : sectors.filter(s => s.title === activeSector);

  // Parallax effect on hero scroll
  useEffect(() => {
    const handleScroll = () => {
      const heroImg = document.getElementById('hero-img');
      if (heroImg) {
        const scrollPosition = window.scrollY;
        heroImg.style.transform = `translateY(${scrollPosition * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
              <button onClick={() => scrollTo('inicio')} className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Início</button>
              <button onClick={() => scrollTo('solucoes')} className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Soluções</button>
              <button onClick={() => scrollTo('setores')} className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Setores</button>
              <button onClick={() => scrollTo('clientes')} className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Clientes</button>
              <button onClick={() => scrollTo('cases')} className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Cases</button>
              <button onClick={() => scrollTo('parceiros')} className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Parceiros</button>
              <Link href="/quem-somos" className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Quem Somos</Link>
              <Button 
                onClick={() => scrollTo('contato')} 
                className="bg-[#018812] hover:bg-[#006b0e] text-white rounded-none px-6 uppercase tracking-wider font-semibold text-xs h-10 border border-[#018812]"
              >
                Fale com a TSE
              </Button>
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
                <button onClick={() => scrollTo('inicio')} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold">Início</button>
                <button onClick={() => scrollTo('solucoes')} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold">Soluções</button>
                <button onClick={() => scrollTo('setores')} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold">Setores</button>
                <button onClick={() => scrollTo('clientes')} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold">Clientes</button>
                <button onClick={() => scrollTo('cases')} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold">Cases</button>
                <button onClick={() => scrollTo('parceiros')} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold">Parceiros</button>
                <Link href="/quem-somos" onClick={() => setIsMobileMenuOpen(false)} className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 uppercase tracking-wider text-xs font-semibold block">Quem Somos</Link>
                <div className="pt-4 px-4">
                  <Button 
                    onClick={() => scrollTo('contato')} 
                    className="w-full bg-[#018812] text-white rounded-none uppercase tracking-wider font-semibold text-xs h-12"
                  >
                    Fale com a TSE
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#001E21]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#001E21] z-10 w-full md:w-3/5 bg-gradient-to-r from-[#001E21] via-[#001E21]/90 to-transparent"></div>
          <img 
            id="hero-img"
            src={heroImg} 
            alt="Instalação Industrial" 
            className="absolute top-0 right-0 w-full md:w-3/4 h-[120%] object-cover object-center opacity-40 mix-blend-luminosity"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-8">
              <div className="inline-flex items-center border border-[#336633] px-3 py-1.5 text-[#018812] bg-[#001E21]/50 backdrop-blur-sm uppercase tracking-widest text-[10px] font-bold">
                <span className="w-2 h-2 bg-[#018812] rounded-full mr-2"></span>
                Desde 1990 · 34+ anos de expertise industrial
              </div>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-white leading-[1.1] mb-8 tracking-tight"
            >
              Engenharia, automação e soluções elétricas para plantas industriais <span className="text-[#018812]">críticas.</span>
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-gray-300 mb-12 max-w-2xl leading-relaxed font-light"
            >
              Desde 1990, a TSE projeta, executa e mantém sistemas de automação industrial, painéis elétricos e infraestrutura elétrica para as maiores plantas do Brasil. Do projeto ao comissionamento, do campo ao software.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollTo('solucoes')}
                className="bg-[#018812] hover:bg-[#006b0e] text-white rounded-none px-8 py-6 h-auto uppercase tracking-widest text-xs font-bold transition-all border border-[#018812]"
              >
                Conheça nossas soluções
              </Button>
              <Link href="/quem-somos">
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent border-white/30 hover:bg-white hover:text-[#001E21] text-white rounded-none px-8 py-6 h-auto uppercase tracking-widest text-xs font-bold transition-all"
                >
                  Quem somos
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-[#001416] py-16 relative z-20 border-b border-[#336633]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 divide-x-0 md:divide-x divide-[#336633]/30">
            <AnimatedCounter value={34} label="Anos de Experiência" />
            <AnimatedCounter value={200} label="Projetos Entregues" />
            <AnimatedCounter value={50} label="Clientes Ativos" />
            <div className="text-center px-4 flex flex-col items-center justify-center">
              <div className="text-5xl md:text-6xl font-heading font-bold text-white mb-2 tracking-tighter">GO + SP</div>
              <div className="text-[#018812] font-medium text-xs md:text-sm uppercase tracking-widest">Unidades</div>
            </div>
            <AnimatedCounter value={700} label="Profissionais" />
          </div>
        </div>
      </section>

      {/* Soluções (Tabs) */}
      <section id="solucoes" className="py-32 bg-[#F5F6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#001E21] tracking-tight mb-6">Nosso Portfólio</h2>
            <div className="w-16 h-1 bg-[#018812]"></div>
          </div>

          <div className="flex flex-col lg:flex-row gap-0 bg-white border border-gray-200 shadow-sm">
            {/* Left Menu */}
            <div className="w-full lg:w-1/3 flex flex-col border-b lg:border-b-0 lg:border-r border-gray-200 bg-gray-50">
              {solutions.map((sol, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSolution(idx)}
                  className={`text-left px-6 py-5 border-l-4 transition-all flex items-center justify-between group ${
                    activeSolution === idx 
                      ? "border-[#018812] bg-white text-[#001E21] font-bold" 
                      : "border-transparent text-gray-500 hover:bg-gray-100 hover:text-[#001E21]"
                  }`}
                >
                  <span className="font-heading uppercase tracking-wider text-xs md:text-sm">{sol.title}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeSolution === idx ? "text-[#018812] opacity-100" : "opacity-0 group-hover:opacity-50"}`} />
                </button>
              ))}
            </div>

            {/* Right Panel */}
            <div className="w-full lg:w-2/3 p-8 lg:p-16 min-h-[500px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSolution}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <div className="inline-block px-3 py-1 bg-[#F5F6F7] text-[#018812] text-[10px] font-bold uppercase tracking-widest border border-gray-200 mb-6">
                    {solutions[activeSolution].tag}
                  </div>
                  
                  <div className="flex items-start mb-6">
                    <div className="text-[#001E21] mr-6 hidden sm:block">
                      {solutions[activeSolution].icon}
                    </div>
                    <div>
                      <h3 className="text-3xl font-heading font-bold text-[#001E21] mb-4">
                        {solutions[activeSolution].title}
                      </h3>
                      <p className="text-xl text-gray-600 font-light mb-8 leading-relaxed">
                        {solutions[activeSolution].desc}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-6 border-l-2 border-[#001E21] mb-8">
                    <p className="text-gray-700 leading-relaxed">
                      {solutions[activeSolution].fullDesc}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#001E21] uppercase tracking-widest mb-4">Principais Benefícios</h4>
                    <ul className="space-y-3">
                      {solutions[activeSolution].benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center text-gray-600">
                          <span className="w-1.5 h-1.5 bg-[#018812] rounded-full mr-3"></span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Setores */}
      <section id="setores" className="py-32 bg-[#001E21] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">Indústrias</h2>
              <div className="w-16 h-1 bg-[#018812]"></div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {["Todos", "Alimentos", "Farmacêutico", "Cosméticos", "Agroindústria", "Indústria Geral"].map(sector => (
                <button
                  key={sector}
                  onClick={() => setActiveSector(sector)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border rounded-none ${
                    activeSector === sector 
                      ? "bg-[#018812] border-[#018812] text-white" 
                      : "bg-transparent border-[#336633] text-gray-300 hover:border-white hover:text-white"
                  }`}
                >
                  {sector}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredSectors.map((sector, idx) => (
                <motion.div 
                  key={sector.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative h-80 bg-[#001416] overflow-hidden border border-[#336633]/30"
                >
                  <img 
                    src={sector.img} 
                    alt={sector.title} 
                    className="w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105 group-hover:opacity-30 mix-blend-luminosity"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-[#001E21] via-transparent to-transparent">
                    <h3 className="text-2xl font-heading font-bold text-white mb-2 transition-transform duration-500 group-hover:-translate-y-4">
                      {sector.title}
                    </h3>
                    <div className="h-0 opacity-0 overflow-hidden transition-all duration-500 group-hover:h-auto group-hover:opacity-100 group-hover:mt-2">
                      <p className="text-sm text-gray-300 leading-relaxed border-l-2 border-[#018812] pl-4">
                        {sector.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20 text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#001E21] tracking-tight mb-6">Engenharia em Prática</h2>
            <div className="w-16 h-1 bg-[#018812] mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto border-t border-gray-200">
            {cases.map((c, idx) => (
              <div key={idx} className="border-b border-gray-200">
                <button 
                  onClick={() => setExpandedCase(expandedCase === idx ? null : idx)}
                  className="w-full py-8 flex flex-col md:flex-row md:items-center justify-between text-left group transition-colors hover:bg-gray-50 px-4 -mx-4"
                >
                  <div className="flex-1 pr-8">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-[#018812] font-mono text-sm font-bold">0{idx + 1}</span>
                      <h3 className="text-2xl font-heading font-bold text-[#001E21]">{c.client}</h3>
                    </div>
                    <p className="text-gray-500 group-hover:text-gray-700 transition-colors">
                      {c.previewDesc}
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 flex items-center justify-between md:justify-end w-full md:w-auto">
                    <span className="text-xs uppercase tracking-widest font-bold text-gray-400 group-hover:text-[#018812] mr-4 hidden md:block transition-colors">
                      {expandedCase === idx ? 'Fechar' : 'Expandir'}
                    </span>
                    <div className={`w-10 h-10 border flex items-center justify-center rounded-none transition-colors ${expandedCase === idx ? 'bg-[#001E21] border-[#001E21] text-white' : 'border-gray-300 text-gray-400 group-hover:border-[#018812] group-hover:text-[#018812]'}`}>
                      <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${expandedCase === idx ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {expandedCase === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pt-4 px-4 -mx-4 flex flex-col md:flex-row gap-8 bg-gray-50">
                        <div className="w-full md:w-1/2">
                          <img src={c.img} alt={c.client} className="w-full h-64 object-cover border border-gray-200 grayscale mix-blend-multiply" />
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col justify-between">
                          <div>
                            <div className="flex gap-2 flex-wrap mb-4">
                              {c.tags.map(t => (
                                <span key={t} className="px-2 py-1 bg-white border border-gray-200 text-[#001E21] text-[10px] font-bold uppercase tracking-widest">
                                  {t}
                                </span>
                              ))}
                            </div>
                            <p className="text-gray-600 mb-6 font-light leading-relaxed">{c.fullDesc}</p>
                          </div>
                          <Button 
                            onClick={() => setModalCase(c)}
                            variant="outline" 
                            className="self-start rounded-none border-[#001E21] text-[#001E21] hover:bg-[#001E21] hover:text-white uppercase text-xs tracking-widest font-bold px-6"
                          >
                            Dossiê Completo
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Modal */}
      <AnimatePresence>
        {modalCase && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#001E21]/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-none shadow-2xl relative"
            >
              <button 
                onClick={() => setModalCase(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-gray-100 flex items-center justify-center hover:bg-[#001E21] hover:text-white transition-colors z-10"
              >
                <XIcon className="w-5 h-5" />
              </button>
              
              <div className="h-64 sm:h-80 relative">
                <img src={modalCase.img} alt={modalCase.client} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001E21] to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <div className="flex gap-2 flex-wrap mb-4">
                    {modalCase.tags.map((t: string) => (
                      <span key={t} className="px-2 py-1 bg-[#018812] text-white text-[10px] font-bold uppercase tracking-widest border border-[#018812]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-4xl font-heading font-bold text-white">{modalCase.client}</h2>
                </div>
              </div>
              
              <div className="p-8 sm:p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-bold text-[#001E21] uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">O Desafio</h3>
                    <p className="text-gray-600 mb-8 leading-relaxed">{modalCase.fullDesc}</p>
                    
                    <h3 className="text-lg font-bold text-[#001E21] uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">Impacto no Negócio</h3>
                    <div className="bg-[#F5F6F7] p-6 border-l-4 border-[#018812]">
                      <p className="text-[#001E21] font-medium leading-relaxed">{modalCase.impact}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-[#001E21] uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">Soluções Aplicadas</h3>
                    <ul className="space-y-3">
                      {modalCase.solutions.map((sol: string, idx: number) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <Cpu className="w-4 h-4 text-[#018812] mr-2 shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clientes */}
      <section id="clientes" className="py-24 bg-white overflow-hidden border-t border-gray-200">
        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            @keyframes scroll-reverse {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            .animate-scroll {
              animation: scroll 60s linear infinite;
              width: max-content;
            }
            .animate-scroll-reverse {
              animation: scroll-reverse 60s linear infinite;
              width: max-content;
            }
            .client-name {
              font-family: 'Montserrat', sans-serif;
              font-weight: 700;
              color: #001E21;
              padding: 0 2rem;
            }
            .client-separator {
              color: #018812;
            }
            .logo-item {
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 0.75rem 1.5rem;
              filter: grayscale(100%);
              opacity: 0.5;
              transition: filter 0.3s, opacity 0.3s;
              height: 48px;
            }
            .logo-item:hover {
              filter: grayscale(0%);
              opacity: 1;
            }
            .logo-item img {
              max-height: 32px;
              max-width: 100px;
              width: auto;
              object-fit: contain;
            }
          `}
        </style>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-[#001E21] tracking-tight mb-4">Referências que validam nossa expertise.</h2>
          <p className="text-lg text-gray-500 font-light">Parceiros de longo prazo nas maiores operações industriais do Brasil.</p>
        </div>

        {/* Logo grid — major brands */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="flex flex-wrap justify-center items-center gap-2">
            {[
              { name: "Cargill", domain: "cargill.com" },
              { name: "Heineken", domain: "heineken.com" },
              { name: "Nestlé", domain: "nestle.com" },
              { name: "Unilever", domain: "unilever.com" },
              { name: "Ambev", domain: "ambev.com.br" },
              { name: "Bunge", domain: "bunge.com" },
              { name: "ADM", domain: "adm.com" },
              { name: "JBS", domain: "jbs.com.br" },
              { name: "Mondelez", domain: "mondelezinternational.com" },
              { name: "P&G", domain: "pg.com" },
              { name: "Johnson & Johnson", domain: "jnj.com" },
              { name: "L'Oreal", domain: "loreal.com" },
              { name: "Syngenta", domain: "syngenta.com" },
              { name: "Corteva", domain: "corteva.com" },
              { name: "DuPont", domain: "dupont.com" },
              { name: "Eaton", domain: "eaton.com" },
              { name: "Novelis", domain: "novelis.com" },
              { name: "Saint-Gobain", domain: "saint-gobain.com" },
              { name: "Ingredion", domain: "ingredion.com" },
              { name: "Kerry", domain: "kerry.com" },
              { name: "Royal Canin", domain: "royalcanin.com" },
              { name: "Volvo", domain: "volvo.com" },
              { name: "Fresenius", domain: "fresenius.com" },
              { name: "Air Liquide", domain: "airliquide.com" },
            ].map(({ name, domain }) => (
              <div key={domain} className="logo-item" title={name}>
                <img
                  src={`https://logo.clearbit.com/${domain}`}
                  alt={name}
                  onError={(e) => {
                    const el = e.currentTarget.parentElement;
                    if (el) {
                      el.innerHTML = `<span style="font-family:Montserrat,sans-serif;font-weight:700;font-size:11px;color:#001E21;white-space:nowrap;letter-spacing:0.05em">${name.toUpperCase()}</span>`;
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Full client name ticker */}
        <div className="w-full overflow-hidden flex flex-col gap-10 relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <div className="animate-scroll flex items-center text-lg md:text-xl">
            {["ADM", "AEROPORTO DE GOIÂNIA", "AGI", "AIR LIQUIDE", "AMBEV", "AMCOR", "ANGLO AMERICAN", "ARCOR", "BALL CAN", "BAUDUCCO", "BIOLAB", "BOA SAFRA SEMENTES", "BONDUELLE", "BRAINFARMA", "BUNGE", "CAFÉ IGUAÇU"].map((client, idx, arr) => (
              <span key={`r1a-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
            {["ADM", "AEROPORTO DE GOIÂNIA", "AGI", "AIR LIQUIDE", "AMBEV", "AMCOR", "ANGLO AMERICAN", "ARCOR", "BALL CAN", "BAUDUCCO", "BIOLAB", "BOA SAFRA SEMENTES", "BONDUELLE", "BRAINFARMA", "BUNGE", "CAFÉ IGUAÇU"].map((client, idx) => (
              <span key={`r1b-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
          </div>

          <div className="animate-scroll-reverse flex items-center text-lg md:text-xl">
            {["CARAMURU ALIMENTOS", "CARGILL", "CITROSUCO", "CJ SELECTA", "CORTEVA", "COSMED", "DAFRUTA BRITVIC", "DU PONT", "EATON", "EUROFARMA", "FMC", "FRESENIUS", "FS BIOENERGIA", "GRUPO MOURA", "HEINEKEN", "HEINZ"].map((client, idx) => (
              <span key={`r2a-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
            {["CARAMURU ALIMENTOS", "CARGILL", "CITROSUCO", "CJ SELECTA", "CORTEVA", "COSMED", "DAFRUTA BRITVIC", "DU PONT", "EATON", "EUROFARMA", "FMC", "FRESENIUS", "FS BIOENERGIA", "GRUPO MOURA", "HEINEKEN", "HEINZ"].map((client, idx) => (
              <span key={`r2b-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
          </div>

          <div className="animate-scroll flex items-center text-lg md:text-xl">
            {["HYPERA PHARMA", "INGREDION", "JBS", "JOHNSON & JOHNSON", "KERRY", "LESAFFRE", "LHOIST", "LOREAL", "LOUIS DREYFUS", "LUNDIN MINING", "MAYEKAWA", "MONDELEZ", "NESTLÉ", "NOVELIS", "ONTEX", "P&G"].map((client, idx) => (
              <span key={`r3a-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
            {["HYPERA PHARMA", "INGREDION", "JBS", "JOHNSON & JOHNSON", "KERRY", "LESAFFRE", "LHOIST", "LOREAL", "LOUIS DREYFUS", "LUNDIN MINING", "MAYEKAWA", "MONDELEZ", "NESTLÉ", "NOVELIS", "ONTEX", "P&G"].map((client, idx) => (
              <span key={`r3b-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
          </div>

          <div className="animate-scroll-reverse flex items-center text-lg md:text-xl">
            {["ROUSSELOT", "ROYAL CANIN", "SAINT-GOBAIN", "SÃO SALVADOR ALIMENTOS", "SERRA VERDE MINERAÇÃO", "SYNGENTA", "TERRANUTS", "UNILEVER", "UNITHER FARMA", "VOLVO", "WEST PHARMACEUTICAL", "NATURAL ONE", "SAVOY", "BIOLAB PET NUTRITION", "LATICINIOS TIROLEZ", "INGREDION"].map((client, idx) => (
              <span key={`r4a-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
            {["ROUSSELOT", "ROYAL CANIN", "SAINT-GOBAIN", "SÃO SALVADOR ALIMENTOS", "SERRA VERDE MINERAÇÃO", "SYNGENTA", "TERRANUTS", "UNILEVER", "UNITHER FARMA", "VOLVO", "WEST PHARMACEUTICAL", "NATURAL ONE", "SAVOY", "BIOLAB PET NUTRITION", "LATICINIOS TIROLEZ", "INGREDION"].map((client, idx) => (
              <span key={`r4b-${idx}`} className="flex items-center">
                <span className="client-name">{client}</span>
                <span className="client-separator">·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Mais de 80 clientes ativos em alimentos, farmacêutico, cosméticos, agroindústria e mineração.</p>
        </div>
      </section>

      {/* Parceiros */}
      <section id="parceiros" className="py-20 bg-[#001416]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-[10px] font-bold tracking-[0.2em] text-[#336633] uppercase">Tecnologias Integradas</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="text-2xl font-heading font-black text-white tracking-tight hover:text-[#009999] transition-colors">SIEMENS</div>
            <div className="text-xl font-heading font-black text-white tracking-tight hover:text-[#ce0024] transition-colors">Rockwell Automation</div>
            <div className="text-xl font-heading font-black text-white tracking-tight hover:text-[#3dcd58] transition-colors">Schneider Electric</div>
            <div className="text-3xl font-heading font-black text-white tracking-tighter hover:text-[#ff000f] transition-colors">ABB</div>
            <div className="text-3xl font-heading font-black text-white tracking-widest hover:text-[#00579d] transition-colors">WEG</div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-32 bg-[#F5F6F7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-xl border border-gray-200 overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-5/12 bg-[#001E21] p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#018812] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <h2 className="text-3xl font-heading font-bold mb-6 tracking-tight">Fale com um Especialista</h2>
                <p className="text-gray-300 text-sm font-light leading-relaxed mb-12">
                  Traga seu desafio técnico. Nossa equipe de engenharia está pronta para desenhar a arquitetura ideal para sua planta.
                </p>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-[#018812] font-bold mb-1">Sede</h4>
                    <p className="text-sm text-gray-300">Goiânia, GO<br/>Brasil</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-[#018812] font-bold mb-1">Filial</h4>
                    <p className="text-sm text-gray-300">São Paulo, SP</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-[#018812] font-bold mb-1">Atuação</h4>
                    <p className="text-sm text-gray-300">Atendimento Nacional<br/>Equipes de Campo Especializadas</p>
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-7/12 p-12">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest" htmlFor="nome">Nome</label>
                      <Input id="nome" required className="rounded-none border-b-2 border-t-0 border-x-0 border-gray-200 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-[#018812] h-10 shadow-none text-base" placeholder="Seu nome completo" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest" htmlFor="empresa">Empresa</label>
                      <Input id="empresa" required className="rounded-none border-b-2 border-t-0 border-x-0 border-gray-200 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-[#018812] h-10 shadow-none text-base" placeholder="Nome da planta/empresa" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest" htmlFor="email">E-mail Corporativo</label>
                    <Input id="email" type="email" required className="rounded-none border-b-2 border-t-0 border-x-0 border-gray-200 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-[#018812] h-10 shadow-none text-base" placeholder="engenharia@suaempresa.com.br" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest" htmlFor="mensagem">Desafio Técnico</label>
                    <Textarea id="mensagem" required className="rounded-none border-b-2 border-t-0 border-x-0 border-gray-200 bg-transparent px-0 focus-visible:ring-0 focus-visible:border-[#018812] min-h-[100px] shadow-none resize-none text-base" placeholder="Descreva brevemente o projeto ou a necessidade da sua planta..." />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting} 
                    className="w-full bg-[#018812] hover:bg-[#006b0e] text-white rounded-none h-14 uppercase tracking-widest text-xs font-bold transition-colors disabled:opacity-70 mt-4"
                  >
                    {isSubmitting ? "Enviando..." : "Solicitar Contato"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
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