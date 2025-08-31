import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunityFeed = () => {
  const [activeTab, setActiveTab] = useState('discussions');

  const discussions = [
    {
      id: 1,
      author: 'João_Benfica1904',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      title: 'Análise: Porque é que o Benfica está tão forte em casa?',
      preview: 'Na minha opinião, a chave está na pressão alta nos primeiros 20 minutos...',
      replies: 47,
      likes: 156,
      timeAgo: '2h',
      category: 'Análise Tática',
      isHot: true
    },
    {
      id: 2,
      author: 'PortoEterno',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      title: 'Previsão para o Clássico: Porto vs Benfica',
      preview: 'Com base nas estatísticas dos últimos 5 jogos, acredito que...',
      replies: 89,
      likes: 234,
      timeAgo: '4h',
      category: 'Previsões',
      isHot: true
    },
    {
      id: 3,
      author: 'SportingLisboa_CP',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      title: 'Jovens talentos: O futuro do futebol português',
      preview: 'A formação portuguesa continua a surpreender. Vejam estes números...',
      replies: 23,
      likes: 78,
      timeAgo: '6h',
      category: 'Formação',
      isHot: false
    }
  ];

  const predictions = [
    {
      id: 1,
      match: 'Benfica vs Braga',
      predictor: 'AnaliseDesportiva',
      prediction: 'Benfica 2-1 Braga',
      confidence: 78,
      reasoning: 'Benfica invicto em casa, Braga com 3 derrotas seguidas fora',
      likes: 45,
      timeAgo: '1h'
    },
    {
      id: 2,
      match: 'Porto vs Sporting',
      predictor: 'TáticaPortuguesa',
      prediction: 'Porto 1-0 Sporting',
      confidence: 65,
      reasoning: 'Clássico equilibrado, vantagem casa pode decidir',
      likes: 67,
      timeAgo: '3h'
    }
  ];

  const achievements = [
    {
      id: 1,
      user: 'MiguelStats',
      achievement: 'Analista do Mês',
      description: '15 previsões corretas consecutivas',
      icon: 'Trophy',
      timeAgo: '1d'
    },
    {
      id: 2,
      user: 'CristinaFutebol',
      achievement: 'Especialista em Estatísticas',
      description: 'Contribuiu com 50 análises detalhadas',
      icon: 'Award',
      timeAgo: '2d'
    }
  ];

  const tabs = [
    { id: 'discussions', label: 'Discussões', icon: 'MessageCircle', count: discussions?.length },
    { id: 'predictions', label: 'Previsões', icon: 'Target', count: predictions?.length },
    { id: 'achievements', label: 'Conquistas', icon: 'Star', count: achievements?.length }
  ];

  const renderDiscussions = () => (
    <div className="space-y-4">
      {discussions?.map((discussion) => (
        <div key={discussion?.id} className="card-elevated p-4 hover:shadow-brand transition-all duration-300">
          <div className="flex items-start space-x-3">
            <img
              src={discussion?.avatar}
              alt={discussion?.author}
              className="w-10 h-10 rounded-full object-cover"
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-medium text-sm">{discussion?.author}</span>
                <span className="text-xs text-muted-foreground">{discussion?.timeAgo}</span>
                {discussion?.isHot && (
                  <span className="text-xs bg-cta/10 text-cta px-2 py-1 rounded-full font-medium">
                    🔥 Quente
                  </span>
                )}
              </div>
              
              <h4 className="font-semibold mb-2 hover:text-primary transition-colors cursor-pointer">
                {discussion?.title}
              </h4>
              
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {discussion?.preview}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="bg-muted px-2 py-1 rounded-full text-xs">
                    {discussion?.category}
                  </span>
                  <button className="flex items-center space-x-1 hover:text-foreground transition-colors">
                    <Icon name="MessageCircle" size={14} />
                    <span>{discussion?.replies}</span>
                  </button>
                  <button className="flex items-center space-x-1 hover:text-foreground transition-colors">
                    <Icon name="Heart" size={14} />
                    <span>{discussion?.likes}</span>
                  </button>
                </div>
                
                <Button variant="ghost" size="sm">
                  Participar
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderPredictions = () => (
    <div className="space-y-4">
      {predictions?.map((prediction) => (
        <div key={prediction?.id} className="card-elevated p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold">{prediction?.match}</h4>
            <span className="text-sm text-muted-foreground">{prediction?.timeAgo}</span>
          </div>
          
          <div className="flex items-center space-x-3 mb-3">
            <span className="font-medium text-primary">@{prediction?.predictor}</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              <span className="text-sm text-secondary font-medium">{prediction?.confidence}% confiança</span>
            </div>
          </div>
          
          <div className="bg-muted/50 rounded-lg p-3 mb-3">
            <div className="text-lg font-bold text-center mb-2">
              {prediction?.prediction}
            </div>
            <p className="text-sm text-muted-foreground text-center">
              {prediction?.reasoning}
            </p>
          </div>
          
          <div className="flex items-center justify-between">
            <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="Heart" size={14} />
              <span>{prediction?.likes} concordam</span>
            </button>
            
            <Button variant="ghost" size="sm">
              Comentar
            </Button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderAchievements = () => (
    <div className="space-y-4">
      {achievements?.map((achievement) => (
        <div key={achievement?.id} className="card-elevated p-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name={achievement?.icon} size={24} className="text-accent" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-medium">@{achievement?.user}</span>
                <span className="text-xs text-muted-foreground">{achievement?.timeAgo}</span>
              </div>
              
              <h4 className="font-semibold text-accent mb-1">
                {achievement?.achievement}
              </h4>
              
              <p className="text-sm text-muted-foreground">
                {achievement?.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'discussions':
        return renderDiscussions();
      case 'predictions':
        return renderPredictions();
      case 'achievements':
        return renderAchievements();
      default:
        return renderDiscussions();
    }
  };

  return (
    <section className="py-12 bg-surface">
      <div className="container-brand">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-brand-primary mb-2">
            Comunidade ApitoFinal
          </h2>
          <p className="text-muted-foreground">
            Junta-te às discussões mais apaixonantes do futebol português
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="flex space-x-1 bg-card rounded-lg p-1">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeTab === tab?.id
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activeTab === tab?.id
                      ? 'bg-primary-foreground/20'
                      : 'bg-muted'
                  }`}>
                    {tab?.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="animate-fade-in">
            {renderContent()}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-8">
            <Button 
              variant="default" 
              size="lg" 
              iconName="Plus" 
              iconPosition="left"
            >
              Participar na Comunidade
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityFeed;