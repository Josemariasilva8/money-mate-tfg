import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, ProgressBar, SegmentedButtons, Text, TextInput } from 'react-native-paper';

import { apiRequest } from '../api/client';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAuth } from '../context/AuthContext';
import { Goal } from '../types';
import { formatCurrency, parseAmount, todayIsoDate } from '../utils/formatters';

/**
 * Saving goals screen. Users can create and update goal progress.
 */
export function GoalsScreen() {
  const { token } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('0');
  const [targetDate, setTargetDate] = useState(todayIsoDate());
  const [message, setMessage] = useState('');

  /**
   * Loads saving goals from the API.
   */
  async function loadGoals() {
    if (!token) return;
    const data = await apiRequest<Goal[]>('/goals', { token });
    setGoals(data);
  }

  useEffect(() => {
    loadGoals().catch((err) => setMessage(err.message));
  }, [token]);

  /**
   * Creates a new saving goal.
   */
  async function handleCreate() {
    if (!token) return;
    try {
      await apiRequest<Goal>('/goals', {
        method: 'POST',
        token,
        body: JSON.stringify({ name, target_amount: parseAmount(targetAmount), current_amount: parseAmount(currentAmount), target_date: targetDate, status: 'active' }),
      });
      setName('');
      setTargetAmount('');
      setCurrentAmount('0');
      setTargetDate(todayIsoDate());
      setMessage('Meta creada correctamente');
      await loadGoals();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'No se pudo crear la meta');
    }
  }

  /**
   * Updates the goal status or progress depending on user action.
   */
  async function updateGoal(goal: Goal, patch: Partial<Goal>) {
    if (!token) return;
    await apiRequest<Goal>(`/goals/${goal.id}`, { method: 'PUT', token, body: JSON.stringify(patch) });
    await loadGoals();
  }

  return (
    <ScreenContainer>
      <Text variant="headlineMedium" className="mb-2">Metas de ahorro</Text>
      <Text className="mb-4 text-slate-600">Define objetivos y controla tu avance.</Text>
      {message ? <Text className="mb-3 text-slate-600">{message}</Text> : null}

      <Card className="mb-4">
        <Card.Content>
          <Text variant="titleMedium" className="mb-2">Nueva meta</Text>
          <TextInput label="Nombre" value={name} onChangeText={setName} className="mt-2" />
          <TextInput label="Objetivo" value={targetAmount} onChangeText={setTargetAmount} keyboardType="decimal-pad" className="mt-2" />
          <TextInput label="Ahorrado" value={currentAmount} onChangeText={setCurrentAmount} keyboardType="decimal-pad" className="mt-2" />
          <TextInput label="Fecha objetivo YYYY-MM-DD" value={targetDate} onChangeText={setTargetDate} className="mt-2" />
          <Button mode="contained" onPress={handleCreate} className="mt-3">Guardar meta</Button>
        </Card.Content>
      </Card>

      {goals.map((goal) => {
        const progress = Math.min(goal.current_amount / goal.target_amount, 1);
        return (
          <Card key={goal.id} className="mb-3">
            <Card.Content>
              <View className="flex-row justify-between">
                <Text variant="titleMedium">{goal.name}</Text>
                <Text>{Math.round(progress * 100)}%</Text>
              </View>
              <ProgressBar progress={progress} className="my-3" />
              <Text>{formatCurrency(goal.current_amount)} de {formatCurrency(goal.target_amount)}</Text>
              <Text className="text-slate-500">Fecha objetivo: {goal.target_date}</Text>
              <SegmentedButtons
                value={goal.status}
                onValueChange={(value) => updateGoal(goal, { status: value as Goal['status'] })}
                buttons={[{ value: 'active', label: 'Activa' }, { value: 'paused', label: 'Pausa' }, { value: 'completed', label: 'Hecha' }]}
                style={{ marginTop: 12 }}
              />
              <Button mode="outlined" className="mt-2" onPress={() => updateGoal(goal, { current_amount: Math.min(goal.current_amount + 50, goal.target_amount) })}>
                Sumar 50 EUR
              </Button>
            </Card.Content>
          </Card>
        );
      })}
    </ScreenContainer>
  );
}
