import React from 'react';
import { ScrollView } from 'react-native';
import { Chip } from 'react-native-paper';

import { Category, TransactionType } from '../types';

/**
 * Renders category chips and lets the user choose one by id.
 */
export function CategoryPicker({
  categories,
  type,
  selectedId,
  onSelect,
}: {
  categories: Category[];
  type: TransactionType;
  selectedId: number | null;
  onSelect: (id: number) => void;
}) {
  const filtered = categories.filter((category) => category.type === type);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="my-2">
      {filtered.map((category) => (
        <Chip key={category.id} selected={selectedId === category.id} onPress={() => onSelect(category.id)} className="mr-2">
          {category.name}
        </Chip>
      ))}
    </ScrollView>
  );
}
