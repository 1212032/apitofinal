import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AdvancedFilters = ({ onFiltersChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    position: '',
    ageRange: '',
    nationality: '',
    league: '',
    season: '2024-25',
    metrics: [],
    minGames: 10
  });

  const positionOptions = [
    { value: '', label: 'Todas as Posições' },
    { value: 'gk', label: 'Guarda-Redes' },
    { value: 'def', label: 'Defesa' },
    { value: 'mid', label: 'Médio' },
    { value: 'att', label: 'Avançado' }
  ];

  const ageRangeOptions = [
    { value: '', label: 'Todas as Idades' },
    { value: '16-20', label: '16-20 anos' },
    { value: '21-25', label: '21-25 anos' },
    { value: '26-30', label: '26-30 anos' },
    { value: '31-35', label: '31-35 anos' },
    { value: '36+', label: '36+ anos' }
  ];

  const nationalityOptions = [
    { value: '', label: 'Todas as Nacionalidades' },
    { value: 'pt', label: 'Portugal' },
    { value: 'br', label: 'Brasil' },
    { value: 'es', label: 'Espanha' },
    { value: 'fr', label: 'França' },
    { value: 'it', label: 'Itália' },
    { value: 'de', label: 'Alemanha' }
  ];

  const leagueOptions = [
    { value: '', label: 'Todas as Ligas' },
    { value: 'primeira-liga', label: 'Primeira Liga' },
    { value: 'segunda-liga', label: 'Segunda Liga' },
    { value: 'premier-league', label: 'Premier League' },
    { value: 'la-liga', label: 'La Liga' },
    { value: 'serie-a', label: 'Serie A' },
    { value: 'bundesliga', label: 'Bundesliga' }
  ];

  const seasonOptions = [
    { value: '2024-25', label: '2024/25' },
    { value: '2023-24', label: '2023/24' },
    { value: '2022-23', label: '2022/23' },
    { value: '2021-22', label: '2021/22' }
  ];

  const metricOptions = [
    { value: 'goals', label: 'Golos' },
    { value: 'assists', label: 'Assistências' },
    { value: 'shots', label: 'Remates' },
    { value: 'passes', label: 'Passes' },
    { value: 'tackles', label: 'Desarmes' },
    { value: 'saves', label: 'Defesas' },
    { value: 'cards', label: 'Cartões' },
    { value: 'minutes', label: 'Minutos Jogados' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleMetricToggle = (metric) => {
    const newMetrics = filters?.metrics?.includes(metric)
      ? filters?.metrics?.filter(m => m !== metric)
      : [...filters?.metrics, metric];
    
    handleFilterChange('metrics', newMetrics);
  };

  const clearAllFilters = () => {
    const defaultFilters = {
      position: '',
      ageRange: '',
      nationality: '',
      league: '',
      season: '2024-25',
      metrics: [],
      minGames: 10
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.position) count++;
    if (filters?.ageRange) count++;
    if (filters?.nationality) count++;
    if (filters?.league) count++;
    if (filters?.metrics?.length > 0) count++;
    return count;
  };

  return (
    <div className="card-elevated p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            Filtros Avançados
          </h3>
          {getActiveFiltersCount() > 0 && (
            <div className="bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-full">
              {getActiveFiltersCount()} ativo{getActiveFiltersCount() > 1 ? 's' : ''}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="RotateCcw"
            iconPosition="left"
            onClick={clearAllFilters}
          >
            Limpar
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Menos' : 'Mais'} Filtros
          </Button>
        </div>
      </div>
      {/* Basic Filters - Always Visible */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Select
          label="Posição"
          options={positionOptions}
          value={filters?.position}
          onChange={(value) => handleFilterChange('position', value)}
        />

        <Select
          label="Liga"
          options={leagueOptions}
          value={filters?.league}
          onChange={(value) => handleFilterChange('league', value)}
          searchable
        />

        <Select
          label="Época"
          options={seasonOptions}
          value={filters?.season}
          onChange={(value) => handleFilterChange('season', value)}
        />

        <Select
          label="Nacionalidade"
          options={nationalityOptions}
          value={filters?.nationality}
          onChange={(value) => handleFilterChange('nationality', value)}
          searchable
        />
      </div>
      {/* Advanced Filters - Expandable */}
      {isExpanded && (
        <div className="space-y-6 pt-4 border-t">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Faixa Etária"
              options={ageRangeOptions}
              value={filters?.ageRange}
              onChange={(value) => handleFilterChange('ageRange', value)}
            />

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Jogos Mínimos
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={filters?.minGames}
                  onChange={(e) => handleFilterChange('minGames', parseInt(e?.target?.value))}
                  className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-medium text-foreground min-w-[3rem]">
                  {filters?.minGames}
                </span>
              </div>
            </div>
          </div>

          {/* Metrics Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">
              Métricas para Análise
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {metricOptions?.map((metric) => (
                <Checkbox
                  key={metric?.value}
                  label={metric?.label}
                  checked={filters?.metrics?.includes(metric?.value)}
                  onChange={() => handleMetricToggle(metric?.value)}
                />
              ))}
            </div>
          </div>

          {/* Quick Presets */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">
              Filtros Rápidos
            </label>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  handleFilterChange('nationality', 'pt');
                  handleFilterChange('league', 'primeira-liga');
                }}
              >
                Portugueses na Primeira Liga
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  handleFilterChange('ageRange', '16-20');
                  handleFilterChange('metrics', ['goals', 'assists']);
                }}
              >
                Jovens Talentos
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  handleFilterChange('position', 'gk');
                  handleFilterChange('metrics', ['saves']);
                }}
              >
                Guarda-Redes
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  handleFilterChange('nationality', 'pt');
                  handleFilterChange('metrics', ['goals', 'assists', 'shots']);
                }}
              >
                Atacantes Portugueses
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Applied Filters Summary */}
      {getActiveFiltersCount() > 0 && (
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Info" size={14} />
            <span>
              Filtros aplicados: {getActiveFiltersCount()} • 
              Resultados estimados: 1.247 jogadores
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedFilters;