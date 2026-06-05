import React from 'react';
import { ScrollView, View } from 'react-native';

/**
 * Centers content on web and keeps a mobile-first width on all platforms.
 */
export function ScreenContainer({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView className="flex-1 bg-slate-50" contentContainerStyle={{ flexGrow: 1 }}>
      <View className="w-full max-w-md self-center p-4 pb-24">{children}</View>
    </ScrollView>
  );
}
