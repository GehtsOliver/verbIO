import { Audio } from 'expo-av';
import { useSettingsStore } from '../stores/settings-store';

type SoundName =
  | 'correct'
  | 'wrong'
  | 'combo'
  | 'comboBreak'
  | 'sessionComplete'
  | 'levelUp'
  | 'xpEarn'
  | 'streakChime'
  | 'buttonTap';

const soundFiles: Record<SoundName, number | null> = {
  correct: null,       // assets/sounds/correct.mp3
  wrong: null,         // assets/sounds/wrong.mp3
  combo: null,         // assets/sounds/combo.mp3
  comboBreak: null,    // assets/sounds/combo_break.mp3
  sessionComplete: null, // assets/sounds/session_complete.mp3
  levelUp: null,       // assets/sounds/level_up.mp3
  xpEarn: null,        // assets/sounds/xp_earn.mp3
  streakChime: null,   // assets/sounds/streak_chime.mp3
  buttonTap: null,     // assets/sounds/button_tap.mp3
};

const loadedSounds: Partial<Record<SoundName, Audio.Sound>> = {};
let initialized = false;

export async function initSounds(): Promise<void> {
  if (initialized) return;
  try {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
    });
    initialized = true;
  } catch {
    // Audio not available (e.g. web)
  }
}

async function getSound(name: SoundName): Promise<Audio.Sound | null> {
  const file = soundFiles[name];
  if (!file) return null;

  if (loadedSounds[name]) return loadedSounds[name]!;

  try {
    const { sound } = await Audio.Sound.createAsync(file, { shouldPlay: false });
    loadedSounds[name] = sound;
    return sound;
  } catch {
    return null;
  }
}

export async function playSound(name: SoundName): Promise<void> {
  const enabled = useSettingsStore.getState().soundEnabled;
  if (!enabled) return;

  const sound = await getSound(name);
  if (!sound) return;

  try {
    await sound.setPositionAsync(0);
    await sound.playAsync();
  } catch {
    // Silently fail
  }
}

export async function unloadSounds(): Promise<void> {
  for (const sound of Object.values(loadedSounds)) {
    try {
      await sound?.unloadAsync();
    } catch {
      // ignore
    }
  }
  for (const key of Object.keys(loadedSounds)) {
    delete loadedSounds[key as SoundName];
  }
  initialized = false;
}
