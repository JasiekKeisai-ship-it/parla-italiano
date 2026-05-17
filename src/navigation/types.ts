// Legacy navigation types — screens now use React Router v6
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  PlacementTest: undefined;
  PlacementResult: undefined;
  Tabs: { screen?: string } | undefined;
  Day: { dayNumber: number };
  Conversation: { conversationId: string };
  Progress: undefined;
  Settings: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Journey: undefined;
  Conversations: undefined;
  Review: undefined;
  Profile: undefined;
};
