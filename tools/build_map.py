# Rebuilds data/mapdata.js after you edit data/projects.js (only needed when new places are added).
# Run from the site folder:  python3 tools/build_map.py
# Needs two free boundary datasets downloaded next to this script:
#   boundaries/india-composite.geojson and boundaries/States/Admin2.*   (https://github.com/datameet/maps)
#   boundaries/ne_10m_admin_0_countries_ind.geojson                        (https://github.com/nvkelso/natural-earth-vector)
# New place names go in the gazetteer list G below (key, label, latitude, longitude, search pattern).
import json,re,math,sys,os
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from geo import *
SITE=os.path.join(HERE,'..')+'/'
BD=os.path.join(HERE,'boundaries')
LON0,LAT1,K=66.3,37.6,20; C=math.cos(math.radians(23))
def P(lon,lat): return ((lon-LON0)*K*C,(LAT1-lat)*K)
W,H=round((98.6-LON0)*K*C),round((LAT1-5.8)*K)
def path(rings,tol,minA=0.0):
    out=[]
    for r in rings:
        if len(r)<4 or area(r)<minA: continue
        s=dp(r,tol)
        if len(s)<4: continue
        pts=[P(x,y) for x,y in s]
        out.append('M'+'L'.join('%.1f %.1f'%p for p in pts)+'Z')
    return ''.join(out)
def gj_rings(geom):
    polys=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
    return [ [tuple(pt[:2]) for pt in ring] for poly in polys for ring in poly]
# India official composite
ind=json.load(open(os.path.join(BD,'india-composite.geojson')))
irings=[r for f in ind['features'] for r in gj_rings(f['geometry'])]
india=path(irings,0.02,0.004)
# states
shp,recs=read_shp(os.path.join(BD,'States','Admin2'))
states={}
for sh,rc in zip(shp,recs):
    nm=rc['ST_NM'].replace('&','and')
    states[nm]=path(sh,0.03,0.004)
# neighbours (Natural Earth, India point of view)
ne=json.load(open(os.path.join(BD,'ne_10m_admin_0_countries_ind.geojson')))
nb={}
for f in ne['features']:
    n=f['properties'].get('NAME') or f['properties'].get('ADMIN')
    if n in ('Nepal','Bhutan','Bangladesh','Sri Lanka','Pakistan','China','Myanmar','Afghanistan'):
        rings=[ [(max(55,min(105,x)),max(0,min(45,y))) for x,y in r] for r in gj_rings(f['geometry'])]
        nb[n]=path(rings,0.04,0.01)
# ---------------- gazetteer: pattern -> place ----------------
G=[ # key, label, lat, lon, regex (case-insensitive)
('nepal','Nepal (post-earthquake reconstruction)',27.70,85.32,r'\bnepal\b'),
('rakhine','Rakhine State, Myanmar',20.15,92.90,r'rakhine'),
('roorkee','CSIR-CBRI, Roorkee',29.87,77.89,r'roorkee'),
('leh','Leh, Ladakh',34.15,77.58,r'\bleh\b'),
('pilani','Pilani, Rajasthan',28.37,75.60,r'pilani'),
('jorhat','Jorhat, Assam',26.75,94.20,r'jorhat'),
('ujjain','Mahakaleshwar Temple, Ujjain',23.18,75.77,r'mahakaleshwar'),
('una','Una, Himachal Pradesh',31.47,76.27,r'\buna\b'),
('tapovan','Tapovan Vishnugad HPP, Chamoli',30.49,79.63,r'tapovan'),
('karnaprayag','Karnaprayag, Uttarakhand',30.26,79.22,r'karnaprayag'),
('joshimath','Joshimath, Uttarakhand',30.555,79.565,r'joshimath'),
('hazaribagh','Hazaribagh, Jharkhand',23.99,85.36,r'hazaribagh'),
('puri','Puri, Odisha',19.81,85.83,r'\bpuri\b'),
('panchkula','Mansa Devi, Panchkula',30.69,76.86,r'panchkula'),
('vadodara','Vadodara, Gujarat',22.31,73.18,r'vadodara'),
('delhi','New Delhi',28.61,77.21,r'new delhi|\bdelhi\b|rajghat|parliament|narela|rohini|dwarka|jailorwala|kashmere gate|naraina|badarpur|jawahar vypar|metro corridor'),
('thane','Kalwa Bridge, Thane',19.20,72.98,r'kalwa|thane'),
('shimla','Shimla, Himachal Pradesh',31.10,77.17,r'shimla'),
('kedarnath','Kedarnath, Uttarakhand',30.735,79.067,r'kedarnath'),
('goa','Goa',15.40,74.00,r'\bgoa\b|bambolim|zuari'),
('saharanpur','Saharanpur, Uttar Pradesh',29.96,77.55,r'saharanpur'),
('bathinda','Bathinda, Punjab',30.21,74.95,r'bhatinda|bathinda'),
('tanda','Tanda, Himachal Pradesh',32.10,76.29,r'\btanda\b'),
('nalagarh','Nalagarh, Himachal Pradesh',31.04,76.72,r'nalagarh'),
('mandi','Mandi, Himachal Pradesh',31.71,76.93,r'makeshift hospital at mandi'),
('ghaziabad','Ghaziabad, Uttar Pradesh',28.67,77.45,r'ghaziabad'),
('pune','Pune, Maharashtra',18.52,73.86,r'pune'),
('dehradun','Dehradun, Uttarakhand',30.32,78.03,r'dehradun|jolly grant|mdda'),
('kaniha','TSPS Kaniha, Odisha',21.10,85.07,r'kaniha|kania'),
('sonipat','Sonipat, Haryana',29.00,77.02,r'sonipat'),
('srinagar_uk','Srinagar (Garhwal), Uttarakhand',30.22,78.78,r'srinagar'),
('kota','Gadepan, Kota, Rajasthan',25.02,76.13,r'gadepan|kota\b'),
('bhubaneswar','Bhubaneswar, Odisha',20.30,85.82,r'orissa|orrisa|odisha|bhubaneshwar'),
('sikkim','Pakyong, Sikkim',27.23,88.59,r'pakyong|sikkim'),
('chittorgarh','Chittorgarh Fort, Rajasthan',24.89,74.62,r'chittorgarh'),
('konark','Konark Temple, Odisha',19.89,86.09,r'konark'),
('kalpakkam','IGCAR, Kalpakkam',12.52,80.16,r'kalpakkam'),
('surat','Surat, Gujarat',21.17,72.83,r'surat'),
('lucknow','Lucknow, Uttar Pradesh',26.85,80.95,r'sahara india at lucknow'),
('gujarat','Bhuj earthquake region, Gujarat',23.25,69.67,r'govt\. of gujarat'),
('ahmedabad','Ahmedabad, Gujarat',23.02,72.57,r'ahmedabad'),
('rajkot','Rajkot, Gujarat',22.30,70.80,r'rajkot'),
('gandhidham','Gandhidham & Kandla, Gujarat',23.07,70.13,r'gandhidham|kandla'),
('garhwal','Chamoli, Garhwal',30.40,79.32,r'earthquake affected areas of garhwal|gopeshwar'),
('meerut','Meerut, Uttar Pradesh',28.98,77.71,r'meerut'),
('rohtak','Rohtak, Haryana',28.90,76.60,r'rohtak'),
('aurangabad','Aurangabad, Maharashtra',19.88,75.34,r'aurangabad'),
('chennai','Chennai, Tamil Nadu',13.08,80.27,r'chennai'),
('rihand','NTPC Rihand, Uttar Pradesh',24.20,83.03,r'rihand'),
('mussoorie','Mussoorie, Uttarakhand',30.46,78.07,r'mussoori'),
('landhaura','Landhaura, Uttarakhand',29.81,77.93,r'landhora'),
('pantnagar','Pantnagar, Uttarakhand',29.02,79.49,r'pantnagar'),
('haridwar','BHEL Haridwar',29.95,78.16,r'hardwar|haridwar'),
('noida','Noida, Uttar Pradesh',28.57,77.32,r'noida'),
('haldwani','Haldwani, Uttarakhand',29.22,79.51,r'haldwani'),
('neelkanth','Neelkanth, Uttarakhand',30.08,78.34,r'neelkanth'),
('pauri','Pauri, Uttarakhand',30.15,78.78,r'pauri'),
('tirupati','Tirupati, Andhra Pradesh',13.63,79.42,r'tirupati'),
('mumbai','Mumbai, Maharashtra',19.08,72.88,r'mumbai'),
('duliajan','Duliajan, Assam',27.36,95.31,r'duliajan'),
('panipat','Panipat, Haryana',29.39,76.97,r'panipat'),
('nainital','Balia Nala, Nainital',29.38,79.46,r'nainital'),
('moradabad','Moradabad, Uttar Pradesh',28.83,78.78,r'moradabad'),
('behat','Behat, Uttar Pradesh',30.17,77.61,r'behat'),
('chandigarh','Capitol Complex, Chandigarh',30.76,76.80,r'chandigarh'),
]
# state highlights for state-level projects
ST=[('Uttarakhand',r'uttarakhand|uttaranchal|uttara hand|garhwal'),('Himachal Pradesh',r'himachal|\bhp\b'),('Odisha',r'orissa|orrisa|odisha'),
    ('Uttar Pradesh',r'state of up|uttar pradesh'),('Assam',r'assam'),('Bihar',r'bihar'),('Gujarat',r'gujarat'),('Sikkim',r'sikkim')]
def cat(t):
    t=t.lower()
    if 'covid' in t: return 'covid'
    if re.search(r'heritage|temple|fort|restoration|konark|rajghat|kedarnath|preserv',t): return 'heritage'
    if re.search(r'earthquake|seismic|subsidence|risk|landslide|disaster|liquefaction|blasting',t): return 'disaster'
    if re.search(r'climate resilient|housing|rural|prefab|precast|volumetric|township|dwelling|shelter|3d|confined masonry',t): return 'housing'
    if re.search(r'health|vibration|condition|distress|rehabilit|retrofit|fire|crack|damage|residual|monitor|integrity',t): return 'shm'
    return 'design'
s=open(SITE+'data/projects.js').read(); prj=json.loads(s[s.index('=')+1:].strip().rstrip(';'))
places={g[0]:{'id':g[0],'name':g[1],'x':round(P(g[3],g[2])[0],1),'y':round(P(g[3],g[2])[1],1),'items':[]} for g in G}
stateHits={}; unmapped=0; seen=set()
for key,arr in prj.items():
    for idx,e in enumerate(arr):
        t=e['text']; hit=False
        sig=re.sub(r'\W+','',t.lower())[:90]
        for g in G:
            if re.search(g[4],t,re.I):
                if g[0]=='roorkee' and re.search(r'coordinated by|cbri, roorkee',t,re.I) and len([1 for h in G if re.search(h[4],t,re.I)])>1: continue
                if g[0]=='bhubaneswar' and re.search(r'konark|puri|kaniha',t,re.I): continue
                if g[0]=='delhi' and re.search(r'(sponsor[^)]*new delhi)|(cpwd, new delhi)|ndma|csir, new delhi',t,re.I) and not re.search(r'rajghat|parliament|narela|rohini|dwarka|jailorwala|kashmere|naraina|badarpur|jawahar|metro|in delhi|isi\)|statistical|mcd',t,re.I): continue
                if g[0]=='srinagar_uk' and 'kashmir' in t.lower(): continue
                if sig+g[0] in seen: hit=True; continue
                seen.add(sig+g[0])
                places[g[0]]['items'].append({'k':key,'i':idx,'c':cat(t)}); hit=True
        for nm,rx in ST:
            if re.search(rx,t,re.I): stateHits[nm]=stateHits.get(nm,0)+1
        if not hit: unmapped+=1
# lab-based CSIR research with no field location -> Roorkee hub
for key,arr in prj.items():
    for idx,e in enumerate(arr):
        t=e['text']
        if not any(re.search(g[4],t,re.I) for g in G) and re.search(r'\bCSIR\b|CBRI',t):
            places['roorkee']['items'].append({'k':key,'i':idx,'c':cat(t),'lab':1})
places['nepal']['note']='218 reconstruction projects for MEA: 133 health facilities, 84 schools and a library (₹83 crore).'
pl=[p for p in places.values() if p['items']]
for p in pl:
    cs={}
    for it in p['items']: cs[it['c']]=cs.get(it['c'],0)+1
    p['cat']=max(cs,key=cs.get)
for nm in list(stateHits):
    if nm not in states: print('missing state',nm)
def pip(x,y,r):
    c=False;j=len(r)-1
    for i in range(len(r)):
        xi,yi=r[i];xj,yj=r[j]
        if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi+1e-15)+xi: c=not c
        j=i
    return c
bb=[]
for sh,rc in zip(shp,recs):
    nm=rc['ST_NM'].replace('&','and')
    for r in sh:
        xs=[p[0] for p in r];ys=[p[1] for p in r];bb.append((nm,min(xs),max(xs),min(ys),max(ys),r))
gl={g[0]:(g[3],g[2]) for g in G}
for p in pl:
    lon,lat=gl[p['id']]
    for nm,a,b,c,d,r in bb:
        if a<=lon<=b and c<=lat<=d and pip(lon,lat,r):
            p['state']=nm; stateHits[nm]=stateHits.get(nm,0)+len(p['items']); break
    p['lon'],p['lat']=lon,lat
# Guntur: from Impact at a Glance (not in project list)
gx,gy=P(80.45,16.31)
pl.append({'id':'guntur','name':'Guntur, Andhra Pradesh','x':round(gx,1),'y':round(gy,1),'items':[],'note':'177 3D-printed rural homes proposed under PMAY-G (Impact at a Glance)','cat':'housing','state':'Andhra Pradesh'})
gx,gy=P(84.5,20.5)
out={'w':W,'h':H,'india':india,'states':{k:v for k,v in states.items()},'neighbours':nb,
     'stateHits':stateHits,'places':sorted(pl,key=lambda p:-len(p['items'])),
     'labels':[{'t':'NEPAL','x':round(P(83.9,28.35)[0]),'y':round(P(83.9,28.35)[1])},{'t':'MYANMAR','x':round(P(95.6,21.7)[0]),'y':round(P(95.6,21.7)[1])}]}
js='/* MAP DATA - generated from data/projects.js by tools/build_map.py.\n   India boundary: official composite boundary (DataMeet, Survey of India based). States: DataMeet Admin2.\n   Neighbouring countries: Natural Earth (India point of view).\n   To add a place by hand: append to "places" with x,y from the projection in tools/build_map.py. */\nwindow.MAPDATA='+json.dumps(out,separators=(',',':'))+';\n'
open(SITE+'data/mapdata.js','w').write(js)
print('size',len(js)//1024,'KB','places',len(pl),'items',sum(len(p['items']) for p in pl),'unmapped',unmapped)
print(stateHits)
for p in pl[:12]: print(p['id'],len(p['items']),p['cat'])
