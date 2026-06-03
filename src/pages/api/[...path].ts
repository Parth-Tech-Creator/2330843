// pages/api/proxy/[...path].ts
import type { NextApiRequest, NextApiResponse } from 'next';

const API_BASE = 'http://4.224.186.213';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const pathSegments = req.query.path as string[];
  
  // Forward query params (exclude 'path')
  const queryParams = { ...req.query };
  delete queryParams.path;
  const queryString = new URLSearchParams(
    queryParams as Record<string, string>
  ).toString();

  const targetPath = '/evaluation-service/' + pathSegments.join('/');
  const targetUrl = queryString
    ? `${API_BASE}${targetPath}?${queryString}`
    : `${API_BASE}${targetPath}`;

  console.log('[proxy] →', req.method, targetUrl);

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (req.headers.authorization) {
      headers['Authorization'] = req.headers.authorization as string;
    }

    const fetchOptions: RequestInit = {
      method: req.method ?? 'GET',
      headers,
    };

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      fetchOptions.body = JSON.stringify(req.body);
    }

    const response = await fetch(targetUrl, fetchOptions);

    console.log('[proxy] ← status', response.status, 'from', targetUrl);

    let data;
    const contentType = response.headers.get('content-type') ?? '';
    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      console.log('[proxy] non-JSON response:', text);
      data = { message: text, status: response.status };
    }

    res.status(response.status).json(data);
  } catch (err) {
    console.error('[proxy] fetch error to', targetUrl, ':', err);
    res.status(500).json({
      error: 'Proxy request failed',
      detail: err instanceof Error ? err.message : String(err),
      target: targetUrl,
    });
  }
}