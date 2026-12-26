import numpy as np,os
os.makedirs('img',exist_ok=True)
from PIL import Image,ImageFilter,ImageOps
P='../../public/images/';F='fl/'
def half(im,H,per,tint=None,keep=.45,wave=None):
    im=im.convert('RGBA');im=im.crop(im.getbbox());W=round(im.width*H/im.height)
    im=im.resize((W,H),Image.LANCZOS)
    a=np.asarray(im,float)/255;al=a[...,3];g=a[...,:3]@[.3,.59,.11]
    m=al>.5;lo,hi=np.percentile(g[m],[2,97]);g=np.clip((g-lo)/(hi-lo+1e-6),0,1)
    b=np.asarray(Image.fromarray((g*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.6)),float)/255
    g=np.clip(g+(g-b)*1.6,0,1);g=(g-.5)*1.15+.55
    y,x=np.mgrid[:H,:W];k=2*np.pi/per/np.sqrt(2)
    s=(np.cos((x+y)*k)+np.cos((x-y)*k))/4+.5
    d=np.clip((g-s)*3+.5,0,1);o=np.clip(d*(1-keep)+g*keep,0,1)
    dk=np.array([18,18,22]);lt=np.array(tint or [246,244,238])
    rgb=dk+(lt-dk)*o[...,None]
    pad=26;out=Image.new('L',(W+2*pad,H+2*pad));out.paste(Image.fromarray((al*255).astype('uint8')),(pad,pad))
    edge=out.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(3)).point(lambda v:255 if v>150 else max(0,(v-90)*4) )
    base=Image.new('RGBA',out.size,(250,249,244,0));base.putalpha(edge)
    top=Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype('uint8'),'RGBA')
    c=Image.new('RGBA',out.size);c.paste(top,(pad,pad));return Image.alpha_composite(base,c)
Y=[255,214,10];R=[255,96,80];S=[143,208,252];PK=[252,158,203];G=[80,210,165]
em=dict(pot=(None,520),soap=(PK,520),sheep=(None,460),ship2=(None,460),mic=(None,640),bread=(None,300),tea=(None,300),trophy=(Y,520),book=(None,380),ear=(Y,520),phone=(None,420),cloche=(Y,420),speaker=(None,300),bubbles=(S,300),island=(G,420))
for k,(t,h) in em.items(): half(Image.open(F+k+'.png'),h,6,t).save(f'img/{k}.png')
pp=dict(chi='hoc-vien-hoi-dap-lucy-tutor',goi='luyen-phat-am-tieng-anh',cup='hoc-vien-dat-muc-tieu-tieng-anh',ngoi='game-hoc-tieng-anh-rong-qilin')
import glob
for f in glob.glob(P+'photos/*.webp'):
    n=f.split('/')[-1][:-5]
    half(Image.open(f),820,6).save(f'img/p_{n}.png')
for n in ('round','relaxed','wide','teeth'):
    im=Image.open(P+f'mouths/{n}.webp').convert('RGBA');im=im.crop((40,0,300,190));half(im,430,7,[255,176,170],.6).save(f'img/m_{n}.png')
q=Image.open(P+'photos/game-hoc-tieng-anh-rong-qilin.webp').convert('RGBA');q.thumbnail((700,700));q.save('img/qilin.png')
# giấy: vân loang + thớ sợi
r=np.random.default_rng(7)
def n(sz,seed):
    x=np.random.default_rng(seed).normal(size=(1080//sz+2,1920//sz+2));x=(x-x.min())/(x.max()-x.min())
    return np.asarray(Image.fromarray((x*255).astype('uint8')).resize((1920,1080),Image.BICUBIC),float)/255-.5
t=n(22,1)*.3+n(9,2)*.5+n(4,3)*.4+n(2,4)*.25
t=np.where(t<-.06,t*1.7,t*.6)
a=np.clip(np.abs(t)*120,0,38);c=np.where(t>0,255,0)
Image.fromarray(np.dstack([c,c,c,a]).astype('uint8'),'RGBA').save('img/grain.png')
