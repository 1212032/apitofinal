import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StatisticOfTheDay = () => {
  const [selectedStat, setSelectedStat] = useState(0);

  const dailyStats = [
    {
      id: 1,
      title: 'Invencibilidade Histórica',
      team: 'SL Benfica',
      statValue: '23',
      statUnit: 'jogos',
      description: 'Jogos consecutivos sem perder em casa na Primeira Liga',
      context: `O Benfica está a viver um momento histórico no Estádio da Luz. Com 23 jogos consecutivos sem perder em casa, as águias igualaram o recorde estabelecido na época 2016/17.\n\nEsta série impressionante inclui 19 vitórias e 4 empates, com 67 golos marcados e apenas 12 sofridos.`,
      comparison: 'Recorde anterior: 23 jogos (2016/17)',
      nextMatch: 'Próximo teste: vs FC Porto (Domingo)',
      icon: 'Shield',
      color: 'text-cta',
      bgColor: 'bg-cta/10'
    },
    {
      id: 2,
      title: 'Eficácia Europeia',
      team: 'FC Porto',
      statValue: '87%',
      statUnit: 'eficácia',
      description: 'Taxa de vitórias em competições europeias esta época',
      context: `O FC Porto mantém uma eficácia impressionante nas competições europeias, com 13 vitórias em 15 jogos disputados.\n\nOs dragões marcaram 34 golos e sofreram apenas 8, demonstrando solidez defensiva e poder ofensivo.`,
      comparison: 'Melhor registo dos últimos 5 anos',
      nextMatch: 'Próximo jogo: Liga dos Campeões',
      icon: 'Trophy',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 3,
      title: 'Revelação da Época',
      team: 'Sporting CP',
      statValue: '12',
      statUnit: 'golos',
      description: 'Golos de jogadores da formação esta época',
      context: `O Sporting continua a apostar forte na formação, com jovens talentos a contribuírem decisivamente para os resultados da equipa principal.\n\nEsta aposta na juventude tem sido uma marca distintiva dos leões nas últimas épocas.`,
      comparison: 'Mais 40% que na época passada',
      nextMatch: 'Academia em destaque nacional',
      icon: 'Users',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  const currentStat = dailyStats?.[selectedStat];

  return (
    <section className="py-12 bg-surface">
      <div className="container-brand">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-brand-primary mb-2">
            Estatística do Dia
          </h2>
          <p className="text-muted-foreground">
            Dados fascinantes do futebol português que não podes perder
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Stat Navigation */}
          <div className="flex justify-center mb-8">
            <div className="flex space-x-2 bg-card rounded-lg p-2">
              {dailyStats?.map((stat, index) => (
                <button
                  key={stat?.id}
                  onClick={() => setSelectedStat(index)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    selectedStat === index
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {stat?.team}
                </button>
              ))}
            </div>
          </div>

          {/* Main Stat Display */}
          <div className="card-elevated p-8 text-center mb-6">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${currentStat?.bgColor} mb-6`}>
              <Icon 
                name={currentStat?.icon} 
                size={32} 
                className={currentStat?.color}
              />
            </div>

            <h3 className="text-2xl font-bold text-brand-primary mb-2">
              {currentStat?.title}
            </h3>
            
            <div className="mb-4">
              <span className="text-5xl font-bold text-brand-primary">
                {currentStat?.statValue}
              </span>
              <span className="text-xl text-muted-foreground ml-2">
                {currentStat?.statUnit}
              </span>
            </div>

            <p className="text-lg text-muted-foreground mb-6">
              {currentStat?.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="text-left">
                <h4 className="font-semibold mb-2">Contexto</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {currentStat?.context}
                </p>
              </div>
              
              <div className="text-left">
                <h4 className="font-semibold mb-2">Comparação</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  {currentStat?.comparison}
                </p>
                <h4 className="font-semibold mb-2">Próximo Desafio</h4>
                <p className="text-sm text-muted-foreground">
                  {currentStat?.nextMatch}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                variant="default" 
                iconName="BarChart3" 
                iconPosition="left"
              >
                Ver Estatísticas Completas
              </Button>
              
              <Button 
                variant="outline" 
                iconName="Share2" 
                iconPosition="left"
              >
                Partilhar Estatística
              </Button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card-elevated p-4 text-center">
              <div className="text-2xl font-bold text-secondary">156</div>
              <div className="text-sm text-muted-foreground">Golos Marcados</div>
            </div>
            <div className="card-elevated p-4 text-center">
              <div className="text-2xl font-bold text-primary">89%</div>
              <div className="text-sm text-muted-foreground">Passes Certos</div>
            </div>
            <div className="card-elevated p-4 text-center">
              <div className="text-2xl font-bold text-accent">23</div>
              <div className="text-sm text-muted-foreground">Jogos Invicto</div>
            </div>
            <div className="card-elevated p-4 text-center">
              <div className="text-2xl font-bold text-cta">67</div>
              <div className="text-sm text-muted-foreground">Golos Casa</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticOfTheDay;