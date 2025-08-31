import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const LiveCommentary = ({ matchId }) => {
  const [commentary, setCommentary] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  // Mock commentary data
  const mockCommentary = [
    {
      id: 1,
      minute: 78,
      type: 'goal',
      text: `GOOOOLO! Que jogada fantástica do Sporting! Palhinha recupera a bola no meio-campo, lança Pedro Gonçalves que dribla dois defesas e finaliza com classe. O estádio explode em festa!`,
      author: 'João Santos',
      timestamp: new Date(Date.now() - 300000),
      importance: 'high'
    },
    {
      id: 2,
      minute: 75,
      type: 'substitution',
      text: `Mudança no Benfica: sai Rafa Silva, entra Gonçalo Ramos. Jorge Jesus procura mais presença na área para os minutos finais.`,
      author: 'João Santos',
      timestamp: new Date(Date.now() - 480000),
      importance: 'medium'
    },
    {
      id: 3,
      minute: 72,
      type: 'card',
      text: `Cartão amarelo para Otamendi! O defesa argentino comete falta dura sobre Matheus Nunes. O árbitro não hesita em mostrar o cartão.`,
      author: 'João Santos',
      timestamp: new Date(Date.now() - 660000),
      importance: 'medium'
    },
    {
      id: 4,
      minute: 68,
      type: 'commentary',
      text: `Que defesa espetacular de Adán! O guarda-redes espanhol voa para negar o golo a Darwin Núñez. Esta é a magia do futebol português!`,
      author: 'João Santos',
      timestamp: new Date(Date.now() - 900000),
      importance: 'high'
    },
    {
      id: 5,
      minute: 65,
      type: 'commentary',
      text: `O ritmo do jogo aumenta consideravelmente. Ambas as equipas procuram o golo da vitória neste clássico que está a fazer jus à sua história.`,
      author: 'João Santos',
      timestamp: new Date(Date.now() - 1080000),
      importance: 'low'
    }
  ];

  useEffect(() => {
    setCommentary(mockCommentary);
  }, [matchId]);

  const getCommentaryIcon = (type) => {
    switch (type) {
      case 'goal': return 'Target';
      case 'card': return 'Square';
      case 'substitution': return 'ArrowRightLeft';
      default: return 'MessageCircle';
    }
  };

  const getCommentaryColor = (type, importance) => {
    if (type === 'goal') return 'text-secondary';
    if (type === 'card') return 'text-warning';
    if (importance === 'high') return 'text-foreground';
    return 'text-muted-foreground';
  };

  const displayedCommentary = isExpanded ? commentary : commentary?.slice(0, 3);

  return (
    <div className="bg-card border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
          <h3 className="text-lg font-semibold">Comentários ao Vivo</h3>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="User" size={12} />
            <span>João Santos</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded-md hover:bg-muted transition-colors"
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {displayedCommentary?.map((comment) => (
          <div key={comment?.id} className="flex space-x-3">
            <div className="flex-shrink-0">
              <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center ${getCommentaryColor(comment?.type, comment?.importance)}`}>
                <Icon name={getCommentaryIcon(comment?.type)} size={14} />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-sm font-mono font-semibold text-primary">
                  {comment?.minute}'
                </span>
                <span className="text-xs text-muted-foreground">
                  {comment?.timestamp?.toLocaleTimeString('pt-PT', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>
              
              <p className={`text-sm leading-relaxed ${getCommentaryColor(comment?.type, comment?.importance)}`}>
                {comment?.text}
              </p>
              
              {comment?.importance === 'high' && (
                <div className="flex items-center space-x-1 mt-2">
                  <Icon name="Star" size={12} className="text-accent" />
                  <span className="text-xs text-accent font-medium">Momento Chave</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {commentary?.length > 3 && (
        <div className="mt-4 pt-4 border-t">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full py-2 text-sm text-primary hover:text-primary/80 transition-colors flex items-center justify-center space-x-1"
          >
            <span>{isExpanded ? 'Ver Menos' : `Ver Mais ${commentary?.length - 3} Comentários`}</span>
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={14} />
          </button>
        </div>
      )}
      {/* Live Indicator */}
      <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse-live"></div>
          <span className="font-mono">Comentários em tempo real</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="RefreshCw" size={12} />
          <span>Atualizado agora</span>
        </div>
      </div>
    </div>
  );
};

export default LiveCommentary;