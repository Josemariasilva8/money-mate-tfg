import React from 'react';
import { Button, Card, Text } from 'react-native-paper';

import { ScreenContainer } from '../components/ScreenContainer';
import { useAuth } from '../context/AuthContext';

/**
 * Profile screen that shows the current user and logout action.
 */
export function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <ScreenContainer>
      <Text variant="headlineMedium" className="mb-2">Perfil</Text>
      <Card className="mb-4">
        <Card.Content>
          <Text variant="titleMedium">{user?.full_name}</Text>
          <Text className="text-slate-500">{user?.email}</Text>
          <Text className="mt-3">Rol: {user?.role}</Text>
        </Card.Content>
      </Card>
      <Card className="mb-4">
        <Card.Content>
          <Text variant="titleMedium" className="mb-2">Sobre MoneyMATE</Text>
          <Text>Aplicacion TFG DAW para gestionar dinero, movimientos, metas de ahorro y estadisticas financieras.</Text>
        </Card.Content>
      </Card>
      <Button mode="contained-tonal" onPress={logout}>Cerrar sesion</Button>
    </ScreenContainer>
  );
}
