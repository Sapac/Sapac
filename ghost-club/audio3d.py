import numpy as np, wave
SR=44100; D=27; n=SR*D; t=np.arange(n)/SR
rng=np.random.default_rng(1)
def env(L,a,d): x=np.arange(L)/SR; return np.minimum(1,x/a)*np.exp(-x/d)
def add(buf,start,sig):
    i=int(start*SR); e=min(n,i+len(sig)); 
    if i<n: buf[i:e]+=sig[:e-i]
beat=0.5
kick=np.zeros(n);hat=np.zeros(n);clap=np.zeros(n);bass=np.zeros(n);pad=np.zeros(n)
L=int(.35*SR);x=np.arange(L)/SR
k=np.sin(2*np.pi*(45*x+ (110/18)*(1-np.exp(-x*18))))*np.exp(-x*7)
hL=int(.06*SR);h=rng.standard_normal(hL);h=np.diff(np.concatenate([[0],h]))*np.exp(-np.arange(hL)/SR*60)
cL=int(.2*SR);cl=rng.standard_normal(cL)*np.exp(-np.arange(cL)/SR*18)
notes=[55,55,65.4,49]  # A, A, C, G bass roots
chords=[[220,261.6,329.6],[220,261.6,329.6],[261.6,329.6,392],[196,246.9,293.7]]
for i in range(int(D/beat)):
    s=i*beat; add(kick,s,k*0.9)
    add(hat,s+beat/2,h*0.25)
    if i%2==1: add(clap,s,cl*0.25)
    bar=(i//4)%4; f=notes[bar]
    bl=int(beat/2*SR); xb=np.arange(bl)/SR
    for o in (beat/2,):
        sig=np.sign(np.sin(2*np.pi*f*xb))*0.12*np.exp(-xb*6)
        add(bass,s+o,sig)
    if i%4==0:
        pl=int(2*SR); xp=np.arange(pl)/SR
        sig=sum(np.sin(2*np.pi*fr*xp)+0.3*np.sin(2*np.pi*fr*2*xp) for fr in chords[bar])*0.05*np.minimum(1,xp/0.05)*np.exp(-xp*1.2)
        add(pad,s,sig)
    # arp stabs
    fr=chords[bar][i%3]*2; al=int(.18*SR); xa=np.arange(al)/SR
    add(pad,s+beat*0.75,np.sin(2*np.pi*fr*xa)*0.05*np.exp(-xa*14))
music=kick+hat+clap+bass+pad
def lowpass(x,w):
    k=np.ones(w)/w; return np.convolve(np.convolve(x,k,'same'),k,'same')
muff=lowpass(music,60)*1.4
# mix: outside muffled -> open door full -> whoosh -> full
g_out=np.interp(t,[0,3,7.6,8.7],[0.15,0.3,0.6,0])
g_full=np.interp(t,[7.6,8.7,9.2,9.9,10.0,26.2,27],[0,0.6,0.6,0.25,1,1,0])
mix=muff*g_out+music*g_full
# ambience: crickets/wind outside
wind=lowpass(rng.standard_normal(n),200)*0.6*np.interp(t,[0,9,10],[1,1,0])
mix+=wind
# sparkle chime for sign drop
for j,fr in enumerate([1318,1568,1976,2637]):
    cl2=int(.8*SR);xc=np.arange(cl2)/SR;add(mix,0.3+j*0.08,np.sin(2*np.pi*fr*xc)*0.12*np.exp(-xc*5))
# sign bounce boing
bl2=int(.25*SR);xb=np.arange(bl2)/SR;add(mix,0.55,np.sin(2*np.pi*(180*xb+400*xb*xb))*0.15*np.exp(-xb*10))
# door creak
cl3=int(.9*SR);xc=np.arange(cl3)/SR;fm=300+120*np.sin(2*np.pi*3*xc)+60*xc
add(mix,7.6,np.sign(np.sin(2*np.pi*np.cumsum(fm)/SR))*0.05*np.sin(np.pi*xc/0.9)*(0.5+0.5*np.sin(2*np.pi*35*xc)))
# whoosh into club
wl=int(1.2*SR);xw=np.arange(wl)/SR;wn=rng.standard_normal(wl)
add(mix,8.9,lowpass(wn,8)*np.sin(np.pi*xw/1.2)**2*0.5)
# cheer "yay" chime at entry
for j,fr in enumerate([523,659,784,1046]):
    cl2=int(.6*SR);xc=np.arange(cl2)/SR;add(mix,10+j*0.06,np.sin(2*np.pi*fr*xc)*0.1*np.exp(-xc*4))
mix/=np.max(np.abs(mix))*1.05
# ---- intro 5s: music box ----
I=5; ni=SR*I; intro=np.zeros(ni)
def addi(st,sig):
    i=int(st*SR);e=min(ni,i+len(sig));intro[i:e]+=sig[:e-i]
mel=[(0.2,784),(0.6,988),(1.0,1175),(1.4,1568),(1.8,1319),(2.2,1175),(2.6,988),(3.0,1175),(3.4,1319),(3.85,1568),(3.85,1976),(3.85,2349)]
for s0,f in mel:
    L=int(1.6*SR);x=np.arange(L)/SR
    addi(s0,(np.sin(2*np.pi*f*x)+.35*np.sin(2*np.pi*2*f*x)+.1*np.sin(2*np.pi*3*f*x))*0.12*np.exp(-x*3))
L=ni;x=np.arange(L)/SR
for f in (196,246.9,293.7):
    intro+=np.sin(2*np.pi*f*x)*0.035*np.minimum(1,x/1.0)*np.clip((4.9-x)/0.6,0,1)
scr=rng.standard_normal(int(2.3*SR));scr=lowpass(np.diff(np.concatenate([[0],scr])),3)*0.05*(0.5+0.5*np.abs(np.sin(np.arange(len(scr))/SR*2*np.pi*4.5)))
addi(1.4,scr)
mix=np.concatenate([intro/np.max(np.abs(intro))*0.8*np.max(np.abs(mix)),mix])
st=np.stack([mix,mix],1)
with wave.open('audio3d.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes())
