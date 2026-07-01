import { handleMeRequest } from '../../../shared/auth-handlers';

export const onRequestGet: PagesFunction = async (context) => {
  const authHeader = context.request.headers.get('Authorization');
  const result = await handleMeRequest(authHeader, context.env.JWT_SECRET);

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: { 'Content-Type': 'application/json' },
  });
};
