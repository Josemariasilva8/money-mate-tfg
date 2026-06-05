import React, { useEffect, useState } from 'react';
import { Dimensions, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Button, Card, ProgressBar, Text } from 'react-native-paper';

import { apiRequest } from '../api/client';
import { ScreenContainer } from '../components/ScreenContainer';
import { SummaryCard } from '../components/SummaryCard';
import { useAuth } from '../context/AuthContext';
import { Goal, MonthlyStats, SummaryStats } from '../types';
import { formatCurrency } from '../utils/formatters';

/**
 * Home screen with the main indicators and recent monthly chart.
 */
export function DashboardScreen() {
  const { token } = useAuth();
  const [summary, setSummary] = useState<SummaryStats | null>(null);
  const [monthly, setMonthly] = useState<MonthlyStats[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [error, setError] = useState('');

  /**
   * Loads all data needed by the dashboard.
   */
  async function loadData() {
    if (!token) return;
    try {
      const [summaryData, monthlyData, goalsData] = await Promise.all([
        apiRequest<SummaryStats>('/stats/summary', { token }),
        apiRequest<MonthlyStats[]>('/stats/monthly', { token }),
        apiRequest<Goal[]>('/goals', { token }),
      ]);
      setSummary(summaryData);
      setMonthly(monthlyData);
      setGoals(goalsData.slice(0, 3));
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error cargando datos');
    }
  }

  useEffect(() => {
    loadData();
  }, [token]);

  const width = Math.min(Dimensions.get('window').width - 48, 380);
  const labels = monthly.length ? monthly.map((item) => item.month.slice(5)) : ['--'];
  const income = monthly.length ? monthly.map((item) => item.income) : [0];
  const expense = monthly.length ? monthly.map((item) => item.expense) : [0];

  return (
    <ScreenContainer>
      <Text variant="headlineMedium" className="mb-2">Panel principal</Text>
      <Text className="mb-4 text-slate-600">Resumen rapido de tu salud financiera.</Text>
      {error ? <Text className="mb-3 text-red-600">{error}</Text> : null}
      <Button mode="outlined" onPress={loadData} className="mb-3">Actualizar datos</Button>
      {summary ? (
        <>
          <SummaryCard title="Balance" value={formatCurrency(summary.balance)} helper="Ingresos menos gastos" />
          <SummaryCard title="Ingresos" value={formatCurrency(summary.total_income)} />
          <SummaryCard title="Gastos" value={formatCurrency(summary.total_expense)} />
          <SummaryCard title="Tasa de ahorro" value={`${summary.saving_rate}%`} helper="Porcentaje del ingreso que queda libre" />
        </>
      ) : null}

      <Card className="mb-3">
        <Card.Content>
          <Text variant="titleMedium" className="mb-2">Evolucion mensual</Text>
          <LineChart
            data={{ labels, datasets: [{ data: income }, { data: expense }] }}
            width={width}
            height={210}
            yAxisSuffix="EUR"
            chartConfig={{
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              decimalPlaces: 0,
              color: () => '#6750A4',
              labelColor: () => '#334155',
            }}
            bezier
            style={{ borderRadius: 12 }}
          />
        </Card.Content>
      </Card>

      <Text variant="titleLarge" className="mb-2">Metas destacadas</Text>
      {goals.map((goal) => {
        const progress = goal.current_amount / goal.target_amount;
        return (
          <Card key={goal.id} className="mb-3">
            <Card.Content>
              <View className="flex-row justify-between">
                <Text variant="titleMedium">{goal.name}</Text>
                <Text>{Math.round(progress * 100)}%</Text>
              </View>
              <ProgressBar progress={Math.min(progress, 1)} className="my-2" />
              <Text>{formatCurrency(goal.current_amount)} de {formatCurrency(goal.target_amount)}</Text>
            </Card.Content>
          </Card>
        );
      })}
    </ScreenContainer>
  );
}
