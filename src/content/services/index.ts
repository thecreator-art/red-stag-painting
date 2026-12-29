import type { DetailCopy } from '../types';
import { CEILINGS } from './ceilings';
import { OUTSIDE } from './outside';
import { PROJECTS_COPY } from './projects';
import { WALLS } from './walls';

const ORDER = ['interior-painting', 'exterior-painting', 'cabinet-painting', 'stucco-painting', 'popcorn-ceiling-removal', 'drywall-repair-paint', 'wallpaper-removal', 'wood-deck-staining', 'trim-baseboard-painting', 'ceiling-painting', 'color-change-repaint', 'garage-painting', 'rental-turnover-painting'];

export const SERVICE_COPY: DetailCopy[] = [...WALLS, ...CEILINGS, ...OUTSIDE, ...PROJECTS_COPY].sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
