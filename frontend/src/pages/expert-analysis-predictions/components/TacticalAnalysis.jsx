import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TacticalAnalysis = () => {
  const [selectedMatch, setSelectedMatch] = useState(0);

  const tacticalAnalyses = [
    {
      id: 1,
      match: "Benfica vs Porto",
      date: "30 Ago 2025",
      homeTeam: {
        name: "Benfica",
        logo: "https://logos-world.net/wp-content/uploads/2020/06/Benfica-Logo.png",
        formation: "4-3-3",
        tactics: "Posse de bola alta, pressão intensa"
      },
      awayTeam: {
        name: "Porto",
        logo: "https://logos-world.net/wp-content/uploads/2020/06/FC-Porto-Logo.png",
        formation: "4-2-3-1",
        tactics: "Contra-ataque rápido, defesa compacta"
      },
      keyPoints: [
        "Benfica domina pela esquerda com Grimaldo",
        "Porto aposta na velocidade de Pepê",
        "Duelo no meio-campo será decisivo",
        "Bolas paradas podem ser determinantes"
      ],
      analyst: "Rui Santos",
      analystRole: "Ex-internacional português",
      prediction: "Jogo equilibrado, ligeira vantagem para o Benfica em casa",
      confidence: 65
    },
    {
      id: 2,
      match: "Sporting vs Braga",
      date: "31 Ago 2025",
      homeTeam: {
        name: "Sporting",
        logo: "https://logos-world.net/wp-content/uploads/2020/06/Sporting-CP-Logo.png",
        formation: "3-4-3",
        tactics: "Jogo direto, transições rápidas"
      },
      awayTeam: {
        name: "Braga",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/34/SC_Braga_logo.svg/1200px-SC_Braga_logo.svg.png",
        formation: "4-4-2",
        tactics: "Pressão alta, jogo físico"
      },
      keyPoints: [
        "Sporting forte nas transições ofensivas",
        "Braga perigoso nas bolas paradas",
        "Intensidade física será elevada",
        "Experiência europeia do Braga conta"
      ],
      analyst: "Miguel Sousa",
      analystRole: "Analista tático",
      prediction: "Empate provável, ambas equipas marcam",
      confidence: 58
    }
  ];

  const currentAnalysis = tacticalAnalyses?.[selectedMatch];

  return (
    <div className="bg-card rounded-lg border">
      <div className="p-6 border-b">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="Zap" size={20} className="mr-2 text-primary" />
          Análise Tática Semanal
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Análise detalhada dos principais jogos da Primeira Liga
        </p>
      </div>
      <div className="p-6">
        {/* Match Selector */}
        <div className="flex space-x-2 mb-6 overflow-x-auto">
          {tacticalAnalyses?.map((analysis, index) => (
            <button
              key={analysis?.id}
              onClick={() => setSelectedMatch(index)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedMatch === index
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <span className="text-sm font-medium">{analysis?.match}</span>
              <span className="text-xs opacity-80">{analysis?.date}</span>
            </button>
          ))}
        </div>

        {/* Teams Formation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Image
                src={currentAnalysis?.homeTeam?.logo}
                alt={currentAnalysis?.homeTeam?.name}
                className="w-8 h-8 object-contain"
              />
              <div>
                <h4 className="font-semibold text-foreground">{currentAnalysis?.homeTeam?.name}</h4>
                <p className="text-sm text-muted-foreground">Casa</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={14} className="text-primary" />
                <span className="text-sm font-medium">{currentAnalysis?.homeTeam?.formation}</span>
              </div>
              <p className="text-sm text-muted-foreground">{currentAnalysis?.homeTeam?.tactics}</p>
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-3">
              <Image
                src={currentAnalysis?.awayTeam?.logo}
                alt={currentAnalysis?.awayTeam?.name}
                className="w-8 h-8 object-contain"
              />
              <div>
                <h4 className="font-semibold text-foreground">{currentAnalysis?.awayTeam?.name}</h4>
                <p className="text-sm text-muted-foreground">Fora</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={14} className="text-primary" />
                <span className="text-sm font-medium">{currentAnalysis?.awayTeam?.formation}</span>
              </div>
              <p className="text-sm text-muted-foreground">{currentAnalysis?.awayTeam?.tactics}</p>
            </div>
          </div>
        </div>

        {/* Key Points */}
        <div className="mb-6">
          <h4 className="font-semibold text-foreground mb-3 flex items-center">
            <Icon name="Target" size={16} className="mr-2 text-secondary" />
            Pontos-Chave da Análise
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentAnalysis?.keyPoints?.map((point, index) => (
              <div key={index} className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-sm text-muted-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Analyst Prediction */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-4 border border-primary/10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="Brain" size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{currentAnalysis?.analyst}</h4>
                <p className="text-sm text-muted-foreground">{currentAnalysis?.analystRole}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-secondary">{currentAnalysis?.confidence}%</div>
              <div className="text-xs text-muted-foreground">confiança</div>
            </div>
          </div>
          
          <p className="text-sm text-foreground font-medium italic">
            "{currentAnalysis?.prediction}"
          </p>
        </div>

        <div className="flex justify-center mt-6">
          <Button variant="outline">
            <Icon name="FileText" size={16} />
            Ver Análise Completa
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TacticalAnalysis;