import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:D='/output'}=process.env;
const E=c=>({e:c}),X=v=>v&&v.e,V=E('#VALUE!'),Y=E('#NUM!'),Q=E('#DIV/0!'),G=E('#N/A'),H=E('#REF!'),J=E('#NAME?'),A='TRUE',C='FALSE',Z=Array.isArray,mn=Math.min,mx=Math.max;
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
let M,SK=0,DS=[];
const fin=x=>Number.isFinite(x)?x:Y;
const W=v=>X(v)?v:Math.trunc(v);
const K=(a,l,h)=>a.length<l||a.length>h?V:0;
const rc=n=>Z(n)?n:V;
const fmt=v=>X(v)?v.e:rk(v)==2?v?A:C:rk(v)==1?JSON.stringify(v):''+(v||0);
function wb(text){
const cs=new Map(),Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const[y,s]=line.split('\t'),[c,r]=at(y),x={c,r,f:y};
if(s[0]=='='){x.src=s.slice(1);Fs.push(x)}
else x.v=s[0]=="'"?s.slice(1):s==A?true:s==C?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs.set(r*32+c,x);
}
const get=(c,r)=>{
const x=cs.get(r*32+c);
if(!x)return null;
if(x.src){
if(circ.has(x))return E('#CIRC!');
if(x.v===undefined)x.v=U(Ev(x.src))??0;
}
return x.v;
};
const U=v=>SK?0:Z(v)?v[0]==v[2]&&v[1]==v[3]?get(v[0],v[1]):V:v;
const N=v=>{v=U(v);return !rk(v)?v:v==null?0:X(v)?v:rk(v)==2?+v:(M=R.exec(v))?M[2]?M[1]/100:+M[1]:V};
const S=v=>{v=U(v);return rk(v)==1?v:v==null?'':X(v)?v:rk(v)==2?v?A:C:''+(+v.toPrecision(15))};
const B=v=>{v=U(v);return rk(v)==2?v:X(v)?v:v==null?false:!rk(v)?v!=0:({TRUE:true,FALSE:false}[v.toUpperCase()]??V)};
const O=(a,b)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const n of a){if(Z(n)){for(const v of all(n)){if(X(v))return v;!rk(v)&&o.push(v)}}else{const v=N(n);if(X(v))return v;o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||X(x)||rk(x)!=rk(v))continue;const o=O(x,v);if(!t){if(o==0)return j}else if(t>0?o<=0:o>=0)f=j;else break}return f};
const side=(a,l)=>{const e=K(a,1,2);if(e)return e;const t=S(a[0]);if(X(t))return t;const n=a.length==2?W(N(a[1])):1;if(X(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,j)=>{const e=K(a,1,1);if(e)return e;let n=N(a[0]);if(X(n))return n;n=W(n);if(n<61||n>2958465)return Y;const s=new Date((n-25569)*864e5).toISOString();return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][j]};
const Ag=(a,g)=>{const x=nm(a);return X(x)?x:g(x)};
const sm=x=>x.reduce((s,v)=>s+v,0);
const F={
SUM:a=>Ag(a,x=>fin(sm(x))),
AVERAGE:a=>Ag(a,x=>x.length?fin(sm(x)/x.length):Q),
MIN:a=>Ag(a,x=>x.length?mn(...x):0),
MAX:a=>Ag(a,x=>x.length?mx(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(Z(x)){for(const v of all(x))!rk(v)&&n++}else if(!rk(x)||rk(x)==2)n++;else if(rk(x)==1&&!X(N(x)))n++}return n},
IF:a=>{const e=K(a,2,3);if(e)return e;const c=B(a[0]);if(X(c))return c;return c?U(a[1]):a.length==3?U(a[2]):false},
VLOOKUP:a=>{const e=K(a,3,4);if(e)return e;const v=U(a[0]);if(X(v))return v;if(v==null)return G;const q=rc(a[1]);if(X(q))return q;const c=W(N(a[2]));if(X(c))return c;const p=a.length==4?B(a[3]):true;if(X(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return H;const j=L(v,all([q[0],q[1],q[0],q[3]]),p?1:0);if(j<0)return G;return get(q[0]+c-1,q[1]+j)},
INDEX:a=>{const e=K(a,2,3);if(e)return e;const q=rc(a[0]);if(X(q))return q;let r=W(N(a[1]));if(X(r))return r;let c=1;if(a.length==3){c=W(N(a[2]));if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return H;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const e=K(a,2,3);if(e)return e;const v=U(a[0]);if(X(v))return v;if(v==null)return G;const q=rc(a[1]);if(X(q))return q;let t=1;if(a.length==3){t=W(N(a[2]));if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return G;const j=L(v,all(q),t);return j<0?G:j+1},
CONCAT:a=>{let s='';for(const n of a){for(const v of Z(n)?all(n):[n]){const t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{const e=K(a,1,1);if(e)return e;const t=S(a[0]);return X(t)?t:t.length},
DATE:a=>{const e=K(a,3,3);if(e)return e;const p=a.map(n=>W(N(n)));for(const x of p)if(X(x))return x;const y=p[0];if(y<1900||y>9999)return Y;const s=Date.UTC(y,p[1]-1,p[2])/864e5+25569;if(!(s>=61&&s<=2958465))return Y;return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)
};
const ap=(o,a,b)=>{
if(SK)return 0;
a=U(a);b=U(b);
if(o=='&'){const s=S(a);if(X(s))return s;const t=S(b);return X(t)?t:s+t}
if(o[1]||o=='='||o=='<'||o=='>'){if(X(a))return a;if(X(b))return b;const r=O(a,b);return o=='='?r==0:o=='<>'?r!=0:o[0]=='<'?(o[1]?r<=0:r<0):(o[1]?r>=0:r>0)}
const x=N(a);if(X(x))return x;
const y=N(b);if(X(y))return y;
if(o=='/')return y==0?Q:fin(x/y);
if(o!='^')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
const p=x**y;
return !x&&!y?Y:!x&&y<0?Q:p!=p?Y:fin(p);
};
function Ev(src){
DS=[];
let ts=[],m,i=0;TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]&&ts[i][5]==v;
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=ap(ts[i++][5],a,n());return a};
const prim=()=>{
const t=ts[i++];
if(t[1])return+t[1];
if(t[2])return t[2].slice(1,-1).replaceAll('""','"');
if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=at(p[0]),b=at(p[1]||p[0]),q=[mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])];DS.push(q);return q}
if(t[4]){
const w=t[4].toUpperCase();
if(!op('('))return SK?0:w==A?true:w==C?false:J;
i++;const a=[];
while(!op(')')){a.push(cmp());if(!op(','))break;i++}
i++;
if(SK)return 0;
const f=F[w];return f?f(a):J;
}
const e=cmp();return i++,e;
};
const un=()=>{if(op('-')||op('+')){const o=ts[i++][5],v=un();if(SK)return 0;if(o=='+')return U(v);const x=N(v);return X(x)?x:-x||0}return prim()};
const pc=()=>{let a=un();while(op('%')){i++;if(!SK){const x=N(a);a=X(x)?x:x/100}}return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();
}
SK=1;for(const f of Fs){Ev(f.src);f.ds=DS}SK=0;
const dp=new Map();
for(const f of Fs){const s=new Set();for(const q of f.ds)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const g=cs.get(r*32+c);if(g&&g.src)s.add(g)}dp.set(f,[...s])}
const circ=new Set();
for(const f of Fs){const sn=new Set(),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w==f){circ.add(f);break}if(sn.has(w))continue;sn.add(w);st.push(...dp.get(w))}}
return Fs.map(x=>x.f+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(I)){
const o=D+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
