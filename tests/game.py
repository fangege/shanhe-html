from playwright.sync_api import sync_playwright
import sys,os,json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'));t=b.new_page(has_touch=True,device_scale_factor=1,is_mobile=True,viewport={'width':844,'height':390});t.on('pageerror',lambda e: print('ERROR',e));t.set_default_timeout(3000)
 t.goto('http://127.0.0.1:8915/');t.wait_for_function('ready');t.wait_for_timeout(120)
 E=t.evaluate
 def tap(i):
  xy=E('''()=>{let b=M.getBoundingClientRect(),c=S.c[%d];return [b.x+b.width*c.x/1500,b.y+b.height*c.y/960]}'''%i)
  t.touchscreen.tap(*xy)
 def button(n):t.get_by_role('button',name=n,exact=True).tap()
 E('rate(0)');tap(0);button('出征');button('一半')
 t.screenshot(path='dist/cash.png')
 for v in ['301','-1','1.2','abc']:
  t.fill('#cash',v);button('地图选城');assert not E('picking')
 button('一半');button('地图选城');button('返回选将');assert t.input_value('#cash')=='150'
 button('地图选城');tap(1)
 assert E('S.armies[0].cash===150&&S.c[0].gold===150')
 t.reload();E('rate(0);inspectArmy(0)');assert '携带 150 金' in t.inner_text('#box')
 E('leave();arrive(S.armies[0])');assert E('S.c[1].gold===450')
 E('fresh();speed=0;locate(1)');tap(1);button('出征');button('全带');button('地图选城');tap(0)
 print(t.inner_text('#box'));button('重选目标');assert E('S.c[1].gold===300')
 tap(0);button('确认放弃并出发');assert E('S.c[1].gold===0')
 E('changeOrder(0,"turn");arrive(S.armies[0])');assert E('S.c[1].gold===300')
 E('fresh();S.day=359;speed=3;step();render()');t.screenshot(path='dist/year.png')
 t.wait_for_timeout(650);assert E('S.day===360')
 button('关闭');assert E('!box.open&&S.annual');t.locator('#playTime').tap()
 t.get_by_role('button',name='开发',exact=True).first.tap()
 button('结束内政，继续游戏');assert E('!S.annual&&speed===3')
 t.set_viewport_size(dict(width=320,height=630));E('fresh();rate(0);inspectCity(0);order()');t.screenshot(path='dist/cashsmall.png')
 print('ok')
 for win in ['true','false']:
  for road in ['true','false']:
   assert E('''()=>{box.close();fresh();speed=0
   let c=S.c.find(c=>c.f>0&&guard(c.i).length),g=c.gold
   send(0,c.i,[0],105)
   if(%s)send(c.i,0,[guard(c.i)[0].id],13)
   let [m,r]=S.armies,attack=roster(m),defend=r?roster(r):guard(c.i)
   Q={m,r,c,attack,defend};(%s?defend:attack).forEach(h=>h.s=0)
   settle()
   if(r){if(S.armies[0].cash!==118)return false}
   else if(c.gold!==g+105)return false
   return true}'''%(road,win))
 E('fresh();speed=0;send(0,1,[0],90);S.armies[0].route=[2];arrive(S.armies[0])')
 assert E('S.armies[0].cash===90&&S.c[1].gold===300')
 E('delete S.armies[0].cash;migrate()');assert E('S.armies[0].cash===0')
 print('battle, route, old save OK')
