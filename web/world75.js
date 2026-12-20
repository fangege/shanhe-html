
const $=id=>document.getElementById(id),box=$('box'),battle=$('battle'),M=$('map'),surface=$('surface'),ctx=surface.getContext('2d'),colors=['#19158a','#1a0b09','#74046b','#006144','#84141c','#79551c'],lords=['刘备','曹操','孙权','袁绍','马腾','刘表'],types=['枪兵','骑兵','弓兵','盾兵'],skills=['烈火燎原','鼓舞军心','万箭齐发','铁壁坚守'],names=["刘备 关羽 张飞 诸葛亮 赵云 马超 黄忠 魏延 姜维 庞统 法正 徐庶 马良 马谡 刘禅 关平 关兴 张苞 关索 周仓 廖化 刘封 糜竺 糜芳 简雍 诸葛均 张翼 张嶷 马岱 王平 孟达 黄权 严颜 雷铜 吴兰 吴懿 吴班 李严 李恢 蒋琬 董允 杨仪 冯习 陈式 夏侯霸 马忠 霍峻 刘巴 谯周 秦宓 邓芝 伊籍 向朗 向宠 王甫 张松 王累 刘璋 刘焉 张任 刘循 邓贤 杨怀 高沛 许靖 卓膺 张绍 赵统 赵广 陈震 王颀 车胄 周昕 祝融夫人 张达 张闿 傅干 韩暹", "曹操 夏侯惇 夏侯渊 张辽 许褚 典韦 郭嘉 荀彧 荀攸 程昱 贾诩 司马懿 曹仁 曹洪 曹彰 曹丕 曹植 曹真 曹休 曹爽 曹叡 曹芳 曹纯 曹昂 曹豹 曹性 曹羲 夏侯尚 夏侯恩 夏侯威 夏侯和 夏侯玄 夏侯楙 夏侯德 李典 乐进 于禁 徐晃 张郃 张绣 文聘 庞德 邓艾 邓忠 钟会 钟繇 司马师 司马昭 司马炎 司马孚 司马徽 王朗 华歆 陈群 陈泰 陈琳 刘晔 蒋干 满宠 毛玠 杨修 杨秋 贾逵 贾充 郝昭 牛金 郭图 郭奕 王双 王基 王允 王粲 王浑 王濬 何进 董承 董昭 董卓 董衡 孔融 辛毗 辛评 徐质 朱灵 吕虔 韩浩 臧霸 孙礼 张虎 张燕 张鲁 张卫 张济 张允 张邈 诸葛诞 文钦 文鸯 蒋济 蒋义渠 陈矫 陈登 阎圃 杨松 郭汜 李傕 李儒 李肃 华雄 徐荣 樊稠 胡车儿 贾范 王真 田畴 朱隽 吴纲 李鹏 孙干 傅婴 杨祚 蔡邕 庞义", "孙权 周瑜 孙策 孙坚 孙尚香 孙韶 孙静 孙翊 孙桓 孙登 孙皓 孙朗 鲁肃 吕蒙 陆逊 陆抗 陆绩 陆凯 太史慈 甘宁 凌统 凌操 周泰 周鲂 蒋钦 程普 韩当 黄盖 祖茂 董袭 徐盛 丁奉 陈武 潘璋 潘濬 朱然 朱桓 朱治 朱异 诸葛瑾 诸葛恪 张昭 张纮 张温 顾雍 虞翻 严畯 阚泽 程秉 薛综 骆统 吕范 全琮 全端 大乔 小乔 苏飞 丁原 王子服 申耽 吴质 吕义 武安国 耿纪 陈横 乔玄 费袆 杨彪 董和 邹靖 关凤", "袁绍 颜良 文丑 田丰 沮授 审配 许攸 袁谭 袁熙 袁尚 袁术 袁胤 纪灵 张勋 雷薄 刘辟 龚都 韩馥 潘凤 高览 淳于琼 吕旷 吕翔 逢纪 高干 沮鹄 公孙瓒 公孙越 公孙度 公孙康 公孙渊 公孙恭 严纲 赵范 吕布 貂蝉 陈宫 高顺 侯成 宋宪 魏续 陶谦 张角 张宝 张梁 管亥 裴元绍 韩忠 赵弘 程远志 邓茂 何仪 严政 李异 杜远 范疆 许子将 傅士仁 乔瑁 刘岱 谭雄 龚景", "马腾 韩遂 马休 马铁 马玩 程银 张横 梁兴 彻里吉 雅丹 迷当大王 轲比能 孟获 孟优 木鹿大王 兀突骨 朵思大王 带来洞主 董荼那 阿会喃 金环三结 忙牙长 高定 雍闿 杨锋 孔岫 左贤王 步鹭 桓范 傅彤 程武 董旻", "刘表 黄祖 蔡瑁 刘琦 刘琮 蒯良 蒯越 韩嵩 蔡中 蔡和 邢道荣 刘度 刘贤 金旋 韩玄 鲍隆 刘繇 严白虎 严舆 张英 笮融 华佗 左慈 于吉 管辂 祢衡 皇甫嵩 卢植 卞喜 胡班 土安 毋丘俭 沙摩诃 傅巽"]
const towns=[['成都',134,370,0],['汉中',234,282,0],['江州',258,421,0],['梓潼',113,243,0],['许昌',528,259,1],['洛阳',426,202,1],['长安',311,172,1],['陈留',631,212,1],['建业',785,378,2],['柴桑',625,400,2],['会稽',795,509,2],['吴郡',841,271,2],['邺城',554,131,3],['北平',708,70,3],['南皮',740,160,3],['晋阳',426,75,3],['西凉',77,76,4],['天水',192,151,4],['安定',265,65,4],['武威',63,160,4],['襄阳',412,322,5],['江陵',418,434,5],['长沙',494,529,5],['江夏',542,376,5],['云南',109,526,4],['永安',313,529,0],['寿春',684,309,2],['徐州',810,225,3],['零陵',639,537,5]]
const coords=[[258,552],[388,419],[404,622],[253,443],[869,395],[722,337],[522,337],[979,342],[1155,553],[975,645],[1308,687],[1312,556],[868,245],[1010,75],[1014,199],[695,148],[96,106],[294,328],[410,223],[251,160],[725,508],[698,632],[799,760],[899,573],[182,820],[551,567],[1021,472],[1144,383],[676,869]]
towns.forEach((c,i)=>[c[1],c[2]]=coords[i])
towns.push(...[['上党',739,244],['北海',1218,246],['平原',1100,282],['蓟城',862,104],['襄平',1260,82],['濮阳',959,274],['下邳',1203,460],['汝南',893,485],['宛城',747,420],['新野',621,460],['上庸',513,473],['武陵',635,726],['桂阳',911,856],['豫章',1090,742],['建安',1196,833],['建宁',337,765],['牂牁',484,812],['西平',109,249],['陇西',161,352]].map(t=>[...t,-1]))
const links='0-1 0-2 0-3 0-24 0-44 1-3 1-6 1-39 1-17 2-25 2-44 2-45 3-17 3-47 4-5 4-7 4-37 4-36 4-26 5-6 5-12 5-29 5-37 6-17 6-18 6-29 6-39 7-34 7-26 7-27 8-9 8-11 8-26 8-35 9-23 9-26 9-42 9-22 10-42 10-43 10-11 11-35 12-29 12-32 12-14 12-34 13-14 13-32 13-33 14-31 14-34 15-29 15-32 15-18 16-19 16-46 17-18 17-47 18-19 19-46 20-21 20-23 20-37 20-38 20-36 21-22 21-23 21-25 21-40 22-40 22-28 22-41 22-23 23-26 23-36 24-44 25-39 25-40 26-27 26-36 26-35 27-35 27-31 28-40 28-41 28-45 30-31 30-27 31-34 34-27 37-38 38-39 40-45 41-42 42-43 44-45 46-47'.split(' ').map(s=>s.split('-').map(Number))

let S,sel=0,tm,storeKey='shanhe-map2'
const adj=i=>links.filter(e=>e.includes(i)).map(e=>e.find(n=>n!==i)),city=()=>S.c[sel],hero=c=>S.h[c.g],mine=()=>S.c.filter(c=>c.f===0),rand=n=>Math.floor(Math.random()*n),log=s=>{S.log.unshift(s);S.log.length=Math.min(40,S.log.length)},btn=(s,f,c='',d=false)=>'<button class="'+c+'" onclick="'+f+'" '+(d?'disabled':'')+'>'+s+'</button>'
function fresh(){
sel=0;speed=1;S={day:0,annual:false,log:['刘备军驻成都。点城出征 · 拖动地图，双指缩放。'],armies:[],c:towns.map(([n,x,y,f],i)=>({n,x,y,f,i,d:3,gold:f<0?0:300,r:f<0?0:60})),h:[]}
let seen=new Set
names.forEach((group,f)=>group.split(' ').forEach((n,j)=>{
if(seen.has(n))return;seen.add(n)
let id=S.h.length,l=f*4+j%4,seed=[...n].reduce((a,c)=>a*31+c.charCodeAt(0),0)>>>0
let a=48+seed%42,b=50+(seed>>6&255)%40
if('关羽 张飞 马超 赵云 吕布 黄忠 许褚 典韦 太史慈 孙策 张辽 甘宁 孙坚 颜良 文丑'.split(' ').includes(n))a=n==='吕布'?100:94+seed%6
if('诸葛亮 庞统 周瑜 郭嘉 司马懿 荀彧 鲁肃 陆逊 法正 贾诩'.split(' ').includes(n)){b=n==='诸葛亮'?100:94+seed%6;a=65}
let places=S.c.filter(c=>c.f===f),size=places.length
l=places[j%size].i
if(f===0&&j>=5&&j<10)l=0
S.h.push({id,n,a,b,k:seed%4,l,hired:j<(f===0?10:size*2),xp:0,t:seed%4,s:80})
}))
locate(0);render()}
function note(s){$('notice').innerText=s;clearTimeout(tm);tm=setTimeout(()=>$('notice').innerText='',2400)}
const terrain=new Image(),fx=$('fx'),ink=fx.getContext('2d')
let lastPaint='',ready=false,storedPos=new WeakMap(),showNames=false
function loadScene(){terrain.onload=()=>{lastPaint='';ready=true;draw()};terrain.onerror=()=>note('地形加载失败，请刷新');terrain.src='earth75.webp'}
function stroke(g,path,col,w){g.lineWidth=w;g.strokeStyle=col;g.stroke(path)}
function road(a,b,t){
let dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),off=Math.sin(Math.PI*t)*Math.sin(2*Math.PI*t)*Math.min(17,len*.085)+Math.sin(Math.PI*t)*Math.sign(dx||dy)*Math.sin(a.i+b.i)*len*.093
return [a.x+dx*t-dy/len*off,a.y+dy*t+dx/len*off]}
function routePath(a,b){let p=new Path2D();p.moveTo(a.x,a.y);for(let n=1;n<=30;n++)p.lineTo(...road(a,b,n/30));return p}
function square(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function poly(g,c,...xy){g.beginPath();g.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);g.closePath();g.fillStyle=c;g.fill()}
function flag(g,x,y,f){
if(f<0)return
g.save()
g.translate(x+1,y+14)
let z=Math.max(1,1.05/Z)
g.scale(z,z)
square(g,-1,-18,2,26,'#2b1003');square(g,0,-18,.85,25,'#d49448')
square(g,-1.2,-20,2.4,2.5,'#ffb762')
square(g,0,-18,23,18,'#160a02');square(g,1,-17,21,16,'#f3bf75')
square(g,1.85,-16.15,19.3,14.3,colors[f]);g.font='600 13px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif'
g.textBaseline='middle';g.fillStyle=f===1?'#ffde81':'#fff';g.textAlign='center';g.fillText(lords[f][0],11.5,-9)
g.restore()}
function fort(g,pass=false){
poly(g,'#1b1005a0',-24,0,-1,-9,20,1,-1,15)
poly(g,'#25130d',-20,-2,1,-12,21,0,21,4,0,15,-20,5)
poly(g,'#674533',-19,-1,0,9,0,14,-19,4)
poly(g,'#ae7757',0,8,20,-2,20,3,0,14)
poly(g,'#e1ac79',-19,-2,1,-12,20,-2,0,9)
poly(g,'#93542b',-16,-2,1,-10,17,-2,0,7)
poly(g,'#d49264',-14,-1,1,-9,15,-2,0,6)
for(let i=1;i<6;i++){
square(g,3*i,9-1.6*i,2,1,'#ffcd97');square(g,-3*i,9-1.6*i,1,2,'#342114')}
poly(g,'#381a08',6,7,10,5,10,9,6,11)
poly(g,'#57230c',-11,-6,1,-1,1,5,-11,-1)
poly(g,'#a54410',1,-1,10,-6,10,0,1,5)
poly(g,'#321807',-14,-5,1,-12,13,-6,0,1)
poly(g,pass?'#b47a07':'#b72e04',-13,-6,-2,-12,6,-13,0,0)
poly(g,pass?'#f5cb21':'#f46c11',-4,-11,5,-14,12,-7,0,-1)
poly(g,pass?'#fff08c':'#ffb43c',-4,-11,5,-14,6,-13,-4,-9)
poly(g,'#ffcb71',-1,-1,12,-7,11,-6,0,0)
square(g,2,1,2,2,'#301407');square(g,6,-1,2,2,'#301407')
g.save()
g.lineWidth=.48
for(let n=0;n<5;n++){
let u=n*1.9;g.strokeStyle=pass?'#aa5600':'#b9410e';g.beginPath();g.moveTo(-3+u,-10-u*.29);g.lineTo(.1+u*1.4,-1-u*.68);g.stroke()}
g.strokeStyle='#5e3826';g.beginPath();g.moveTo(-18,1);g.lineTo(0,11);g.lineTo(19,1);g.stroke()
for(let n=-17;n<19;n+=4){let y=11-Math.abs(n)*.53;square(g,n,y,.45,1.9,'#43241f')}
g.restore()
if(pass)poly(g,'#31180a',1,5,7,2,7,10,1,13)}
function draw(){dirty=true;schedule()}
let dirty=true
function density(w,h){return Math.min(devicePixelRatio||1,3,Math.sqrt(3600000/(w*h)),4096/Math.max(w,h))}
function drawSurface(w,h){
let ratio=density(w,h),pw=Math.round(w*ratio),ph=Math.round(h*ratio)
if(!pw||!ph)return
if(surface.width!==pw||surface.height!==ph){surface.width=pw;surface.height=ph}

let small=picking||Z<.65,key=JSON.stringify([pw,ph,X,Y,Z,small,showNames,sel,picking?draft.from:null,S.c.map(c=>c.f),S.armies.map(m=>[m.f,m.from,...remaining(m)])])
if(key!==lastPaint){
lastPaint=key
let g=ctx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,pw,ph)
g.setTransform(Z*pw/w,0,0,Z*ph/h,X*pw/w,Y*ph/h);g.textAlign='center';g.lineJoin='round';g.lineCap='round'
if(terrain.naturalWidth)g.drawImage(terrain,0,0,1500,960);else square(g,0,0,1500,960,'#606036')
for(let [i,j] of links){let p=routePath(S.c[i],S.c[j]);stroke(g,p,'#60351ab3',4.4);stroke(g,p,'#ee9654',3.3);stroke(g,p,'#ffbd77',1.25)}
for(let [i,j,t] of [[0,3,.44],[1,6,.45],[5,6,.51],[5,12,.44],[13,33,.52],[1,17,.47],[21,25,.5],[28,45,.4],[20,23,.5],[2,44,.53],[8,26,.55]]){
g.save();g.translate(...road(S.c[i],S.c[j],t));g.scale(.6,.64);fort(g,true);g.restore()}
if(!small)for(let m of S.armies){let a=S.c[m.from];for(let i of remaining(m)){let b=S.c[i];g.setLineDash([2,6]);stroke(g,routePath(a,b),m.f?'#971609':'#fff6ab',3);g.setLineDash([]);a=b}}
for(let c of S.c){let {x,y,n,i,f}=c
if(x*Z+X < -100 || x*Z+X>w+100 || y*Z+Y < -100 || y*Z+Y>h+100)continue
g.save();g.translate(x,y)
if(small){
square(g,-44,-24,88,48,'#281309');square(g,-42,-22,84,44,'#be9258');square(g,-40,-20,80,40,colors[f]);g.font='bold 31px serif';g.fillStyle=i===(picking?draft.from:sel)?'#ffcd43':'#fff';g.fillText(n,0,11)
}else{
fort(g);flag(g,-22,-25,f)
if(showNames){square(g,-21,15,42,18,'#140c05c7');g.font='bold 14px serif';g.fillStyle='#ffedb9';g.fillText(n,0,29)}
}
g.restore()}}
}
const shapes=new Map()
function rider(g,phase,dir,f,moving,hold){
const dark='#160f17',brass='#ffc966',steel='#b3cee3',chestnut='#854022',cloth=colors[f]
const path=d=>{if(!shapes.has(d))shapes.set(d,new Path2D(d));return shapes.get(d)}
function fill(d,color,edge=0){let p=path(d);if(edge)stroke(g,p,dark,edge);g.fillStyle=color;g.fill(p)}
function line(d,color,width){stroke(g,path(d),color,width)}
const q=moving?phase:0,bob=moving?Math.cos(2*q)*.65:0
g.save();g.scale(dir,1);g.lineCap='round';g.lineJoin='round'
g.fillStyle='#160b0a7d';g.beginPath();g.ellipse(-1,1,18,2.7,0,0,7);g.fill()
function leg(front,near){
let a=q+(front===near?0:Math.PI),reach=moving?Math.sin(a)*5.8:(near?1:-2.2),lift=moving?Math.max(0,Math.cos(a))*4.3:0
let hip=front?8:-10,knee=hip+reach*.56+(front?1.4+lift*.52:-2-lift*.45),hoof=hip+reach+(front?.8:-1.6)
let ground=near?1:-.4,fy=ground-lift-1.6
let ky=front?-6-lift*.75:-5.5-lift*.4
function segment(x,y,u,v,w,c){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
segment(hip,-12+bob,knee,ky,front?3.2:3.7,dark)
segment(knee,ky,hoof,fy,2.25,dark)
segment(hip,-12+bob,knee,ky,front?1.7:2.1,near?'#834529':'#45221e')
segment(knee,ky,hoof,fy,1,near?'#a46239':'#48211a')
segment(hoof,fy-.85,hoof,fy,1.9,near?'#edc79b':'#aa9279')
poly(g,dark,hoof-1.1,fy,hoof+.8,fy-.1,hoof+2.2,fy+1.6,hoof-1.3,fy+1.6)}
leg(false,false);leg(true,false)
g.save();g.translate(-13,-15+bob);g.rotate(.15*Math.sin(q))
fill('M2 -1Q-5 -3 -6 5Q-7 11 -11 11Q-6 13 -4 9L-6 12Q-2 11 -1 5L2 2Z','#21161b',.9)
line('M0 0Q-5 0 -5 7L-8 10','#73422e',.9);g.restore()
g.save();g.translate(0,bob)
fill('M-15 -13Q-14 -20 -6 -18Q2 -16 7 -19Q13 -21 13 -14Q12 -8 6 -8Q0 -7 -6 -10L-11 -7Q-16 -8 -15 -13Z','#562717',1.8)
fill('M-14 -13Q-13 -19 -7 -17L6 -16Q12 -20 11 -13Q8 -10 1 -11L-8 -14L-12 -10Z',chestnut)
line('M-13 -14Q-11 -17 -8 -16M10 -15L9 -12','#dd9458',1.2)
g.save();g.translate(8,-16);g.rotate(.08*Math.sin(q*2))
fill('M-3 -1Q-2 -10 5 -10L4 -14L7 -11L9 -13L9 -9L15 -4L14 -1L10 -1L6 -4L4 3L0 6Z','#80391c',1.6)
fill('M-4 -1Q-1 -11 5 -10L7 -9Q2 -7 2 -1L0 -3L-1 0Z',dark)
line('M2 0L5 -6M10 -7L14 -4','#da8850',1.2)
line('M6 -9L8 -4L12 -2M12 -5L10 -2','#eac282',.85)
line('M7 -8L9 -8',dark,1.2)
square(g,8,-8,1,1,'#fff0bd');square(g,13,-3,1.6,1.6,dark)
line('M11 -2Q3 4 -4 -6',dark,1.1)
line('M10 -1Q4 5 -3 -5','#e7be75',.6)
g.restore()
fill('M-9 -18L5 -18L5 -10L-4 -8L-10 -11Z',cloth,1.6)
line('M-9 -14L-9 -11L-4 -9L4 -11',brass,.9)
line('M-7 -18L4 -18','#402028',3)
g.restore()
leg(false,true);leg(true,true)
g.save();g.translate(0,bob*1.35)
fill('M-4 -27Q-7 -22 -12 -22L-17 -18L-12 -19L-14 -17L-6 -18L0 -23Z',cloth,1.1)
line('M-12 -20L-5 -23',steel,.7)
fill('M-4 -28L2 -27L4 -19L0 -16L-6 -18Z',cloth,1.7)
fill('M-3 -27L1 -27L2 -21L-3 -20Z','#90a3b8')
line('M-3 -24L1 -24M-3 -22L2 -22','#34405a',.8)
line('M-5 -20L2 -20',brass,1)
fill('M-5 -19L2 -19L5 -16L2 -11L5 -9L0 -9L1 -15L-6 -16Z','#242335',1.35)
line('M-4 -18L2 -16L1 -13',steel,1.55)
line('M0 -9L4 -9',brass,.8)
fill('M-2 -32L3 -32L4 -29L3 -27L0 -27L-2 -28Z','#f3bc81',1.3)
fill('M-5 -30Q-5 -36 0 -36Q3 -36 4 -32L5 -31L-1 -31L-2 -27L-5 -28Z','#465878',1.2)
line('M-4 -32Q-3 -35 0 -35L2 -33',steel,1.2)
line('M-3 -31L4 -32',brass,.9)
fill('M0 -36Q-3 -41 -9 -36L-5 -37L-7 -35L-2 -36Z','#bc3827',.85)
line('M2 -30L3 -30M1 -27L3 -26',dark,.8)
line('M-3 -26L0 -22L6 -22',dark,4)
line('M-3 -26L0 -22L5 -22',steel,2.3)
line('M-3 -26L-1 -24','#f1f3ea',1.35)
fill('M-5.7 -24.8Q-5 -29.8 -1.6 -27.6L-.2 -25.6L-3.8 -23.6Z','#536587',.85)
line('M-5 -25L-3.8 -24.4L-.9 -25.8',brass,.65)
line('M-4.5 -26.4L-3 -27',steel,.75)
line('M1.3 -23L1.3 -21M4 -23L4 -21','#3f475d',.75)
line('M-4 -29.7L-2.7 -29.7M-4 -28.5L-3 -28.5',steel,.54)
line('M-3 -16.3L-2 -13.1L-4.4 -13.7L-5 -16.9Z','#4a5470',.85)
square(g,4.7,-23.1,2.2,2.3,'#ecac66')
line('M-7 -17L-9 -54',dark,2)
line('M-7 -17L-9 -54','#e7b05c',.85)
g.restore();g.restore()
let px=-9*dir,py=-56+bob
g.save();g.translate(px,py)
let scale=Math.max(1,1.02/Z)
g.scale(scale,scale)
let xx=dir===1?-22:0
square(g,xx,-2,23,17,dark);square(g,xx+1,-1,21,15,brass);square(g,xx+2,0,19,13,cloth)
square(g,dir===1?-1:0,-4,2,3,brass)
g.font='600 12px "PingFang SC","Noto Sans CJK SC",sans-serif';g.textAlign='center';g.textBaseline='middle'
g.fillStyle='#fff9df';g.fillText(lords[f][0],xx+11.5,6.6)
g.restore()
if(hold){square(g,-8,4,16,15,'#201535');g.fillStyle=brass;g.font='bold 12px sans-serif';g.textAlign='center';g.fillText('停',0,16)}
}

function armyDistance(m,x,y){
let [a,b]=marker(m),dir=S.c[m.to].x>=S.c[m.from].x?1:-1,z=Math.max(1,1.02/Z)
return Math.min(Math.hypot((x-a)/24,(y-b+14)/23),Math.hypot((x-a+(9+11*z)*dir)/(16*z),(y-b+56-6*z)/(13*z)),Math.hypot(x-a,y-b)/15)}
function schedule(){if(!frame)frame=requestAnimationFrame(overlay)}
function overlay(now){
frame=0;if(!S||document.hidden)return
let g=ink,w=vw(),h=vh(),ratio=density(w,h)
if(dirty){dirty=false;drawSurface(w,h)}
if(!S.armies.length){if(fx.width>1)fx.width=1;return}
if(fx.width!==Math.round(w*ratio)||fx.height!==Math.round(h*ratio)){fx.width=Math.round(w*ratio);fx.height=Math.round(h*ratio)}
g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,fx.width,fx.height)
if(picking||Z<.65)return
g.setTransform(Z*ratio,0,0,Z*ratio,X*ratio,Y*ratio)
let run=speed&&!box.open&&!battle.open&&!S.annual&&!S.done&&!pointers.size

let visible=(x,y)=>x*Z+X>-115&&x*Z+X<w+115&&y*Z+Y>-90&&y*Z+Y<h+145
for(let m of S.armies){
let diff=run&&!m.hold&&m.last!=null?Math.max(0,1-(now-m.last)/490):0
let [x,y]=locationAt(m,(m.elapsed-diff*(m.elapsed-(m.startAt??m.elapsed)))/m.days)
storedPos.set(m,[x,y]);if(!visible(x,y))continue
let dir=S.c[m.to].x>=S.c[m.from].x?1:-1
g.save();g.translate(x,y)
let marching=run&&!m.hold&&!reduce.matches
rider(g,now*.011+m.ids[0],dir,m.f,marching,m.hold);g.restore()}

}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
setInterval(()=>{if(S.armies.length&&!reduce.matches&&!document.hidden&&speed&&!picking&&Z>=.65&&!pointers.size&&!box.open&&!battle.open&&!S.done&&!S.annual)schedule()},50)
function locationAt(m,p){
let a=S.c[m.from],b=S.c[m.to],v=road(a,b,p)
v[1]-=Math.max(0,42-205*Math.min(p,1-p));return v}
function marker(m){return storedPos.get(m)||locationAt(m,m.elapsed/m.days)}
let speed=0,Q
const guard=i=>S.h.filter(h=>h.hired&&h.l===i),total=arr=>arr.reduce((s,h)=>s+h.s,0),roster=m=>m.ids.map(id=>S.h[id]),year=()=>196+Math.floor(S.day/360),date=()=>year()+'年 '+(1+Math.floor(S.day%360/30))+'月 '+(S.day%30+1)+'日',travel=(a,b)=>Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/5)
const faction=c=>c.f===-1?'空城':lords[c.f]+'军'
colors[-1]='#6e685b';lords[-1]='空'
const view=$('view'),pointers=new Map()
let Z=1,X=0,Y=0,mod=false,press,dragged=false,frame=0
const vw=()=>view.clientWidth,vh=()=>view.clientHeight,fit=()=>Math.min(vw()/1500,vh()/960)
function paint(){
let clip=(x,l)=>l>=0?l/2:Math.min(0,Math.max(l,x))
X=clip(X,vw()-1500*Z);Y=clip(Y,vh()-960*Z)
draw();M.style.transform='translate('+X+'px,'+Y+'px) scale('+Z+')';if(mod!==(Z<.65)){mod=Z<.65;draw()}}
function center(x,y,z){Z=z;X=vw()/2-x*Z;Y=vh()/2-y*Z;paint()}
function overview(){center(750,480,fit())}
function locate(i=S.c.find(c=>c.f===0)?.i??0){sel=i;let c=S.c[i];center(i===0?440:c.x,i===0?538:c.y,Math.max(.92,Math.min(1.55,vw()/780)));draw()}
function zoomAt(f,x=vw()/2,y=vh()/2){let z=Math.max(fit(),Math.min(2.4,Z*f));X=x-(x-X)*z/Z;Y=y-(y-Y)*z/Z;Z=z;paint()}
let oldW=0,oldH=0
new ResizeObserver(()=>{if(oldW&&(oldW!==vw()||oldH!==vh())){dragged=true;pointers.clear()}if(oldW&&oldH){let cx=(oldW/2-X)/Z,cy=(oldH/2-Y)/Z;if(Math.abs(Z-Math.min(oldW/1500,oldH/960))<.001)overview();else center(cx,cy,Math.max(fit(),Z))}oldW=vw();oldH=vh()}).observe(view)
function pos(e){let r=view.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function pair(){let [[a,b],[c,d]]=pointers.values();return [(a+c)/2,(b+d)/2,Math.max(1,Math.hypot(a-c,b-d))]}
M.addEventListener('touchend',e=>e.preventDefault(),{passive:false})
M.onpointerdown=e=>{M.setPointerCapture(e.pointerId);if(!pointers.size){press=pos(e);dragged=false}else dragged=true;pointers.set(e.pointerId,pos(e))}
M.onpointermove=e=>{if(!pointers.has(e.pointerId))return
let [x,y]=pos(e),[u,v]=pointers.get(e.pointerId)
if(!dragged&&Math.hypot(x-press[0],y-press[1])<6)return
dragged=true
let prev=pointers.size>=2?pair():null;pointers.set(e.pointerId,[x,y])
if(prev){let [a,b,k]=pair();X+=a-prev[0];Y+=b-prev[1];zoomAt(k/prev[2],a,b)}
else{X+=x-u;Y+=y-v;paint()}}
M.onlostpointercapture=M.onpointercancel=e=>{dragged=true;pointers.delete(e.pointerId)}
M.onpointerup=e=>{if(!pointers.delete(e.pointerId)||dragged||pointers.size)return
let rect=M.getBoundingClientRect()
if(!rect.width||!rect.height)return
let x=(e.clientX-rect.left)*1500/rect.width,y=(e.clientY-rect.top)*960/rect.height
if(x<0||x>1500||y<0||y>960)return
let dist=([a,b])=>Math.hypot(x-a,y-b)
let m=S.armies.slice().sort((a,b)=>armyDistance(a,x,y)-armyDistance(b,x,y))[0]
if(!picking&&m&&Z>=.65&&armyDistance(m,x,y)<=1)return inspectArmy(S.armies.indexOf(m))
let c=S.c.slice().sort((a,b)=>dist([a.x,a.y])-dist([b.x,b.y]))[0]
if(!picking&&Z>=.65)c=S.c.find(t=>Math.abs(x-t.x)<=38&&y-t.y>=11&&y-t.y<=31)||c
if(picking){
if(Math.abs(x-c.x)<=Math.max(48,11/Z)&&Math.abs(y-c.y)<=Math.max(36,10/Z))return aimAt(c)
if(Z<.65)center(x,y,1.15)
return}
if(Z<.65)return center(c.x,c.y,1.15)
if(Math.abs(x-c.x)<38&&y-c.y>=-Math.max(31,35/Z)&&y-c.y<34)inspectCity(c.i)}
M.onwheel=e=>{e.preventDefault();zoomAt(e.deltaY>0?.85:1.18,...pos(e))}
async function fullscreen(){try{if(document.fullscreenElement)return await document.exitFullscreen();await document.documentElement.requestFullscreen();try{await screen.orientation.lock('landscape')}catch{}}catch{note('浏览器不支持全屏，可横握手机游玩')}}
document.addEventListener('visibilitychange',()=>{pointers.clear();if(document.hidden&&!Q)save();if(!document.hidden)draw()});document.onfullscreenchange=()=>$('fs').innerText=document.fullscreenElement?'退出':'全屏'
const soldierCost=3
function income(c){return c.f<0?0:16+14*c.d}
function quota(c){return 10+c.d*6}
function projection(c){
let tax=income(c),funds=c.gold+tax,limit=c.f<0?0:Math.min(quota(c),300-c.r)
let raised=Math.min(limit,Math.floor(funds/soldierCost))
return {tax,raised,cost:raised*soldierCost,short:raised<limit}
}
function account(c){
let p=projection(c)
c.gold+=p.tax-p.cost;c.r+=p.raised
let given=0
for(let h of guard(c.i).sort((a,b)=>a.s-b.s)){
let n=Math.min(100-h.s,c.r,25);h.s+=n;c.r-=n;given+=n}
c.bill={...p,given,day:S.day}
}
function reportCity(i){let c=S.c[i]
let p=projection(c),b=c.bill
layer(c.n+' · 金库','<div class="row sold">现存金钱<b>'+c.gold+' 金</b></div>'+
(c.f<0?'<p>空城停止收税和征兵。金钱留在城中。</p>':
'<h3>下月预计</h3><div class="row sold">开发 '+c.d+' 级 · 税收<b>＋'+p.tax+' 金</b></div><div class="row sold">征兵 '+p.raised+' 人<b>−'+p.cost+' 金</b></div><div class="row sold">结余<b>'+(c.gold+p.tax-p.cost)+' 金</b></div>'+
(p.short?'<p class=warning>金钱不足，按可负担人数征兵。</p>':'')+
(b?'<h3>最近一次月结</h3><p>收入 '+b.tax+' 金，花费 '+b.cost+' 金征得 '+b.raised+' 人。驻将补兵 '+b.given+' 人。</p>':''))+
'<p class=dim>每月初先收税，再按每兵 3 金自动征兵。预备兵上限 300 人，每将每月自动补充至多 25 人。给驻将分配预备兵免费。每次开发增加 14 金月收入和 6 人征兵名额。</p>')}
function incoming(c){return S.armies.filter(m=>m.f>0&&c.f===0&&m.to===c.i&&!m.hold).sort((a,b)=>eta(a)-eta(b))}
function citySheet(c,arr){
let p=projection(c),en=incoming(c)
return '<div class=ledger>'+[['金钱',c.gold],['开发',c.d+'/10'],['预备兵',c.r],['驻军',total(arr)]].map(([n,v])=>'<div><small>'+n+'</small><b>'+v+'</b></div>').join('')+'</div>'+
(en.length?'<div class=warning>'+roster(en[0])[0].n+'率 '+total(roster(en[0]))+' 兵来袭，约 '+eta(en[0])+' 天抵达</div>':'')+
'<div class="row estimate"><span>'+(c.f<0?'空城 · 暂停收支':'月入 '+p.tax+' 金 · 预计征兵 '+p.raised+' 人')+'</span>'+btn('金库','reportCity('+c.i+')')+'</div>'+
actions(c)+'<div class=garrison>'+(arr.map(line).join('')||'<p>无人驻守，部队抵达即可占领。</p>')+'</div>'}
function cities(){
layer('城池 · '+mine().length+' / '+S.c.length,'<div class="row filter">'+btn('我方','cityRows(0)')+btn('全部','cityRows(1)')+btn('空城','cityRows(2)')+btn('受袭','cityRows(3)')+'</div><div id=townList></div>')
cityRows(mine().length?0:1)}
function cityRows(k){
box.querySelectorAll('.filter button').forEach((b,j)=>b.classList.toggle('active',j===k))
let list=S.c.filter(c=>[c.f===0,true,c.f<0,incoming(c).length>0][k])
$('townList').innerHTML='<div class="townrow labels"><span>城池</span><span>所属</span><span>金钱</span><span>预备</span><span>驻军</span></div>'+list.map(c=>'<button class=townrow onclick="locate('+c.i+');inspectCity('+c.i+')"><b>'+c.n+'</b><span style="background:'+colors[c.f]+'">'+(c.f<0?'空':lords[c.f])+'</span><span>'+c.gold+'</span><span>'+c.r+'</span><span>'+total(guard(c.i))+'</span></button>').join('')+(list.length?'':'<p class=dim>暂无符合条件的城池。</p>')}
function redirect(i){let m=S.armies[i];draft={from:m.from,ids:m.ids,cash:m.cash,army:i};selectDestination()}
function reroute(c){
let m=S.armies[draft.army]
let options=[m.to,m.from].map((k,j)=>{
let path=[k,...route(k,c.i)],time=j?m.elapsed:m.days-m.elapsed
for(let n=1;n<path.length;n++)time+=travel(S.c[path[n-1]],S.c[path[n]])
return {path,score:time+10000*path.slice(0,-1).filter(t=>S.c[t].f>0).length}
})
let reverse=options[1].score<options[0].score
if(reverse){[m.from,m.to]=[m.to,m.from];m.elapsed=m.days-m.elapsed}
m.route=options[+reverse].path.slice(1);m.hold=false;delete m.next
restoreDraft(false);draft=null
let block=m.route.length?[m.to,...m.route.slice(0,-1)].find(k=>S.c[k].f>0):null
let msg=roster(m)[0].n+'队改往'+c.n+(block!=null?'，需先攻取'+S.c[block].n:'，约 '+eta(m)+' 天')
log(msg);center(...marker(m),1.25);leave();note(msg)}

function units(){layer('行军部队',S.armies.map((m,i)=>({m,i})).sort((a,b)=>Number(b.m.f>0&&S.c[b.m.to].f===0)-Number(a.m.f>0&&S.c[a.m.to].f===0)).map(({m,i})=>'<div class="row sold">'+roster(m)[0].n+' · '+lords[m.f]+'军 → '+S.c[goal(m)].n+' · '+m.cash+' 金 '+(m.hold?'待命':'余 '+eta(m)+' 天')+btn('查看','inspectArmy('+i+')')+'</div>').join('')||'<p>暂无行军部队。点击己方城池，选择出征。</p>')}
function changeOrder(i,cmd){
let m=S.armies[i]
if(m.f)return
if(cmd==='hold')m.hold=!m.hold
if(cmd==='turn'){[m.from,m.to]=[m.to,m.from];m.elapsed=m.days-m.elapsed;m.hold=false;delete m.next;delete m.route}

log(roster(m)[0].n+'队'+(m.hold?'原地待命':'前往'+S.c[goal(m)].n))
center(...marker(m),Math.max(1,Z));leave()}
function commands(m,i){
let path=remaining(m).map(k=>S.c[k].n).join(' → ')
return '<p class=dim>路线　'+path+'</p><div class=grid>'+btn('定位','center(...marker(S.armies['+i+']),1.25);leave()')+(m.f?'':btn('地图改令','redirect('+i+')','gold')+btn(m.hold?'继续行军':'原地待命',"changeOrder("+i+",'hold')")+btn('掉头返回',"changeOrder("+i+",'turn')"))+'</div>'
}






let layers=[],draft
function layer(title,body){document.body.classList.remove('expanded');
if(!box.open)layers=[]
else layers.push({nodes:Array.from(box.childNodes),scroll:box.scrollTop})
box.innerHTML='<div class=row><h2>'+title+'</h2>'+btn('返回','back()')+'</div>'+body
box.oncancel=e=>{e.preventDefault();back()}
if(!box.open)box.showModal()
box.scrollTop=0
$('date').innerHTML='<b>'+date()+'</b>　已暂停'}
function leave(){layers=[];box.oncancel=null;box.close();render()}
function back(){if(draft?.confirming){draft.confirming=false;back();selectDestination();return}
if(!layers.length)return leave()
let top=layers.pop();if(top.refresh){let history=layers;box.close();inspectCity(sel);layers=history;return}box.replaceChildren(...top.nodes);if($('townList'))cityRows([...box.querySelectorAll('.filter button')].findIndex(x=>x.classList.contains('active')));box.scrollTop=top.scroll}
function inspectArmy(i){
let m=S.armies[i],arr=roster(m)
layer(arr[0].n+'队 · '+lords[m.f]+'军','<p>'+S.c[m.from].n+' → '+S.c[goal(m)].n+'　余 '+eta(m)+' 天</p><progress style="width:100%" value="'+m.elapsed+'" max="'+(eta(m)+m.elapsed)+'"></progress><p>'+arr.length+' 将　共 '+total(arr)+' 兵　携带 '+m.cash+' 金</p>'+arr.map(line).join('')+commands(m,i))}
function inspectCity(i){
sel=i;render();let c=city(),arr=guard(i)
layer(c.n+' · '+faction(c),citySheet(c,arr))}
function actions(c){
if(S.annual||S.done)return ''
if(c.f===0)return '<div class=grid>'+btn('部队征兵','recruit()')+btn('出征','order()','gold')+'</div><small>可派一至五将，全军出发将放弃城池。</small>'
return adj(c.i).filter(i=>S.c[i].f===0).map(i=>btn('从'+S.c[i].n+(c.f<0?'占领':'进攻'),'order('+c.i+','+i+')')).join(' ')||'<small>附近没有己方城池。</small>'}
function recruit(){
let c=city()
layer(c.n+' · 部队征兵','<p>预备兵 <b id=reserve></b>　每月最多征集 '+quota(c)+' 人</p><p class=dim>调配预备兵不扣金钱。每将最多带兵 100 人。每月自动补充，手动征兵可立即从本城预备兵中调配。</p><div id=alloc></div><hr>'+btn('全军补满','fillTroops()','gold'))
updateRecruit()}
function updateRecruit(){
let c=city();$('reserve').innerText=c.r
$('alloc').innerHTML=guard(sel).map(h=>'<div class="row sold"><b>'+h.n+'</b> '+types[h.t]+' '+h.s+'/100 <div>'+btn('+10','addMen('+h.id+',10)','',!c.r||h.s===100)+' '+btn('补满','addMen('+h.id+',100)','',!c.r||h.s===100)+'</div></div>').join('')
if(layers.length)layers.at(-1).refresh=true
render();$('date').innerHTML='<b>'+date()+'</b>　已暂停'}
function addMen(id,num){let h=S.h[id],n=Math.min(num,100-h.s,city().r);city().r-=n;h.s+=n;updateRecruit()}
function fillTroops(){for(let h of guard(sel).sort((a,b)=>a.s-b.s)){let n=Math.min(100-h.s,city().r);city().r-=n;h.s+=n}updateRecruit()}

let lastSpeed=1
function toggleTime(){
 if(S.annual&&!S.done)return annual()
 if(S.annual||S.done||box.open||battle.open||picking)return
 if(speed)lastSpeed=speed
 rate(speed?0:lastSpeed)
}
function rate(v){speed=v;render()}
function line(h){return '<div class="row sold"><b>'+h.n+'</b><small>武 '+h.a+'　智 '+h.b+'</small>'+types[h.t]+' '+h.s+'</div>'}
function toggleBar(){document.body.classList.toggle('expanded')}
function toggleNames(){showNames=!showNames;$('namesBtn').classList.toggle('active',showNames);draw()}
function render(){
let c=city(),army=guard(sel)
$('date').innerText='西元 '+year()+'年 '+(1+Math.floor(S.day%360/30))+'月' 
let play=$('playTime')
play.hidden=!!S.done
play.classList.toggle('start',!speed&&!S.annual)
let label=S.annual?'内政暂停 · 进入':speed?'暂停':'开始'
if(play.lastChild.textContent!==label)play.lastChild.textContent=label
let bar=S.done?btn(S.done,'menu()','gold'):S.annual?'':['1×','2×','4×'].map((n,j)=>btn(n,'rate('+(j+1)+')',speed===j+1?'active':'')).join('')
if($('clock').dataset.key!==bar){$('clock').innerHTML=bar;$('clock').dataset.key=bar}
$('count').textContent='刘备军　'+mine().length+' / '+S.c.length+' 城'
let alerts=mine().filter(c=>incoming(c).length)
$('armyBtn').classList.toggle('alert',!!alerts.length)
$('armyBtn').textContent=alerts.length?'敌袭 '+alerts.length:'部队 '+S.armies.length
$('news').textContent=alerts.length?alerts[0].n+' 告急 · 敌军还有 '+eta(incoming(alerts[0])[0])+' 天抵达':S.log[0];draw();if(!Q)save()
if(S.done)document.body.classList.add('expanded')
if(S.annual&&!box.open&&!S.done&&!Q&&annualShown!==S)annual()}
var annualShown
function annual(){
annualShown=S;let y=box.open?box.scrollTop:0
let body='<div class=yearPause role=status>时间已暂停 · 结束内政后继续行军</div><p class=dim>每城任选一项，每级开发每月增加 14 金收入和 6 人征兵名额。</p><div id=result>'+S.log[0]+'</div>'+mine().map(t=>'<div class="row sold">'+t.n+' · 开发 '+t.d+' '+(t.used?'已'+t.used:'<div>'+btn('搜索','policy('+t.i+',0)')+' '+btn('开发','policy('+t.i+',1)','',t.d>=10)+'</div>')+'</div>').join('')+'<div class=yearEnd>'+btn('结束内政，继续游戏','box.close();resume()','gold')+'</div>'
pop(year()+' 年 · 内政暂停',body);box.oncancel=null;box.scrollTop=y}









function policy(i,k){
let c=S.c[i];if(c.used||!S.annual||c.f)return
let h=S.h.filter(h=>!h.hired&&h.l===i).sort((a,b)=>b.a+b.b-a.a-a.b)[0]
if(k){c.d++;c.used='开发';log(c.n+' 开发提升至 '+c.d)}
else if(h){h.hired=true;c.used='搜索';log(c.n+' 搜得 '+h.n+'，已入我军！')}
else{let t=guard(i)[0];t.a=Math.min(110,t.a+2);c.used='搜索';log(c.n+' 发现兵器，'+t.n+' 武力提升')}
render();annual()}
function resume(){annualShown=null;S.annual=false;rate(speed||1)}
function purse(a){
return '<section class=purse><div class=row><label for=cash>携带金钱</label><small>金库 '+a.gold+' 金</small></div><div class=coins><input id=cash type=text inputmode=numeric autocomplete=off value=0 onfocus="this.select()" oninput="cashChange()">'+btn('不带','cashChange(0)')+btn('一半','cashChange(1)')+btn('全带','cashChange(2)')+'</div><small id=balance>城内剩余 '+a.gold+' 金</small> · 入城存入金库，战败归胜方</section>'
}
function cashChange(k){
let el=$('cash'),max=S.c[draft.from].gold
if(k!=null)el.value=Math.floor(max*k/2)
let v=el.value.trim(),n=Number(v)
let valid=/^[0-9]*$/.test(v)&&Number.isSafeInteger(n)&&n<=max
$('balance').textContent=valid?'城内剩余 '+(max-n)+' 金':'请输入 0 至 '+max+' 的整数'
el.setAttribute('aria-invalid',!valid)
$('err').textContent=''
return valid?n:null
}
function order(dest,from=sel){
let a=S.c[from],arr=guard(from);draft={from}
layer(a.n+' · 选择武将','<p class=dim>选一至五将，再到地图点选目的地。</p>'+purse(a)+arr.map((h,j)=>'<label class=pick><input type=checkbox name=team value='+h.id+(j<5&&h.s?' checked':'')+(h.s?'':' disabled')+'> '+h.n+'　武 '+h.a+'　'+types[h.t]+' '+h.s+'　'+skills[h.k]+'</label>').join('')+'<div id=err></div>'+btn('地图选城','march()','gold'))}
function march(){let ids=Array.from(document.querySelectorAll('[name=team]:checked'),x=>+x.value)
if(!ids.length||ids.length>5)return $('err').innerText='请选择一至五名有兵的武将。'
draft.cash=cashChange()
if(draft.cash===null){$('cash').focus();return}
draft.ids=ids;selectDestination()}
let picking=false
function route(from,to){
let cost=S.c.map(()=>Infinity),paths=[],seen=new Set()
cost[from]=0;paths[from]=[]
while(true){
let i=-1
for(let c of S.c)if(!seen.has(c.i)&&cost[c.i]<(cost[i]??Infinity))i=c.i
if(i<0)return []
if(i===to)return paths[i]
seen.add(i)
for(let k of adj(i)){
let v=cost[i]+travel(S.c[i],S.c[k])+(k!==to&&S.c[k].f>0?10000:0)
if(v<cost[k]){cost[k]=v;paths[k]=paths[i].concat(k)}
}
}}
function remaining(m){return [m.to,...(m.route??(m.next!=null?[m.next]:[]))]}
function goal(m){return remaining(m).at(-1)}
function eta(m){let prev=m.from,d=-m.elapsed;for(let i of remaining(m)){d+=travel(S.c[prev],S.c[i]);prev=i}return d}
function selectDestination(){
draft.scroll=box.scrollTop;draft.camera=[X,Y,Z];draft.stack=layers;draft.form=[...box.childNodes]
box.close();picking=true
document.body.classList.add('aim');document.body.classList.remove('expanded')
$('aimTop').querySelector('button').innerText=draft.army!=null?'取消改令':'返回选将';$('aimInfo').textContent=(draft.army!=null?S.h[draft.ids[0]].n+'队':S.c[draft.from].n)+' · '+draft.ids.length+' 将'+(draft.cash?' · '+draft.cash+' 金':'')+'　点选目标城市'
overview();draw()
}
function restoreDraft(restoreView){
picking=false;document.body.classList.remove('aim');draw()
if(restoreView){[X,Y,Z]=draft.camera;paint()}
layers=draft.stack;box.replaceChildren(...draft.form);box.showModal();box.scrollTop=draft.scroll
box.oncancel=e=>{e.preventDefault();back()}
}
function aimAt(c){if(draft.army!=null)return reroute(c)
if(c.i===draft.from)return note('这里是出发城，请选择其他城池')
let path=route(draft.from,c.i)
if(!path.length)return note('没有通路')
draft.path=path
restoreDraft(false)
if(draft.ids.length===guard(draft.from).length){
layer('是否放弃'+S.c[draft.from].n+'？','<p>全军出发前往 '+c.n+'。携带 '+draft.cash+' 金。原城将成为空城，留下 '+(S.c[draft.from].gold-draft.cash)+' 金，剩余预备兵解散。</p>'+btn('重选目标','back()')+' '+btn('确认放弃并出发','depart()','red'))
box.oncancel=e=>{e.preventDefault();back()}
draft.confirming=true
}else depart()
}
function depart(){
let {from,path,ids}=draft
if(!send(from,path[0],ids,draft.cash))return note('金库余额不足，请重新选将')
let m=S.armies.at(-1);m.route=path.slice(1)
sel=from
if(!guard(from).length){let c=city();delete c.bill;c.f=-1;c.r=0;log('我军放弃'+c.n+'，现为空城。')}
let block=path.slice(0,-1).find(i=>S.c[i].f>0)
let msg=roster(m)[0].n+'队'+(m.cash?'携 '+m.cash+' 金':'')+'前往'+S.c[goal(m)].n+(block!=null?'，需先攻取'+S.c[block].n:'，约 '+eta(m)+' 天')
log(msg);draft=null;locate(from);leave();note(msg)}
document.addEventListener('keydown',e=>{if(picking&&e.key==='Escape'){e.preventDefault();restoreDraft(true)}})






function send(from,to,ids,cash=0){
let a=S.c[from],b=S.c[to]
if(!Number.isSafeInteger(cash)||cash<0||cash>a.gold)return false
a.gold-=cash
ids.forEach(id=>S.h[id].l=-1);S.armies.push({from,to,f:a.f,ids,cash,elapsed:0,days:travel(a,b)});log(S.h[ids[0]].n+' 率 '+ids.length+' 将从'+a.n+'出发，前往'+b.n);return true}
function month(){
S.c.forEach(c=>{if(c.f>=0)account(c)})
for(let f=1;f<6;f++){
let opts=[]
for(let c of S.c.filter(c=>c.f===f)){
if(Q?.c===c)continue;let arr=guard(c.i).sort((a,b)=>b.s-a.s).slice(0,-1).slice(0,5).filter(h=>h.s>40)
for(let i of adj(c.i))if(S.c[i].f!==f&&(S.c[i].f||S.day>=120)&&arr.length&&!S.armies.some(m=>m.to===i)&&total(arr)>=total(guard(i))*.7)opts.push([c.i,i,arr.map(h=>h.id)])}
if(opts.length&&rand(3)===0)send(...opts[rand(opts.length)])}}
function step(){
for(let j=0;j<[0,1,2,4][speed];j++){
let m=S.armies.find(m=>!m.hold&&m.elapsed>=m.days)
if(m){arrive(m);return}
S.day++;let contact=advance()
if(S.day%30===0)month()
if(S.day%360===0){S.annual=true;S.c.forEach(c=>{c.used='';if(c.f>0){let h=S.h.find(h=>!h.hired&&h.l===c.i);if(h)h.hired=true}});log('新年伊始，请处理年度内政。');return}
if(contact)return}}
function advance(){
let arr=S.armies
for(let m of arr){m.before=m.elapsed;if(!m.hold){if(!m.last||performance.now()-m.last>300||m.elapsed===0){Object.defineProperties(m,{last:{value:performance.now(),writable:true,configurable:true},startAt:{value:m.elapsed,writable:true,configurable:true}})}m.elapsed++}}
for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++){
let m=arr[i],r=arr[j];if(m.f===r.f)continue
let opp=m.from===r.to&&m.to===r.from,same=m.from===r.from&&m.to===r.to
if(!opp&&!same)continue
let gap=k=>m[k]/m.days-(opp?1-r[k]/r.days:r[k]/r.days)
if(gap('before')*gap('elapsed')>1e-8||m.hold&&r.hold)continue
let attack=roster(m),defend=roster(r)
Q={m,r,c:{n:S.c[m.from].n+'—'+S.c[m.to].n,f:r.f},attack,defend,own:m.f?defend:attack,enemy:m.f?attack:defend}
if(m.f&&r.f)resolveAll();else choose()
return true}
return false}
function transfer(m,c,winner){
if(!m.cash)return
let n=m.cash;m.cash=0
if(winner){winner.cash+=n;log(roster(winner)[0].n+'队缴获 '+n+' 金')}
else{c.gold+=n;log(c.n+' 金库收到'+roster(m)[0].n+'队的 '+n+' 金')}
}
function roadResult(){
let {m,r,attack,defend,c}=Q,winner=alive(attack).length?m:alive(defend).length?r:null
for(let loser of [m,r].filter(v=>v!==winner)){
S.armies.splice(S.armies.indexOf(loser),1)
let refuge=S.c[loser.from].f===loser.f?S.c[loser.from]:S.c.find(t=>t.f===loser.f)
transfer(loser,refuge||S.c[loser.from],winner)
for(let h of roster(loser)){h.l=refuge?.i??loser.from;h.hired=!!refuge;h.s=refuge?0:60}}
log(c.n+' 遭遇战，'+(winner?lords[winner.f]+'军取胜':'两军俱败'));note(S.log[0]);checkEnd();closeQ()}

function arrive(m){
let c=S.c[m.to]
if(m.route?.length&&(c.f===m.f||c.f<0)){
m.from=c.i;m.to=m.route.shift();m.elapsed=0;m.days=travel(c,S.c[m.to]);return}
if(m.route?.length&&c.f!==m.f){log('前路受阻，需先攻取'+c.n);delete m.route}
if(c.f<0){c.f=m.f;transfer(m,c);roster(m).forEach(h=>h.l=c.i);S.armies.splice(S.armies.indexOf(m),1);log(lords[m.f]+'军进驻空城'+c.n);if(!m.f)sel=c.i;checkEnd();return}
if(m.f===c.f&&m.next!=null&&adj(c.i).includes(m.next)){m.from=c.i;m.to=m.next;delete m.next;m.elapsed=0;m.days=travel(c,S.c[m.to]);return}
if(m.f===c.f){transfer(m,c);roster(m).forEach(h=>h.l=c.i);S.armies.splice(S.armies.indexOf(m),1);log(c.n+' 收到援军。');return}
let attack=roster(m),defend=guard(c.i)
Q={m,c,attack,defend,own:m.f?defend:attack,enemy:m.f?attack:defend}
if(m.f&&c.f)resolveAll();else choose()}
const alive=arr=>arr.filter(h=>h.s>0)
function choose(){
let {c,m,own,enemy}=Q,e=alive(enemy)[0]
if(!e||!alive(own).length)return settle()
box.oncancel=ev=>ev.preventDefault()
pop(c.n+(Q.r?' · 遭遇战':m.f?' · 守城':' · 攻城'),'<p>敌将　'+e.n+'　武 '+e.a+'　'+types[e.t]+' '+e.s+'　余 '+alive(enemy).length+' 将</p><p class=dim>选择上阵武将。枪克骑、骑克弓、弓克盾、盾克枪。</p>'+alive(own).map(h=>'<div class=row>'+line(h)+btn(skills[h.k]+' · 上阵','duel('+h.id+')','gold')+'</div>').join('')+'<hr>'+btn('自动决胜','resolveAll()')+' '+(m.f||Q.r?'':btn('撤回','withdraw()')));box.querySelector('button').remove()}
const unit=h=>({g:h.id,t:h.t,s:h.s,w:0,f:Q.attack.includes(h)?Q.m.f:Q.c.f})
function duel(id){box.close();fight(unit(S.h[id]),unit(alive(Q.enemy)[0]),S.h[id].s)}
function finish(){clearInterval(B.timer);battle.close();hero(B.a).s=Math.max(0,Math.ceil(B.x));hero(B.b).s=Math.max(0,Math.ceil(B.y));choose()}
function retreat(){B.x=0;finish()}
function resolveAll(){
box.close()
let {attack,defend}=Q
while(alive(attack).length&&alive(defend).length){
let h=alive(attack)[0],k=alive(defend)[0],p=power(unit(h),k.t),q=power(unit(k),h.t),diff=p*h.s-q*k.s
h.s=Math.max(0,Math.ceil(diff/p));k.s=Math.max(0,Math.ceil(-diff/q))}
settle()}
function withdraw(){
let {m,c}=Q
let dest=S.c[m.from].f===m.f?S.c[m.from]:S.c.find(t=>t.f===m.f)
if(!dest)return resolveAll()
delete m.next;delete m.route;m.from=c.i;m.to=dest.i;m.days=travel(c,dest);m.elapsed=0;log('部队撤往'+dest.n);closeQ()}
function closeQ(){box.oncancel=null;box.close();Q=null;render()}
function settle(){if(Q.r)return roadResult()
let {m,c,attack,defend}=Q,won=alive(attack).length>0,old=c.f
S.armies.splice(S.armies.indexOf(m),1)
transfer(m,c)
if(won){delete c.bill;c.f=m.f;c.r=0;attack.forEach(h=>h.l=c.i)}
let loser=won?old:m.f,base=S.c.find(t=>t.f===loser)
for(let h of won?defend:attack){h.l=base?base.i:c.i;h.s=0}
for(let h of alive(won?attack:defend)){h.xp++;h.a=Math.min(110,h.a+1)}
log(lords[c.f]+'军'+(won?'攻占':'守住')+c.n+(base?'':'，败军归降'))
if(!old||!m.f){sel=c.i;note(S.log[0])}
checkEnd();closeQ()}
function checkEnd(){
if(!mine().length&&!S.armies.some(m=>!m.f))S.done='全境失守'
if(mine().length===S.c.length&&!S.armies.some(m=>m.f))S.done='天下一统'
if(S.done)speed=0
}
function heroes(){pop('武将录 · '+S.h.length+' 人','<input id=q oninput="rows()" placeholder="姓名或城池"><div id=list></div>');rows()}
function rows(){$('list').innerHTML=S.h.map(h=>{let loc=h.l<0?'行军中':S.c[h.l].n;if(!(h.n+loc).includes($('q').value))return '';return '<div class=row><b>'+h.n+'</b> '+loc+' '+(h.hired?types[h.t]+' '+h.s:'在野')+'　武 '+h.a+' 智 '+h.b+'　'+skills[h.k]+'</div>'}).join('')}
function reports(){pop('军报',S.log.map(x=>'<p>'+x+'</p>').join(''))}
function menu(){pop('山河弈 · 主地图 0.7.5','<p>点暂停可停住时间，点开始按原速度继续。点左上角日期展开操作栏，点城名按钮切换标注。单指拖动，双指缩放。全图下点按可放大区域。点行军队伍可待命、掉头或在全图改令。敌我部队在同一路段相遇会交战。</p><p>你统领青绿色的刘备军。点己城出征，先选一至五将，再点地图目标。自动绕开敌城，途经友城或空城不停留。若敌城封路，攻下后驻守，需重新出征，全军离开须确认弃城。援军抵达后入城。攻城时可点将上阵或自动决胜。败将回到本势力据点，无城可退则归降。占领全境并消灭在途敌军即可统一。</p><p>各城独立收支，金钱随城池转移。每月税收为 16 加开发等级乘 14，自动征兵每人 3 金，空城暂停收支。每月预备兵自动分配，也可在城内点部队征兵。点城池或行军队伍暂停，点返回 逐层返回地图，每年正月可为每城搜索或开发一次。搜索优先招募在野将领，人才找尽后获得兵器加成。弹窗或切换标签时地图暂停。</p><p class=dim>本机自动保存，读档后暂停。可继续使用 旧版存档。</p>'+btn('手动存档','manual()')+' '+btn('读取手动档','restore()')+' '+btn('重新开局','resetGame()','red'))}
function save(k='auto'){try{localStorage.setItem(storeKey+k,JSON.stringify(S));return true}catch{return false}}
function home(){sel=S.c.findIndex(c=>!c.f);if(sel<0)sel=0;render()}
function pop(t,s){box.innerHTML='<div class=row><h2>'+t+'</h2>'+btn('关闭','box.close()')+'</div>'+s;box.showModal()}
function power(c,t){return (0.65+hero(c).a/160)*(c.t===(t+3)%4?1.38:1)}
let B
function fight(a,b,n){
B={x:n,y:b.s,p:0,m:25,buff:0,run:1,cmd:0,fx:0,a,b}
battle.oncancel=e=>e.preventDefault()
battle.innerHTML='<div class=row><b>'+hero(a).n+' · '+types[a.t]+'</b><span id=stats></span><b>'+hero(b).n+' · '+types[b.t]+'</b></div><canvas id=field width=960 height=390></canvas><p class=row>'+['突击','坚守'].map((s,i)=>btn(s,'B.cmd='+i,'',false)).join('')+'<button id=spell onclick="spell()">'+skills[hero(a).k]+'</button>'+btn('变速','B.run=B.run===1?3:1')+btn('本将认输','retreat()')+'</p><small>突击增加双方伤亡，坚守加快集气。60 气可施技。枪克骑、骑克弓、弓克盾、盾克枪。</small>'
battle.showModal();B.timer=setInterval(tick,50);tick()}
function spell(){let h=hero(B.a);if(B.m<60)return;B.m-=60;B.fx=12
if(h.k===0)B.y-=h.b*.28
if(h.k===1)B.x=Math.min(100,B.x+20)
if(h.k===2)B.y-=10+h.a*.18
if(h.k===3)B.buff=95}
function tick(){if(document.hidden)return;
let o=B,{a,b}=o
for(let j=0;j<o.run;j++){
o.p++;o.fx--;o.buff--;o.m=Math.min(100,o.m+(o.cmd?.77:.46))
if(o.p>48){let x=o.x
o.x-=power(b,a.t)*(.12+Math.sqrt(Math.max(0,o.y))*.029)*(o.cmd?.59:1.04)*(o.buff>0?.15:1)*(1+b.w*.035)
o.y-=power(a,b.t)*(.12+Math.sqrt(Math.max(0,x))*.029)*(o.cmd?.57:1.17)/(1+b.w*.04)}
if(o.x<=0||o.y<=0)return finish(o.x>0)}
$('stats').textContent=Math.ceil(o.x)+'　对　'+Math.ceil(o.y)+' ｜ '+(o.cmd?'坚守':'突击')+' · '+o.run+'倍速 · 气 '+Math.floor(o.m)+(o.buff>0?' · 铁壁':'')
$('spell').disabled=o.m<60
let g=$('field').getContext('2d');if(terrain.naturalWidth)g.drawImage(terrain,0,0,960,390)
g.fillStyle='#efe2b999';g.fillRect(0,0,960,390)
for(let side=0;side<2;side++){
let c=side?b:a,d=side?-1:1,base=480-d*Math.max(12,245-o.p*4.85)
for(let j=0;j<Math.ceil(side?o.y:o.x);j++){
let x=base-d*(Math.floor(j/18)*20+Math.sin(j*39)*6)+Math.sin(o.p*.4+j)*4,y=57+j%18*17+Math.sin(j*29)*5
g.fillStyle='#0003';g.fillRect(x-7,y+6,15,4);g.fillStyle=colors[c.f];g.fillRect(x-5,y-6,10,13);g.fillStyle='#302826';g.fillRect(x-4,y-12,8,7);g.fillRect(x,y-2,d*18,2);g.fillStyle='#fff1bc';g.fillRect(x+12*d,y-3,5*d,3)}
g.fillStyle=colors[c.f];g.fillRect(base-45*d-28,8,56,27);g.fillStyle='white';g.font='bold 16px serif';g.textAlign='center';g.fillText(hero(c).n,base-45*d,28)}
if(o.fx>0){g.fillStyle='#86210bd9';g.font='bold 52px serif';g.fillText(skills[hero(a).k],480,190)}}
function manual(){box.close();note(save('manual')?'已保存':'浏览器未允许存档')}
function restore(){let v=localStorage.getItem(storeKey+'manual');box.close();if(!v)return note('没有手动存档');S=JSON.parse(v);migrate();speed=0;home();locate(sel)}
function resetGame(){if(confirm('覆盖自动进度，重新开始？')){box.close();fresh()}}
loadScene();try{S=JSON.parse(localStorage.getItem(storeKey+'auto'))}catch{}
function migrate(){
 S.armies.forEach(m=>m.cash??=0)
 if(S.c.length<towns.length){for(let [i,[n,x,y,f]] of towns.entries()){
 if(S.c[i])Object.assign(S.c[i],{x,y})
 else if(!S.done)S.c.push({i,n,x,y,f:-1,d:3,r:0})}}
 S.c.forEach(c=>{c.gold??=c.f<0?0:300})}
if(S){migrate();speed=S.done?0:1;home();locate(sel)}else fresh()
setInterval(()=>{if(!picking&&!pointers.size&&!document.hidden&&!box.open&&!battle.open&&!S.done&&!S.annual&&speed){step();render()}},500)
