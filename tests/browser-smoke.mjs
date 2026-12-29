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
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 for(const width of [320,390,430,768,1024,1440]){
   await page.setViewportSize({width,height:844})
   for(const path of routes){
     try{
       const response=await page.goto(base+path,{waitUntil:'domcontentloaded'})
       assert.equal(response.status(),200)
       await page.locator('#main-content').waitFor()
       assert.equal(await page.locator('main').count(),1,'Single main landmark required')
       await page.waitForTimeout(150)
       const overflow=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+2&&r.width>0&&getComputedStyle(e).position!=='fixed'}).slice(0,8).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className.slice(0,150):'',right:Math.round(e.getBoundingClientRect().right)}))}))
       assert.ok(overflow.scroll<=overflow.client+2, 'Horizontal overflow '+JSON.stringify(overflow))
       evidence.push({test:'route',width,path,status:'pass'})
     }catch(e){failures.push({test:'route',width,path,error:String(e)});await page.screenshot({path:'omega-evidence/fail-'+width+'-'+path.replaceAll('/','_')+'.png'}).catch(()=>{})}
   }
   await page.goto(base,{waitUntil:'domcontentloaded'})
   await page.waitForTimeout(500)
   try{await page.screenshot({path:'omega-evidence/home-'+width+'.png',fullPage:true,animations:'disabled',timeout:15000})}catch(e){failures.push({test:'home screenshot',width,error:String(e)})}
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
 if(errors.length)failures.push({test:'page exceptions',errors})
}catch(e){failures.push({test:'interactive flow',error:String(e)})}
finally{await browser.close();await writeFile('omega-evidence/browser-results.json',JSON.stringify({evidence,failures},null,2));console.log(JSON.stringify({passed:evidence.length,failed:failures},null,2));if(failures.length)process.exitCode=1}
