()=>{
let el=document.createElement('canvas'),W=el.width=3000,H=el.height=1920,g=el.getContext('2d'),im=g.createImageData(W,H),v=im.data
let seed=7911,r=()=>((seed=seed*16807%2147483647)/2147483647)
let grid=Float32Array.from({length:65536},()=>r()*2-1)
function noise(x,y){
let a=Math.floor(x),b=Math.floor(y),u=x-a,s=y-b
u*=u*(3-2*u);s*=s*(3-2*s)
let i=(a+256*b)&65535
return (grid[i]*(1-u)+grid[i+1&65535]*u)*(1-s)+(grid[i+256&65535]*(1-u)+grid[i+257&65535]*u)*s}
const towns=[['成都',134,370,0],['汉中',234,282,0],['江州',258,421,0],['梓潼',113,243,0],['许昌',528,259,1],['洛阳',426,202,1],['长安',311,172,1],['陈留',631,212,1],['建业',785,378,2],['柴桑',625,400,2],['会稽',795,509,2],['吴郡',841,271,2],['邺城',554,131,3],['北平',708,70,3],['南皮',740,160,3],['晋阳',426,75,3],['西凉',77,76,4],['天水',192,151,4],['安定',265,65,4],['武威',63,160,4],['襄阳',412,322,5],['江陵',418,434,5],['长沙',494,529,5],['江夏',542,376,5],['云南',109,526,4],['永安',313,529,0],['寿春',684,309,2],['徐州',810,225,3],['零陵',639,537,5]]
const coords=[[258,552],[388,419],[404,622],[253,443],[869,395],[722,337],[522,337],[979,342],[1155,553],[975,645],[1308,687],[1312,556],[868,245],[1010,75],[1014,199],[695,148],[96,106],[294,328],[410,223],[251,160],[725,508],[698,632],[799,760],[899,573],[182,820],[551,567],[1021,472],[1144,383],[676,869]]
towns.forEach((c,i)=>[c[1],c[2]]=coords[i])
towns.push(...[['上党',739,244],['北海',1218,246],['平原',1100,282],['蓟城',862,104],['襄平',1260,82],['濮阳',959,274],['下邳',1203,460],['汝南',893,485],['宛城',747,420],['新野',621,460],['上庸',513,473],['武陵',635,726],['桂阳',911,856],['豫章',1090,742],['建安',1196,833],['建宁',337,765],['牂牁',484,812],['西平',109,249],['陇西',161,352]].map(t=>[...t,-1]))
const links='0-1 0-2 0-3 0-24 0-44 1-3 1-6 1-39 1-17 2-25 2-44 2-45 3-17 3-47 4-5 4-7 4-37 4-36 4-26 5-6 5-12 5-29 5-37 6-17 6-18 6-29 6-39 7-34 7-26 7-27 8-9 8-11 8-26 8-35 9-23 9-26 9-42 9-22 10-42 10-43 10-11 11-35 12-29 12-32 12-14 12-34 13-14 13-32 13-33 14-31 14-34 15-29 15-32 15-18 16-19 16-46 17-18 17-47 18-19 19-46 20-21 20-23 20-37 20-38 20-36 21-22 21-23 21-25 21-40 22-40 22-28 22-41 22-23 23-26 23-36 24-44 25-39 25-40 26-27 26-36 26-35 27-35 27-31 28-40 28-41 28-45 30-31 30-27 31-34 34-27 37-38 38-39 40-45 41-42 42-43 44-45 46-47'.split(' ').map(s=>s.split('-').map(Number))

function road(a,b,t){
let dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),off=Math.sin(Math.PI*t)*Math.sin(2*Math.PI*t)*Math.min(17,len*.085)+Math.sin(Math.PI*t)*Math.sign(dx||dy)*Math.sin(a.i+b.i)*len*.093
return [a.x+dx*t-dy/len*off,a.y+dy*t+dx/len*off]}
function routePath(a,b){let p=new Path2D();p.moveTo(a.x,a.y);for(let n=1;n<=30;n++)p.lineTo(...road(a,b,n/30));return p}
let clamp=x=>Math.max(0,Math.min(1,x)),sq=x=>x*x,abs=Math.abs
let cities=towns.map(([n,x,y],i)=>({x,y,i}))
g.scale(2,2);g.lineJoin=g.lineCap='round'
function line(p,w){g.lineWidth=w;g.strokeStyle='white';g.stroke(new Path2D(p))}
function dist(){
let px=g.getImageData(0,0,W,H).data,d=new Float32Array(W*H)
for(let i=0;i<d.length;i++)d[i]=px[i*4+3]>100?0:999
for(let i=W+1;i<d.length;i++)d[i]=Math.min(d[i],d[i-1]+.5,d[i-W]+.5,d[i-W+1]+.71,d[i-W-1]+.71)
for(let i=d.length-W-2;i>=0;i--)d[i]=Math.min(d[i],d[i+1]+.5,d[i+W]+.5,d[i+W-1]+.71,d[i+W+1]+.71)
g.clearRect(0,0,1500,960);return d}
for(let [i,j] of links)line(routePath(cities[i],cities[j]),2)
for(let c of cities){g.beginPath();g.ellipse(c.x,c.y-8,20,17,0,0,7);g.fill()}
let rd=dist()
let sea='M1500 0H1420Q1342 113 1278 138T1180 146Q1120 123 1122 151T1205 186L1321 193Q1342 229 1250 298T1311 406Q1409 437 1371 562Q1395 575 1423 647Q1400 673 1398 701T1317 792Q1300 847 1261 855T1187 960H1500Z'
g.fillStyle='white';g.fill(new Path2D(sea))
for(let [s,w] of [
['M-8 300 C80 274 116 262 163 212 S210 236 248 200 S310 101 410 99 S473 64 494 75 S562 77 550 145 Q550 200 580 206 C638 219 582 277 687 284 S798 289 858 305 S927 271 964 243 S1036 258 1044 197 T1110 161',5],
['M46 985 C163 803 89 721 144 657 S89 571 123 512 S152 421 116 355',2],
['M-20 742 C64 719 31 669 98 661 S194 610 230 615 S278 633 310 611 S336 597 369 590 S406 566 466 594 S511 629 542 616 S597 607 654 657 S726 686 759 654 S779 587 827 608 S889 640 928 600 S981 588 1013 623 S1127 607 1166 578 S1241 482 1337 513 L1424 518',5],
['M185 393 Q274 406 297 442 C347 509 278 532 367 588',2.2],
['M249 754 Q271 694 322 679 T407 690 Q479 692 468 596',1.8],
['M316 293 C383 242 472 335 427 393 S420 445 466 465 Q489 473 521 507 C564 565 590 498 642 531 S720 582 764 558 S837 584 882 617',3.3],
['M748 970 C687 916 721 832 767 823 S855 728 823 693 Q799 652 817 612',3],
['M996 921 Q935 855 982 787 T1037 701 Q1009 668 1054 631',2],
['M826 243 Q760 207 780 97 T721 -20',1.5],
['M671 411 C749 446 771 355 822 423 S928 433 981 414 S1083 472 1132 435 S1195 386 1300 410',2.3]]){

line(s,w*1.52)}
for(let l of ['M748 662q17 -18 21 -7t17 6q24 -12 10 11t-29 9q-35 7 -19 -19','M961 665q4 -21 16 -15t13 -10q9 -6 6 10t16 8q14 16 -10 12t-20 14q-14 6 -21 -19','M1227 563q15 -8 20 11t13 5q12 -8 7 11t-26 0q-29 8 -14 -27','M479 608q12 -16 33 -7t25 6q14 3 1 11t-30 -1q-36 10 -29 -9'])g.fill(new Path2D(l))
line('M1108 162 Q1117 161 1125 157 M1300 410 Q1335 420 1362 413 M882 617 L903 632 M996 921 Q1020 944 1028 976 M826 243 Q843 248 868 285 M671 411 Q627 405 616 377',2.4)
let mask=g.getImageData(0,0,W,H),copy=mask.data.slice()
for(let j=0;j<H;j++)for(let k=0;k<W;k++){
let x=k/2,y=j/2,scale=1+clamp((x-1190)/170)*8
let u=scale*(noise(x/17,y/23)+.45*noise(x/6,y/6)+.17*noise(x/2,y/2))
let m=Math.min(W-1,Math.max(0,k+Math.round(2*u)))
mask.data[(j*W+k)*4+3]=copy[(j*W+m)*4+3]}
g.putImageData(mask,0,0)
let water=dist()
for(let i=0;i<water.length;i++)v[i*4+3]=water[i]?255:0
g.putImageData(im,0,0)
let deep=dist()
let elevation=new Float32Array(W*H),dryness=elevation.slice(),foliage=elevation.slice()
let ranges=[[72,435,177,387,59],[76,737,189,210,36],[353,465,246,58,38],[438,283,185,72,39],[509,544,73,169,27],[690,237,58,192,29],[866,83,256,66,29],[253,111,247,83,22],[781,812,249,61,24],[1110,804,98,200,32],[340,913,174,114,25],[579,741,65,125,21],[1058,518,99,41,12],[1282,35,96,79,23]]
for(let j=0;j<H;j++)for(let k=0;k<W;k++){
let x=k/2,y=j/2,i=j*W+k
let u=x+noise(x/48,y/65)*15+noise(x/14,y/13)*4,t=y+noise(y/50,x/49)*14+noise(y/9,x/14)*3
let h=0
for(let [a,b,w,l,z] of ranges)h=Math.max(h,(1-sq((u-a)/w)-sq((t-b)/l))*z)
let a=u/60,b=t/51
let ridge=(1-abs(noise(a,b)))*.57+(1-abs(noise(u/23,t/20)))*.27+(1-abs(noise(x/9,y/10)))*.11+(1-abs(noise(x/4,y/4)))*.05
let hills=noise(u/90,t/90)*.5+noise(u/35,t/28)*.3+noise(x/12,y/11)*.2
let d=clamp((H-4-j)/78)*clamp(Math.min((rd[i]-2)/22,(water[i]-2)/17))
elevation[i]=d*(h*sq(clamp((ridge-.27)*1.36))*1.55+Math.max(0,hills+.45)*4)
dryness[i]=clamp((395-y)/260+(350-x)/920+hills*.47)
foliage[i]=noise(u/57,t/46)*.46+noise(u/20,t/23)*.24+hills*.45+noise(x/6,y/7)*.08+.19*clamp((y-295)/400)-dryness[i]*.2}
for(let pass=0;pass<3;pass++){
let e=elevation.slice()
for(let i=W+2;i<e.length-W-2;i++)elevation[i]=(e[i]*2+e[i+2]+e[i-2]+e[i+W]+e[i-W])/6}
let trees=[]
function paint(i,a,b,c){v[4*i]=a;v[4*i+1]=b;v[4*i+2]=c;v[4*i+3]=255}
for(let j=0;j<H;j++)for(let k=0;k<W;k++){
let x=k/2,y=j/2,i=j*W+k,z=elevation[i],f=foliage[i],dry=dryness[i],d=water[i]
let tex=noise(x/39,y/29)*13+noise(x/13,y/10)*7+noise(x/4,y/3)*6+noise(x/1.6,y/1.7)*5+(r()-.5)*9
if(!d){
let t=clamp(deep[i]/4),o=clamp(deep[i]/32),l=noise(x/6,y/.68)*9+noise(x/27,y/3)*6+tex*.32
if(deep[i]<.95)l+=22
if(deep[i]>6&&noise(x/7,y/.8)>.78)l+=30
paint(i,54-27*t-6*o+l,156-31*t-40*o+l,164-15*t-26*o+l);continue}
let tree=clamp((f-.08)*3.6)*clamp((rd[i]-3)/6)*clamp((d-1)/4)
let valley=clamp(1-d/17),field=clamp(1-rd[i]/23)
let l=tex+field*9-tree*24
let a=128+dry*44+l-valley*24-tree*26,b=135-dry*9+l+valley*4,c=68+dry*8+l*.65+valley*9
if(d<1.4){a=59+tex;b=69+tex;c=41+tex}
else if(d<2.5+noise(x/4,y/3)){a=178+tex;b=168+tex;c=101+tex}
let dx=(elevation[i+1]-elevation[i-1])||0,dy=(elevation[i+W]-elevation[i-W])||0
let light=(.66*dx+.48*dy+.57)/Math.sqrt(1+dx*dx+dy*dy)
let rock=clamp((z-4)/10),snow=clamp((z-33+tex*.21)/8)
let tone=(light-.58)*(39+rock*40)+snow*91
a+=(138+dry*14-a)*rock+tone;b+=(123+dry*7-b)*rock+tone;c+=(96-c)*rock+tone*.86
let top=Math.max(0,j-Math.round(z*1.04)),end=Math.min(j,j-Math.round((elevation[i-W]||0)*1.04))
for(let row=Math.max(0,Math.min(top,end));row<=top;row++)paint(row*W+k,a,b,c)
if(tree>.22&&rd[i]>8&&d>6&&z<7&&r()<tree*.009)trees.push([x,top/2,2.3+r()*3.1,dry])
}
g.putImageData(im,0,0)
function oval(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
for(let [x,y,s,d] of trees){
 g.save();g.translate(x,y);g.scale(s,s)
 oval(.36,0,1.15,.45,'#24261570')
 g.fillStyle='#4b371c';g.fillRect(-.11,-1,.22,1)
 let a=r(),pal=d>.55||a<.12?['#4d4824','#807435','#b09b45','#d6ba60']:a<.52?['#203c2b','#345834','#527938','#82a348']:['#253e20','#42632b','#698936','#a2af4b']
 if(x<590&&a>.27||a>.79){
 for(let j=0;j<3;j++){let p=-.25-j*.51,w=.92-j*.16
 g.fillStyle=pal[0];g.beginPath();g.moveTo(-w,p-.14);g.lineTo(0,p-1.43);g.lineTo(w,p-.1);g.lineTo(.14,p);g.fill()
 g.fillStyle=pal[2];g.beginPath();g.moveTo(-w,p-.14);g.lineTo(0,p-1.43);g.lineTo(-.16,p-.33);g.fill()}
 }else{
 oval(0,-1,.97,.9,pal[0]);oval(-.35,-1.25,.74,.7,pal[1]);oval(.35,-1.28,.58,.68,pal[1]);oval(-.18,-1.6,.69,.57,pal[2]);oval(-.39,-1.8,.37,.26,pal[3])
 for(let j=0;j<9;j++){let xx=r()*1.68-.84,yy=r()*1.22-.61;oval(xx,yy-1.34,.23,.21,pal[Math.max(0,Math.min(3,Math.round(1.4-xx-yy*1.6+r()-.5)))])}}
 g.restore()}
return el.toDataURL('image/webp',.69).split(',')[1]}
