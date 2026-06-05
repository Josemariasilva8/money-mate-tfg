import React from 'react';
import { Card, Text } from 'react-native-paper';

/**
 * Small card used in the dashboard to display one financial indicator.
 */
export function SummaryCard({ title, value, helper }: { title: string; value: string; helper?: string }) {
  return (
    <Card className="mb-3">
      <Card.Content>
        <Text variant="labelLarge">{title}</Text>
        <Text variant="headlineSmall" className="mt-1">{value}</Text>
        {helper ? <Text variant="bodySmall" className="mt-1 text-slate-500">{helper}</Text> : null}
      </Card.Content>
    </Card>
  );
}
