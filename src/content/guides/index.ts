import type { GuideCopy } from '../types';
import { PLANNING_GUIDES } from './planning';
import { PRICE_GUIDES } from './prices';

export const GUIDES: GuideCopy[] = [...PRICE_GUIDES, ...PLANNING_GUIDES];
