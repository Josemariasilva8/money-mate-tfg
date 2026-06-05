import React, { useEffect, useState } from 'react';
import { Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Button, Card, Text } from 'react-native-paper';

import { apiRequest } from '../api/client';
import { ScreenContainer } from '../components/ScreenContainer';
import { SummaryCard } from '../components/SummaryCard';
import { useAuth } from '../context/AuthContext';
import { CategoryStats, SummaryStats } from '../types';
import { formatCurrency } from '../utils/formatters';

/**
 * Statistics screen with category distribution and summary indicators.
 */
export function StatsScreen() {
  const { token } = useAuth();
  const [summary, setSummary] = useState<SummaryStats | null>(null);
  const [categories, setCategories] = useState<CategoryStats[]>([]);
  const [message, setMessage] = useState('');

  /**
   * Loads summary and category statistics from the backend.
   */
  async function loadStats() {
    if (!token) return;
    try {
      const [summaryData, categoryData] = await Promise.all([
        apiRequest<SummaryStats>('/stats/summary', { token }),
        apiRequest<CategoryStats[]>('/stats/categories', { token }),
      ]);
      setSummary(summaryData);
      setCategories(categoryData);
      setMessage('');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Error cargando estadisticas');
    }
  }

  useEffect(() => {
    loadStats();
  }, [token]);

  const width = Math.min(Dimensions.get('window').width - 48, 380);
  const chartData = categories.map((item) => ({
    name: item.category,
    amount: item.total,
    color: item.color,
    legendFontColor: '#334155',
    legendFontSize: 12,
  }));

  return (
    <ScreenContainer>
      <Text variant="headlineMedium" className="mb-2">Estadisticas</Text>
      <Text className="mb-4 text-slate-600">Analiza donde se va tu dinero.</Text>
      {message ? <Text className="mb-3 text-red-600">{message}</Text> : null}
      <Button mode="outlined" onPress={loadStats} className="mb-3">Actualizar</Button>
      {summary ? (
        <>
          <SummaryCard title="Progreso medio de metas" value={`${summary.average_goal_progress}%`} />
          <SummaryCard title="Metas activas" value={`${summary.active_goals}`} />
          <SummaryCard title="Metas completadas" value={`${summary.completed_goals}`} />
        </>
      ) : null}
      <Card className="mb-3">
        <Card.Content>
          <Text variant="titleMedium" className="mb-2">Gastos por categoria</Text>
          {chartData.length ? (
            <PieChart
              data={chartData}
              width={width}
              height={220}
              accessor="amount"
              backgroundColor="transparent"
              paddingLeft="12"
              chartConfig={{ color: () => '#6750A4' }}
            />
          ) : (
            <Text>No hay gastos registrados todavia.</Text>
          )}
          {categories.map((category) => (
            <Text key={category.category}>{category.category}: {formatCurrency(category.total)}</Text>
          ))}
        </Card.Content>
      </Card>
    </ScreenContainer>
  );
}
