import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const StatisticsHeader = ({ onSportChange, onSeasonChange, onExportData }) => {
  const [selectedSport, setSelectedSport] = useState('football');
  const [selectedSeason, setSelectedSeason] = useState('2024-25');

  const sportOptions = [
    { value: 'football', label: 'Futebol' },
    { value: 'basketball', label: 'Basquetebol' },
    { value: 'handball', label: 'Andebol' },
    { value: 'volleyball', label: 'Voleibol' },
    { value: 'futsal', label: 'Futsal' }
  ];

  const seasonOptions = [
    { value: '2024-25', label: '2024/25' },
    { value: '2023-24', label: '2023/24' },
    { value: '2022-23', label: '2022/23' },
    { value: '2021-22', label: '2021/22' },
    { value: '2020-21', label: '2020/21' }
  ];

  const handleSportChange = (value) => {
    setSelectedSport(value);
    onSportChange(value);
  };

  const handleSeasonChange = (value) => {
    setSelectedSeason(value);
    onSeasonChange(value);
  };

  return (
    <div className="bg-card border-b sticky top-16 z-40">
      <div className="container-brand py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-live rounded-lg flex items-center justify-center">
                <Icon name="BarChart3" size={18} color="white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-brand-primary">
                Estatísticas Profundas
              </h1>
            </div>
            <p className="text-muted-foreground">
              Análise detalhada e comparativa do desporto português
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Select
                label="Modalidade"
                options={sportOptions}
                value={selectedSport}
                onChange={handleSportChange}
                className="min-w-[140px]"
              />
              
              <Select
                label="Época"
                options={seasonOptions}
                value={selectedSeason}
                onChange={handleSeasonChange}
                className="min-w-[120px]"
              />
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
                onClick={onExportData}
              >
                Exportar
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
        </div>

        {/* Live Data Indicator */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
              <span className="text-sm text-live font-mono">Dados atualizados</span>
            </div>
            <span className="text-xs text-muted-foreground">
              Última atualização: há 2 minutos
            </span>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Database" size={14} />
            <span>API Confiabilidade: 99.8%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsHeader;