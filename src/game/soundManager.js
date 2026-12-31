import Sound from 'react-native-sound';

Sound.setCategory('Playback');

const soundFiles = {
  dice: 'dice_roll.mp3',
  start: 'game_start.mp3',
  move: 'pawn_move.mp3',
  capture: 'capture.mp3',
  safe: 'safe_spot.mp3',
  win: 'home_win.mp3',
};

const sounds = {};
const loaded = {};
const pendingSounds = [];

Object.entries(soundFiles).forEach(([key, file]) => {
  sounds[key] = new Sound(file, Sound.MAIN_BUNDLE, error => {
    if (error) {
      console.log(`Sound loading failed: ${file}`, error);
      return;
    }

    loaded[key] = true;

    // Play a sound requested before loading completed.
    if (pendingSounds.includes(key)) {
      pendingSounds.splice(pendingSounds.indexOf(key), 1);
      playLoadedSound(key);
    }
  });
});

const playLoadedSound = key => {
  const sound = sounds[key];

  if (!sound || !loaded[key]) return;

  sound.stop(() => {
    sound.setCurrentTime(0);
    sound.play(success => {
      if (!success) {
        console.log(`Sound playback failed: ${key}`);
      }
    });
  });
};

export const playSound = key => {
  if (!sounds[key]) return;

  if (!loaded[key]) {
    if (!pendingSounds.includes(key)) {
      pendingSounds.push(key);
    }
    return;
  }

  playLoadedSound(key);
};
