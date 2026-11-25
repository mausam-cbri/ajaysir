import json,struct,math
def dp(pts,tol):
    if len(pts)>3 and pts[0]==pts[-1]:
        x0,y0=pts[0]; k=max(range(len(pts)),key=lambda i:(pts[i][0]-x0)**2+(pts[i][1]-y0)**2)
        return _dp(pts[:k+1],tol)[:-1]+_dp(pts[k:],tol)
    return _dp(pts,tol)
def _dp(pts,tol):
    if len(pts)<3: return pts
    keep=[False]*len(pts); keep[0]=keep[-1]=True; st=[(0,len(pts)-1)]
    while st:
        a,b=st.pop(); ax,ay=pts[a]; bx,by=pts[b]; dx,dy=bx-ax,by-ay; L=math.hypot(dx,dy) or 1e-12
        md,mi=0,-1
        for i in range(a+1,b):
            px,py=pts[i]; d=abs(dy*(px-ax)-dx*(py-ay))/L
            if d>md: md,mi=d,i
        if md>tol: keep[mi]=True; st+=[(a,mi),(mi,b)]
    return [p for p,k in zip(pts,keep) if k]
def area(r): return abs(sum(r[i][0]*r[i-1][1]-r[i-1][0]*r[i][1] for i in range(len(r))))/2
def read_shp(base):
    b=open(base+'.shp','rb').read(); pos=100; shapes=[]
    while pos<len(b):
        n,clen=struct.unpack('>2i',b[pos:pos+8]); rec=b[pos+8:pos+8+clen*2]; pos+=8+clen*2
        st=struct.unpack('<i',rec[:4])[0]
        if st!=5: shapes.append([]); continue
        nparts,npts=struct.unpack('<2i',rec[36:44]); parts=list(struct.unpack('<%di'%nparts,rec[44:44+4*nparts]))
        off=44+4*nparts; P=[struct.unpack('<2d',rec[off+16*i:off+16*i+16]) for i in range(npts)]
        parts.append(npts); shapes.append([P[parts[i]:parts[i+1]] for i in range(nparts)])
    d=open(base+'.dbf','rb').read(); nrec,hlen,rlen=struct.unpack('<xxxxIHH',d[:12])
    fields=[];p=32
    while d[p]!=0x0D:
        fields.append((d[p:p+11].split(b'\0')[0].decode(),d[p+16])); p+=32
    recs=[]
    for i in range(nrec):
        r=d[hlen+i*rlen+1:hlen+(i+1)*rlen]; o=0; rec={}
        for nm,ln in fields: rec[nm]=r[o:o+ln].decode('latin1').strip(); o+=ln
        recs.append(rec)
    return shapes,recs
