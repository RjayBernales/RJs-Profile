"""Film the original flattened realm GLBs with a local EGL context."""
import io, json, struct, sys, subprocess
from pathlib import Path
import moderngl as gl
import numpy as np
from PIL import Image

ASSETS = Path.home()/'Documents/zero-continent-rpg/assets/models'
OUT = Path(__file__).resolve().parents[1]/'public/zero'
# Seconds, district, starting eye, ending eye, starting focus, ending focus
shots = [
 (4,'heaven',(-23,31,38),(2,17,25),(0,4,-10),(0,6,-10)),
 (4,'heaven',(8,3,20),(-3,2,14),(0,6,-12),(0,6.5,-12)),
 (3,'heaven',(-9,5,32),(0,4,41),(0,5,47),(0,4,47)),
 (4,'elf',(-12,8,19),(6,4,10),(0,7,-13),(0,5,-14)),
 (4,'dwarf',(12,4,18),(-5,6,10),(0,6,-17),(0,5,-17)),
 (4,'human',(-22,19,19),(3,11,9),(0,5,-17),(0,5,-20)),
 (4,'heaven',(19,4,-15),(29,3,-21),(26,5,-36),(26,4,-36)),
 (3,'heaven',(1,17,26),(18,33,45),(0,5,-10),(0,4,-11)),
]
def unit(x):
    return x/np.linalg.norm(x)
def view(eye,look):
    z=unit(np.subtract(eye,look))
    x=unit(np.cross([0,1,0],z))
    m=np.eye(4)
    m[:3,:3]=[x,np.cross(z,x),z]
    m[:3,3]=-m[:3,:3]@eye
    return m
def mat(x):
    return x.T.astype('f4').tobytes()

ctx=gl.create_standalone_context(backend='egl')
ctx.enable(gl.DEPTH_TEST)
depth=ctx.depth_texture((3072,3072))
depth.repeat_x=depth.repeat_y=False
shadow=ctx.framebuffer(depth_attachment=depth)
light=np.diag([1/84,1/84,-1/200,1])@view([-55,91,32],[0,0,0])
sun=ctx.program(vertex_shader="""#version 330
in vec3 p;uniform mat4 light;
void main(){gl_Position=light*vec4(p,1);}
""",fragment_shader="""#version 330
void main(){}
""")
sun['light'].write(mat(light))
shader=ctx.program(vertex_shader="""#version 330
in vec3 p,n;in vec2 uv;
uniform mat4 camera, light;
out vec3 world, normal, coord;out vec2 st;
void main(){world=p;normal=n;st=uv;coord=(light*vec4(p,1)).xyz*.5+.5;gl_Position=camera*vec4(p,1);}
""",fragment_shader="""#version 330
uniform sampler2D paint;uniform sampler2DShadow shade;
uniform vec3 color,eye,sky;uniform float metal,glow;
in vec3 normal,coord,world;in vec2 st;
out vec4 frag;
void main(){
 vec3 N=normalize(normal), L=normalize(vec3(-55,91,32)), V=normalize(eye-world);
 float diffuse=max(0.,dot(N,L));
 float vis=texture(shade,coord-vec3(0,0,.00019+.00045*(1.-diffuse)));
 vec3 base=texture(paint,st).rgb*color;
 float spec=pow(max(dot(normalize(L+V),N),0.),22.)*vis;
 vec3 amb=vec3(.46,.55,.69)+N.y*.105;
 vec3 rgb=base*(amb+vis*diffuse*vec3(.72,.58,.39));
 rgb+=vec3(1.,.87,.55)*(spec*(.07+.56*metal)+glow*.43);
 float d=length(world-eye);
 float haze=smoothstep(10.,125.,d)*.81;
 rgb=mix(rgb,sky,haze);
 frag=vec4(rgb,1);
}
""")
shader['light'].write(mat(light))
shader['shade']=1
shader['paint']=0

def load(name):
    with (ASSETS/('realm-'+name+'.glb')).open('rb') as f:
        f.seek(12)
        size=struct.unpack('<II',f.read(8))[0]
        doc=json.loads(f.read(size))
        f.read(8)
        data=f.read()
    def chunk(i):
        v=doc['bufferViews'][i]
        j=v.get('byteOffset',0)
        return data[j:j+v['byteLength']]
    def attr(i):
        a=doc['accessors'][i]
        return chunk(a['bufferView'])[a.get('byteOffset',0):]
    shadow.use()
    shadow.clear(depth=1)
    pieces=[]
    for mesh in doc['meshes']:
        q=mesh['primitives'][0]
        a=q['attributes']
        v,n,uv=[ctx.buffer(attr(a[k])) for k in ('POSITION','NORMAL','TEXCOORD_0')]
        idx=ctx.buffer(attr(q['indices']))
        size={5123:2,5125:4,5121:1}[doc['accessors'][q['indices']]['componentType']]
        ctx.vertex_array(sun,[(v,'3f','p')],idx,index_element_size=size).render()
        vao=ctx.vertex_array(shader,[(v,'3f','p'),(n,'3f','n'),(uv,'2f','uv')],idx,index_element_size=size)
        material=doc['materials'][q['material']]
        info=material['pbrMetallicRoughness']
        if 'baseColorTexture' in info:
            src=doc['textures'][info['baseColorTexture']['index']]['source']
            im=Image.open(io.BytesIO(chunk(doc['images'][src]['bufferView']))).convert('RGB')
            tex=ctx.texture(im.size,3,im.tobytes())
            tex.build_mipmaps()
        else:
            tex=ctx.texture((1,1),3,b'\xff'*3)
        pieces.append((vao,tex,tuple(info.get('baseColorFactor',[1]*3)[:3]),info.get('metallicFactor',0),float('emissiveFactor' in material)))
    return pieces

backdrop=ctx.program(vertex_shader="""#version 330
out vec2 pos;
void main(){pos=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(pos,.99999,1.);}
""",fragment_shader="""#version 330
in vec2 pos;uniform vec3 sky;out vec4 pixel;
void main(){
 float u=clamp(pos.y,0.,1.);
 vec3 c=mix(sky*1.19+vec3(.18,.13,.075),sky*.68,u);
 c+=.36*vec3(1.,.86,.6)*exp(-3.*length(pos-vec2(-.74,.63)));
 pixel=vec4(c,1.);}
""")
canvas=ctx.vertex_array(backdrop,[])
preview='--preview'  in sys.argv
w,h=(576,324) if preview else (1920,1080)
fb=ctx.simple_framebuffer((w,h))
perspective=np.array([[1.26,0,0,0],[0,2.24,0,0],[0,0,-1.002,-.2],[0,0,-1,0]])
for j,(seconds,realm,start,end,target,last) in enumerate(shots):
    if len(sys.argv)>1 and not preview and str(j) not in sys.argv:continue
    objects=load(realm)
    sky={'heaven':(.54,.73,.88),'dwarf':(.62,.43,.35),'elf':(.56,.78,.69),'human':(.50,.71,.86)}[realm]
    fb.use()
    depth.use(1)
    shader['sky']=sky
    if not preview:
        cmd='ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1920x1080 -r 30 -i - -vf vflip,format=yuv420p -c:v libx264 -threads 2 -preset veryfast -crf 15'.split()
        proc=subprocess.Popen(cmd+[str(OUT/f'realm-{j}.mp4')],stdin=subprocess.PIPE)
    frames=30*seconds
    for i in ([0,frames-1] if preview else range(frames)):
        t=i/(frames-1)
        mix=lambda a,b: np.add(a,t*np.subtract(b,a))
        eye=mix(start,end)
        fb.clear(*sky,depth=1)
        backdrop['sky']=sky
        canvas.render(vertices=3)
        shader['eye']=tuple(eye)
        shader['camera'].write(mat(perspective@view(eye,mix(target,last))))
        for vao,tex,col,metal,emission in objects:
            tex.use(0)
            shader['color']=col
            shader['metal']=metal
            shader['glow']=emission
            vao.render()
        raw=fb.read(components=3)
        if preview:
            Image.frombytes('RGB',(w,h),raw).transpose(Image.Transpose.FLIP_TOP_BOTTOM).save(f'/tmp/zerofilms/{j}-{int(t)}.jpg')
        else:
            proc.stdin.write(raw)
    if not preview:
        proc.stdin.close()
        assert proc.wait()==0
    print(j,realm,flush=True)
