import {campaignRedirect} from '@/lib/mg-campaign';

export const dynamic = 'force-dynamic';
type Context = {params:Promise<{slug:string}>};

async function increment(slug:string, filtered:boolean) {
  // Preview and development never write to the production counter.
  if (process.env.VERCEL_ENV !== 'production') return;
  const base = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base || !secret) throw new Error('Counter not configured');
  const result = await fetch(new URL('/rest/v1/rpc/record_mg_campaign_click',base),{
    method:'POST', cache:'no-store', signal:AbortSignal.timeout(800),
    headers:{'Content-Type':'application/json',apikey:secret,Authorization:`Bearer ${secret}`},
    body:JSON.stringify({p_slug:slug,p_filtered:filtered})
  });
  if (!result.ok) throw new Error('Counter write failed');
}
export async function GET(request:Request, {params}:Context) {
  return campaignRedirect(request,(await params).slug,increment);
}
export const HEAD = GET;