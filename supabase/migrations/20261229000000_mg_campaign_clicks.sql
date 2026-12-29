create table public.mg_campaign_daily (
  day date not null,
  slug text not null check (slug ~ '^mg0[1-7](fb|ig|yt|li)$'),
  raw_get bigint not null check (raw_get >= 0),
  filtered bigint not null check (filtered between 0 and raw_get),
  primary key (day,slug)
);
alter table public.mg_campaign_daily enable row level security;
revoke all on public.mg_campaign_daily from public,anon,authenticated;
create function public.record_mg_campaign_click(p_slug text,p_filtered boolean)
returns void language sql security definer set search_path='' as $$
  insert into public.mg_campaign_daily as a(day,slug,raw_get,filtered)
  values ((now() at time zone 'Europe/Istanbul')::date,p_slug,1,case when p_filtered then 1 else 0 end)
  on conflict(day,slug) do update set raw_get=a.raw_get+1,filtered=a.filtered+excluded.filtered;
$$;
revoke all on function public.record_mg_campaign_click(text,boolean) from public,anon,authenticated;
grant execute on function public.record_mg_campaign_click(text,boolean) to service_role;
-- Read totals only via the existing privileged SQL dashboard, not a public API.