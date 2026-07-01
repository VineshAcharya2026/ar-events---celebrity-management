export interface PagesFunctionEnv {
  JWT_SECRET?: string;
}

export type PagesFunction<E = PagesFunctionEnv> = (context: {
  request: Request;
  env: E;
  params: Record<string, string>;
  waitUntil: (promise: Promise<unknown>) => void;
  next: () => Promise<Response>;
  data: Record<string, unknown>;
}) => Response | Promise<Response>;

declare global {
  type PagesFunction<E = PagesFunctionEnv> = import('./functions').PagesFunction<E>;
}
