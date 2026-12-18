import sys
import numpy as np, subprocess as sp,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","public","audio"))
sr=48000
rng=np.random.default_rng(48)
def add(at,a,pan=0):
 i=int(sr*at)
 if i>=len(y):return
 j=min(len(y),i+len(a))
 y[i:j]+=a[:j-i,None]*np.sqrt([1-pan,1+pan])
def tone(at,midi,amp,length,decay,pan=0,attack=.006,bright=.22):
 t=np.arange(int(length*sr))/sr
 w=2*np.pi*440*2**((midi-69)/12)*t
 wave=np.sin(w)+bright*np.sin(2*w)+bright*.5*np.sin(3.005*w)*np.exp(-t*5)
 env=(1-np.exp(-t/attack))*np.exp(-t/decay)*np.minimum(1,(length-t)*20)
 add(at,amp*wave*env,pan)
def noise(at,vol,d,pan):
 t=np.arange(int(sr*.25))/sr
 a=rng.standard_normal(len(t)+1)
 add(at,np.diff(a)*np.exp(-t/d)*vol,pan)
for name,key,chords,motif in [
 ('E',50,[0,5,9,7],[11,7,14,16,7,14]),
 ('F',48,[9,5,0,7],[7,9,12,14,9,4]),
 ('P',53,[0,4,5,7],[9,14,11,7,4,7]),
 ('T',51,[5,7,9,0],[12,16,14,7,9,12]),
 ('W',55,[0,9,5,7],[7,12,14,9,7,4]),
 ('SagipAni',53,[0,5,4,7],[4,7,12,9,7,14]),
 ('Blue',48,[9,7,5,0],[14,9,7,4,11,12]),
 ('Buoy',50,[4,5,9,7],[7,4,11,9,12,7]),
 ('Books',51,[5,0,4,9],[12,9,4,7,14,11]),
 ('TRL',49,[9,4,5,0],[11,7,14,7,16,9]),
 ('Jobs',55,[0,7,9,5],[14,16,12,7,4,9])]:
 if sys.argv[1:] == ['TRL'] and name != 'TRL': continue
 if sys.argv[1:] == ['series'] and len(name)==1: continue
 if len(name)>1: rng = np.random.default_rng(sum(map(ord,name)))
 if name == 'W': rng = np.random.default_rng(91)
 if sys.argv[1:] == ['PondWise'] and name != 'W': continue
 y=np.zeros((30*sr,2))
 for bar in range(14):
  at=bar*2
  root=chords[bar%4] if bar<13 else 0
  notes={0:[0,4,7,14],4:[-1,4,7,11],5:[0,5,9,16],7:[2,7,11,14],9:[0,4,9,16]}[root]
  for j,note in enumerate(notes):
   for side in (-1,1):
    tone(at,key+note+side*.045,.066,3.6,1.5,.7*side,.17,.11)
  for beat in ([0,.75,1.5] if bar not in [0,8,13] else [0]):
   tone(at+beat,key+root-12,.36,1.6 if bar==13 else .55,.38,bright=.38)
  if bar==13:
   for j,note in enumerate(notes):tone(at+.074*j,key+note+12,.118,3.5,.82,j*.35-.6)
   break
  for j,b in enumerate([0,.25,.75,1,1.375,1.75] if name in ('SagipAni','Books') else [0,.375,.75,1.25,1.5,1.75]):
   if (bar in [0,1,8,9] and j%2) or (bar%2 and j>3):continue
   m=motif[(j+bar//2)%6]
   if j==0:m=notes[2]
   for k,a in enumerate([.155,.045,.017]):
    tone(at+b+k*.375,key+12+m,a,1,.21,[-.15,.66,-.72][k],bright=.14)
  if bar in [0,8] or (name in ('Books','Blue') and bar in (1,2,9)): continue
  for b in ([0,1,1.75] if bar%2==0 else [0,.75,1.25]):
   t=np.arange(14400)/sr
   add(at+b,.65*np.sin(2*np.pi*(52*t+2.7*(1-np.exp(-42*t))))*np.exp(-t*14))
  for b in (.5,1.5):
   noise(at+b,.055,.046,0)
   tone(at+b,55,.165,.14,.04)
  for j in range(8):
   noise(at+j*.25,.023 if j%2 else .008,.028 if j%2 else .012,(-1)**j*.46)
 y[-sr:]*=np.linspace(1,0,sr)[:,None]
 sp.run('ffmpeg -v error -y -f f32le -ar 48000 -ac 2 -i - -af loudnorm=I=-16.5:TP=-2:LRA=8 -ar 48000 -c:a aac -b:a 256k'.split()+['score-'+name+'.m4a'],input=np.tanh(y).astype('f').tobytes(),check=True)
