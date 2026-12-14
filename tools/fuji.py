import math
def bez(p0,p1,p2,p3,t):
    u=1-t
    return tuple(u**3*p0[i]+3*u*u*t*p1[i]+3*u*t*t*p2[i]+t**3*p3[i] for i in (0,1))
L=[(84,80),(70,99),(42,140),(-14,162)]
R=[(116,80),(130,99),(158,140),(214,162)]
def x_at(curve,y):
    best=None
    for i in range(2001):
        p=bez(*curve,i/2000)
        if best is None or abs(p[1]-y)<abs(best[1]-y): best=p
    return best[0]
def f(v): return f'{v:.1f}'
def svg(s, sfx, label):
    summit='L90 78.6 L95 79.4 L100 78.4 L105 79.3 L110 78.7 L116 80'
    mtn=f'M-14 162 C42 140 70 99 84 80 {summit} C130 99 158 140 214 162 L214 200 L-14 200 Z'
    shade=f'M100 78.4 L105 79.3 L110 78.7 L116 80 C130 99 158 140 214 162 L214 200 L120 200 Q112 150 100 78.4 Z'
    # snow with ravine fingers
    import random
    rnd=random.Random(7)
    top=99
    xl=x_at(L,top); xr=x_at(R,top)
    n=17
    pts=[]
    for i in range(n+1):
        x=xl+(xr-xl)*i/n
        if i%2==1:
            mid=1-abs(i/n-0.5)*2
            y=top+8+mid*10+rnd.uniform(-3,5)
            pts.append((x-0.6,y-2)); pts.append((x,y)); pts.append((x+0.6,y-2))
        else:
            pts.append((x,top+rnd.uniform(-1.5,2)))
    snow=f'M84 80 {summit} C124 89 {f(x_at(R,96)-1)} 96 {f(xr)} {top} '
    for (x,y) in reversed(pts[1:-1]):
        snow+=f'L{f(x)} {f(y)} '
    snow+=f'L{f(xl)} {top} C{f(x_at(L,96)+1)} 96 76 89 84 80 Z'
    # trochoid waves
    def row(base,amp,wl,color,foam,sharp=0.85,phase=0.0):
        a=wl/(2*math.pi)
        def pt(t):
            b=min(a*sharp, amp*(0.75+0.35*math.sin(t*0.37+phase)))
            return (a*t-b*math.sin(t)-phase*7, base-b*math.cos(t))
        P=[];t=-math.pi*1.5
        while True:
            p=pt(t);P.append(p);t+=0.07
            if p[0]>214: break
        d='M-14 200 '+' '.join(f'L{f(x)} {f(y)}' for x,y in P)+' L214 200 Z'
        out=f'<path d="{d}" fill="{color}"/>'
        if foam:
            for j in range(-1,12):
                c=2*math.pi*j
                if pt(c)[0]<-10 or pt(c)[0]>214: continue
                up=[];lo=[]
                t=c-1.1
                while t<=c+0.25:
                    x,y=pt(t); w=foam*max(0,(t-(c-1.1))/1.35)
                    up.append((x,y)); lo.append((x+w*0.4,y+w)); t+=0.05
                # curl lip leaning forward
                x0,y0=pt(c)
                lip=f'Q{f(x0+foam*2.2)} {f(y0-foam*0.6)} {f(x0+foam*2.4)} {f(y0+foam*1.2)}'
                d='M'+' L'.join(f'{f(x)} {f(y)}' for x,y in up)+' '+lip+' L'+' L'.join(f'{f(x)} {f(y)}' for x,y in reversed(lo))+' Z'
                out+=f'<path d="{d}" fill="#FFFFFF"/>'
        return out
    torii=('<path d="M70 122 Q100 115 130 122 L128.5 128 Q100 122 71.5 128 Z" fill="#1E1B18"/>'
           '<rect x="75" y="128" width="50" height="4.5" fill="#BC002D"/><rect x="77" y="138" width="46" height="4" fill="#BC002D"/>'
           '<rect x="82" y="128" width="6" height="52" fill="#BC002D"/><rect x="112" y="128" width="6" height="52" fill="#BC002D"/>')
    aria=f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return (f'<svg width="{s}" height="{s}" viewBox="0 0 200 200" {aria}><defs><clipPath id="k{sfx}"><rect width="200" height="200" rx="45"/></clipPath></defs>'
      f'<g clip-path="url(#k{sfx})"><rect width="200" height="200" fill="#FFFFFF"/>'
      '<circle cx="100" cy="72" r="42" fill="#BC002D"/>'
      f'<path d="{mtn}" fill="#3E5F92"/><path d="{shade}" fill="#2F4C7C"/><path d="{snow}" fill="#F4F1EA" stroke="#FFFFFF" stroke-width="0.5"/>'
      + row(156,2.5,24,'#8FA9D1',0,0.5,0.3) + row(165,4,34,'#5577AD',0,0.6,1.1) + row(172,5,42,'#3E5F92',1.6,0.8,2.0) + '<g transform="translate(100 183) scale(0.82) translate(-100 -180)">' + torii + '</g>' + row(184,7,56,'#24406E',2.6,0.85,0.7) + row(196,5,44,'#172843',2,0.8,1.7)
      + '</g></svg>')
if __name__=='__main__':
    import sys
    open(sys.argv[1],'w').write('<body style="margin:0;background:#E8E4DC;display:flex;gap:20px;padding:20px;align-items:flex-end">'+svg(400,'a','x')+svg(120,'b','')+svg(60,'c','')+'</body>')
