import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

import Button from '../../../components/ui/Button';

const InteractiveChart = () => {
  const [chartType, setChartType] = useState('line');
  const [timeRange, setTimeRange] = useState('season');

  const performanceData = [
    { month: 'Set', golos: 24, assistencias: 18, cartoes: 12, vitorias: 8 },
    { month: 'Out', golos: 31, assistencias: 22, cartoes: 15, vitorias: 10 },
    { month: 'Nov', golos: 28, assistencias: 19, cartoes: 8, vitorias: 7 },
    { month: 'Dez', golos: 35, assistencias: 25, cartoes: 11, vitorias: 12 },
    { month: 'Jan', golos: 29, assistencias: 21, cartoes: 9, vitorias: 9 },
    { month: 'Fev', golos: 33, assistencias: 24, cartoes: 13, vitorias: 11 },
    { month: 'Mar', golos: 37, assistencias: 28, cartoes: 7, vitorias: 13 },
    { month: 'Abr', golos: 32, assistencias: 23, cartoes: 10, vitorias: 10 }
  ];

  const teamDistribution = [
    { name: 'Benfica', value: 28, color: '#E53E3E' },
    { name: 'Porto', value: 25, color: '#2B6CB0' },
    { name: 'Sporting', value: 23, color: '#38A169' },
    { name: 'Braga', value: 15, color: '#D69E2E' },
    { name: 'Outros', value: 9, color: '#4A5568' }
  ];

  const chartTypes = [
    { type: 'line', icon: 'TrendingUp', label: 'Tendência' },
    { type: 'bar', icon: 'BarChart3', label: 'Barras' },
    { type: 'pie', icon: 'PieChart', label: 'Circular' }
  ];

  const timeRanges = [
    { value: 'month', label: 'Mês' },
    { value: 'season', label: 'Época' },
    { value: 'year', label: 'Ano' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border rounded-lg p-3 shadow-brand">
          <p className="font-medium text-popover-foreground">{`${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.name}: ${entry?.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#4A5568" />
              <YAxis stroke="#4A5568" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="golos" 
                stroke="#00AA44" 
                strokeWidth={3}
                dot={{ fill: '#00AA44', strokeWidth: 2, r: 4 }}
                name="Golos"
              />
              <Line 
                type="monotone" 
                dataKey="assistencias" 
                stroke="#003366" 
                strokeWidth={3}
                dot={{ fill: '#003366', strokeWidth: 2, r: 4 }}
                name="Assistências"
              />
              <Line 
                type="monotone" 
                dataKey="vitorias" 
                stroke="#FFB000" 
                strokeWidth={3}
                dot={{ fill: '#FFB000', strokeWidth: 2, r: 4 }}
                name="Vitórias"
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#4A5568" />
              <YAxis stroke="#4A5568" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="golos" fill="#00AA44" name="Golos" />
              <Bar dataKey="assistencias" fill="#003366" name="Assistências" />
              <Bar dataKey="vitorias" fill="#FFB000" name="Vitórias" />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={teamDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {teamDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="card-elevated p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="space-y-1 mb-4 lg:mb-0">
          <h3 className="text-lg font-semibold text-foreground">
            Análise de Performance
          </h3>
          <p className="text-sm text-muted-foreground">
            Visualização interativa dos dados estatísticos
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex bg-muted rounded-lg p-1">
            {chartTypes?.map((type) => (
              <Button
                key={type?.type}
                variant={chartType === type?.type ? "default" : "ghost"}
                size="sm"
                iconName={type?.icon}
                iconPosition="left"
                onClick={() => setChartType(type?.type)}
                className="text-xs"
              >
                {type?.label}
              </Button>
            ))}
          </div>

          <div className="flex bg-muted rounded-lg p-1">
            {timeRanges?.map((range) => (
              <Button
                key={range?.value}
                variant={timeRange === range?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setTimeRange(range?.value)}
                className="text-xs"
              >
                {range?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full h-[400px] mb-4">
        {renderChart()}
      </div>
      <div className="flex items-center justify-between pt-4 border-t">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <span>Golos</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span>Assistências</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span>Vitórias</span>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          iconName="Maximize2"
          iconPosition="left"
        >
          Ecrã Completo
        </Button>
      </div>
    </div>
  );
};

export default InteractiveChart;