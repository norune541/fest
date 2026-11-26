import createClient from 'openapi-fetch';
import type { paths } from '@fest/shared';
import { apiBaseUrl } from './apiBaseUrl';

export const protectedApi = createClient<paths>({
  baseUrl: apiBaseUrl,
});

protectedApi.use({
  onRequest({ request }) {
    const accessToken = localStorage.getItem('fest_access_token');
    if (accessToken) request.headers.set('Authorization', `Bearer ${accessToken}`);
    return request;
  },
});
