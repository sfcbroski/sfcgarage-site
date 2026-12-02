import json,math,sys
W=json.load(open(sys.argv[1]));start=sys.argv[2]
ways=[w for w in W]; cur=[w for w in ways if w['n']==start][0]; ways.remove(cur)
seq=[(cur['n'],cur['r'],cur['g'])]; end=cur['g'][-1]
while ways:
    nxt=None
    for w in ways:
        if w['g'][0]==end: nxt=(w,w['g']);break
        if w['g'][-1]==end: nxt=(w,w['g'][::-1]);break
    if not nxt: print('BREAK at',end,[w['n'] for w in ways]);break
    w,g=nxt;ways.remove(w);seq.append((w['n'],w['r'],g));end=g[-1]
print([ (n,r) for n,r,_ in seq]); print('closed', end==seq[0][2][0])
# signed area for direction
pts=[p for _,_,g in seq for p in g[:-1]]
lat0=sum(p[0] for p in pts)/len(pts)
xy=[((p[1])*math.cos(math.radians(lat0))*111320,p[0]*110540) for p in pts]
A=sum(xy[i][0]*xy[(i+1)%len(xy)][1]-xy[(i+1)%len(xy)][0]*xy[i][1] for i in range(len(xy)))/2
L=sum(math.dist(xy[i],xy[(i+1)%len(xy)]) for i in range(len(xy)))
print('area sign',A,'(positive=CCW)','length m',L, L/1609.34,'mi')
json.dump(seq,open(sys.argv[3],'w'))
