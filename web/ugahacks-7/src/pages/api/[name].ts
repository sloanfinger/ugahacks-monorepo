import type { APIRoute } from 'astro';

const entries = import.meta.glob<{ default: Record<string, string | number> }>('../../data/*.ts', { eager: true });
export function getStaticPaths() {
  return Object.entries(entries).map(([path, data]) => ({
    params: { name: path.split('/').pop()!.replace('.ts', '') },
    props: { data: data.default },
  }));
}
export const GET: APIRoute = ({ props }) => new Response(JSON.stringify(props.data), {
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});
