import sys
from show import pagetext,find
b,a,z=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); kws=sys.argv[4].split('|')
for p in range(a,z+1):
    t=pagetext(b,p)
    for kw in kws:
        r=find(t,kw)
        if r: print(f'--- {b}/{p} [{kw}]', t[max(0,r[0]-300):r[1]+400].replace('\n',' / ')); break
