import { env } from '../config/env';

export class ApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const url = `${env.apiBaseUrl}${path}`;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), env.apiTimeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(init.headers || {})
      },
      signal: controller.signal
    });

    let data: Record<string, unknown> | null = null;
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      data = (await response.json()) as Record<string, unknown>;
    }

    if (!response.ok) {
      const msg =
        (data && typeof data.message === 'string' && data.message) ||
        (data && typeof data.title === 'string' && data.title) ||
        (response.status === 429
          ? 'Too many requests. Please wait a moment and try again.'
          : 'Unable to process your request right now. Please try again.');
      throw new ApiError(msg, response.status, data);
    }

    return data as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('Request timed out while contacting the server. Please try again.');
    }
    const targetDisplay = env.apiBaseUrl || (typeof window !== 'undefined' ? window.location.origin : '/api');
    throw new ApiError(
      `Unable to reach the QubeNexus / Menza API server (${targetDisplay}). Please ensure MenzaPOS.Api is running or contact ${env.contactEmail}.`
    );
  } finally {
    window.clearTimeout(timer);
  }
}
