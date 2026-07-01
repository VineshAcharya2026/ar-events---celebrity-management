import { handleLoginRequest } from '../../../shared/auth-handlers';

export const onRequestPost: PagesFunction = async (context) => {
  try {
    const raw = await context.request.text();
    if (!raw) {
      return new Response(JSON.stringify({ error: 'Request body is required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const body = JSON.parse(raw) as { email?: string; password?: string };
    const result = await handleLoginRequest(body, context.env.JWT_SECRET);

    return new Response(JSON.stringify(result.body), {
      status: result.status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Login failed.';
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
