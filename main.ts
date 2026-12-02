import f from'node:fs';
const{env,argv}=process,I=env.MAKEFUN_INPUT_DIR||argv[2]||'/input',O=env.MAKEFUN_OUTPUT_DIR||argv[3]||'/output';
const F=c=>({e:c}),E=v=>v?.e,fl=Math.floor,fi=x=>isFinite(x)?x:NU,[VA,DI,NU,RE,NA,NM,CI]='#VALUE! #DIV/0! #NUM! #REF! #N/A #NAME? #CIRC!'.split(' ').map(F);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=(v,m)=>typeof v=='number'?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):VA;
const T=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const Q=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:typeof v=='number'?!!v:{TRUE:1,FALSE:0}[v.toUpperCase()]??VA;
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const BL=(v,t)=>v==null?(t?t===1?'':false:0):v;
const C=(a,b)=>{
a=BL(a,rk(b));b=BL(b,rk(a));
const x=rk(a),y=rk(b);
if(x!==y)return x-y;
if(x===1)return(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b));
return(a>b)-(a<b);
};
const K=(v,l,t)=>{
let f=-1,k=-1;
for(const x of l){
k++;
if(x==null||E(x)||rk(x)!==rk(v))continue;
const o=C(x,v);
if(!t){if(!o)return k;}
else if(t>0?o<=0:o>=0)f=k;
else break;
}
return f;
};
const D=(y,m,d)=>fl(new Date(0).setUTCFullYear(y,m-1,d)/864e5);
const Y=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];};
const W=v=>E(v)?v:Math.trunc(v);
const AC=(a,l,h)=>{if(a.length<l||a.length>h)throw VA;};
const TE=v=>{if(E(v))throw v;return v;};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){
const ts=[...s.matchAll(TK)];
let i=0;
const d=[],op=v=>ts[i]?.[5]===v;
const bn=(nx,os)=>()=>{let a=nx();while(os.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a;};
const pr=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){
const q=t[3].replaceAll('$','').split(':'),A=q[0],B=q[1]||A,p=at(A),u=at(B),r=[Math.min(p[0],u[0]),Math.min(p[1],u[1]),Math.max(p[0],u[0]),Math.max(p[1],u[1])];
d.push(r);return['g',r,!q[1]];
}
if(t[4]){
const w=t[4].toUpperCase();
if(op('(')){
i++;
const a=[];
for(;!op(')');i+=op(',')?1:0)a.push(cm());
i++;
return['f',w,a];
}
return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w];
}
const e=cm();i++;return e;
};
const un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:pr();
const pc=()=>{let a=un();while(op('%'))i++,a=['p',a];return a;};
const cm=['^','*/','+-','&','=<> <= >='].reduce(bn,pc);
const a=cm();a.d=d;return a;
}
function S(tx){
const M=[],fs=[];
for(const L of tx.split('\n')){
if(!L)continue;
const[rf,s]=L.split('\t'),[c,r]=at(rf),x={c,r,f:rf};
if(s[0]==='=')x.a=P(s.slice(1)),fs.push(x);
else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
M[r*32+c]=x;
}
const ci=new Set();
const NB=(w,st)=>{for(const q of w.a.d)for(const y of fs)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])st.push(y);};
for(const f of fs){
const sn=new Set([f]),st=[];
NB(f,st);
for(const w of st){
if(w===f){ci.add(f);break;}
if(!sn.has(w))sn.add(w),NB(w,st);
}
}
const R=n=>n[0]==='g'?n[1]:null;
const g=(c,r)=>{
const x=M[r*32+c];
if(!x)return null;
if(!x.a)return x.v;
if(ci.has(x))return CI;
if(!x.k)x.v=V(x.a),x.k=1;
return x.v;
};
const G=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let e=a;e<=c;e++)o.push(g(e,r));return o;};
const U=a=>{
const o=[];
for(const n of a){
const q=R(n);
if(q)for(const v of G(q))if(v===+v)o.push(v);else TE(v);
else o.push(TE(N(V(n))));
}
return o;
};
const A2=(a,f)=>f(U(a));
const sm=x=>x.reduce((s,v)=>s+v,0);
const sd=(a,l)=>{
AC(a,1,2);
const t=TE(T(V(a[0])));
const n=a.length===2?TE(GI(a[1])):1;
if(n<0)return VA;
return l?t.slice(0,n):n?t.slice(-n):'';
};
const pt=(a,k)=>{
AC(a,1,1);
const n=fl(TE(N(V(a[0]))));
if(n<61||n>2958465)return NU;
return Y(n-25569)[k];
};
const GI=n=>W(N(V(n)));
const FN={
SUM:a=>A2(a,x=>fi(sm(x))),
AVERAGE:a=>A2(a,x=>x.length?fi(sm(x)/x.length):DI),
MIN:a=>A2(a,x=>x.length?Math.min(...x):0),
MAX:a=>A2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q)for(const v of G(q))n+=v===+v;else{const v=V(x);n+=v===+v||v==!!v||typeof v=='string'&&!E(N(v));}}return n;},
IF:a=>{AC(a,2,3);const c=TE(Q(V(a[0])));return c?V(a[1]):a.length===3?V(a[2]):false;},
VLOOKUP:a=>{
AC(a,3,4);
const v=TE(V(a[0]));
if(v==null)return NA;
const q=R(a[1]);if(!q)return VA;
const co=TE(GI(a[2]));
const ap=a.length===4?TE(Q(V(a[3]))):true;
if(co<1)return VA;
if(co>q[2]-q[0]+1)return RE;
const k=K(v,G([q[0],q[1],q[0],q[3]]),ap?1:0);
return k<0?NA:g(q[0]+co-1,q[1]+k);
},
INDEX:a=>{
AC(a,2,3);
const q=R(a[0]);if(!q)return VA;
let rw=TE(GI(a[1]));
let co=1;
if(a.length===3)co=TE(GI(a[2]));
else if(q[1]===q[3]&&q[2]>q[0])co=rw,rw=1;
if(rw<1||co<1)return VA;
if(rw>q[3]-q[1]+1||co>q[2]-q[0]+1)return RE;
return g(q[0]+co-1,q[1]+rw-1);
},
MATCH:a=>{
AC(a,2,3);
const v=TE(V(a[0]));
if(v==null)return NA;
const q=R(a[1]);if(!q)return VA;
const t=Math.sign(a.length===3?TE(GI(a[2])):1);
if(q[1]!==q[3]&&q[0]!==q[2])return NA;
const k=K(v,G(q),t);
return k<0?NA:k+1;
},
CONCAT:a=>{let s='';for(const n of a){const q=R(n);for(const v of q?G(q):[V(n)])s+=TE(T(v));}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{AC(a,1,1);return TE(T(V(a[0]))).length;},
DATE:a=>{
AC(a,3,3);
const[y,m,d]=a.map(n=>TE(GI(n)));
if(y<1900||y>9999)return NU;
const mo=y*12+m-1,yy=fl(mo/12),s=D(yy,mo-yy*12+1,1)+d-1+25569;
if(s<61||s>2958465)return NU;
return s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function J(op,a,b){
if(op==='&')return TE(T(a))+TE(T(b));
if('<=>'.includes(op[0])){TE(a);TE(b);const o=C(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=TE(N(a)),y=TE(N(b));
if(op==='/')return y===0?DI:fi(x/y);
if(op==='^'){
if(!x)return y?y<0?DI:0:NU;
return fi(x**y);
}
return fi(op==='+'?x+y:op==='-'?x-y:x*y);
}
function V(n){
try{
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?g(n[1][0],n[1][1]):VA;
if(k==='n')return NM;
if(k==='u'){const v=V(n[2]);return n[1]==='+'?v:-TE(N(v))||0;}
if(k==='p')return TE(N(V(n[1])))/100;
if(k==='f')return FN[n[1]]?FN[n[1]](n[2]):NM;
return J(n[1],V(n[2]),V(n[3]));
}catch(e){return e;}
}
const Z=v=>E(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
return fs.map(x=>x.f+'\t'+Z(g(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(I))f.mkdirSync(`${O}/${id}`,{recursive:true}),f.writeFileSync(`${O}/${id}/values.txt`,S(f.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));
