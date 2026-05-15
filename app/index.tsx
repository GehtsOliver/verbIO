import { Redirect } from 'expo-router';
import { useSettingsStore } from '../src/stores/settings-store';
import { useLevelStore } from '../src/stores/level-store';
import { useDiagnosticStore } from '../src/stores/diagnostic-store';

export default function Index() {
  const onboarded = useSettingsStore((s) => s.onboarded);
  const placementTestCompleted = useLevelStore((s) => s.placementTestCompleted);
  const hasDiagnosticResults = useDiagnosticStore((s) => s.results.length > 0);

  if (!onboarded && !placementTestCompleted && !hasDiagnosticResults) {
    return <Redirect href="/onboarding/language" />;
  }

  return <Redirect href="/(tabs)" />;
}
