import { fetchOfficialRelease } from '../../src/lib/github-releases';
export const onRequestGet = async (context: { env: { GITHUB_TOKEN?: string } }) => {
  const payload = await fetchOfficialRelease(context.env.GITHUB_TOKEN);
  return Response.json(payload, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300', 'X-Content-Type-Options': 'nosniff' } });
};
