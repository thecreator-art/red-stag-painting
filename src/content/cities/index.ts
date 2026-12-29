import type { CityCopy } from '../types';
import { FOOTHILLS } from './foothills';
import { VALLEY } from './valley';
import { WESTSIDE } from './westside';

export const CITY_COPY: CityCopy[] = [...WESTSIDE, ...VALLEY, ...FOOTHILLS];
