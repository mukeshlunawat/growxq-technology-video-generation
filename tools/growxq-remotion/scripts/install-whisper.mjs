// Installs whisper.cpp (word timings for voice-synced animation) into bin/whisper.cpp. node scripts/install-whisper.mjs
import path from 'node:path';
import { installWhisperCpp, downloadWhisperModel } from '@remotion/install-whisper-cpp';
import { KIT } from './env.mjs';

const to = path.join(KIT, 'bin', 'whisper.cpp');
await installWhisperCpp({ to, version: '1.5.5' });
await downloadWhisperModel({ model: 'base.en', folder: to });
console.log('whisper.cpp ready in', to);
