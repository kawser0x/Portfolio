import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

const hooks = registerHooks({
  resolve(name,context,next) {
    if (name === '@/submissions') {
      return {shortCircuit:true,url:new URL('../src/submissions.js',import.meta.url).href};
    }
    return next(name,context);
  },
});
const {GET} = await import('../src/app/api/activity/route.js');
hooks.deregister();

function calendar() {
  const days = Array.from({length:366}, (_,i)=>{
    const date = new Date(Date.UTC(2024,0,i+1)).toISOString().slice(0,10);
    return '<td id="d'+i+'" data-level="'+(i===59?2:0)+'" data-date="'+date+'"></td>'+
      '<tool-tip for="d'+i+'">'+(i===59?'3':'No')+' contributions on '+date+'</tool-tip>';
  });
  return days.reverse().join('');
}
const request = query => GET(new Request('https://portfolio.example/api/activity?'+query));

test('invalid years fail before any provider request',async t=>{
  const calls=t.mock.method(globalThis,'fetch',async()=>Response.json({}));
  assert.equal((await request('year=2023')).status,400);
  assert.equal(calls.mock.callCount(),0);
});

test('summary and detail share pending calls, then refresh and recover independently',async t=>{
  const now = Date.UTC(2026,0,2);
  let clock = now;
  t.mock.method(Date,'now',()=>clock);
  const calls = {calendar:0,status:0,rating:0,github:0};
  const attempts = ['OK','OK','WRONG_ANSWER'].map(verdict=>({
    verdict, creationTimeSeconds:now/1000, problem:{contestId:1,index:'A'},
  }));
  t.mock.method(globalThis,'fetch',async url=>{
    if (url.includes('/contributions')) {
      calls.calendar++;
      return new Response(calls.calendar===2 ? '<table></table>' : calendar());
    }
    if (url.includes('user.status')) {
      calls.status++;
      return Response.json({status:'OK',result:attempts});
    }
    if (url.includes('user.rating')) {
      calls.rating++;
      return Response.json({status:'OK',result:[{newRating:950}]});
    }
    if (url.includes('api.github.com')) {
      calls.github++;
      return Response.json([{id:1,name:'Example',updated_at:'2025-12-31',stargazers_count:5}]);
    }
    throw Error('Unexpected provider: '+url);
  });
  const [summary,full] = await Promise.all([request('year=2024&summary=1'),request('year=2024')]);
  assert.equal(summary.headers.get('cache-control'),'no-store');
  const compact = await summary.json();
  const detail = await full.json();
  assert.deepEqual(calls,{calendar:1,status:1,rating:1,github:1});
  assert.equal(compact.github,undefined);
  assert.deepEqual(compact.calendar.data,{total:3});
  assert.deepEqual(compact.codeforces.data,{solved:1,ratings:[950]});
  assert.equal(detail.github.data[0].stars,5);
  assert.equal(detail.calendar.data.days.length,366);
  assert.equal(detail.calendar.data.days[59].date,'2024-02-29');
  assert.equal(detail.codeforces.data.submissions.counts['2026-01-02'],3);

  clock += 601000;
  const stale = await (await request('year=2024')).json();
  assert.equal(stale.calendar.stale,true);
  assert.equal(stale.calendar.data.total,3);
  assert.equal(stale.github.updated,clock);
  assert.equal(stale.codeforces.updated,clock);
  await request('year=2024');
  assert.equal(calls.calendar,2);
  clock += 61000;
  const recovered = await (await request('year=2024')).json();
  assert.equal(recovered.calendar.stale,undefined);
  assert.equal(recovered.calendar.updated,clock);
  assert.deepEqual(calls,{calendar:3,status:2,rating:2,github:2});
});
