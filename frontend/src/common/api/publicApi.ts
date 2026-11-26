import createClient from 'openapi-fetch';
import type { paths } from '@fest/shared';
import { apiBaseUrl } from './apiBaseUrl';

export const publicApi = createClient<paths>({
  baseUrl: apiBaseUrl,
});
