import type { RequestHandler } from './$types';

const API_URL = process.env.API_INTERNAL_URL || 'http://server:3000';

const proxy: RequestHandler = async ({ request, params, url, fetch }) => {
  const target = new URL(`/api/${params.path}${url.search}`, API_URL);

  const headers = new Headers();
  const contentType = request.headers.get('content-type');
  if (contentType) headers.set('content-type', contentType);

  const init: RequestInit = {
    method: request.method,
    headers
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.arrayBuffer();
  }

  return fetch(target, init);
};

export const GET: RequestHandler = proxy;
export const DELETE: RequestHandler = proxy;
