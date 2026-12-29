import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {campaignRedirect} from '../src/lib/mg-campaign.ts';
const req=(method='GET',ua='Mozilla/5.0 (iPhone)',extra={})=>new Request('https://www.tooldur.com/go/mg01fb?target=ignored',{method,headers:{'user-agent':ua,...extra}});
test('28 distinct first-party links; all target an actual calculator',async()=>{
const catalog=readFileSync(new URL('../src/data/tools.ts',import.meta.url),'utf8');
for(let i=1;i<=7;i++) for(const [suffix,source] of Object.entries({fb:'facebook',ig:'instagram',yt:'youtube',li:'linkedin'})){
const item='mg0'+i;
const res=await campaignRedirect(req(),item+suffix,async()=>{});
assert.equal(res.status,307);assert.match(res.headers.get('cache-control'),/no-store/);
const url=new URL(res.headers.get('location'));assert.equal(url.origin,'https://www.tooldur.com');assert.match(url.pathname,/^\/arac\//);
assert.ok(catalog.includes(url.pathname.split('/').pop()));assert.deepEqual(Object.fromEntries(url.searchParams),{utm_source:source,utm_medium:'organic_social',utm_campaign:'tooldur_7day',utm_content:item});}
});
test('HEAD, filtered previews, real mobile, unsupported methods, unknown slug',async()=>{
let rows=[];const hit=async(k,f)=>{rows.push(f)};
for(const args of [['GET','facebookexternalhit/1.1'],['GET','Mozilla',{'sec-purpose':'prefetch'}],['GET','WhatsApp'],['GET','Mozilla/5.0 (iPhone)'],['HEAD','Mozilla']]) await campaignRedirect(req(...args),'mg01fb',hit);
assert.deepEqual(rows,[false,false,false,true]);assert.equal((await campaignRedirect(req('POST'),'mg01fb',hit)).status,405);assert.equal((await campaignRedirect(req(),'missing',hit)).status,404);assert.equal(rows.length,4);
});
test('parallel GETs invoke one write per request, storage failure still redirects',async()=>{let calls=0;
await Promise.all(Array.from({length:50},()=>campaignRedirect(req(),'mg01fb',async()=>{await Promise.resolve();calls++})));assert.equal(calls,50);assert.equal((await campaignRedirect(req(),'mg01fb',async()=>{throw Error()})).status,307);
});