import glob,re,os,sys
from PIL import Image,ImageDraw,ImageFont
files=sorted(glob.glob('/tmp/claude-tool-results/*/mcp-Google_Drive-blob-*.jpg'),key=lambda f:int(re.search(r'blob-(\d+)',f).group(1)))
names="portrait jake agency amplify-events alexidom lee-mariano joel-bauer amplify-programs transformative renova dealconnect next-level michalowicz braid steady-sales paul-mccann tish shelaunch closer wellness vernon-bond darius tra brooke susanne glow wedding flowchart klaviyo-list birthday peach upsell systeme fitness ashante before-first late-notices mh-list lead-scoring state-a collection zap-doc zap-email".split()
assert len(files)==len(names),(len(files),len(names))
src=dict(zip(names,files))
os.makedirs('public/portfolio',exist_ok=True)
F=ImageFont.truetype(glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True)[0],1) if False else None
font=sorted(glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True))[0]
def mark(im):
    im=im.convert('RGBA'); W,H=im.size; size=max(16,W//14)
    f=ImageFont.truetype(font,size)
    tw=int(f.getlength('TAN MEDIA'))
    tile=Image.new('RGBA',(tw+20,size+16),(0,0,0,0)); d=ImageDraw.Draw(tile)
    d.text((10,6),'TAN MEDIA',font=f,fill=(25,84,209,62),stroke_width=max(1,size//18),stroke_fill=(255,255,255,62))
    tile=tile.rotate(28,expand=True,resample=Image.BICUBIC)
    layer=Image.new('RGBA',im.size,(0,0,0,0))
    step=int(tile.height*1.9)
    for n,y in enumerate(range(step//4,H,step)):
        for x in range(-tile.width//3 if n%2 else tile.width//6, W, int(tile.width*1.5)):
            layer.alpha_composite(tile,(max(x,0),y))
    out=Image.alpha_composite(im,layer); d=ImageDraw.Draw(out)
    s=max(12,W//36); g=ImageFont.truetype(font,s); w=int(g.getlength('© TAN MEDIA'))
    d.rectangle([W-w-s,H-int(s*1.9),W,H],fill=(25,84,209,235)); d.text((W-w-s//2,H-int(s*1.6)),'© TAN MEDIA',font=g,fill='white')
    return out.convert('RGB')
def crop(k,im):
    W,H=im.size
    if k in('tish','dealconnect'): return im.crop((0,int(H*.07),W,H))     # browser bar
    if k=='systeme': return im.crop((0,66,W,H))                            # account name
    if k=='klaviyo-list': return im.crop((0,0,int(W*.60),H))              # zero-conversion columns
    if k=='mh-list': return im.crop((0,80,int(W*.96),H))
    if k=='glow': return im.crop((0,0,W,int(H*.45)))                       # members' photos
    if k=='flowchart': return im.crop((int(W*.37),0,W,H))                  # code pane
    return im
skip={'jake','agency','closer','wellness','michalowicz','braid','fitness','upsell','portrait'}
for k,f in src.items():
    if k in skip: continue
    im=crop(k,Image.open(f).convert('RGB'))
    if im.width>900: im=im.resize((900,round(im.height*900/im.width)),Image.LANCZOS)
    elif im.width<420: im=im.resize((420,round(im.height*420/im.width)),Image.LANCZOS)
    mark(im).save(f'public/portfolio/{k}.webp',quality=78,method=6)
p=Image.open(src['portrait']).convert('RGB'); p.save('public/brand/toheeb-desk.webp',quality=82)
