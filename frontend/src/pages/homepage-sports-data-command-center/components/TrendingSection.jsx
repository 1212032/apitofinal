import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingSection = () => {
  const trendingTopics = [
    {
      id: 1,
      type: 'statistic',
      title: 'Benfica mantém invencibilidade em casa',
      description: '23 jogos consecutivos sem perder na Luz - recorde da época',
      engagement: '2.4k',
      timeAgo: '2h',
      icon: 'TrendingUp',
      category: 'Primeira Liga'
    },
    {
      id: 2,
      type: 'discussion',
      title: 'Debate: Melhor médio português da atualidade?',
      description: 'Bruno Fernandes vs Bernardo Silva - comunidade dividida',
      engagement: '1.8k',
      timeAgo: '4h',
      icon: 'MessageCircle',
      category: 'Comunidade'
    },
    {
      id: 3,
      type: 'prediction',
      title: 'Porto favorito para o Clássico',
      description: '73% dos analistas preveem vitória portista no Dragão',
      engagement: '3.1k',
      timeAgo: '6h',
      icon: 'Target',
      category: 'Análise'
    },
    {
      id: 4,
      type: 'breaking',
      title: 'Transferência confirmada!',
      description: 'Jovem promessa assina pelo Sporting até 2028',
      engagement: '5.2k',
      timeAgo: '1h',
      icon: 'Zap',
      category: 'Mercado'
    }
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case 'statistic':
        return 'text-secondary';
      case 'discussion':
        return 'text-accent';
      case 'prediction':
        return 'text-primary';
      case 'breaking':
        return 'text-cta';
      default:
        return 'text-muted-foreground';
    }
  };

  const getTypeBg = (type) => {
    switch (type) {
      case 'statistic':
        return 'bg-secondary/10';
      case 'discussion':
        return 'bg-accent/10';
      case 'prediction':
        return 'bg-primary/10';
      case 'breaking':
        return 'bg-cta/10';
      default:
        return 'bg-muted';
    }
  };

  return (
    <section className="py-12 bg-background">
      <div className="container-brand">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-brand-primary mb-2">
              Em Destaque
            </h2>
            <p className="text-muted-foreground">
              Os tópicos mais quentes da comunidade portuguesa
            </p>
          </div>
          
          <Button variant="outline" iconName="Filter" iconPosition="left">
            Filtrar
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trendingTopics?.map((topic) => (
            <div
              key={topic?.id}
              className="card-elevated p-6 hover:shadow-brand transition-all duration-300 smooth-interaction cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full ${getTypeBg(topic?.type)} flex items-center justify-center`}>
                    <Icon 
                      name={topic?.icon} 
                      size={20} 
                      className={getTypeColor(topic?.type)}
                    />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {topic?.category}
                    </span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <Icon name="Heart" size={14} />
                    <span className="text-sm font-medium">{topic?.engagement}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {topic?.timeAgo}
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {topic?.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {topic?.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <button className="flex items-center space-x-1 hover:text-foreground transition-colors">
                    <Icon name="MessageCircle" size={16} />
                    <span>Comentar</span>
                  </button>
                  <button className="flex items-center space-x-1 hover:text-foreground transition-colors">
                    <Icon name="Share2" size={16} />
                    <span>Partilhar</span>
                  </button>
                </div>
                
                <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
                  Ver mais
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg" iconName="Plus" iconPosition="left">
            Ver Todos os Destaques
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;