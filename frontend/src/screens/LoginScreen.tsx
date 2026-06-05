import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Button, Card, HelperText, SegmentedButtons, Text, TextInput } from 'react-native-paper';

import { useAuth } from '../context/AuthContext';

/**
 * Login and register screen used before entering the private app area.
 */
export function LoginScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('demo@moneymate.local');
  const [password, setPassword] = useState('Demo1234!');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  /**
   * Validates the form and calls the selected authentication action.
   */
  async function handleSubmit() {
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'register') {
        await register(fullName, email, password);
      } else {
        await login(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesion');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 bg-slate-50">
      <View className="w-full max-w-md flex-1 justify-center self-center p-4">
        <Text variant="displaySmall" className="mb-2 text-center font-bold">MoneyMATE</Text>
        <Text variant="bodyLarge" className="mb-6 text-center text-slate-600">Controla tu dinero y alcanza tus metas.</Text>
        <Card>
          <Card.Content>
            <SegmentedButtons
              value={mode}
              onValueChange={(value) => setMode(value as 'login' | 'register')}
              buttons={[{ value: 'login', label: 'Entrar' }, { value: 'register', label: 'Registro' }]}
            />
            {mode === 'register' ? (
              <TextInput label="Nombre completo" value={fullName} onChangeText={setFullName} className="mt-4" />
            ) : null}
            <TextInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" className="mt-4" />
            <TextInput label="Contrasena" value={password} onChangeText={setPassword} secureTextEntry className="mt-4" />
            <HelperText type="error" visible={!!error}>{error}</HelperText>
            <Button mode="contained" loading={submitting} disabled={submitting} onPress={handleSubmit} className="mt-2">
              {mode === 'register' ? 'Crear cuenta' : 'Iniciar sesion'}
            </Button>
          </Card.Content>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}
