const topics = ['konik-hesaplama','kilavuz-matkap-hesaplama','iso-gecme-tolerans-hesaplama','civata-sikma-torku-hesaplama','kayis-kasnak-hesaplama','pompa-guc-hesaplama','mil-mukavemet-hesaplama'] as const;
const channels = { fb:'facebook', ig:'instagram', yt:'youtube', li:'linkedin' } as const;
const links = new Map<string,string>();
topics.forEach((topic,i) => {
  const item = 'mg'+String(i+1).padStart(2,'0');
  for (const [code, source] of Object.entries(channels)) {
    const url = new URL('/arac/'+topic,'https://www.tooldur.com');
    url.search = new URLSearchParams({utm_source:source,utm_medium:'organic_social',utm_campaign:'tooldur_7day',utm_content:item}).toString();
    links.set(item+code,url.href);
  }
});
const cache = {'Cache-Control':'private, no-store, max-age=0','X-Robots-Tag':'noindex, nofollow'};
export async function campaignRedirect(request: Request, slug: string, increment: (key:string, filtered:boolean)=>Promise<void>) {
  const destination = links.get(slug);
  if (!destination) return new Response(null,{status:404,headers:cache});
  if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405,headers:{...cache,Allow:'GET, HEAD'}});
  if (request.method === 'GET') {
    const ua = request.headers.get('user-agent') || '';
    const purpose = [request.headers.get('purpose'),request.headers.get('sec-purpose'),request.headers.get('x-purpose')].join(' ');
    const filtered = !!ua && !/bot|crawler|spider|facebookexternalhit|facebot|meta-external|whatsapp|telegram|slack|discord|skypeuripreview|linkedinbot|preview|curl\/|wget\//i.test(ua) && !/prefetch|preview|prerender/i.test(purpose);
    try { await increment(slug,filtered); }
    catch { console.warn('Campaign counter unavailable'); }
  }
  return new Response(null,{status:307,headers:{...cache,Location:destination}});
}