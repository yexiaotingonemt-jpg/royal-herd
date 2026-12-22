// Public, isolated, anonymous game-room check. No repository access or account data needed.
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
const api='https://twin-sails-harbor.onemtkcdesigner.chatgpt.site/api', origin='https://yexiaotingonemt-jpg.github.io'
const room=randomBytes(6).toString('hex'), passports=[0,1,2].map(()=>randomBytes(20).toString('hex'))
async function post(i,body,expected=200){
 const resp=await fetch(api,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8',Origin:origin},body:JSON.stringify({room,pass:passports[i],...body}),signal:AbortSignal.timeout(18000)})
 assert.equal(resp.status,expected,'anonymous app endpoint returned HTTP '+resp.status)
 assert.equal(resp.headers.get('access-control-allow-origin'),origin)
 return resp.json()
}
const [a,b,c]=await Promise.all(passports.map((p,k)=>post(k,{op:'join',k})))
const first=await post(0,{op:'post',t:0,p:[23,17,16,15,14,20,19],rid:-3})
assert.equal(first.receipt.v,664)
const rid=first.receipt.rid
console.log('A publishes 664 and goes offline.')
const path=[12,13,19,25,31,32,33]
const trip={op:'post',t:0,p:path,rid}
const [left,right]=await Promise.all([post(1,trip),post(2,trip)])
assert.equal(left.receipt.v,708)
assert(right.receipt.v>664)
assert.equal((await post(1,trip)).receipt.again,true)
const final=await post(0,{op:'read'})
assert.equal(final.news.length,2)
assert.deepEqual([a,b,c].map(v=>final.ledger[v.id].hi[0]),[Math.max(708,right.receipt.v),708,right.receipt.v])
assert.equal(final.ledger[a.id].bits[0],4)
console.log('B and C results:',left.receipt.v,right.receipt.v,'A on return:',final.ledger[a.id].hi[0],'receipts:',final.news.length)
console.log('PASS: atomic credit, reconnect, idempotency, browser origin')
