import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PredictionCard = ({ prediction }) => {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-secondary';
    if (confidence >= 60) return 'text-accent';
    return 'text-warning';
  };

  const getConfidenceBg = (confidence) => {
    if (confidence >= 80) return 'bg-secondary/10';
    if (confidence >= 60) return 'bg-accent/10';
    return 'bg-warning/10';
  };

  return (
    <div className="bg-card rounded-lg border hover:shadow-brand transition-all duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{prediction?.matchDate}</span>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getConfidenceBg(prediction?.confidence)} ${getConfidenceColor(prediction?.confidence)}`}>
            {prediction?.confidence}% confiança
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Image
              src={prediction?.homeTeam?.logo}
              alt={prediction?.homeTeam?.name}
              className="w-8 h-8 object-contain"
            />
            <span className="font-medium text-sm">{prediction?.homeTeam?.name}</span>
          </div>
          
          <div className="text-center">
            <div className="text-lg font-bold text-primary">
              {prediction?.predictedScore?.home} - {prediction?.predictedScore?.away}
            </div>
            <div className="text-xs text-muted-foreground">Previsão</div>
          </div>
          
          <div className="flex items-center space-x-3">
            <span className="font-medium text-sm">{prediction?.awayTeam?.name}</span>
            <Image
              src={prediction?.awayTeam?.logo}
              alt={prediction?.awayTeam?.name}
              className="w-8 h-8 object-contain"
            />
          </div>
        </div>

        <div className="bg-muted rounded-lg p-4 mb-4">
          <h4 className="font-medium text-sm mb-2 flex items-center">
            <Icon name="Brain" size={16} className="mr-2 text-primary" />
            Análise Principal
          </h4>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {prediction?.analysis}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="User" size={12} />
              <span>{prediction?.expert}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={12} />
              <span>{prediction?.timeAgo}</span>
            </div>
          </div>
          
          <Button variant="outline" size="sm">
            <Icon name="ExternalLink" size={14} />
            Ver Análise
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PredictionCard;