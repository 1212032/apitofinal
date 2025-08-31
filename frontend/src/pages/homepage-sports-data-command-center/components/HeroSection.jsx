import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeOfDay, setTimeOfDay] = useState('morning');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      const hour = now?.getHours();
      if (hour >= 6 && hour < 12) {
        setTimeOfDay('morning');
      } else if (hour >= 12 && hour < 18) {
        setTimeOfDay('afternoon');
      } else {
        setTimeOfDay('evening');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getHeroContent = () => {
    switch (timeOfDay) {
      case 'morning':
        return {
          title: 'Bom Dia, Adepto!',
          subtitle: 'Prepara-te para mais um dia de futebol português',
          description: 'Hoje temos 8 jogos da Primeira Liga e 12 da Liga Portugal 2. Não percas nenhum momento!',
          cta: 'Ver Jogos de Hoje',
          icon: 'Sunrise'
        };
      case 'afternoon':
        return {
          title: 'Ação ao Vivo!',
          subtitle: 'Os jogos estão a decorrer neste momento',
          description: '3 jogos em direto com mais de 15.000 adeptos a acompanhar. Junta-te à emoção!',
          cta: 'Ver Ao Vivo',
          icon: 'Radio'
        };
      case 'evening':
        return {
          title: 'Resumo do Dia',
          subtitle: 'Revê os melhores momentos de hoje',
          description: 'Golos espetaculares, estatísticas surpreendentes e análises dos nossos especialistas.',
          cta: 'Ver Destaques',
          icon: 'Star'
        };
      default:
        return {
          title: 'ApitoFinal',
          subtitle: 'A tua fonte de dados desportivos',
          description: 'Estatísticas em tempo real, análises profundas e a comunidade mais apaixonada.',
          cta: 'Explorar',
          icon: 'Zap'
        };
    }
  };

  const heroContent = getHeroContent();

  return (
    <div className="relative bg-gradient-live text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-20 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-10 left-1/3 w-40 h-40 border border-white/20 rounded-full"></div>
      </div>
      <div className="relative container-brand py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full">
              <Icon name={heroContent?.icon} size={32} color="white" />
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold mb-4 animate-fade-in">
            {heroContent?.title}
          </h1>
          
          <p className="text-xl lg:text-2xl mb-6 text-white/90 animate-fade-in">
            {heroContent?.subtitle}
          </p>
          
          <p className="text-lg mb-8 text-white/80 max-w-2xl mx-auto animate-fade-in">
            {heroContent?.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
            <Button 
              variant="secondary" 
              size="lg"
              iconName="Play"
              iconPosition="left"
              className="bg-white text-primary hover:bg-white/90"
            >
              {heroContent?.cta}
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              iconName="TrendingUp"
              iconPosition="left"
              className="border-white/30 text-white hover:bg-white/10"
            >
              Estatísticas
            </Button>
          </div>

          {/* Live Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">15.247</div>
              <div className="text-sm text-white/70">Adeptos Online</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">3</div>
              <div className="text-sm text-white/70">Jogos ao Vivo</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">127</div>
              <div className="text-sm text-white/70">Golos Hoje</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">30s</div>
              <div className="text-sm text-white/70">Última Atualização</div>
            </div>
          </div>

          {/* Time Display */}
          <div className="mt-8 text-center">
            <div className="text-sm text-white/60 font-mono">
              {currentTime?.toLocaleTimeString('pt-PT', { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit'
              })} • {currentTime?.toLocaleDateString('pt-PT', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;