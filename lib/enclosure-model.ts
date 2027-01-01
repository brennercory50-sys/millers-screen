// Normalized illustrative geometry only, not a buildable or engineered enclosure.
export type Point3 = readonly [number,number,number]
export type Part = 'roof'|'uprights'|'screen'|'perimeter'|'gutters'
type Segment = {a:Point3,b:Point3,part:Part}
type Face = {points:Point3[],part:Part}
const corners:Point3[]=[[-3,0,-2],[3,0,-2],[3,0,2],[-3,0,2]]
const top=corners.map(([x,,z]):Point3=>[x,2.5,z])
const ridge:Point3[]=[[-3,3.7,0],[3,3.7,0]]
const segments:Segment[]=[]
const faces:Face[]=[]
function edge(a:Point3,b:Point3,part:Part){segments.push({a,b,part})}
for(let i=0;i<4;i++){
 const j=(i+1)%4
 edge(corners[i],corners[j],'perimeter')
 edge(corners[i],top[i],'uprights')
 edge(top[i],top[j],'roof')
 faces.push({points:[corners[i],corners[j],top[j],top[i]],part:'screen'})
}
for(const x of [-3,-1,1,3]){
 const a:Point3=[x,2.5,-2],b:Point3=[x,3.7,0],c:Point3=[x,2.5,2]
 edge(a,b,'roof');edge(b,c,'roof')
 if(Math.abs(x)<3){edge([x,0,-2],a,'uprights');edge([x,0,2],c,'uprights')}
}
edge(ridge[0],ridge[1],'roof')
for(const z of [-2,2])edge([-3,2.43,z],[3,2.43,z],'gutters')
for(const z of [-1,1])edge([-3,3.1,z],[3,3.1,z],'roof')
faces.push({points:[top[0],top[1],ridge[1],ridge[0]],part:'screen'})
faces.push({points:[ridge[0],ridge[1],top[2],top[3]],part:'screen'})
// Shared by the SVG projection and the WebGL scene so both show the same illustrative geometry.
export const modelSegments:readonly Segment[]=segments
export const modelFaces:readonly Face[]=faces
export function partOffset(part:Part,e:number):Point3{
 const o:Record<Part,Point3>={roof:[0,1.35*e,0],uprights:[0,0,0],screen:[-.8*e,0,.5*e],perimeter:[0,-.6*e,0],gutters:[0,.45*e,.9*e]}
 return o[part]
}
export function projectModel(angle:number,explode:number){
 const az=(Number.isFinite(angle)?angle:35)*Math.PI/180
 const e=Math.max(0,Math.min(100,Number.isFinite(explode)?explode:0))/100
 const cos=Math.cos(az),sin=Math.sin(az),pitch=.45
 function project(p:Point3,part:Part){
  const [ox,oy,oz]=partOffset(part,e),x=p[0]+ox,y=p[1]+oy,z=p[2]+oz
  const rx=x*cos-z*sin,rz=x*sin+z*cos
  return {x:310+rx*44,y:218-(y-1.6)*44*Math.cos(pitch)+rz*44*Math.sin(pitch),depth:rz}
 }
 return {
  segments:segments.map(s=>({part:s.part,a:project(s.a,s.part),b:project(s.b,s.part)})).sort((a,b)=>(a.a.depth+a.b.depth)-(b.a.depth+b.b.depth)),
  faces:faces.map(f=>({part:f.part,points:f.points.map(p=>project(p,f.part))})).sort((a,b)=>a.points.reduce((v,p)=>v+p.depth,0)-b.points.reduce((v,p)=>v+p.depth,0))
 }
}
