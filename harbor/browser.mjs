// The room is isolated. Only in-game routes are submitted.
import {chromium} from 'playwright-core'
import {randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'
const url='https://yexiaotingonemt-jpg.github.io/royal-herd/harbor/',room=randomBytes(6).toString('hex')
const browser=await chromium.launch({channel:'chrome'})
try{
 const newUser=()=>browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const ctx=await newUser()
 async function open(c,url){
  let p=await c.newPage()
  p.on('pageerror',e=>console.log(e.message))
  p.on('requestfailed',r=>console.log('network',r.failure()))
  p.setDefaultTimeout(18000)
  let r=await p.goto(url);assert(r.ok())
  await p.waitForSelector('#p12')
  return p
 }
 const tap=(p,t)=>p.getByRole('button',{name:t,exact:true}).first().tap()
 async function wait(p){await p.waitForFunction('!busy');assert.equal(await p.evaluate('lastErr'),'')}
 async function sail(p){const path=await p.evaluate('T.fit(sea(),mine(),mate()).p.slice(1)');for(let i of path)await p.locator('#p'+i).tap()}
 let first=await open(ctx,url+'#'+room)
 await tap(first,'选好了，进港');await wait(first);await sail(first);await tap(first,'发布航线');await tap(first,'记分并发布航线');await wait(first)
 await first.evaluate('shareTrip()')
 const invite=await first.locator('#link').inputValue()
 const base=await first.evaluate('hi()');await first.close()
 console.log('A left after publishing',base)
 let next=await open(await newUser(),invite)
 await next.locator('.pick').nth(1).tap();await tap(next,'选好了，进港');await wait(next)
 await sail(next);const coins=await next.evaluate('calc().v')
 await tap(next,'双方结算');await tap(next,'确认，双方记分');await wait(next)
 assert.equal(await next.evaluate('hi()'),coins)
 let back=await open(ctx,url+'#'+room);await wait(back)
 assert.equal(await back.evaluate('G.news.length'),1)
 assert.equal(await back.evaluate('G.news[0].v'),coins)
 assert.equal(await back.evaluate('hi()'),Math.max(coins,base))
 console.log('PASS GitHub Pages in mobile Chrome, partner gold:',coins,'returning captain:',Math.max(coins,base))
}finally{await browser.close()}
