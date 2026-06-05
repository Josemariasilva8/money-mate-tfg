import React, { useState } from 'react';
import { BottomNavigation } from 'react-native-paper';

import { DashboardScreen } from './DashboardScreen';
import { GoalsScreen } from './GoalsScreen';
import { ProfileScreen } from './ProfileScreen';
import { StatsScreen } from './StatsScreen';
import { TransactionsScreen } from './TransactionsScreen';

/**
 * Bottom navigation adapted to mobile screens.
 */
export function MainTabs() {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'dashboard', title: 'Panel', focusedIcon: 'view-dashboard' },
    { key: 'transactions', title: 'Movimientos', focusedIcon: 'swap-horizontal' },
    { key: 'goals', title: 'Metas', focusedIcon: 'target' },
    { key: 'stats', title: 'Stats', focusedIcon: 'chart-line' },
    { key: 'profile', title: 'Perfil', focusedIcon: 'account' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    dashboard: DashboardScreen,
    transactions: TransactionsScreen,
    goals: GoalsScreen,
    stats: StatsScreen,
    profile: ProfileScreen,
  });

  return <BottomNavigation navigationState={{ index, routes }} onIndexChange={setIndex} renderScene={renderScene} />;
}
