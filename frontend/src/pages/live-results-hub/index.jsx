import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';

import Button from '../../components/ui/Button';
import LiveMatchCard from './components/LiveMatchCard';
import FilterBar from './components/FilterBar';
import LiveCommentary from './components/LiveCommentary';
import CalendarView from './components/CalendarView';
import MatchStatistics from './components/MatchStatistics';

const LiveResultsHub = () => {
  const [filters, setFilters] = useState({
    league: 'all',
    status: 'all',
    date: 'today',
    search: ''
  });
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list', 'calendar', 'statistics'

  // Mock matches data
  const mockMatches = [
    {
      id: 1,
      league: 'Primeira Liga',
      status: 'live',
      minute: 78,
      homeTeam: {
        name: 'Sporting CP',
        logo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop&crop=center'
      },
      awayTeam: {
        name: 'SL Benfica',
        logo: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=100&h=100&fit=crop&crop=center'
      },
      homeScore: 2,
      awayScore: 1,
      stats: {
        possession: { home: 58, away: 42 },
        shotsOnTarget: { home: 6, away: 3 },
        corners: { home: 7, away: 4 }
      },
      events: [
        {
          minute: 75,
          type: 'goal',
          player: 'Pedro Gonçalves',
          team: 'Sporting CP'
        },
        {
          minute: 68,
          type: 'card',
          player: 'Otamendi',
          team: 'SL Benfica'
        }
      ],
      headToHead: {
        homeWins: 3,
        draws: 1,
        awayWins: 1
      }
    },
    {
      id: 2,
      league: 'Premier League',
      status: 'live',
      minute: 45,
      homeTeam: {
        name: 'Manchester City',
        logo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=100&h=100&fit=crop&crop=center'
      },
      awayTeam: {
        name: 'Liverpool',
        logo: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=100&h=100&fit=crop&crop=center'
      },
      homeScore: 1,
      awayScore: 1,
      stats: {
        possession: { home: 52, away: 48 },
        shotsOnTarget: { home: 4, away: 5 },
        corners: { home: 3, away: 6 }
      },
      events: [
        {
          minute: 23,
          type: 'goal',
          player: 'Haaland',
          team: 'Manchester City'
        },
        {
          minute: 38,
          type: 'goal',
          player: 'Salah',
          team: 'Liverpool'
        }
      ],
      headToHead: {
        homeWins: 2,
        draws: 2,
        awayWins: 1
      }
    },
    {
      id: 3,
      league: 'La Liga',
      status: 'finished',
      minute: 90,
      homeTeam: {
        name: 'Real Madrid',
        logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=100&h=100&fit=crop&crop=center'
      },
      awayTeam: {
        name: 'FC Barcelona',
        logo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop&crop=center'
      },
      homeScore: 3,
      awayScore: 1,
      stats: {
        possession: { home: 45, away: 55 },
        shotsOnTarget: { home: 7, away: 4 },
        corners: { home: 5, away: 8 }
      },
      events: [
        {
          minute: 89,
          type: 'goal',
          player: 'Benzema',
          team: 'Real Madrid'
        }
      ],
      headToHead: {
        homeWins: 2,
        draws: 0,
        awayWins: 3
      }
    },
    {
      id: 4,
      league: 'Primeira Liga',
      status: 'upcoming',
      kickoff: new Date(Date.now() + 7200000), // 2 hours from now
      homeTeam: {
        name: 'FC Porto',
        logo: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=100&h=100&fit=crop&crop=center'
      },
      awayTeam: {
        name: 'SC Braga',
        logo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=100&h=100&fit=crop&crop=center'
      },
      homeScore: 0,
      awayScore: 0,
      headToHead: {
        homeWins: 4,
        draws: 1,
        awayWins: 0
      }
    }
  ];

  const filteredMatches = mockMatches?.filter(match => {
    if (filters?.league !== 'all' && match?.league?.toLowerCase()?.replace(' ', '-') !== filters?.league) return false;
    if (filters?.status !== 'all' && match?.status !== filters?.status) return false;
    if (filters?.search && !match?.homeTeam?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) && 
        !match?.awayTeam?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase())) return false;
    return true;
  });

  const liveMatches = filteredMatches?.filter(match => match?.status === 'live');
  const finishedMatches = filteredMatches?.filter(match => match?.status === 'finished');
  const upcomingMatches = filteredMatches?.filter(match => match?.status === 'upcoming');

  useEffect(() => {
    document.title = 'Resultados ao Vivo - ApitoFinal';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-brand py-6">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Resultados ao Vivo
            </h1>
            <p className="text-muted-foreground">
              Acompanha todos os jogos em tempo real com comentários em português
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
              <span className="font-mono">{liveMatches?.length} jogos ao vivo</span>
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex bg-muted rounded-lg p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1.5 text-xs rounded transition-colors flex items-center space-x-1 ${
                  viewMode === 'list' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name="List" size={14} />
                <span>Lista</span>
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-3 py-1.5 text-xs rounded transition-colors flex items-center space-x-1 ${
                  viewMode === 'calendar' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name="Calendar" size={14} />
                <span>Calendário</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar filters={filters} onFiltersChange={setFilters} />

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-3">
            {viewMode === 'list' && (
              <div className="space-y-6">
                {/* Live Matches */}
                {liveMatches?.length > 0 && (
                  <section>
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="w-3 h-3 bg-secondary rounded-full animate-pulse-live"></div>
                      <h2 className="text-xl font-semibold text-foreground">
                        Ao Vivo ({liveMatches?.length})
                      </h2>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {liveMatches?.map(match => (
                        <div key={match?.id} onClick={() => setSelectedMatch(match)}>
                          <LiveMatchCard match={match} />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Upcoming Matches */}
                {upcomingMatches?.length > 0 && (
                  <section>
                    <div className="flex items-center space-x-2 mb-4">
                      <Icon name="Clock" size={20} className="text-accent" />
                      <h2 className="text-xl font-semibold text-foreground">
                        Próximos Jogos ({upcomingMatches?.length})
                      </h2>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {upcomingMatches?.map(match => (
                        <div key={match?.id} onClick={() => setSelectedMatch(match)}>
                          <LiveMatchCard match={match} />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Finished Matches */}
                {finishedMatches?.length > 0 && (
                  <section>
                    <div className="flex items-center space-x-2 mb-4">
                      <Icon name="CheckCircle" size={20} className="text-muted-foreground" />
                      <h2 className="text-xl font-semibold text-foreground">
                        Resultados Finais ({finishedMatches?.length})
                      </h2>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {finishedMatches?.map(match => (
                        <div key={match?.id} onClick={() => setSelectedMatch(match)}>
                          <LiveMatchCard match={match} />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* No Results */}
                {filteredMatches?.length === 0 && (
                  <div className="text-center py-12">
                    <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Nenhum jogo encontrado
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Tenta ajustar os filtros para encontrar os jogos que procuras
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setFilters({
                        league: 'all',
                        status: 'all',
                        date: 'today',
                        search: ''
                      })}
                    >
                      Limpar Filtros
                    </Button>
                  </div>
                )}
              </div>
            )}

            {viewMode === 'calendar' && (
              <CalendarView 
                onDateSelect={setSelectedDate} 
                selectedDate={selectedDate} 
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Live Commentary */}
            {liveMatches?.length > 0 && (
              <LiveCommentary matchId={liveMatches?.[0]?.id} />
            )}

            {/* Match Statistics */}
            {selectedMatch && (
              <MatchStatistics matchId={selectedMatch?.id} />
            )}

            {/* Quick Navigation */}
            <div className="bg-card border rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Icon name="Navigation" size={20} className="mr-2 text-primary" />
                Navegação Rápida
              </h3>
              
              <div className="space-y-2">
                <Link
                  to="/homepage-sports-data-command-center"
                  className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors text-sm"
                >
                  <Icon name="BarChart3" size={16} />
                  <span>Centro de Comando</span>
                </Link>
                
                <Link
                  to="/deep-statistics-analytics"
                  className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors text-sm"
                >
                  <Icon name="TrendingUp" size={16} />
                  <span>Estatísticas Profundas</span>
                </Link>
                
                <Link
                  to="/teams-players-profiles"
                  className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors text-sm"
                >
                  <Icon name="Users" size={16} />
                  <span>Equipas & Jogadores</span>
                </Link>
                
                <Link
                  to="/expert-analysis-predictions"
                  className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-colors text-sm"
                >
                  <Icon name="Brain" size={16} />
                  <span>Análises de Especialistas</span>
                </Link>
              </div>
            </div>

            {/* Advertising Space */}
            <div className="bg-gradient-live rounded-lg p-6 text-center text-white">
              <Icon name="Zap" size={32} className="mx-auto mb-3" />
              <h4 className="font-semibold mb-2">Nunca Percas um Golo!</h4>
              <p className="text-sm opacity-90 mb-4">
                Recebe notificações instantâneas dos teus jogos favoritos
              </p>
              <Button variant="secondary" size="sm" fullWidth>
                Ativar Notificações
              </Button>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t mt-12">
        <div className="container-brand py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="flex items-center justify-center w-8 h-8 bg-gradient-live rounded-lg">
                <Icon name="Zap" size={20} color="white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-brand-primary">ApitoFinal</span>
                <span className="text-xs text-muted-foreground font-mono">Sports Intelligence</span>
              </div>
            </div>
            
            <div className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} ApitoFinal. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LiveResultsHub;