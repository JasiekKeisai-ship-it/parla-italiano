import React from 'react';
import { Routes, Route, Navigate, NavLink, Outlet } from 'react-router-dom';
import { useUser } from '@/context/UserContext';
import { colors } from '@/theme';

import { SplashScreen } from '@/screens/SplashScreen';
import { OnboardingScreen } from '@/screens/OnboardingScreen';
import { PlacementTestScreen } from '@/screens/PlacementTestScreen';
import { PlacementResultScreen } from '@/screens/PlacementResultScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { JourneyScreen } from '@/screens/JourneyScreen';
import { ConversationListScreen } from '@/screens/ConversationListScreen';
import { ConversationScreen } from '@/screens/ConversationScreen';
import { DayScreen } from '@/screens/DayScreen';
import { VocabularyReviewScreen } from '@/screens/VocabularyReviewScreen';
import { ProgressScreen } from '@/screens/ProgressScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';

const TABS = [
  { to: '/home', emoji: '🏠', label: 'Start' },
  { to: '/journey', emoji: '🗺️', label: 'Podróż' },
  { to: '/conversations', emoji: '💬', label: 'Rozmowy' },
  { to: '/review', emoji: '🔁', label: 'Powtórki' },
  { to: '/profile', emoji: '👤', label: 'Profil' },
];

const MainLayout: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
    <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
      <Outlet />
    </div>
    <nav style={{
      backgroundColor: colors.white,
      borderTop: '3px solid transparent',
      borderImage: 'linear-gradient(to right, #009246, #ffffff, #CE2B37) 1',
      display: 'flex',
      height: 64,
      flexShrink: 0,
    }}>
      {TABS.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          style={({ isActive }) => ({
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none',
            gap: 2,
            color: isActive ? colors.flagGreenDark : colors.inkMuted,
          })}
        >
          {({ isActive }) => (
            <>
              <div style={{
                width: 38, height: 38, borderRadius: 19,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: isActive ? colors.flagGreenLight : 'transparent',
                fontSize: 20,
                transition: 'background-color 0.2s',
              }}>
                {t.emoji}
              </div>
              <span style={{ fontSize: 11, fontWeight: '700' }}>{t.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  </div>
);

export const AppRouter: React.FC = () => {
  const { user, loading } = useUser();

  if (loading) return <SplashScreen />;

  const defaultRoute = !user.hasCompletedOnboarding
    ? '/onboarding'
    : !user.hasCompletedPlacement
      ? '/placement-test'
      : '/home';

  return (
    <div style={{ height: '100%' }}>
      <Routes>
        <Route path="/" element={<Navigate to={defaultRoute} replace />} />
        <Route path="/onboarding" element={<OnboardingScreen />} />
        <Route path="/placement-test" element={<PlacementTestScreen />} />
        <Route path="/placement-result" element={<PlacementResultScreen />} />
        <Route element={<MainLayout />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/journey" element={<JourneyScreen />} />
          <Route path="/conversations" element={<ConversationListScreen />} />
          <Route path="/review" element={<VocabularyReviewScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
        </Route>
        <Route path="/day/:dayNumber" element={<DayScreen />} />
        <Route path="/conversation/:conversationId" element={<ConversationScreen />} />
        <Route path="/progress" element={<ProgressScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to={defaultRoute} replace />} />
      </Routes>
    </div>
  );
};
