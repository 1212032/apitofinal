import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import LiveMatchCard from './components/LiveMatchCard';
import TrendingSection from './components/TrendingSection';
import StatisticOfTheDay from './components/StatisticOfTheDay';
import QuickAccessMenu from './components/QuickAccessMenu';
import CommunityFeed from './components/CommunityFeed';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const HomepageSportsDataCommandCenter = () => {
  const [liveMatches, setLiveMatches] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState(15247);

  // Mock live matches data
  useEffect(() => {
    const mockMatches = [
      {
        id: 1,
        competition: 'Primeira Liga',
        homeTeam: { name: 'SL Benfica', logo: '' },
        awayTeam: { name: 'SC Braga', logo: '' },
        homeScore: 2,
        awayScore: 1,
        time: '67',
        status: 'live',
        stats: {
          possession: 64,
          shots: '8-4',
          corners: '5-2'
        }
      },
      {
        id: 2,
        competition: 'Primeira Liga',
        homeTeam: { name: 'FC Porto', logo: '' },
        awayTeam: { name: 'Sporting CP', logo: '' },
        homeScore: 1,
        awayScore: 1,
        time: '45+2',
        status: 'live',
        stats: {
          possession: 52,
          shots: '6-7',
          corners: '3-4'
        }
      },
      {
        id: 3,
        competition: 'Liga Portugal 2',
        homeTeam: { name: 'CD Mafra', logo: '' },
        awayTeam: { name: 'FC Penafiel', logo: '' },
        homeScore: 0,
        awayScore: 2,
        time: 'Final',
        status: 'finished'
      },
      {
        id: 4,
        competition: 'Primeira Liga',
        homeTeam: { name: 'Vitória SC', logo: '' },
        awayTeam: { name: 'Rio Ave FC', logo: '' },
        homeScore: 0,
        awayScore: 0,
        time: '20:00',
        status: 'upcoming'
      },
      {
        id: 5,
        competition: 'Taça de Portugal',
        homeTeam: { name: 'CD Aves', logo: '' },
        awayTeam: { name: 'Moreirense FC', logo: '' },
        homeScore: 3,
        awayScore: 1,
        time: 'Final',
        status: 'finished'
      },
      {
        id: 6,
        competition: 'Liga Portugal 2',
        homeTeam: { name: 'Académico Viseu', logo: '' },
        awayTeam: { name: 'CD Feirense', logo: '' },
        homeScore: 1,
        awayScore: 0,
        time: '21:30',
        status: 'upcoming'
      }
    ];

    setLiveMatches(mockMatches);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 10) - 5);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const liveMatchesOnly = liveMatches?.filter(match => match?.status === 'live');
  const upcomingMatches = liveMatches?.filter(match => match?.status === 'upcoming');
  const finishedMatches = liveMatches?.filter(match => match?.status === 'finished');

  return (
    <>
      <Helmet>
        <title>Centro de Comando - ApitoFinal | Dados Desportivos em Tempo Real</title>
        <meta 
          name="description" 
          content="O centro de comando definitivo para dados desportivos portugueses. Resultados ao vivo, estatísticas profundas e análises da Primeira Liga, Liga Portugal 2 e competições europeias." 
        />
        <meta name="keywords" content="futebol português, primeira liga, resultados ao vivo, estatísticas, benfica, porto, sporting" />
        <meta property="og:title" content="Centro de Comando - ApitoFinal" />
        <meta property="og:description" content="Dados desportivos em tempo real do futebol português" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <HeroSection />

        {/* Live Matches Section */}
        <section className="py-12 bg-background">
          <div className="container-brand">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-brand-primary mb-2">
                  Jogos ao Vivo
                </h2>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
                  <span className="font-mono">{onlineUsers?.toLocaleString()} adeptos online</span>
                </div>
              </div>
              
              <Button variant="outline" iconName="RefreshCw" iconPosition="left">
                Atualizar
              </Button>
            </div>

            {liveMatchesOnly?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {liveMatchesOnly?.map((match) => (
                  <LiveMatchCard key={match?.id} match={match} />
                ))}
              </div>
            ) : (
              <div className="card-elevated p-8 text-center mb-8">
                <Icon name="Clock" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Nenhum jogo ao vivo</h3>
                <p className="text-muted-foreground">
                  Os próximos jogos começam em breve. Fica atento!
                </p>
              </div>
            )}

            {/* Upcoming and Recent Matches */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upcoming Matches */}
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                  <Icon name="Clock" size={20} />
                  <span>Próximos Jogos</span>
                </h3>
                <div className="space-y-4">
                  {upcomingMatches?.slice(0, 3)?.map((match) => (
                    <LiveMatchCard key={match?.id} match={match} />
                  ))}
                </div>
              </div>

              {/* Recent Results */}
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                  <Icon name="CheckCircle" size={20} />
                  <span>Resultados Recentes</span>
                </h3>
                <div className="space-y-4">
                  {finishedMatches?.slice(0, 3)?.map((match) => (
                    <LiveMatchCard key={match?.id} match={match} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access Menu */}
        <QuickAccessMenu />

        {/* Statistic of the Day */}
        <StatisticOfTheDay />

        {/* Trending Section */}
        <TrendingSection />

        {/* Community Feed */}
        <CommunityFeed />

        {/* Newsletter Section */}
        <section className="py-12 bg-gradient-live text-white">
          <div className="container-brand text-center">
            <div className="max-w-2xl mx-auto">
              <Icon name="Mail" size={48} className="mx-auto mb-6 opacity-80" />
              <h2 className="text-3xl font-bold mb-4">
                Nunca Percas um Momento
              </h2>
              <p className="text-lg mb-8 text-white/90">
                Recebe notificações instantâneas dos golos, cartões e momentos decisivos dos teus jogos favoritos.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="O teu email"
                  className="w-full px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <Button 
                  variant="secondary" 
                  size="lg"
                  iconName="Bell"
                  iconPosition="left"
                  className="whitespace-nowrap"
                >
                  Subscrever
                </Button>
              </div>
              
              <p className="text-sm text-white/70 mt-4">
                Mais de 50.000 adeptos já subscreveram. Cancela quando quiseres.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-card border-t py-12">
          <div className="container-brand">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-gradient-live rounded-lg">
                    <Icon name="Zap" size={20} color="white" />
                  </div>
                  <div>
                    <span className="text-xl font-bold text-brand-primary">ApitoFinal</span>
                    <div className="text-xs text-muted-foreground font-mono">Sports Intelligence</div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  A plataforma definitiva para dados desportivos portugueses. 
                  Transformamos APIs em insights apaixonantes para todos os adeptos.
                </p>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
                  <span>Dados atualizados em tempo real</span>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Navegação</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="/live-results-hub" className="hover:text-foreground transition-colors">Resultados ao Vivo</a></li>
                  <li><a href="/deep-statistics-analytics" className="hover:text-foreground transition-colors">Estatísticas</a></li>
                  <li><a href="/teams-players-profiles" className="hover:text-foreground transition-colors">Equipas & Jogadores</a></li>
                  <li><a href="/expert-analysis-predictions" className="hover:text-foreground transition-colors">Análises</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Comunidade</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Fórum</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Previsões</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Conquistas</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Suporte</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t mt-8 pt-8 flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} ApitoFinal. Todos os direitos reservados.
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Icon name="Twitter" size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Icon name="Facebook" size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Icon name="Instagram" size={20} />
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomepageSportsDataCommandCenter;