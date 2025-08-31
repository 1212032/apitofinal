import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterBar = ({ filters, onFiltersChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const leagues = [
    { id: 'all', name: 'Todas as Ligas', count: 156 },
    { id: 'primeira-liga', name: 'Primeira Liga', count: 18 },
    { id: 'premier-league', name: 'Premier League', count: 20 },
    { id: 'la-liga', name: 'La Liga', count: 20 },
    { id: 'serie-a', name: 'Serie A', count: 20 },
    { id: 'bundesliga', name: 'Bundesliga', count: 18 },
    { id: 'ligue-1', name: 'Ligue 1', count: 20 },
    { id: 'champions-league', name: 'Champions League', count: 32 },
    { id: 'europa-league', name: 'Europa League', count: 48 }
  ];

  const statuses = [
    { id: 'all', name: 'Todos', icon: 'Circle' },
    { id: 'live', name: 'Ao Vivo', icon: 'Radio' },
    { id: 'finished', name: 'Terminados', icon: 'CheckCircle' },
    { id: 'upcoming', name: 'Próximos', icon: 'Clock' }
  ];

  const dates = [
    { id: 'today', name: 'Hoje' },
    { id: 'yesterday', name: 'Ontem' },
    { id: 'tomorrow', name: 'Amanhã' },
    { id: 'this-week', name: 'Esta Semana' },
    { id: 'custom', name: 'Data Personalizada' }
  ];

  const handleFilterChange = (type, value) => {
    onFiltersChange({
      ...filters,
      [type]: value
    });
  };

  return (
    <div className="bg-card border rounded-lg p-4 mb-6">
      {/* Quick Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="flex items-center space-x-2 mr-4">
          <Icon name="Filter" size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium">Filtros:</span>
        </div>

        {/* Status Filter */}
        <div className="flex space-x-1">
          {statuses?.map((status) => (
            <button
              key={status?.id}
              onClick={() => handleFilterChange('status', status?.id)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors flex items-center space-x-1 ${
                filters?.status === status?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={status?.icon} size={12} />
              <span>{status?.name}</span>
              {status?.id === 'live' && (
                <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse-live ml-1"></div>
              )}
            </button>
          ))}
        </div>

        {/* Expand Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          Mais Filtros
        </Button>

        {/* Clear Filters */}
        {(filters?.league !== 'all' || filters?.status !== 'all' || filters?.date !== 'today') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFiltersChange({
              league: 'all',
              status: 'all',
              date: 'today',
              search: ''
            })}
            iconName="X"
            iconPosition="left"
          >
            Limpar
          </Button>
        )}
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="border-t pt-4 space-y-4">
          {/* League Filter */}
          <div>
            <label className="text-sm font-medium mb-2 block">Liga</label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {leagues?.map((league) => (
                <button
                  key={league?.id}
                  onClick={() => handleFilterChange('league', league?.id)}
                  className={`p-2 text-xs rounded-md transition-colors text-left ${
                    filters?.league === league?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{league?.name}</span>
                    <span className="text-xs opacity-70">({league?.count})</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date Filter */}
          <div>
            <label className="text-sm font-medium mb-2 block">Data</label>
            <div className="flex flex-wrap gap-2">
              {dates?.map((date) => (
                <button
                  key={date?.id}
                  onClick={() => handleFilterChange('date', date?.id)}
                  className={`px-3 py-2 text-xs rounded-md transition-colors ${
                    filters?.date === date?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {date?.name}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div>
            <label className="text-sm font-medium mb-2 block">Pesquisar Equipa</label>
            <div className="relative">
              <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Nome da equipa..."
                value={filters?.search}
                onChange={(e) => handleFilterChange('search', e?.target?.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        </div>
      )}
      {/* Active Filters Summary */}
      <div className="flex items-center justify-between text-xs text-muted-foreground mt-3 pt-3 border-t">
        <div className="flex items-center space-x-4">
          <span>
            Mostrando {filters?.status === 'live' ? '12' : filters?.status === 'finished' ? '48' : filters?.status === 'upcoming' ? '24' : '84'} jogos
          </span>
          {filters?.status === 'live' && (
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse-live"></div>
              <span className="text-secondary font-mono">Atualização em tempo real</span>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="RefreshCw" size={12} />
          <span>Última atualização: {new Date()?.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;