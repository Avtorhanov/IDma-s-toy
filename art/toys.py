"""blender -b -P art/toys.py"""
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from studio import *
S.cycles.samples=10
names=[]
def tile(name):
    i=len(names)
    origin((i%7-3)*2.5,(2.5-i//7)*2.5)
    names.append(name)
def dot(x,y,z,r,c):
    ball(x,y,z,r,c,r,r*.44)
pink='f94178'; coral='ff3b35'; orange='ff8021'; gold='ffc21c'; white='fff4e5'; blue='356fff'; grape='983afa'; sky='59ceff'; mint='14bb95'; green='75cf32'; ink='381d41'; cocoa='95412b'
def eyes(dx,y,z,r):
    for sign in (-1,1):
        dot(dx*sign,y,z,r,ink)
        dot(dx*sign-r*.28,y+r*.28,z+r*.43,r*.31,'ffffff')
def puff(x,y,w,c):
    for j in range(7):
        a=j*2*pi/7
        ball(x+cos(a)*w*.55,y+sin(a)*w*.42,.16,w*.46,c)
    ball(x,y,.27,w*.78,c)
def ring(x,y,z,r,w,c):
    b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=w,location=(x,y,z),major_segments=56,minor_segments=12)
    o=obj(b.context.object,c)
    for f in o.data.polygons:f.use_smooth=True
def wheel(x,y,s):
    for r,z,c in [(1,.19,ink),(.86,.25,coral),(.63,.31,'bd1e51'),(.29,.39,gold)]:
        ball(x,y,z,s*r,c,s*r,.058)
    for j in range(4):box(x,y,.365,s*1.41,s*.12,.055,orange,.026,j*pi/4)
    ring(x,y,.31,s*.77,s*.047,'ff9994')
for i,c in enumerate([pink,orange,gold,'07be77',blue,grape]):
    tile('balloon'+str(i))
    m=mat(c).node_tree.nodes.get('Principled BSDF')
    m.inputs['Roughness'].default_value=.23
    m.inputs['Coat Weight'].default_value=.38
    loft([[(cos(a)*r,y,-sin(a)*r) for a in [j*pi/20 for j in range(40)]] for y,r in [(-.98,.11),(-.84,.39),(-.3,.83),(.25,.95),(.8,.71),(1.05,.34),(1.09,.07)]],c)
    ball(0,-1,.0,.114,c,.07)
    ball(0,-1.088,0,.145,c,.06)
    ball(-.445,.543,.704,.086,'ffffff',.165,.028,-.55)
    dot(-.29,.736,.575,.051,white)
for i,c in enumerate([coral,gold,blue,grape]):
    tile('bud'+str(i))
    ball(0,.35,0,.554,c,.765)
    for sign in (-1,1):
        ball(sign*.365,.277,.23,.361,c,.74,.44,-sign*.375)
        ball(sign*.47,-.5,.1,.326,'40b740',.53,.39,-sign*.78)
    ball(0,-.585,.33,.693,'78ce3f',.474,.453)
for i,c in enumerate([orange,blue,gold,'ff4c9a']):
    tile('shell'+str(i))
    for j in range(-3,4):
        a=j*.28
        ball(0.82*sin(a),-.682+cos(a)*.826,.05-.044*abs(j),.30,c,.691,.4,-a)
        dot(sin(a)*1.276,-.682+cos(a)*1.276,.288-.044*abs(j),.046,white)
    ball(0,-.54,.18,.835,c,.264,.217)
    for j in range(-3,4):dot(j*.212,-.54+.014*j*j,.402,.055,white)
for i,c in enumerate(['ffc137','f8613c','258def','ef42a6','ffca80']):
    tile(['saturn','mars','earth','venus','jupiter'][i])
    ball(0,0,0,1.04,c)
    if i in (0,4):
        for j,y in enumerate([-.7,-.55,.33,.65]):
            r=(1.04**2-y*y)**.5
            ball(0,y,0,r+.015,['f89726','ffc383','ff9526','fff091'][j] if i==0 else ['de6f3a','ffeea2','eb834b','ffe9ac'][j],.092 if j!=2 else .153,r+.015)
    if i in (1,3):
        for x,y,r in [(-.57,.493,.16),(-.74,.19,.085),(.58,-.57,.147),(.317,-.755,.066),(.63,.467,.093)]:
            z=(1.04**2-x*x-y*y)**.5
            ball(x,y,z,r,'cf342f' if i==1 else 'cd3483',r,.053)
    if i==2:
        for x,y,r in [(-.55,.4,.297),(-.39,.53,.224),(-.65,.21,.128),(.34,-.602,.26),(.558,-.478,.253),(.584,.556,.172),(-.58,-.42,.2)]:
            z=(1.04**2-x*x-y*y)**.5
            ball(x,y,z-.086,r,green,r,r*.88)
for i,c in enumerate([coral,blue,gold]):
    tile('wagon'+str(i))
    box(0,0,0,2.1,1.31,.61,c,.184)
    box(0,.593,.1,2.3,.24,.619,[pink,sky,'ffe354'][i],.109)
    for x in [-.902,.902]:
        for y in [-.423,.267]:dot(x,y,.314,.054,'fff1cf')
tile('wheel')
wheel(0,0,1.104)
for i,c in enumerate([blue,orange]):
    tile('gift'+str(i))
    box(0,-.256,0,1.78,1.441,.704,c,.141)
    box(0,-.26,.051,.334,1.453,.72,gold if not i else pink,.062)
    for x in [-.58,.58]:
        for y in [-.644,.101]:dot(x,y,.353,.075,white)
for i,c in enumerate([green,'149553']):
    tile('tree'+str(i))
    box(0,-.348,0,.265,1.5,.24,cocoa,.11)
    puff(0,.362,.799,c)
    for j in range(3):dot(-.343+j*.349,.427-.18*(j%2),.859,.086,coral if i==0 else gold)
tile('mushroom')
ball(0,-.373,0,.5,white,.71)
ball(0,.35,0,.985,coral,.7)
eyes(.215,-.48,.451,.069)
for x,y,z in [(0,.49,.977),(.55,.41,.812),(-.502,.58,.77),(.255,.876,.6),(-.39,.035,.817)]:
    dot(x,y,z,.129,white)
tile('apple')
for k in [-1,1]:ball(.237*k,-.152,0,.661,coral,.796,.767,-k*.246)
box(.018,.714,0,.135,.748,.193,cocoa,.065,-.246)
ball(-.267,.793,.02,.359,green,.167,.16,-.51)
tile('hay')
for j in range(5):
    box(0,j*.312-.642,0,2.15-.23*j,.458,.68,['ffb638','ffcd55'][j%2],.198)
    for k in range(6):box((k-2.5)*(.31-.03*j),j*.312-.642,.343,.142,.03,.05,'f28818',.014,sin(j+k))
for x in [-.494,.494]:box(x,-.034,.374,.112,1.683,.08,'b46731')
tile('mill')
box(0,-.266,0,1.203,1.497,.842,white,.089)
for k in [-1,1]:box(.402*k,.691,.1,1.173,.32,.968,coral,.126,-k*.651)
box(0,-.661,.439,.49,.737,.149,cocoa,.072)
dot(0,.133,.45,.255,sky)
tile('fir')
for i in range(3):
    w=.833-i*.127
    for dy,m in [(0,'008987'),(.148,'dcf9ff')]:
        if dy:w*=.89
        loft([[(r*w*cos(a),-1.11+i*.506+dy+t,-r*w*sin(a)) for a in [l*pi/6 for l in range(12)]] for t,r in [(0,.5),(.04,1),(.2,1.02),(.9,.19),(1,.05)]],m)
for i in range(2):
    tile('bunny' if i else 'penguin')
    c=white if i else '353885'
    if i:
        for k in [-1,1]:
            ball(.33*k,.605,0,.211,c,.552,.21,-k*.254)
            ball(.33*k,.678,.092,.122,'ff98ae',.39,.133,-k*.254)
    ball(0,-.361,0,.714,c,.776,.552)
    ball(0,.102-i*.279,.118,.681,c,.674)
    for k in [-1,1]:
        ball(k*.329,-.966,.29,.26,white if i else orange,.138)
        ball(k*.247,.022-i*.266,.565,.337,white,.396,.248)
        dot(k*.41,-.146-i*.248,.804,.088,'ff919d')
        ball(k*.675,-.482,.025,.173,c,.422,.192,k*.45)
    ball(0,-.553,.441,.494,white,.432,.199)
    eyes(.238,.065-i*.269,.809,.094)
    ball(0,-.106-i*.252,.808,.105 if i else .173,pink if i else orange,.085,.106)
tile('sun')
for i in range(12):
    a=pi*i/6
    ball(.91*cos(a),.91*sin(a),0,.22,orange,.115,.167,a)
ball(0,0,.028,.79,gold)
tile('snowman')
ball(0,-.531,0,.66,white,.618)
ball(0,.292,0,.558,white)
eyes(.19,.317,.524,.071)
ball(.053,.184,.589,.139,orange,.068,.091)
box(0,-.088,.413,1.185,.201,.441,coral,.1)
ball(0,.709,.072,.525,blue,.367)
box(0,.651,.406,1.11,.202,.462,sky,.1)
dot(0,1.039,.26,.133,white)
for y in [-.448,-.705]:dot(0,y,.647,.063,ink)
tile('flower')
for i in range(8):
    a=pi*i/4
    ball(.686*cos(a),.686*sin(a),0,.414,pink,.286,.247,a)
ball(0,0,.177,.569,gold)
eyes(.193,.067,.709,.073)
tile('rocket')
for k in [-1,1]:ball(k*.45,-.515,0,.194,coral,.536,.184,.42*k)
ball(0,-.881,0,.223,gold,.289)
ball(0,.124,0,.494,white,1)
ball(0,.842,0,.377,coral,.295)
ring(0,.16,.482,.255,.079,blue)
dot(0,.16,.48,.225,sky)
tile('train')
box(-.51,.1,0,.928,1.416,.6,mint,.14)
box(-.543,.8,.053,1.129,.277,.741,coral,.103)
box(-.558,.347,.335,.516,.422,.127,white)
box(.326,.413,-.01,.325,.85,.348,ink,.073)
box(.326,.791,.007,.5,.154,.401,gold)
box(.409,-.15,0,1.212,.829,.762,mint,.15)
dot(.604,-.115,.298,.492,gold)
dot(.604,-.115,.429,.397,white)
for x in [.47,.723]:dot(x,-.099,.61,.062,ink)
for x in [-.62,.038,.727]:wheel(x,-.616,.361)
tile('cow')
for k in [-1,1]:
    ball(k*.45,.674,-.072,.174,gold,.398,.16,-.533*k)
    ball(k*.808,.403,-.045,.363,cocoa,.197,.167,.4*k)
ball(0,.015,0,.865,white,.858,.514)
ball(-.36,.391,.399,.37,cocoa,.412,.106)
ball(0,-.511,.344,.781,'ff94a0',.472,.395)
eyes(.327,.184,.519,.102)
for k in [-1,1]:dot(k*.269,-.435,.711,.086,cocoa)
tile('fish')
for k in [-1,1]:ball(-.763,.184*k,0,.218,orange,.437,.193,k*.617)
ball(.135,0,0,.944,orange,.696,.476)
for x in [-.321,.29]:ball(x,0,0,.162,white,.695 if x>0 else .645,.492)
dot(.685,.075,.39,.093,ink)
tile('cake')
for w,y in [(1.862,-.628),(1.341,-.032)]:
    box(0,y,0,w,.634,.833,'ffa7ab',.176)
    box(0,y+.213,.05,w+.056,.211,.93,white,.105)
    for j in range(6):ball((j-2.5)*w/6,y+.128,.457,w/10,white,.124,.092)
for j in [-1,0,1]:
    box(.369*j,.617,0,.166,.59,.19,[mint,blue,pink][j])
    ball(.369*j,.979,0,.097,'ffb739',.163)
assert len(names)==42
S.camera.data.ortho_scale=17.5
S.render.resolution_x=2240
S.render.resolution_y=1920
S.render.filepath=os.path.abspath('art/toys.png')
open('art/tiles.txt','w').write(' '.join(names)+'\n')
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('art/toys.blend'),compress=True)
b.ops.render.render(write_still=True)
