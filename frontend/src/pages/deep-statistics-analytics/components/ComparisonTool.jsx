import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ComparisonTool = () => {
  const [selectedPlayers, setSelectedPlayers] = useState(['ronaldo', 'bruno-fernandes']);
  const [comparisonType, setComparisonType] = useState('season');

  const playerOptions = [
    { value: 'ronaldo', label: 'Cristiano Ronaldo' },
    { value: 'bruno-fernandes', label: 'Bruno Fernandes' },
    { value: 'joao-felix', label: 'João Félix' },
    { value: 'bernardo-silva', label: 'Bernardo Silva' },
    { value: 'ruben-dias', label: 'Rúben Dias' },
    { value: 'diogo-jota', label: 'Diogo Jota' }
  ];

  const comparisonData = {
    'ronaldo': {
      name: 'Cristiano Ronaldo',
      team: 'Al Nassr',
      position: 'Extremo/Avançado',
      age: 39,
      stats: {
        golos: 44,
        assistencias: 13,
        jogos: 45,
        minutos: 3890,
        rematesBaliza: 156,
        eficacia: 28.2,
        rating: 8.1
      }
    },
    'bruno-fernandes': {
      name: 'Bruno Fernandes',
      team: 'Manchester United',
      position: 'Médio Ofensivo',
      age: 30,
      stats: {
        golos: 15,
        assistencias: 22,
        jogos: 48,
        minutos: 4120,
        rematesBaliza: 89,
        eficacia: 16.9,
        rating: 7.8
      }
    }
  };

  const statCategories = [
    { key: 'golos', label: 'Golos', icon: 'Target' },
    { key: 'assistencias', label: 'Assistências', icon: 'Users' },
    { key: 'jogos', label: 'Jogos', icon: 'Calendar' },
    { key: 'minutos', label: 'Minutos', icon: 'Clock' },
    { key: 'rematesBaliza', label: 'Remates à Baliza', icon: 'Crosshair' },
    { key: 'eficacia', label: 'Eficácia (%)', icon: 'TrendingUp' },
    { key: 'rating', label: 'Rating Médio', icon: 'Star' }
  ];

  const handlePlayerChange = (index, value) => {
    const newPlayers = [...selectedPlayers];
    newPlayers[index] = value;
    setSelectedPlayers(newPlayers);
  };

  const getStatComparison = (stat, player1Value, player2Value) => {
    if (player1Value > player2Value) {
      return { winner: 0, percentage: ((player1Value - player2Value) / player2Value * 100)?.toFixed(1) };
    } else if (player2Value > player1Value) {
      return { winner: 1, percentage: ((player2Value - player1Value) / player1Value * 100)?.toFixed(1) };
    }
    return { winner: null, percentage: 0 };
  };

  return (
    <div className="card-elevated p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="space-y-1 mb-4 lg:mb-0">
          <h3 className="text-lg font-semibold text-foreground">
            Ferramenta de Comparação
          </h3>
          <p className="text-sm text-muted-foreground">
            Compare estatísticas entre jogadores portugueses
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            size="sm"
            iconName="RotateCcw"
            iconPosition="left"
          >
            Limpar
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Share2"
            iconPosition="left"
          >
            Partilhar
          </Button>
        </div>
      </div>
      {/* Player Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {[0, 1]?.map((index) => (
          <div key={index} className="space-y-4">
            <Select
              label={`Jogador ${index + 1}`}
              options={playerOptions}
              value={selectedPlayers?.[index]}
              onChange={(value) => handlePlayerChange(index, value)}
              searchable
            />
            
            {selectedPlayers?.[index] && comparisonData?.[selectedPlayers?.[index]] && (
              <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-live rounded-full flex items-center justify-center">
                    <Icon name="User" size={20} color="white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {comparisonData?.[selectedPlayers?.[index]]?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {comparisonData?.[selectedPlayers?.[index]]?.team} • {comparisonData?.[selectedPlayers?.[index]]?.position}
                    </p>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Idade: {comparisonData?.[selectedPlayers?.[index]]?.age} anos
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Statistics Comparison */}
      {selectedPlayers?.[0] && selectedPlayers?.[1] && comparisonData?.[selectedPlayers?.[0]] && comparisonData?.[selectedPlayers?.[1]] && (
        <div className="space-y-4">
          <h4 className="text-md font-semibold text-foreground mb-4">
            Comparação Estatística - Época 2024/25
          </h4>
          
          {statCategories?.map((category) => {
            const player1Stats = comparisonData?.[selectedPlayers?.[0]]?.stats;
            const player2Stats = comparisonData?.[selectedPlayers?.[1]]?.stats;
            const player1Value = player1Stats?.[category?.key];
            const player2Value = player2Stats?.[category?.key];
            const comparison = getStatComparison(category?.key, player1Value, player2Value);

            return (
              <div key={category?.key} className="bg-surface rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Icon name={category?.icon} size={16} className="text-muted-foreground" />
                    <span className="font-medium text-foreground">{category?.label}</span>
                  </div>
                  
                  {comparison?.winner !== null && (
                    <div className="text-xs text-secondary font-medium">
                      +{comparison?.percentage}% vantagem
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`text-center p-3 rounded-md ${
                    comparison?.winner === 0 ? 'bg-secondary/10 border border-secondary/20' : 'bg-muted'
                  }`}>
                    <div className="text-2xl font-bold text-foreground">
                      {typeof player1Value === 'number' && player1Value % 1 !== 0 
                        ? player1Value?.toFixed(1) 
                        : player1Value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {comparisonData?.[selectedPlayers?.[0]]?.name}
                    </div>
                  </div>

                  <div className={`text-center p-3 rounded-md ${
                    comparison?.winner === 1 ? 'bg-secondary/10 border border-secondary/20' : 'bg-muted'
                  }`}>
                    <div className="text-2xl font-bold text-foreground">
                      {typeof player2Value === 'number' && player2Value % 1 !== 0 
                        ? player2Value?.toFixed(1) 
                        : player2Value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {comparisonData?.[selectedPlayers?.[1]]?.name}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mt-6">
            <div className="flex items-start space-x-3">
              <Icon name="Lightbulb" size={20} className="text-primary mt-0.5" />
              <div>
                <h5 className="font-medium text-primary mb-2">Análise Contextual</h5>
                <p className="text-sm text-muted-foreground">
                  {comparisonData?.[selectedPlayers?.[0]]?.name} destaca-se na finalização com maior eficácia por jogo, 
                  enquanto {comparisonData?.[selectedPlayers?.[1]]?.name} contribui mais na criação de oportunidades. 
                  Ambos mantêm níveis de performance excepcionais para a seleção portuguesa.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComparisonTool;