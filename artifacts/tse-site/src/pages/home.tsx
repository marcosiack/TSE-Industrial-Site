import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Menu, X, Settings, Zap, Wrench, FileCode2, 
  Activity, Factory, Bot, ShieldCheck, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

// Images
import heroImg from "../assets/hero.png";
import sectorFoodImg from "../assets/sector-food.png";
import sectorPharmaImg from "../assets/sector-pharma.png";
import sectorCosmeticsImg from "../assets/sector-cosmetics.png";
import sectorAgroImg from "../assets/sector-agro.png";
import sectorIndustryImg from "../assets/sector-industry.png";
import caseCargillImg from "../assets/case-cargill.png";
import caseNestleImg from "../assets/case-nestle.png";
import caseBiolabImg from "../assets/case-biolab.png";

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

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensagem enviada com sucesso!",
        description: "Nossa equipe entrará em contato em breve.",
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

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#001E21]/95 backdrop-blur-md border-b border-[#336633]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollTo('inicio')}>
              <img 
                src="https://tseengenharia.com.br/wp-content/uploads/2025/04/Logo-nova-branco.png" 
                alt="TSE Energia e Automação" 
                className="h-10"
              />
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollTo('inicio')} className="text-white hover:text-[#018812] transition-colors font-medium text-sm">Início</button>
              <button onClick={() => scrollTo('solucoes')} className="text-white hover:text-[#018812] transition-colors font-medium text-sm">Soluções</button>
              <button onClick={() => scrollTo('setores')} className="text-white hover:text-[#018812] transition-colors font-medium text-sm">Setores</button>
              <button onClick={() => scrollTo('cases')} className="text-white hover:text-[#018812] transition-colors font-medium text-sm">Cases</button>
              <button onClick={() => scrollTo('parceiros')} className="text-white hover:text-[#018812] transition-colors font-medium text-sm">Parceiros</button>
              <Button 
                onClick={() => scrollTo('contato')} 
                className="bg-[#018812] hover:bg-[#01680d] text-white font-semibold rounded-sm px-6"
              >
                Fale com a TSE
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-[#018812]"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#001E21] border-b border-[#336633]/20 px-4 pt-2 pb-6 space-y-2">
            <button onClick={() => scrollTo('inicio')} className="block w-full text-left px-3 py-3 text-white hover:bg-[#018812]/10 rounded-sm">Início</button>
            <button onClick={() => scrollTo('solucoes')} className="block w-full text-left px-3 py-3 text-white hover:bg-[#018812]/10 rounded-sm">Soluções</button>
            <button onClick={() => scrollTo('setores')} className="block w-full text-left px-3 py-3 text-white hover:bg-[#018812]/10 rounded-sm">Setores</button>
            <button onClick={() => scrollTo('cases')} className="block w-full text-left px-3 py-3 text-white hover:bg-[#018812]/10 rounded-sm">Cases</button>
            <button onClick={() => scrollTo('parceiros')} className="block w-full text-left px-3 py-3 text-white hover:bg-[#018812]/10 rounded-sm">Parceiros</button>
            <button onClick={() => scrollTo('contato')} className="block w-full text-left px-3 py-3 text-[#018812] font-bold">Fale com a TSE</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Instalação Industrial" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001E21] via-[#001E21]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block py-1 px-3 bg-[#018812]/20 text-[#018812] border border-[#018812]/30 font-semibold tracking-wider text-sm uppercase rounded-sm">
                Engenharia de Alta Performance
              </span>
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6"
            >
              Engenharia, automação e soluções elétricas para plantas industriais críticas.
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
            >
              Há mais de 34 anos, a TSE projeta e executa soluções de automação industrial, painéis elétricos, montagem elétrica, sistemas MES, OEE, CIP e bateladas, robôs autônomos e assistência técnica para as maiores indústrias do Brasil.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button 
                onClick={() => scrollTo('contato')}
                size="lg" 
                className="bg-[#018812] hover:bg-[#01680d] text-white font-bold text-lg px-8 py-6 rounded-sm h-auto shadow-[0_0_20px_rgba(1,136,18,0.3)] hover:shadow-[0_0_30px_rgba(1,136,18,0.5)] transition-all"
              >
                Fale com a TSE <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Números institucionais */}
      <section className="bg-[#001416] py-12 relative z-20 border-y border-[#336633]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-[#336633]/30">
            <div className="text-center px-4">
              <div className="text-4xl font-heading font-bold text-white mb-2">34+</div>
              <div className="text-[#018812] font-semibold text-sm uppercase tracking-wide">Anos de Experiência</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl font-heading font-bold text-white mb-2">200+</div>
              <div className="text-[#018812] font-semibold text-sm uppercase tracking-wide">Projetos Entregues</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl font-heading font-bold text-white mb-2">50+</div>
              <div className="text-[#018812] font-semibold text-sm uppercase tracking-wide">Clientes Ativos</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl font-heading font-bold text-white mb-2">BR</div>
              <div className="text-[#018812] font-semibold text-sm uppercase tracking-wide">Presença Nacional</div>
            </div>
          </div>
        </div>
      </section>

      {/* Soluções */}
      <section id="solucoes" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-16 text-center max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-[#001E21] mb-4">
              Nossas Soluções
            </motion.h2>
            <motion.div variants={fadeInUp} className="w-20 h-1 bg-[#018812] mx-auto mb-6"></motion.div>
            <motion.p variants={fadeInUp} className="text-gray-600 text-lg">
              Tecnologia de ponta e engenharia rigorosa para otimizar processos, reduzir custos e garantir a segurança operacional da sua planta.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: <Settings className="h-8 w-8" />, title: "Automação Industrial", desc: "Controle de processos contínuos e discretos com precisão absoluta." },
              { icon: <Zap className="h-8 w-8" />, title: "Painéis Elétricos", desc: "Projeto e montagem de painéis de força, controle e automação com certificação." },
              { icon: <Wrench className="h-8 w-8" />, title: "Montagem Elétrica", desc: "Infraestrutura industrial completa e comissionamento de campo." },
              { icon: <FileCode2 className="h-8 w-8" />, title: "Projetos de Engenharia", desc: "Concepção básica e detalhada para sistemas elétricos e de controle." },
              { icon: <Activity className="h-8 w-8" />, title: "MES & OEE", desc: "Inteligência de manufatura para visibilidade e eficiência em tempo real." },
              { icon: <Factory className="h-8 w-8" />, title: "CIP & Bateladas", desc: "Sistemas complexos de preparo e higienização seguindo normas S88/S95." },
              { icon: <Bot className="h-8 w-8" />, title: "Robôs Autônomos", desc: "Integração de robótica avançada para logística interna e produção." },
              { icon: <ShieldCheck className="h-8 w-8" />, title: "Assistência Técnica", desc: "Suporte especializado 24/7 para minimizar paradas não programadas." }
            ].map((sol, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <Card className="h-full border-gray-200 hover:border-[#018812] transition-colors rounded-sm hover:shadow-lg bg-white">
                  <CardHeader>
                    <div className="w-14 h-14 bg-[#001E21] text-white flex items-center justify-center rounded-sm mb-4">
                      {sol.icon}
                    </div>
                    <CardTitle className="text-xl font-heading text-[#001E21]">{sol.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{sol.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Setores */}
      <section id="setores" className="py-24 bg-[#001E21] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Setores Atendidos</h2>
            <div className="w-20 h-1 bg-[#018812] mb-6"></div>
            <p className="text-gray-300 text-lg max-w-2xl">
              Nossa expertise abrange os setores industriais mais exigentes do mercado, com soluções customizadas para as normas e desafios de cada segmento.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {[
              { img: sectorFoodImg, title: "Alimentos e Bebidas" },
              { img: sectorPharmaImg, title: "Farmacêutico" },
              { img: sectorCosmeticsImg, title: "Cosméticos" },
              { img: sectorAgroImg, title: "Agroindústria" },
              { img: sectorIndustryImg, title: "Outras Indústrias" },
            ].map((sector, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="group cursor-pointer relative overflow-hidden rounded-sm h-64">
                <img 
                  src={sector.img} 
                  alt={sector.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001E21] via-[#001E21]/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-4 w-full">
                  <h3 className="text-lg font-heading font-bold text-white group-hover:text-[#018812] transition-colors flex items-center justify-between">
                    {sector.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cases em Destaque */}
      <section id="cases" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#001E21] mb-4">Cases em Destaque</h2>
            <div className="w-20 h-1 bg-[#018812] mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              Conheça alguns dos projetos onde nossa engenharia transformou desafios complexos em resultados mensuráveis.
            </p>
          </motion.div>

          <div className="space-y-12">
            {[
              {
                img: caseCargillImg,
                client: "Cargill Uberlândia",
                desc: "Fundada em 1970, a unidade de Uberlândia é um dos maiores complexos industriais do país, focada no processamento de soja. A TSE atuou com automação e integração de sistemas na linha de produção.",
                tags: ["Automação", "Integração", "Processamento"]
              },
              {
                img: caseNestleImg,
                client: "Nestlé / KitKat Caçapava",
                desc: "A fábrica de KitKat em Caçapava é referência em automação industrial no Brasil. A TSE entregou soluções de controle de processo e sistemas MES integrados à linha de chocolates.",
                tags: ["MES", "Controle de Processo", "Indústria 4.0"],
                reverse: true
              },
              {
                img: caseBiolabImg,
                client: "Biolab Farmacêutica",
                desc: "Grupo farmacêutico brasileiro de grande porte. A TSE implementou sistemas CIP, bateladas e automação de processos críticos seguindo normas GMP.",
                tags: ["Sistemas CIP", "Bateladas", "Normas GMP"]
              }
            ].map((c, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${c.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center border border-gray-100 rounded-sm overflow-hidden bg-gray-50 hover:shadow-xl transition-shadow`}
              >
                <div className="w-full md:w-1/2 h-64 md:h-80 relative">
                  <img src={c.img} alt={c.client} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                    {c.tags.map(t => (
                      <span key={t} className="px-3 py-1 bg-[#001E21]/80 text-white text-xs font-semibold backdrop-blur-sm rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="w-full md:w-1/2 p-8 md:p-12">
                  <h3 className="text-2xl font-heading font-bold text-[#001E21] mb-4">{c.client}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">{c.desc}</p>
                  <Button variant="outline" className="border-[#001E21] text-[#001E21] hover:bg-[#001E21] hover:text-white rounded-sm">
                    Ver detalhes do projeto
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section id="parceiros" className="py-16 bg-[#001416] border-t border-[#336633]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-sm font-semibold tracking-widest text-[#336633] uppercase mb-2">Parceiros Tecnológicos e Certificações</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Typographic badges for partners */}
            <div className="text-2xl font-heading font-bold text-white tracking-tight">SIEMENS</div>
            <div className="text-2xl font-heading font-bold text-white tracking-tight">Rockwell Automation</div>
            <div className="text-2xl font-heading font-bold text-white tracking-tight">Schneider Electric</div>
            <div className="text-2xl font-heading font-bold text-white tracking-tighter">ABB</div>
            <div className="text-2xl font-heading font-bold text-white tracking-widest">WEG</div>
          </div>
        </div>
      </section>

      {/* CTA / Contato */}
      <section id="contato" className="py-24 bg-[#001E21] relative overflow-hidden">
        {/* Abstract background element */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,100 L100,0 L100,100 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-5/12 text-white"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                Pronto para elevar sua planta ao <span className="text-[#018812]">próximo nível?</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Nossos engenheiros estão à disposição para avaliar seus desafios e propor soluções precisas em automação, elétrica e software industrial.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#336633]/20 rounded-sm flex items-center justify-center mr-4 shrink-0">
                    <Activity className="h-6 w-6 text-[#018812]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Projetos Customizados</h4>
                    <p className="text-sm text-gray-400">Desenvolvimento sob medida para sua necessidade.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#336633]/20 rounded-sm flex items-center justify-center mr-4 shrink-0">
                    <ShieldCheck className="h-6 w-6 text-[#018812]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Suporte Especializado</h4>
                    <p className="text-sm text-gray-400">Equipe técnica altamente capacitada.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-7/12"
            >
              <Card className="bg-white/5 border-none shadow-2xl backdrop-blur-md rounded-sm">
                <CardHeader>
                  <CardTitle className="text-white text-2xl font-heading">Fale com um Engenheiro</CardTitle>
                  <CardDescription className="text-gray-400 text-base">
                    Preencha o formulário abaixo e entraremos em contato rapidamente.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300" htmlFor="nome">Nome Completo</label>
                        <Input id="nome" required className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 rounded-sm h-12" placeholder="Seu nome" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300" htmlFor="empresa">Empresa</label>
                        <Input id="empresa" required className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 rounded-sm h-12" placeholder="Sua empresa" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-300" htmlFor="email">E-mail Corporativo</label>
                      <Input id="email" type="email" required className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 rounded-sm h-12" placeholder="seu.nome@empresa.com.br" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-300" htmlFor="mensagem">Como podemos ajudar?</label>
                      <Textarea id="mensagem" required className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 rounded-sm min-h-[120px]" placeholder="Descreva brevemente sua necessidade ou desafio..." />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-[#018812] hover:bg-[#01680d] text-white font-bold h-12 rounded-sm"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001416] py-12 border-t border-[#336633]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start">
              <img 
                src="https://tseengenharia.com.br/wp-content/uploads/2025/04/Logo-nova-branco.png" 
                alt="TSE Energia e Automação" 
                className="h-10 mb-4 opacity-80"
              />
              <p className="text-gray-400 text-sm">Pensada por pessoas, projetada para o planeta.</p>
            </div>
            
            <div className="text-center md:text-right text-gray-500 text-sm">
              <p>© 2025 TSE Energia e Automação. Todos os direitos reservados.</p>
              <p className="mt-1 text-xs">Desenvolvido com excelência técnica.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
