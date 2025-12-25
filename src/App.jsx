import React, { useState } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Target, 
  Cpu, 
  Users, 
  BarChart3, 
  CheckCircle2, 
  XCircle,
  ArrowRight,
  MessageCircle, 
  X, 
  Send,
  ChevronDown,
  ChevronUp,
  Check,
  ShieldCheck
} from 'lucide-react';

// --- SEU CARIMBO (SCIADS) ---
const SciLogo = ({ className = "" }) => (
  <img 
    src="/logos/sciads.png" 
    alt="SciAds" 
    className={`${className} h-[0.9em] w-auto inline-block align-baseline mx-1 hover:scale-110 transition-transform`} 
    style={{ transform: 'translateY(2px)' }} 
  />
);

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const toggleFaq = (index) => setOpenFaqIndex(openFaqIndex === index ? null : index);

  const whatsappLink = "https://wa.me/555592031062?text=Ol%C3%A1%2C%20vi%20a%20Landing%20Page%20da%20SciAds%20e%20gostaria%20de%20uma%20auditoria.";

  const highlightClass = "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 font-bold";

  // LISTA DO FAQ
  const faqList = [
    { p: "Preciso ter um time de vendas?", r: "Idealmente, sim. Nossa máquina gera volume e qualificação. Se você for o único a atender, pode virar um gargalo. Recomendamos pelo menos 1 SDR." },
    { p: "Quanto preciso investir?", r: "Recomendamos acima de R$ 3.000/mês em mídia paga para a inteligência de dados tracionar rápido." },
    { p: "Vocês atendem e-commerce ou só serviços?", r: "Atendemos ambos. Adaptamos o funil para Venda Direta (E-com) ou Geração de Leads (Serviços), focando sempre no ROI." },
    { p: "Em quanto tempo vejo resultados?", r: "O Setup Técnico e Comercial leva cerca de 10 dias. Nossos clientes costumam ver mudança drástica na qualidade dos leads já no primeiro mês." }
  ];

  // CLASSE DAS LOGOS NA VITRINE
  // Removi as margens laterais (mx) para controlar tudo pelo GAP do container pai.
  const logoClass = "h-8 md:h-10 w-auto object-contain transition-all duration-300 brightness-0 invert drop-shadow-[0_0_8px_rgba(6,182,212,0.5)] hover:brightness-100 hover:invert-0 cursor-pointer shrink-0";

  // LISTA DAS LOGOS LOCAIS
  const logosList = [
    { src: "/logos/meta.png", alt: "Meta" },
    { src: "/logos/google.png", alt: "Google" },
    { src: "/logos/linkedin.png", alt: "LinkedIn" },
    { src: "/logos/hubspot.png", alt: "HubSpot" },
    { src: "/logos/salesforce.png", alt: "Salesforce" },
    { src: "/logos/whatsapp.png", alt: "WhatsApp" },
    { src: "/logos/instagram.png", alt: "Instagram" },
    { src: "/logos/stripe.png", alt: "Stripe" },
    { src: "/logos/nodejs.png", alt: "Node.js" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500 selection:text-white relative">
      
      {/* BOTÃO WHATSAPP */}
      <a 
        href={whatsappLink} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)] transition-all hover:scale-110 flex items-center justify-center"
      >
        <MessageCircle className="w-8 h-8" />
      </a>

      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-20 lg:pt-16 lg:pb-32 overflow-hidden">
        
        {/* LOGO NO TOPO ESQUERDO */}
        <div className="container mx-auto px-6 mb-12 relative z-20">
          <div className="flex items-center gap-2 cursor-pointer">
            <img src="/logos/sciads.png" alt="SciAds Logo" className="h-8 md:h-10 w-auto" />
          </div>
        </div>

        {/* Fundo */}
        <div className="absolute inset-0 z-0 opacity-20">
            <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
                alt="Dados Tech" 
                className="w-full h-full object-cover"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950 z-0"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px] z-0"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10 mt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-cyan-400 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Consultoria de Alta Performance
          </div>
          
          <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
            Pare de Escalar o <br />
            <span className="relative inline-block px-2 mx-2">
               <span className="relative z-10">CAOS</span>
               <span className="absolute inset-0 top-1/2 -translate-y-1/2 h-2 bg-red-600 -rotate-2 opacity-80 rounded-full blur-[1px]"></span>
            </span>.
          </h1>
          
          <h2 className="text-xl md:text-4xl font-semibold text-slate-300 mb-10">
            Transforme sua operação em uma <span className={highlightClass}>Máquina de Vendas.</span>
          </h2>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Você não precisa de mais leads curiosos. Você precisa de <span className="text-cyan-400">Engenharia de Dados</span>, Processos Comerciais e Tráfego Qualificado.
          </p>
          
          <button 
            onClick={openModal}
            className="group bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-5 px-10 rounded-xl transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(6,182,212,0.4)] flex items-center gap-3 mx-auto text-lg"
          >
            APLICAR PARA DIAGNÓSTICO
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* 2. LOGOBAR (CARROSSEL INFINITO REAL) */}
      <section className="py-10 border-y border-slate-900 bg-slate-950/50 overflow-hidden relative group">
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-950/90 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-950/90 to-transparent z-10"></div>
        
        <div className="container mx-auto px-6 mb-8">
          <p className="text-center text-slate-500 text-xs md:text-sm font-bold tracking-[0.2em] uppercase">Dominamos a tecnologia dos gigantes</p>
        </div>

        {/* O SEGREDO DO LOOP: Dois containers idênticos.
           - animate-scroll: move para a esquerda (-100%).
           - gap-20: espaçamento entre os itens.
           - pr-20: espaçamento no final do bloco para conectar suavemente com o próximo.
        */}
        <div className="flex overflow-hidden py-4 hover:paused">
          
          {/* BLOCO 1 */}
          <div className="flex animate-scroll items-center gap-20 pr-20 shrink-0 min-w-full justify-around">
             {logosList.map((logo, index) => (
               <img key={`l1-${index}`} src={logo.src} alt={logo.alt} className={logoClass} />
             ))}
          </div>

          {/* BLOCO 2 (CLONE) */}
          <div className="flex animate-scroll items-center gap-20 pr-20 shrink-0 min-w-full justify-around" aria-hidden="true">
             {logosList.map((logo, index) => (
               <img key={`l2-${index}`} src={logo.src} alt={logo.alt} className={logoClass} />
             ))}
          </div>

        </div>
      </section>

      {/* 3. A VERDADE DÓI */}
      <section className="py-20 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-white mb-16">
            Sua empresa tem sintomas de <span className="text-red-500 underline decoration-red-900 decoration-4 underline-offset-4">falência técnica?</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-red-500/50 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50 transform -translate-x-full group-hover:translate-x-0 transition-transform"></div>
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Cegueira de Dados</h3>
              <p className="text-slate-400 leading-relaxed">Você investe R$ 10k e não sabe o <span className="text-slate-200 font-semibold">lucro real</span>. Vive de métricas de vaidade.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-red-500/50 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50 transform -translate-x-full group-hover:translate-x-0 transition-transform"></div>
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <Users className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Balde Furado</h3>
              <p className="text-slate-400 leading-relaxed">Seu time demora horas para responder leads. Você paga caro pelo cliente e <span className="text-slate-200 font-semibold">joga no lixo</span>.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-red-500/50 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50 transform -translate-x-full group-hover:translate-x-0 transition-transform"></div>
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <TrendingUp className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Montanha Russa</h3>
              <p className="text-slate-400 leading-relaxed">Um mês ótimo, outro desesperador. Seu negócio vive de <span className="text-slate-200 font-semibold">sorte</span>, sem previsibilidade.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POR DENTRO DA MÁQUINA */}
      <section className="py-20 border-y border-slate-800 bg-slate-950">
        <div className="container mx-auto px-6">
           <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="inline-block px-3 py-1 rounded-full bg-cyan-900/30 text-cyan-400 text-xs font-bold mb-4 tracking-wider">
                  DASHBOARD EM TEMPO REAL
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  Nós instalamos os "olhos" que a sua empresa nunca teve.
                </h2>
                <p className="text-slate-400 text-lg mb-8">
                  Chega de planilhas quebradas. Com a <SciLogo />, você tem um <span className={highlightClass}>Painel de Controle Militar</span>. Saiba exatamente o custo por lead e o ROI de cada centavo.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="text-cyan-500 w-6 h-6 shrink-0"/> Rastreamento UTM avançado
                  </li>
                  <li className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="text-cyan-500 w-6 h-6 shrink-0"/> Integração CRM + Anúncios
                  </li>
                  <li className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="text-cyan-500 w-6 h-6 shrink-0"/> Relatórios automatizados 24/7
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2 relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                <img 
                  src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1932&auto=format&fit=crop" 
                  alt="Dashboard SciAds" 
                  className="relative rounded-xl shadow-2xl border border-slate-800 w-full hover:scale-[1.01] transition-transform duration-500 object-cover"
                />
              </div>
           </div>
        </div>
      </section>

      {/* 5. METODOLOGIA */}
      <section className="py-20 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Não vendemos milagres. <br /> Implementamos <span className={highlightClass}>Engenharia.</span></h2>
          </div>
          <div className="space-y-6 max-w-4xl mx-auto">
            {[
              { icon: Cpu, title: "01. O Estancamento (Tech)", desc: "API de Conversão, UTMs e CRM. Fechamos as torneiras do desperdício." },
              { icon: Target, title: "02. A Estrutura (Processos)", desc: "Scripts de vendas e rotinas de recuperação. Transformamos 'tiradores de pedido' em caçadores." },
              { icon: BarChart3, title: "03. A Aceleração (Growth)", desc: "Escala baseada em ROAS e LTV. Cada real investido volta multiplicado." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 p-8 rounded-2xl border border-slate-800 bg-slate-950 hover:bg-slate-900 transition-all hover:border-cyan-500/30">
                <div className="w-16 h-16 bg-cyan-900/20 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPARATIVO */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-white mb-12">O fim da era do "Sobrinho"</h2>
          
          <div className="overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
            <div className="grid grid-cols-3 bg-slate-900 p-6 text-xs md:text-lg font-bold text-slate-300 border-b border-slate-800">
              <div className="col-span-1 flex items-center">CRITÉRIO</div>
              <div className="col-span-1 text-center text-slate-500">AGÊNCIA COMUM</div>
              <div className="col-span-1 text-center bg-cyan-900/10 rounded-lg py-2 flex justify-center items-center">
                 <img src="/logos/sciads.png" alt="SciAds" className="h-5 md:h-6 w-auto" />
              </div>
            </div>

            {[
              { crit: "Foco Principal", ruim: "Likes e Seguidores", bom: "Lucro Líquido" },
              { crit: "Relatórios", ruim: "PDF Mensal chato", bom: "Dashboard Tempo Real" },
              { crit: "Processo Comercial", ruim: "Se vira com o lead", bom: "Script e CRM Incluso" },
              { crit: "Quem te atende?", ruim: "Estagiário", bom: "Engenheiro de Tráfego" },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-3 bg-slate-950 p-6 border-b border-slate-800 hover:bg-slate-900/50 transition-colors items-center">
                <div className="col-span-1 font-medium text-white text-sm md:text-base">{row.crit}</div>
                <div className="col-span-1 text-center text-slate-500 text-xs md:text-sm flex flex-col items-center justify-center gap-1">
                  <X className="w-4 h-4"/> {row.ruim}
                </div>
                <div className="col-span-1 text-center text-cyan-400 font-bold text-xs md:text-sm flex flex-col items-center justify-center gap-1">
                  <Check className="w-4 h-4"/> {row.bom}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BIG NUMBERS */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-slate-950 border-y border-slate-800">
        <div className="container mx-auto px-6">
           <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
              <div className="pt-4 md:pt-0">
                 <h3 className="text-4xl md:text-6xl font-bold text-white mb-2">+<span className="text-cyan-400">12</span> M</h3>
                 <p className="text-slate-500 uppercase tracking-widest text-xs font-bold">Reais Gerenciados</p>
              </div>
              <div className="pt-8 md:pt-0">
                 <h3 className="text-4xl md:text-6xl font-bold text-white mb-2"><span className="text-cyan-400">4.5</span>x</h3>
                 <p className="text-slate-500 uppercase tracking-widest text-xs font-bold">ROAS Médio (E-com)</p>
              </div>
              <div className="pt-8 md:pt-0">
                 <h3 className="text-4xl md:text-6xl font-bold text-white mb-2">+<span className="text-cyan-400">50</span>k</h3>
                 <p className="text-slate-500 uppercase tracking-widest text-xs font-bold">Leads Qualificados</p>
              </div>
           </div>
        </div>
      </section>

      {/* 8. PARA QUEM É */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-white mb-16">Para quem é a <SciLogo />?</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-2xl bg-green-950/10 border border-green-900/30">
              <h3 className="text-xl font-bold text-green-400 mb-6 flex items-center gap-2">
                <ShieldCheck /> VOCÊ SE ENCAIXA SE:
              </h3>
              <ul className="space-y-4 text-slate-300">
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0"/> Fatura entre R$ 50k e R$ 500k/mês.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0"/> Tem produto validado e margem.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-green-500 shrink-0"/> Busca lucro líquido, não só faturamento.</li>
              </ul>
            </div>
            <div className="p-8 rounded-2xl bg-red-950/10 border border-red-900/30">
               <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center gap-2">
                <XCircle /> NÃO PODEMOS AJUDAR SE:
              </h3>
               <ul className="space-y-4 text-slate-400">
                <li className="flex gap-3"><XCircle className="w-5 h-5 text-red-500 shrink-0"/> Está começando do zero absoluto.</li>
                <li className="flex gap-3"><XCircle className="w-5 h-5 text-red-500 shrink-0"/> Acredita em dinheiro fácil sem trabalho.</li>
                <li className="flex gap-3"><XCircle className="w-5 h-5 text-red-500 shrink-0"/> Não tem time comercial para atender.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="py-20 bg-slate-900/50 border-t border-slate-800">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Perguntas Frequentes</h2>
          <div className="space-y-4">
             {faqList.map((item, index) => (
              <div key={index} className="border border-slate-800 rounded-lg bg-slate-950 overflow-hidden">
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-900 transition-colors"
                >
                  <span className="font-bold text-white text-lg">{item.p}</span>
                  {openFaqIndex === index ? <ChevronUp className="text-cyan-500"/> : <ChevronDown className="text-slate-500"/>}
                </button>
                {openFaqIndex === index && (
                  <div className="p-6 pt-0 text-slate-400 border-t border-slate-900 bg-slate-900/30">
                    {item.r}
                  </div>
                )}
              </div>
             ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-slate-800 bg-slate-950 text-center relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Sua próxima fase de escala começa <span className="text-cyan-400">hoje.</span></h2>
          <p className="text-slate-400 mb-10 text-lg max-w-2xl mx-auto">Nossa agenda é limitada. Aplique apenas se estiver sério.</p>
          
          <button 
            onClick={openModal}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-6 px-16 rounded-2xl transition-all shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)] transform hover:-translate-y-1 text-xl"
          >
            AGENDAR MINHA AUDITORIA
          </button>
          
          <div className="mt-16 flex justify-center items-center gap-2 opacity-50">
             <img src="/logos/sciads.png" alt="SciAds" className="h-5 grayscale" />
             <p className="text-slate-700 text-sm font-medium">© 2024 SciAds. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-8 w-full max-w-lg shadow-2xl animate-[fadeIn_0.3s_ease-out] max-h-[90vh] overflow-y-auto">
            <button onClick={closeModal} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
            <h3 className="text-2xl font-bold text-white mb-2">Aplicação para Auditoria</h3>
            <p className="text-slate-400 mb-6 text-sm">Preencha os dados abaixo.</p>

            <form action="https://formsubmit.co/sciadscompany@gmail.com" method="POST" className="space-y-4">
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_subject" value="Novo Lead SciAds!" />
              
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Nome Completo</label><input type="text" name="nome" required className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"/></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Nome da Empresa</label><input type="text" name="empresa" required className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Sua Empresa Ltda"/></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">WhatsApp</label><input type="tel" name="whatsapp" required className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"/></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">E-mail Comercial (Opcional)</label><input type="email" name="email" className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="contato@suaempresa.com"/></div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Faturamento Mensal Atual</label>
                <select name="faturamento" className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors">
                  <option>R$ 0 - R$ 10k</option>
                  <option>R$ 10k - R$ 50k</option>
                  <option>R$ 50k - R$ 100k</option>
                  <option>+ R$ 100k</option>
                </select>
              </div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Instagram da Empresa</label><input type="text" name="instagram" className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="@seuinstagram"/></div>
              <button type="submit" className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-lg shadow-lg flex items-center justify-center gap-2 mt-4">
                ENVIAR APLICAÇÃO <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;