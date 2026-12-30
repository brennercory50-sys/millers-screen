import test from 'node:test'
import assert from 'node:assert/strict'
import { isApprovedProject, boundedInteger, safePublicUrl } from '../lib/public-projects.ts'
import { calculatePayment } from '../lib/payment.ts'

test('publication fails closed for missing approval, private and archived jobs',()=>{
 const project={id:'123',public:true,status:'active',archived:false}
 assert.equal(isApprovedProject(project,undefined),false)
 assert.equal(isApprovedProject(project,'1234'),false)
 assert.equal(isApprovedProject(project,' 123,456 '),true)
 assert.equal(isApprovedProject({...project,public:false},'123'),false)
 assert.equal(isApprovedProject({...project,archived:true},'123'),false)
 assert.equal(isApprovedProject({...project,status:'inactive'},'123'),false)
})
test('pagination is bounded for invalid and excessive inputs',()=>{
 for(const v of [null,'','abc','2.5','-1','1e3','999999999999999999999']) assert.equal(boundedInteger(v,50,100),50)
 assert.equal(boundedInteger('0',50,100),1)
 assert.equal(boundedInteger('200',50,100),100)
 assert.equal(boundedInteger('2',50,100),2)
})
test('public image URLs must use HTTPS',()=>{
 for(const v of [undefined,'javascript:alert(1)','http://example.com/a','/foo']) assert.equal(safePublicUrl(v),'')
 assert.equal(safePublicUrl('https://example.com/a'),'https://example.com/a')
})
test('fixed rate amortization supports zero APR and known example',()=>{
 assert.equal(calculatePayment(12000,0,60),200)
 assert.ok(Math.abs(calculatePayment(10000,6,60)-193.328)<.01)
 for(const args of [[-1,1,1],[1,-1,1],[1,1,0],[1,1,2.5],[Infinity,1,1]]) assert.ok(Number.isNaN(calculatePayment(...args)))
})

import {projectModel} from '../lib/enclosure-model.ts'
test('illustrative 3D model rotates, separates, and keeps finite projections',()=>{
 const a=projectModel(35,0),b=projectModel(90,0),c=projectModel(35,100)
 assert.ok(a.segments.length>20);assert.ok(a.faces.length>=4)
 assert.notDeepEqual(a,b);assert.notDeepEqual(a,c)
 for(const angle of [-180,-90,0,35,90,180,NaN])for(const explosion of [-1,0,50,100,101,NaN]){
  const m=projectModel(angle,explosion)
  assert.equal(m.segments.length,a.segments.length)
  for(const s of m.segments)for(const p of [s.a,s.b]){assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));assert.ok(p.x>=0&&p.x<=620&&p.y>=0&&p.y<=380)}
 }
})

import { projects, STATIC_GALLERY_BY_CATEGORY, CATEGORIES } from '../lib/projects.ts'
test('static gallery only displays classified photographs without category padding',()=>{
 for(const category of CATEGORIES){const actual=STATIC_GALLERY_BY_CATEGORY[category];assert.ok(actual.length>0);assert.equal(new Set(actual).size,actual.length);assert.deepEqual(new Set(actual),new Set(projects.filter(p=>p.category===category).map(p=>p.image)))}
 assert.deepEqual(STATIC_GALLERY_BY_CATEGORY['Under Existing'],projects.filter(p=>p.style==='Under Existing Gable').map(p=>p.image))
 assert.equal(STATIC_GALLERY_BY_CATEGORY['Elite Room'],undefined)
})
