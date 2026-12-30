import sys,time; sys.path.insert(0,'tools')
print=__import__('functools').partial(print,flush=True)
from states import *
S=States(); L=open('combo/list.txt').read().split()
for st in L[30:47]: print(st,[(p,' '.join(q)) for p,q in S.parts(st)],'ушло',len(S.gone(st)))
t=time.time(); G=Geo(S,sub=.3); print('граней',G.N,round(time.time()-t,1)); u=G.T['uv'].astype(np.float64)/65535*4096; A=np.abs((u[:,1,0]-u[:,0,0])*(u[:,2,1]-u[:,0,1])-(u[:,1,1]-u[:,0,1])*(u[:,2,0]-u[:,0,0]))/2
print('все тексели, млн',A[~G.at2&(G.cls<3)].sum()/1e6)
for st in L:
    _,tg,_=G.plan(st); print(st,{a:round(A[k].sum()/1e6/(1 if a==1 else 4),2) for a,k in tg.items()},end='; ')
