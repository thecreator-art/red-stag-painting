import { SERVICE_COPY } from './services';
import { CITY_COPY } from './cities';
import { LOCAL_COPY } from './local';
import { GUIDES } from './guides';

export { SERVICE_COPY, CITY_COPY, LOCAL_COPY, GUIDES };

export const getService = (slug: string) => SERVICE_COPY.find((s) => s.slug === slug);
export const getCity = (slug: string) => CITY_COPY.find((c) => c.slug === slug);
export const getLocal = (service: string, city: string) => LOCAL_COPY.find((l) => l.service === service && l.city === city);
export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
