import type { APIRoute } from 'astro';
import people from '../../data/people';

// Each Next route returned new Response(JSON.stringify(user)) with no headers,
// so the body is the same JSON text. Hosting sets the old text/plain type.
export function getStaticPaths() {
  return Object.entries(people).map(([name, data]) => ({ params: { name }, props: { data } }));
}
export const GET: APIRoute = ({ props }) => new Response(JSON.stringify(props.data));
