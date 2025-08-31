import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import StatisticsHeader from './components/StatisticsHeader';
import QuickStatsGrid from './components/QuickStatsGrid';
import InteractiveChart from './components/InteractiveChart';
import ComparisonTool from './components/ComparisonTool';
import PortugueseArchive from './components/PortugueseArchive';
import AdvancedFilters from './components/AdvancedFilters';
import ExpertInsights from './components/ExpertInsights';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DeepStatisticsAnalytics = () => {
  const [selectedSport, setSelectedSport] = useState('football');
  const [selectedSeason, setSelectedSeason] = useState('2024-25');
  const [filters, setFilters] = useState({});

  const handleSportChange = (sport) => {
    setSelectedSport(sport);
  };

  const handleSeasonChange = (season) => {
    setSelectedSeason(season);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleExportData = () => {
    // Mock export functionality
    const exportData = {
      sport: selectedSport,
      season: selectedSeason,
      filters: filters,
      timestamp: new Date()?.toISOString(),
      totalRecords: 1247
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `apitofinal-statistics-${selectedSport}-${selectedSeason}.json`;
    
    const linkElement = document.createElement('a');
    linkElement?.setAttribute('href', dataUri);
    linkElement?.setAttribute('download', exportFileDefaultName);
    linkElement?.click();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <StatisticsHeader
        onSportChange={handleSportChange}
        onSeasonChange={handleSeasonChange}
        onExportData={handleExportData}
      />
      <main className="container-brand py-8 space-y-8">
        {/* Quick Statistics Overview */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-foreground">Visão Geral Rápida</h2>
              <p className="text-sm text-muted-foreground">
                Principais métricas da época {selectedSeason}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
            >
              Atualizar Dados
            </Button>
          </div>
          <QuickStatsGrid />
        </section>

        {/* Interactive Visualization */}
        <section>
          <InteractiveChart />
        </section>

        {/* Advanced Filters */}
        <section>
          <AdvancedFilters onFiltersChange={handleFiltersChange} />
        </section>

        {/* Comparison Tool */}
        <section>
          <ComparisonTool />
        </section>

        {/* Portuguese Archive */}
        <section>
          <PortugueseArchive />
        </section>

        {/* Expert Insights */}
        <section>
          <ExpertInsights />
        </section>

        {/* Data Transparency Section */}
        <section className="bg-surface rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Icon name="Shield" size={24} className="text-primary" />
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Transparência dos Dados
                </h3>
                <p className="text-sm text-muted-foreground">
                  Informações sobre a qualidade e origem dos nossos dados
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Database" size={24} className="text-secondary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">99.8%</div>
              <div className="text-sm text-muted-foreground">Precisão dos Dados</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Clock" size={24} className="text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">&lt; 2min</div>
              <div className="text-sm text-muted-foreground">Latência de Atualização</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Globe" size={24} className="text-accent" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">15+</div>
              <div className="text-sm text-muted-foreground">Fontes de Dados</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-sm text-muted-foreground">
                Última sincronização: {new Date()?.toLocaleString('pt-PT')} • 
                Próxima atualização em: 47 segundos
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
                <span className="text-sm text-live font-mono">Sistema Online</span>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Features Teaser */}
        <section className="bg-gradient-live rounded-lg p-8 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h3 className="text-2xl font-bold mb-2">
                Desbloqueie Análises Premium
              </h3>
              <p className="text-white/80 mb-4">
                Acesso a comparações históricas, exportação de dados personalizados 
                e análises preditivas avançadas.
              </p>
              <ul className="space-y-2 text-sm text-white/90">
                <li className="flex items-center space-x-2">
                  <Icon name="Check" size={16} />
                  <span>Histórico completo desde 1934</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Check" size={16} />
                  <span>Exportação CSV/Excel ilimitada</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Check" size={16} />
                  <span>Alertas personalizados em tempo real</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Check" size={16} />
                  <span>API de acesso direto aos dados</span>
                </li>
              </ul>
            </div>

            <div className="text-center lg:text-right">
              <div className="text-3xl font-bold mb-2">€9.99/mês</div>
              <div className="text-white/80 text-sm mb-4">
                Primeiro mês grátis
              </div>
              <Button
                variant="secondary"
                size="lg"
                iconName="Crown"
                iconPosition="left"
                className="w-full lg:w-auto"
              >
                Começar Período Gratuito
              </Button>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t mt-16">
        <div className="container-brand py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              © {new Date()?.getFullYear()} ApitoFinal. Todos os direitos reservados. 
              Dados fornecidos em parceria com as principais ligas europeias.
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <a href="#" className="hover:text-foreground transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-foreground transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-foreground transition-colors">Contacto</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DeepStatisticsAnalytics;