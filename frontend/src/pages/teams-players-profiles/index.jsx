import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import TeamCard from './components/TeamCard';
import PlayerCard from './components/PlayerCard';
import FilterTabs from './components/FilterTabs';
import SearchAndSort from './components/SearchAndSort';
import StatsOverview from './components/StatsOverview';
import FeaturedSection from './components/FeaturedSection';
import RecentNews from './components/RecentNews';

const TeamsPlayersProfiles = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  // Mock data for teams
  const teamsData = [
    {
      id: 1,
      name: "FC Porto",
      league: "Liga Portugal",
      city: "Porto",
      logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop",
      position: 1,
      stats: { wins: 18, draws: 4, losses: 2, points: 58 },
      form: "VVVEV",
      squadSize: 28,
      portuguesePlayers: 15,
      isPortuguese: true
    },
    {
      id: 2,
      name: "SL Benfica",
      league: "Liga Portugal",
      city: "Lisboa",
      logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop",
      position: 2,
      stats: { wins: 17, draws: 5, losses: 2, points: 56 },
      form: "VEVVV",
      squadSize: 30,
      portuguesePlayers: 12,
      isPortuguese: true
    },
    {
      id: 3,
      name: "Sporting CP",
      league: "Liga Portugal",
      city: "Lisboa",
      logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop",
      position: 3,
      stats: { wins: 15, draws: 6, losses: 3, points: 51 },
      form: "VVEVD",
      squadSize: 27,
      portuguesePlayers: 14,
      isPortuguese: true
    },
    {
      id: 4,
      name: "Manchester City",
      league: "Premier League",
      city: "Manchester",
      logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop",
      position: 1,
      stats: { wins: 20, draws: 3, losses: 1, points: 63 },
      form: "VVVVV",
      squadSize: 25,
      portuguesePlayers: 3,
      isPortuguese: false
    }
  ];

  // Mock data for players
  const playersData = [
    {
      id: 1,
      name: "Cristiano Ronaldo",
      team: "Al Nassr",
      position: "ATA",
      number: 7,
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      rating: 8.9,
      age: 39,
      marketValue: "15M €",
      caps: 206,
      stats: { goals: 35, assists: 12, matches: 28, minutes: 2450 },
      isPortuguese: true
    },
    {
      id: 2,
      name: "Bruno Fernandes",
      team: "Manchester United",
      position: "MED",
      number: 8,
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      rating: 8.7,
      age: 29,
      marketValue: "85M €",
      caps: 67,
      stats: { goals: 12, assists: 18, matches: 32, minutes: 2880 },
      isPortuguese: true
    },
    {
      id: 3,
      name: "Rúben Dias",
      team: "Manchester City",
      position: "DEF",
      number: 3,
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      rating: 8.5,
      age: 27,
      marketValue: "80M €",
      caps: 45,
      stats: { goals: 2, assists: 3, matches: 30, minutes: 2700 },
      isPortuguese: true
    },
    {
      id: 4,
      name: "Erling Haaland",
      team: "Manchester City",
      position: "ATA",
      number: 9,
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      rating: 9.2,
      age: 24,
      marketValue: "180M €",
      caps: 29,
      stats: { goals: 42, assists: 8, matches: 35, minutes: 3150 },
      isPortuguese: false
    }
  ];

  // Mock stats overview
  const statsOverview = [
    {
      icon: "Users",
      value: "1.247",
      label: "Equipas Registadas",
      change: 12
    },
    {
      icon: "User",
      value: "15.892",
      label: "Jogadores Ativos",
      change: 8
    },
    {
      icon: "Flag",
      value: "3.456",
      label: "Jogadores Portugueses",
      change: 15
    },
    {
      icon: "Trophy",
      value: "89",
      label: "Competições Ativas",
      change: -2
    }
  ];

  // Mock featured teams
  const featuredTeams = [
    {
      name: "FC Porto",
      league: "Liga Portugal",
      logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop",
      position: 1,
      isPortuguese: true
    },
    {
      name: "SL Benfica",
      league: "Liga Portugal",
      logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop",
      position: 2,
      isPortuguese: true
    },
    {
      name: "Sporting CP",
      league: "Liga Portugal",
      logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&h=100&fit=crop",
      position: 3,
      isPortuguese: true
    }
  ];

  // Mock featured players
  const featuredPlayers = [
    {
      name: "Cristiano Ronaldo",
      team: "Al Nassr",
      position: "ATA",
      number: 7,
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
      rating: 8.9,
      isPortuguese: true
    },
    {
      name: "Bruno Fernandes",
      team: "Manchester United",
      position: "MED",
      number: 8,
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      rating: 8.7,
      isPortuguese: true
    },
    {
      name: "Rúben Dias",
      team: "Manchester City",
      position: "DEF",
      number: 3,
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      rating: 8.5,
      isPortuguese: true
    }
  ];

  // Mock recent news
  const recentNews = [
    {
      title: "Bruno Fernandes renova contrato com o Manchester United até 2027",
      excerpt: "O capitão da seleção portuguesa assinou uma extensão de contrato que o mantém em Old Trafford pelos próximos anos.",
      category: "Transferências",
      author: "João Silva",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=200&h=150&fit=crop",
      views: "2.3k",
      comments: 45
    },
    {
      title: "FC Porto vence Sporting por 2-1 no Clássico do Dragão",
      excerpt: "Os dragões conquistaram mais três pontos importantes na luta pelo título da Liga Portugal.",
      category: "Resultados",
      author: "Maria Santos",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200&h=150&fit=crop",
      views: "5.7k",
      comments: 128
    },
    {
      title: "Rúben Dias eleito melhor defesa da Premier League em janeiro",
      excerpt: "O internacional português foi reconhecido pela sua excelente forma no Manchester City.",
      category: "Prémios",
      author: "Pedro Costa",
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=150&fit=crop",
      views: "1.9k",
      comments: 67
    }
  ];

  // Filter tabs configuration
  const filterTabs = [
    { id: 'all', label: 'Todos', icon: 'Grid3X3', count: teamsData?.length + playersData?.length },
    { id: 'teams', label: 'Equipas', icon: 'Shield', count: teamsData?.length },
    { id: 'players', label: 'Jogadores', icon: 'User', count: playersData?.length },
    { id: 'portuguese', label: 'Portugueses', icon: 'Flag', count: [...teamsData, ...playersData]?.filter(item => item?.isPortuguese)?.length }
  ];

  // Sort options
  const sortOptions = [
    { value: 'rating', label: 'Melhor Rating' },
    { value: 'name', label: 'Nome A-Z' },
    { value: 'position', label: 'Posição' },
    { value: 'recent', label: 'Mais Recentes' }
  ];

  // Filter and sort logic
  const filteredData = useMemo(() => {
    let data = [];
    
    if (activeTab === 'all') {
      data = [...teamsData, ...playersData];
    } else if (activeTab === 'teams') {
      data = teamsData;
    } else if (activeTab === 'players') {
      data = playersData;
    } else if (activeTab === 'portuguese') {
      data = [...teamsData, ...playersData]?.filter(item => item?.isPortuguese);
    }

    // Apply search filter
    if (searchTerm) {
      data = data?.filter(item => 
        item?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        (item?.team && item?.team?.toLowerCase()?.includes(searchTerm?.toLowerCase())) ||
        (item?.league && item?.league?.toLowerCase()?.includes(searchTerm?.toLowerCase()))
      );
    }

    // Apply sorting
    data?.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'rating':
          return (b?.rating || b?.stats?.points || 0) - (a?.rating || a?.stats?.points || 0);
        case 'position':
          return (a?.position || 999) - (b?.position || 999);
        default:
          return 0;
      }
    });

    return data;
  }, [activeTab, searchTerm, sortBy]);

  return (
    <>
      <Helmet>
        <title>Equipas & Jogadores - ApitoFinal</title>
        <meta name="description" content="Perfis completos de equipas e jogadores portugueses e internacionais. Estatísticas detalhadas, históricos de carreira e análises de forma atual." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="container-brand py-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-live rounded-2xl mx-auto mb-6">
              <Icon name="Users" size={32} color="white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Equipas & Jogadores
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              Perfis completos com estatísticas detalhadas, históricos de carreira e análises de forma atual dos protagonistas do desporto português e internacional.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
              <span className="font-mono">Atualizado em tempo real</span>
            </div>
          </div>

          {/* Stats Overview */}
          <StatsOverview stats={statsOverview} />

          {/* Featured Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <FeaturedSection 
              title="Equipas em Destaque" 
              items={featuredTeams} 
              type="team" 
            />
            <FeaturedSection 
              title="Jogadores em Destaque" 
              items={featuredPlayers} 
              type="player" 
            />
          </div>

          {/* Search and Filter Section */}
          <div className="bg-card rounded-lg border p-6 mb-8">
            <div className="flex items-center space-x-2 mb-6">
              <Icon name="Search" size={24} color="var(--color-primary)" />
              <h2 className="text-xl font-bold text-foreground">Explorar Perfis</h2>
            </div>

            <FilterTabs 
              activeTab={activeTab}
              onTabChange={setActiveTab}
              tabs={filterTabs}
            />

            <SearchAndSort
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              sortBy={sortBy}
              onSortChange={setSortBy}
              sortOptions={sortOptions}
            />

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData?.map((item, index) => (
                item?.league ? (
                  <TeamCard 
                    key={`team-${item?.id}`} 
                    team={item} 
                    isPortuguese={item?.isPortuguese} 
                  />
                ) : (
                  <PlayerCard 
                    key={`player-${item?.id}`} 
                    player={item} 
                    isPortuguese={item?.isPortuguese} 
                  />
                )
              ))}
            </div>

            {filteredData?.length === 0 && (
              <div className="text-center py-12">
                <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Nenhum resultado encontrado
                </h3>
                <p className="text-muted-foreground">
                  Tente ajustar os filtros ou termo de pesquisa
                </p>
              </div>
            )}
          </div>

          {/* Recent News */}
          <RecentNews news={recentNews} />
        </main>

        {/* Footer */}
        <footer className="bg-card border-t mt-16">
          <div className="container-brand py-8">
            <div className="text-center text-sm text-muted-foreground">
              <p>&copy; {new Date()?.getFullYear()} ApitoFinal. Todos os direitos reservados.</p>
              <p className="mt-2">Dados atualizados em tempo real • Última atualização: {new Date()?.toLocaleString('pt-PT')}</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default TeamsPlayersProfiles;