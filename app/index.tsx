import { Redirect } from 'expo-router';
import { useSettingsStore } from '../src/stores/settings-store';
import { useLevelStore } from '../src/stores/level-store';

export default function Index() {
  const onboarded = useSettingsStore((s) => s.onboarded);
  const placementTestCompleted = useLevelStore((s) => s.placementTestCompleted);

  // Force re-onboarding if user hasn't done the placement test
  // (handles migration from old app version)
  if (!onboarded || !placementTestCompleted) {
    return <Redirect href="/onboarding/language" />;
  }

  return <Redirect href="/(tabs)" />;
}
