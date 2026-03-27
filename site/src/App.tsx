import React, { useState, useEffect } from 'react';
import { Check, Play, ShieldCheck, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function CTAButton({ children, className = '', onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden block w-full bg-cta-green hover:bg-cta-hover text-white text-center py-4 px-5 rounded-full text-lg font-bold uppercase tracking-wide shadow-[0_10px_25px_rgba(34,197,94,0.4),inset_0_-3px_0_rgba(0,0,0,0.2)] hover:shadow-[0_15px_35px_rgba(34,197,94,0.5),inset_0_-3px_0_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-0.5 animate-custom-pulse animate-shine border-none cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [spots, setSpots] = useState(47);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const decreaseSpots = () => {
      setSpots((prev) => {
        if (prev > 3) {
          const drop = Math.floor(Math.random() * 3) + 1;
          return Math.max(3, prev - drop);
        }
        return prev;
      });
      const nextTime = Math.floor(Math.random() * 10000) + 5000;
      setTimeout(decreaseSpots, nextTime);
    };
    const timeout = setTimeout(decreaseSpots, 3000);
    return () => clearTimeout(timeout);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleCheckout = () => {
    window.location.href = 'https://pay.kirvano.com/f13bf6a8-df87-40e4-9e01-b9fbed052ac4';
  };

  const faqs = [
    { q: "Preciso ter experiência?", a: "Não! O material foi criado com um passo a passo simples, ideal para quem está começando do zero absoluto." },
    { q: "Funciona para iniciantes?", a: "Com certeza. As receitas são explicadas de forma clara, sem termos técnicos complicados." },
    { q: "Como recebo o ebook?", a: "Logo após a confirmação do pagamento, você receberá o acesso imediato no seu e-mail cadastrado." },
    { q: "O acesso é imediato?", a: "Sim, pagamentos via PIX ou Cartão de Crédito liberam o acesso na mesma hora." },
    { q: "Posso pedir reembolso?", a: "Sim. Você tem 7 dias de garantia incondicional. Se não gostar, devolvemos seu dinheiro." }
  ];

  return (
    <div className="min-h-screen font-sans text-text-main pb-10">
      {/* Top Bar */}
      <div className="sticky top-0 bg-accent-caramel text-bg-primary text-center py-2.5 px-4 font-bold text-sm z-50 flex justify-center items-center gap-2.5 shadow-[0_4px_15px_rgba(0,0,0,0.3)]">
        <span>Promoção especial de Páscoa ativa</span>
        <span className="bg-bg-primary text-accent-caramel py-1 px-2 rounded font-mono tracking-wider">
          {formatTime(timeLeft)}
        </span>
      </div>

      {/* Hero Section */}
      <section className="pt-10 pb-16 text-center relative bg-gradient-to-b from-bg-primary to-bg-secondary">
        <div className="w-full max-w-[480px] md:max-w-[600px] mx-auto px-5">
          <h1 className="text-[28px] md:text-[36px] text-accent-caramel mb-4 drop-shadow-md leading-tight">
            Aprenda a Fazer Ovos de Páscoa Irresistíveis Mesmo Sendo Iniciante
          </h1>
          <p className="text-base md:text-lg text-text-sec mb-8 font-normal">
            E descubra como muitas pessoas estão faturando uma renda extra na Páscoa com receitas simples e lucrativas.
          </p>
          
          <div className="bg-accent-choco rounded-2xl aspect-[9/16] max-w-[320px] mx-auto flex items-center justify-center mb-4 shadow-[0_15px_30px_rgba(0,0,0,0.4),inset_0_0_0_2px_rgba(255,255,255,0.1)] relative overflow-hidden">
            <iframe 
              src="https://www.youtube.com/embed/3abXkO0uUfc" 
              title="Vídeo de Vendas" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>
          
          <p className="text-sm text-accent-caramel italic mb-8">
            Assista ao vídeo e veja como começar hoje mesmo.
          </p>
          
          <CTAButton onClick={handleCheckout}>QUERO MEU ACESSO AGORA</CTAButton>
        </div>
        
        {/* Drip Divider */}
        <svg className="absolute -bottom-0.5 left-0 w-full h-10 fill-bg-secondary z-10 rotate-180" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </section>

      {/* Price Section */}
      <section id="offer-section" className="bg-bg-secondary pt-8 pb-12 text-center">
        <div className="w-full max-w-[480px] md:max-w-[600px] mx-auto px-5">
          
          <div className="mb-12">
            <h2 className="text-[26px] md:text-[32px] text-accent-caramel mb-4 leading-tight">
              Descubra como transformar sua cozinha em uma renda de até R$10 mil na Páscoa, mesmo começando do zero.
            </h2>
            <p className="text-base md:text-lg text-text-sec font-normal">
              Mais de 100 receitas simples, lucrativas e testadas para você começar ainda hoje — mesmo sem experiência.
            </p>
          </div>

          <div className="bg-gradient-to-br from-accent-choco to-[#4A2818] border-2 border-accent-caramel rounded-3xl p-8 relative shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-caramel text-bg-primary py-1 px-4 rounded-full text-xs font-bold whitespace-nowrap shadow-md">
              Promoção válida apenas hoje
            </div>
            
            <p className="text-lg text-white/60 line-through mb-1">De R$97</p>
            <div className="text-[42px] md:text-[52px] font-extrabold text-cta-green font-serif mb-4 drop-shadow-[0_2px_10px_rgba(34,197,94,0.3)] animate-glow">
              Por apenas R$9,90
            </div>
            
            <CTAButton onClick={handleCheckout}>QUERO MEU ACESSO AGORA</CTAButton>
            
            <div className="flex items-center justify-center gap-4 mt-6 bg-black/20 p-2.5 rounded-full">
              <div className="flex">
                <div className="w-8 h-8 rounded-full bg-accent-caramel border-2 border-bg-secondary flex items-center justify-center text-[10px] text-bg-primary font-bold">C</div>
                <div className="w-8 h-8 rounded-full bg-accent-caramel border-2 border-bg-secondary -ml-2.5 flex items-center justify-center text-[10px] text-bg-primary font-bold">J</div>
                <div className="w-8 h-8 rounded-full bg-accent-caramel border-2 border-bg-secondary -ml-2.5 flex items-center justify-center text-[10px] text-bg-primary font-bold">F</div>
                <div className="w-8 h-8 rounded-full bg-cta-green border-2 border-bg-secondary -ml-2.5 flex items-center justify-center text-[10px] text-white font-bold"><Plus size={12} /></div>
              </div>
              <span className="text-sm text-text-sec font-medium">Mais de 3.000 pessoas já começaram</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-bg-primary">
        <div className="w-full max-w-[480px] md:max-w-[600px] mx-auto px-5">
          <h2 className="text-center text-[28px] text-accent-caramel mb-8">O Que Você Vai Aprender</h2>
          
          <div className="flex flex-col gap-4">
            {[
              "100 receitas de ovos de Páscoa",
              "Ovos de colher irresistíveis",
              "Ovos trufados premium",
              "Ovos gourmet decorados",
              "Receitas fáceis para vender rápido",
              "As receitas que mais lucram"
            ].map((benefit, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                key={i} 
                className="bg-bg-secondary border-l-4 border-accent-caramel p-4 md:p-5 rounded-lg flex items-center gap-4 shadow-md"
              >
                <Check className="text-cta-green shrink-0" size={24} />
                <span className="text-base font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-bg-primary overflow-hidden">
        <h2 className="text-center text-[28px] text-accent-caramel mb-2">Veja Quem Já Começou</h2>
        <div className="w-full overflow-hidden relative py-5">
          <div className="flex gap-5 w-max animate-slide">
            {[1, 2].map((set) => (
              <React.Fragment key={set}>
                <div className="bg-bg-secondary w-[280px] p-5 rounded-2xl shadow-lg border border-accent-caramel/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent-choco flex items-center justify-center font-bold text-accent-caramel border-2 border-accent-caramel">CS</div>
                    <div>
                      <div className="font-semibold text-[15px]">Camila Souza</div>
                      <div className="text-[#FBBF24] text-xs mt-0.5">★★★★★</div>
                    </div>
                  </div>
                  <p className="text-sm text-text-sec italic">"Eu nunca tinha feito ovos antes e consegui vender meus primeiros na primeira semana."</p>
                </div>
                <div className="bg-bg-secondary w-[280px] p-5 rounded-2xl shadow-lg border border-accent-caramel/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent-choco flex items-center justify-center font-bold text-accent-caramel border-2 border-accent-caramel">JM</div>
                    <div>
                      <div className="font-semibold text-[15px]">Juliana Martins</div>
                      <div className="text-[#FBBF24] text-xs mt-0.5">★★★★★</div>
                    </div>
                  </div>
                  <p className="text-sm text-text-sec italic">"As receitas são muito fáceis e os ovos ficam lindos. Clientes amaram!"</p>
                </div>
                <div className="bg-bg-secondary w-[280px] p-5 rounded-2xl shadow-lg border border-accent-caramel/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent-choco flex items-center justify-center font-bold text-accent-caramel border-2 border-accent-caramel">FC</div>
                    <div>
                      <div className="font-semibold text-[15px]">Fernanda Costa</div>
                      <div className="text-[#FBBF24] text-xs mt-0.5">★★★★★</div>
                    </div>
                  </div>
                  <p className="text-sm text-text-sec italic">"Comprei por curiosidade e acabei fazendo renda extra na Páscoa. Recomendo muito."</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Scarcity */}
      <div className="w-full max-w-[480px] md:max-w-[600px] mx-auto px-5 mb-10">
        <div className="bg-accent-caramel/10 p-5 text-center rounded-xl border border-dashed border-accent-caramel">
          <span className="text-base font-semibold text-accent-caramel">
            Restam 
            <motion.span 
              key={spots}
              initial={{ scale: 1.3, backgroundColor: '#ef4444' }}
              animate={{ scale: 1, backgroundColor: 'var(--color-accent-choco)' }}
              className="inline-block text-white py-0.5 px-2 rounded font-extrabold mx-1.5"
            >
              {spots}
            </motion.span> 
            vagas com preço promocional
          </span>
        </div>
      </div>

      {/* Guarantee */}
      <section className="py-12 px-5 bg-bg-secondary text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-[#FBBF24] to-accent-caramel rounded-full mx-auto mb-5 flex items-center justify-center shadow-[0_10px_25px_rgba(212,163,115,0.4)] border-4 border-bg-primary">
          <ShieldCheck className="w-10 h-10 text-bg-primary" fill="currentColor" />
        </div>
        <h3 className="text-[22px] text-accent-caramel mb-2.5">Garantia Incondicional de 7 Dias</h3>
        <p className="text-sm text-text-sec max-w-[300px] mx-auto">
          Se você não gostar do material, devolvemos 100% do seu dinheiro. Sem perguntas.
        </p>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-bg-primary">
        <div className="w-full max-w-[480px] md:max-w-[600px] mx-auto px-5">
          <h2 className="text-center text-[28px] text-accent-caramel mb-8">Perguntas Frequentes</h2>
          
          <div className="flex flex-col gap-2.5">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-bg-secondary rounded-lg overflow-hidden border border-white/5">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-4 md:px-5 md:py-4 font-semibold text-[15px] flex justify-between items-center text-left text-text-main"
                >
                  {faq.q}
                  <Plus 
                    className={`text-accent-caramel shrink-0 transition-transform duration-300 ${activeFaq === i ? 'rotate-45' : ''}`} 
                    size={20} 
                  />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 md:px-5 text-sm text-text-sec overflow-hidden"
                    >
                      <div className="pb-4">{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pt-16 pb-20 text-center bg-gradient-to-t from-bg-secondary to-bg-primary">
        <div className="w-full max-w-[480px] md:max-w-[600px] mx-auto px-5">
          <h2 className="text-[32px] text-accent-caramel mb-4">Comece Hoje Mesmo</h2>
          <p className="text-base text-text-sec mb-8">
            Tenha acesso imediato às receitas e comece a produzir ainda hoje.
          </p>
          
          <div className="flex flex-col gap-4">
            <CTAButton onClick={handleCheckout}>Quero meu acesso</CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
