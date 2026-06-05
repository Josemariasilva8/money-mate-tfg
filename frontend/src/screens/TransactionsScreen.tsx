import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Divider, SegmentedButtons, Text, TextInput } from 'react-native-paper';

import { apiRequest } from '../api/client';
import { CategoryPicker } from '../components/CategoryPicker';
import { ScreenContainer } from '../components/ScreenContainer';
import { useAuth } from '../context/AuthContext';
import { Category, Transaction, TransactionType } from '../types';
import { formatCurrency, parseAmount, todayIsoDate } from '../utils/formatters';

/**
 * Transaction CRUD screen. It creates movements and lists recent activity.
 */
export function TransactionsScreen() {
  const { token } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [type, setType] = useState<TransactionType>('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [movementDate, setMovementDate] = useState(todayIsoDate());
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  /**
   * Loads categories and recent transactions.
   */
  async function loadData() {
    if (!token) return;
    const [categoryData, transactionData] = await Promise.all([
      apiRequest<Category[]>('/categories', { token }),
      apiRequest<Transaction[]>('/transactions', { token }),
    ]);
    setCategories(categoryData);
    setTransactions(transactionData);
    const first = categoryData.find((category) => category.type === type);
    if (first && categoryId === null) setCategoryId(first.id);
  }

  useEffect(() => {
    loadData().catch((err) => setMessage(err.message));
  }, [token]);

  useEffect(() => {
    const first = categories.find((category) => category.type === type);
    setCategoryId(first?.id || null);
  }, [type]);

  /**
   * Creates a new transaction using the form data.
   */
  async function handleCreate() {
    if (!token || !categoryId) return;
    try {
      await apiRequest<Transaction>('/transactions', {
        method: 'POST',
        token,
        body: JSON.stringify({ description, amount: parseAmount(amount), type, movement_date: movementDate, category_id: categoryId }),
      });
      setDescription('');
      setAmount('');
      setMovementDate(todayIsoDate());
      setMessage('Movimiento creado correctamente');
      await loadData();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'No se pudo crear el movimiento');
    }
  }

  /**
   * Deletes a transaction and refreshes the list.
   */
  async function handleDelete(id: number) {
    if (!token) return;
    await apiRequest<void>(`/transactions/${id}`, { method: 'DELETE', token });
    await loadData();
  }

  return (
    <ScreenContainer>
      <Text variant="headlineMedium" className="mb-2">Movimientos</Text>
      <Text className="mb-4 text-slate-600">Registra ingresos y gastos diarios.</Text>
      {message ? <Text className="mb-3 text-slate-600">{message}</Text> : null}

      <Card className="mb-4">
        <Card.Content>
          <Text variant="titleMedium" className="mb-2">Nuevo movimiento</Text>
          <SegmentedButtons
            value={type}
            onValueChange={(value) => setType(value as TransactionType)}
            buttons={[{ value: 'expense', label: 'Gasto' }, { value: 'income', label: 'Ingreso' }]}
          />
          <TextInput label="Descripcion" value={description} onChangeText={setDescription} className="mt-3" />
          <TextInput label="Importe" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" className="mt-3" />
          <TextInput label="Fecha YYYY-MM-DD" value={movementDate} onChangeText={setMovementDate} className="mt-3" />
          <CategoryPicker categories={categories} type={type} selectedId={categoryId} onSelect={setCategoryId} />
          <Button mode="contained" onPress={handleCreate} className="mt-2">Guardar movimiento</Button>
        </Card.Content>
      </Card>

      {transactions.map((item) => (
        <Card key={item.id} className="mb-3">
          <Card.Content>
            <View className="flex-row justify-between">
              <View className="flex-1 pr-3">
                <Text variant="titleMedium">{item.description}</Text>
                <Text className="text-slate-500">{item.category.name} - {item.movement_date}</Text>
              </View>
              <Text variant="titleMedium">{item.type === 'expense' ? '-' : '+'}{formatCurrency(item.amount)}</Text>
            </View>
            <Divider className="my-2" />
            <Button mode="text" onPress={() => handleDelete(item.id)}>Eliminar</Button>
          </Card.Content>
        </Card>
      ))}
    </ScreenContainer>
  );
}
