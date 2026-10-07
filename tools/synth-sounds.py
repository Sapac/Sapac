"""Synthèse procédurale des sons par défaut de LeSapac Social Rotator (créations originales, aucun échantillon tiers).

Génère clic.mp3, clavier.mp3 et cloche.mp3 (numpy + ffmpeg/libmp3lame).
Usage : python3 tools/synth-sounds.py <dossier_de_sortie>
Ensuite, encoder les MP3 en Base64 dans JavaScript/data/default-sounds.js et copier les fichiers dans Sons/Par-defaut/.
"""
import numpy as np, wave, subprocess, os, sys
SR=44100
rng=np.random.default_rng(20260507)
def t_(n): return np.arange(int(n*SR))/SR
def expd(t,tau): return np.exp(-t/tau)
def noise(n): return rng.standard_normal(int(n*SR))
def fft_filter(x,lo=None,hi=None,order=4):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.ones_like(f)
    if lo: g*=1/np.sqrt(1+(lo/np.maximum(f,1e-9))**(2*order))
    if hi: g*=1/np.sqrt(1+(f/hi)**(2*order))
    return np.fft.irfft(X*g,len(x))
def place(dst,src,at,gain=1.0):
    i=int(at*SR); n=min(len(src),len(dst)-i)
    if n>0: dst[i:i+n]+=src[:n]*gain
def sine(f,t,ph=0): return np.sin(2*np.pi*f*t+ph)
def chirp(f0,f1,t,tau):  # glissando exponentiel
    f=f1+(f0-f1)*np.exp(-t/tau); ph=2*np.pi*np.cumsum(f)/SR; return np.sin(ph)
def reverb(x,taps=((0.0113,.22),(0.0191,.16),(0.0297,.11),(0.0413,.07)),lp=6000):
    y=x.copy()
    for d,g in taps:
        s=int(d*SR); y[s:]+=g*fft_filter(x,hi=lp)[:len(x)-s]
    return y
def fade(x,a=0.0006,b=0.01):
    x=x.copy(); na=int(a*SR); nb=int(b*SR)
    if na: x[:na]*=np.linspace(0,1,na)
    if nb: x[-nb:]*=np.linspace(1,0,nb)
    return x
def norm(x,peak_db):
    return x/np.max(np.abs(x))*10**(peak_db/20)

# ---------- clic de souris : appui sec + relâchement plus doux
def mouse_press(scale=1.0,pitch=1.0):
    n=0.08; t=t_(n); x=np.zeros_like(t)
    x+=0.85*fft_filter(noise(n),lo=2800,hi=9000)*expd(t,0.0011)
    x+=0.38*sine(3300*pitch,t)*expd(t,0.0021)+0.22*sine(5200*pitch,t)*expd(t,0.0015)
    x+=0.55*chirp(520*pitch,330*pitch,t,0.006)*expd(t,0.011)    # coque en plastique
    x+=0.45*sine(210*pitch,t)*expd(t,0.018)                       # corps
    return x*scale
def click():
    out=np.zeros(int(0.17*SR))
    place(out,mouse_press(1.0,1.0),0.0)
    place(out,mouse_press(0.5,1.12)*0.9,0.075)                    # relâchement
    return out

# ---------- touche de clavier mécanique (switch tactile, « clack » franc)
def key_down():
    n=0.13; t=t_(n); x=np.zeros_like(t)
    x+=0.75*fft_filter(noise(n),lo=1100,hi=5200)*expd(t,0.0055)   # choc de la touche en fin de course
    x+=0.45*sine(3900,t)*expd(t,0.0016)                            # lame du switch
    x+=0.14*sine(5600,t,1.1)*np.where(t>0.017,expd(t-0.017,0.004),0)  # ressort
    x+=0.50*sine(640,t)*expd(t,0.016)+0.34*sine(960,t,.6)*expd(t,0.011)+0.2*sine(1490,t,1.3)*expd(t,0.008)  # capuchon
    x+=0.65*chirp(190,125,t,0.01)*expd(t,0.016)                    # fond du boîtier
    return x
def key_up():
    n=0.05; t=t_(n); x=np.zeros_like(t)
    x+=0.5*fft_filter(noise(n),lo=1800,hi=6500)*expd(t,0.0028)
    x+=0.3*sine(3600,t)*expd(t,0.0014)+0.22*sine(820,t)*expd(t,0.009)
    return x
def keyboard():
    out=np.zeros(int(0.17*SR))
    place(out,key_down(),0.0)
    place(out,key_up(),0.088,0.42)
    return out

# ---------- cloche métallique (partiels inharmoniques + battements + léger réverbérant)
def bell():
    n=1.9; t=t_(n); x=np.zeros_like(t)
    f0=1568.0   # sol 6
    partials=[(1.00,1.00,0.62),(2.00,0.50,0.42),(2.76,0.38,0.34),(4.07,0.24,0.20),(5.43,0.16,0.13),(6.80,0.09,0.09),(8.93,0.05,0.06)]
    for r,a,tau in partials:
        x+=a*sine(f0*r,t)*expd(t,tau)
        x+=0.5*a*sine(f0*r*1.0035,t,.7)*expd(t,tau*0.9)            # battement léger
    x+=0.55*fft_filter(noise(n),lo=3200,hi=11000)*expd(t,0.0016)   # attaque du battant
    x+=0.35*sine(f0*0.5,t)*expd(t,0.05)                            # coup sourd du battant
    x=reverb(x)
    return fade(x,0.0004,0.12)

def write(name,x,peak):
    x=norm(x,peak); path=f'/tmp/sonsynth_{name}.wav'
    with wave.open(path,'wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
    return path
out=sys.argv[1]
os.makedirs(out,exist_ok=True)
for name,fn,peak in [('clic',click,-2.0),('clavier',keyboard,-3.0),('cloche',bell,-4.5)]:
    x=fn(); x=fade(x,0.0003,0.008) if name!='cloche' else x
    wav=write(name,x,peak)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',wav,'-codec:a','libmp3lame','-b:a','128k','-ar','44100','-ac','1','-id3v2_version','0','-write_xing','1',f'{out}/{name}.mp3'],check=True)
    print(name,len(x)/SR,'s',os.path.getsize(f'{out}/{name}.mp3'),'bytes')
