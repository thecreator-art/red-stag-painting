import type { LocalCopy } from '../types';
import { LOCAL_INSIDE } from './inside';
import { LOCAL_OUTSIDE } from './outside';
import { WALLPAPER } from './wallpaper';

/** Only the pairings Google already showed people searching for (Search Console, June to December 2026). */
export const LOCAL_COPY: LocalCopy[] = [...LOCAL_INSIDE, ...LOCAL_OUTSIDE, ...WALLPAPER];
