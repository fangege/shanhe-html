from playwright.sync_api import sync_playwright
import sys,os,json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'));t=b.new_page(has_touch=True,device_scale_factor=2,is_mobile=True,viewport={'width':844,'height':390});t.on('pageerror',lambda e: print('ERROR',e));t.set_default_timeout(3000)
 t.goto('http://127.0.0.1:8915/');t.wait_for_function('ready');t.wait_for_timeout(120)
 E=t.evaluate
 E('speed=0')
 for w,h in [(390,844),(844,390),(951,442),(1024,768),(1280,720)]:
  t.set_viewport_size(dict(width=w,height=h));t.wait_for_timeout(120)
  assert E('[M.offsetWidth,M.offsetHeight]')==[1500,960]
  print(w,E('''()=>{let n=0;for(let c of S.c)for(let z of [.85,1.3,2.1]){center(c.x,c.y,z);let r=M.getBoundingClientRect();for(let [dx,dy] of [[0,0],[-16,22]]){let x=r.left+(c.x+dx)*r.width/1500,y=r.top+(c.y+dy)*r.height/960;pointers.set(1,[0,0]);dragged=false;M.onpointerup({pointerId:1,clientX:x,clientY:y});if(!box.open||sel!==c.i)throw Error(c.n);box.close();n++}}return n}'''))
  E('speed=0;center(750,480,1.2)')
  cd=b.contexts[0].new_cdp_session(t)
  for kind,points in [('touchStart',[(150,150)]),('touchMove',[(200,175)]),('touchEnd',[])]:
   cd.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[dict(x=x,y=y) for x,y in points]))
  assert not E('box.open')
  x,y,n=E('''()=>{let r=M.getBoundingClientRect();return S.c.map(c=>[r.x+c.x*r.width/1500,r.y+c.y*r.height/960,c.n]).find(([x,y])=>x>20&&x<innerWidth-75&&y>65&&y<innerHeight-65)}''')
  t.touchscreen.tap(x,y);assert E('box.open&&city().n')==n
  E('leave();speed=0');cd.detach()
