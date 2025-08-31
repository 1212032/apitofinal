import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickAccessMenu = () => {
  const quickAccessItems = [
    {
      title: 'Resultados ao Vivo',
      description: 'Acompanha todos os jogos em tempo real',
      icon: 'Radio',
      path: '/live-results-hub',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      stats: '3 jogos ao vivo'
    },
    {
      title: 'Estatísticas Profundas',
      description: 'Análises detalhadas e comparações',
      icon: 'BarChart3',
      path: '/deep-statistics-analytics',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      stats: '247 métricas'
    },
    {
      title: 'Equipas & Jogadores',
      description: 'Perfis completos e históricos',
      icon: 'Users',
      path: '/teams-players-profiles',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      stats: '18 equipas'
    },
    {
      title: 'Análise de Especialistas',
      description: 'Previsões e comentários profissionais',
      icon: 'Brain',
      path: '/expert-analysis-predictions',
      color: 'text-cta',
      bgColor: 'bg-cta/10',
      stats: '12 especialistas'
    }
  ];

  const competitions = [
    {
      name: 'Primeira Liga',
      matches: 8,
      icon: 'Trophy',
      status: 'live'
    },
    {
      name: 'Liga Portugal 2',
      matches: 12,
      icon: 'Award',
      status: 'upcoming'
    },
    {
      name: 'Taça de Portugal',
      matches: 4,
      icon: 'Star',
      status: 'finished'
    },
    {
      name: 'Liga dos Campeões',
      matches: 2,
      icon: 'Crown',
      status: 'upcoming'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'text-secondary';
      case 'upcoming':
        return 'text-accent';
      case 'finished':
        return 'text-muted-foreground';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'live':
        return 'Ao Vivo';
      case 'upcoming':
        return 'Próximos';
      case 'finished':
        return 'Terminados';
      default:
        return '';
    }
  };

  return (
    <section className="py-12 bg-background">
      <div className="container-brand">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-brand-primary mb-2">
            Acesso Rápido
          </h2>
          <p className="text-muted-foreground">
            Navega diretamente para as secções mais populares
          </p>
        </div>

        {/* Quick Access Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {quickAccessItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className="card-elevated p-6 hover:shadow-brand transition-all duration-300 smooth-interaction group"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${item?.bgColor} mb-4 group-hover:scale-110 transition-transform`}>
                <Icon 
                  name={item?.icon} 
                  size={24} 
                  className={item?.color}
                />
              </div>
              
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {item?.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-3">
                {item?.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {item?.stats}
                </span>
                <Icon 
                  name="ArrowRight" 
                  size={16} 
                  className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Competitions Overview */}
        <div className="card-elevated p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-brand-primary">
              Competições em Destaque
            </h3>
            <Link 
              to="/live-results-hub"
              className="text-sm text-primary hover:text-primary/80 transition-colors flex items-center space-x-1"
            >
              <span>Ver todas</span>
              <Icon name="ArrowRight" size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {competitions?.map((competition) => (
              <div
                key={competition?.name}
                className="flex items-center space-x-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
                  <Icon 
                    name={competition?.icon} 
                    size={20} 
                    className="text-primary"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">
                    {competition?.name}
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-muted-foreground">
                      {competition?.matches} jogos
                    </span>
                    <span className={`font-medium ${getStatusColor(competition?.status)}`}>
                      {getStatusText(competition?.status)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickAccessMenu;