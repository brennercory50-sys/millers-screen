import {pathToFileURL} from 'node:url'
const {chromium}=await import(process.env.OMEGA_PLAYWRIGHT?pathToFileURL(process.env.OMEGA_PLAYWRIGHT).href:'playwright')
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
const base='http://127.0.0.1:3000'
const browser=await chromium.launch({headless:true})
const evidence=[]
await mkdir('omega-evidence',{recursive:true})
const routes=['/','/megaview','/pool-enclosures','/screen-rooms','/rescreen','/repair','/concrete-pavers','/showcase','/jobs','/about','/contact','/financing','/warranty','/blog','/privacy']
const failures=[]
try{
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'})
 // Prevent external services from receiving data in this test environment.
 await context.route('**/*',route=>route.request().url().startsWith(base)||route.request().url().startsWith('data:')?route.continue():route.abort())
 const page=await context.newPage()
 page.setDefaultTimeout(12000)
 page.setDefaultNavigationTimeout(15000)
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 for(const width of [320,390,430,768,1024,1440]){
   console.log('Checking viewport '+width)
   await page.setViewportSize({width,height:844})
   for(const path of routes){
     try{
       console.log('Route '+width+' '+path)
       const response=await page.goto(base+path,{waitUntil:'domcontentloaded'})
       assert.equal(response.status(),200)
       await page.locator('#main-content').waitFor()
       assert.equal(await page.locator('main').count(),1,'Single main landmark required')
       await page.waitForTimeout(150)
       const overflow=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+2&&r.width>0&&getComputedStyle(e).position!=='fixed'}).slice(0,8).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className.slice(0,150):'',right:Math.round(e.getBoundingClientRect().right)}))}))
       assert.ok(overflow.scroll<=overflow.client+2, 'Horizontal overflow '+JSON.stringify(overflow))
       evidence.push({test:'route',width,path,status:'pass'})
     }catch(e){failures.push({test:'route',width,path,error:String(e)});await page.screenshot({path:'omega-evidence/fail-'+width+'-'+path.replaceAll('/','_')+'.png',timeout:10000}).catch(()=>{})}
   }
   console.log('Capturing homepage '+width)
   const capture=await context.newPage()
   try {
     await capture.setViewportSize({width,height:844})
     await capture.goto(base,{waitUntil:'domcontentloaded',timeout:15000})
     await capture.locator('#main-content').waitFor({timeout:10000})
     await capture.screenshot({path:'omega-evidence/home-'+width+'.png',fullPage:true,animations:'disabled',timeout:25000})
   } catch(first) {
     try {
       await capture.reload({waitUntil:'domcontentloaded',timeout:15000})
       await capture.screenshot({path:'omega-evidence/home-'+width+'.png',fullPage:true,animations:'disabled',timeout:25000})
     } catch(second) { failures.push({test:'home screenshot',width,error:String(first)+'; retry: '+String(second)}) }
   } finally { await capture.close() }
   await writeFile('omega-evidence/browser-results.json',JSON.stringify({evidence,failures,partial:true},null,2))
 }
 await page.setViewportSize({width:390,height:844})
 await page.goto(base,{waitUntil:'domcontentloaded'})
 const consent=page.getByRole('button',{name:'Decline',exact:true});if(await consent.isVisible())await consent.click()
 await page.getByRole('slider',{name:'Compare views'}).focus()
 await page.getByRole('slider',{name:'Compare views'}).press('End')
 assert.equal(await page.getByRole('slider',{name:'Compare views'}).inputValue(),'100')
 await page.getByRole('slider',{name:'Rotate view'}).focus()
 await page.getByRole('slider',{name:'Rotate view'}).press('End')
 assert.equal(await page.getByRole('slider',{name:'Rotate view'}).inputValue(),'180')
 await page.getByRole('slider',{name:'Separate components'}).focus()
 await page.getByRole('slider',{name:'Separate components'}).press('End')
 assert.equal(await page.getByRole('slider',{name:'Separate components'}).inputValue(),'100')
 await page.getByRole('button',{name:'Screen panels',exact:true}).click()
 await page.getByText('Screen mesh spans openings to provide an outdoor barrier.').waitFor()
 evidence.push({test:'comparison and component interactions',status:'pass'})
 await page.goto(base+'/financing',{waitUntil:'domcontentloaded'})
 await page.getByLabel('Loan amount ($)').fill('12000')
 await page.getByLabel('Annual interest rate (%)').fill('0')
 await page.getByText('$200.00',{exact:true}).waitFor()
 evidence.push({test:'payment calculator UI',status:'pass'})
 await page.goto(base+'/contact',{waitUntil:'domcontentloaded'})
 await page.locator('#projectType').selectOption('Repair')
 await page.locator('#condition').selectOption('Storm damage')
 await page.getByRole('button',{name:'Download inquiry summary'}).waitFor()
 evidence.push({test:'guided inquiry controls',status:'pass'})
 await page.goto(base+'/repair',{waitUntil:'domcontentloaded'})
 await page.getByRole('button',{name:'Bent frame or loose roof members'}).click()
 await page.getByText('Keep clear of damaged structures.',{exact:false}).waitFor()
 evidence.push({test:'storm guide',status:'pass'})
 await page.goto(base+'/rescreen',{waitUntil:'domcontentloaded'})
 await page.getByRole('button',{name:'Pet-resistant mesh'}).click()
 await page.getByText('A heavier screen option',{exact:false}).waitFor()
 evidence.push({test:'material comparison',status:'pass'})
 const preview=await page.request.post(base+'/api/leads',{data:{}})
 assert.equal(preview.status(),503)
 const signup=await page.request.post(base+'/api/email-signup',{data:{}})
 assert.equal(signup.status(),503)
 evidence.push({test:'preview submissions blocked',status:'pass'})
 // Isolated interaction cases: report each failure without masking subsequent cases.
 const check=async(name,fn)=>{console.log('Interaction '+name);try{await fn();evidence.push({test:name,status:'pass'})}catch(e){failures.push({test:name,error:String(e)});await page.screenshot({path:'omega-evidence/fail-'+name.replace(/[^a-z0-9]/gi,'-')+'.png',timeout:10000}).catch(()=>{})}}
 await check('gallery category, save, keyboard and persistence',async()=>{
  await page.goto(base+'/showcase',{waitUntil:'domcontentloaded'})
  await page.getByRole('button',{name:'Gable',exact:true}).click({timeout:20000})
  const tile=page.getByRole('button',{name:'View Gable Enclosure',exact:true}).first()
  await tile.focus();await tile.press('Enter')
  const dialog=page.getByRole('dialog');await dialog.waitFor()
  const close=dialog.getByRole('button',{name:'Close project image'})
  assert.ok(await close.evaluate(el=>document.activeElement===el))
  await page.keyboard.press('Shift+Tab')
  assert.ok(await dialog.getByRole('link',{name:'Get a Quote'}).evaluate(el=>document.activeElement===el))
  await dialog.getByRole('button',{name:'Save project'}).click()
  await dialog.getByRole('button',{name:'Remove favorite'}).waitFor()
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'})
  assert.ok(await tile.evaluate(el=>document.activeElement===el))
  await page.reload({waitUntil:'domcontentloaded'})
  await page.getByRole('heading',{name:'Your saved projects'}).waitFor({timeout:20000})
  await page.getByRole('button',{name:'Remove favorite'}).click()
 })
 await check('team profile keyboard dialog and focus restore',async()=>{
  await page.goto(base+'/about',{waitUntil:'domcontentloaded'})
  const tile=page.getByRole('button',{name:/^View profile:/}).first()
  await tile.focus();await tile.press('Enter')
  const dialog=page.getByRole('dialog');await dialog.waitFor()
  const close=dialog.getByRole('button',{name:'Close modal'})
  await close.waitFor();assert.ok(await close.evaluate(el=>document.activeElement===el))
  await page.keyboard.press('Tab');assert.ok(await close.evaluate(el=>document.activeElement===el))
  await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'})
  assert.ok(await tile.evaluate(el=>document.activeElement===el))
 })
 if(errors.length)failures.push({test:'page exceptions',errors})
}catch(e){failures.push({test:'interactive flow',error:String(e)})}
finally{await browser.close();await writeFile('omega-evidence/browser-results.json',JSON.stringify({evidence,failures},null,2));console.log(JSON.stringify({passed:evidence.length,failed:failures},null,2));if(failures.length)process.exitCode=1}
