import*as fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NUM=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const{min,max,trunc,floor,sign}=Math;
const[V,D,R,E,A,Q,C]='#VALUE! #DIV/0! #REF! #NUM! #N/A #NAME? #CIRC!'.split(' ');
const X=e=>{throw e},Y=v=>v?.e?X(v.e):v,J=x=>isFinite(x)?x:X(E);
const P=s=>[s.charCodeAt(0)-64,+s.slice(1)],T=v=>(typeof v)[0];
const ar=(a,l,h=l)=>{if(a.length<l||a.length>h)X(V)};

function parse(src){
const ts=[];let m,i=0;TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['B',ts[i++][5],a,nx()];return a};
const prim=()=>{
const t=ts[i++];
if(t[1])return['L',+t[1]];
if(t[2])return['L',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(P);return['R',min(p[0],q[0]),min(p[1],q[1]),max(p[0],q[0]),max(p[1],q[1]),p==q]}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());return i++,['F',w,a]}return w=='TRUE'||w=='FALSE'?['L',w=='TRUE']:['N']}
const r=cmp();return i++,r;
};
const un=()=>op('-')||op('+')?['U',ts[i++][5],un()]:prim();
const pct=()=>{let a=un();for(;op('%');i++)a=['P',0,a];return a};
let cmp=pct;for(const o of['^','*/','+-','&',['=','<>','<','>','<=','>=']])cmp=bin(cmp,o);
return cmp();
}

function solve(text){
const M=[],ord=[],fc=[];
for(const l of text.replace(/\r/g,'').split('\n')){
if(!l)continue;
const[ref,s]=l.split('\t'),[c,r]=P(ref),x={c,r,f:s[0]=='='};
if(x.f)x.a=parse(s.slice(1)),ord.push([ref,c,r]),fc.push(x);
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x;
}
const col=(n,o)=>{let k=n[0];k=='R'?n[5]?M[n[2]*32+n[1]]?.f&&o.add(M[n[2]*32+n[1]]):fc.map(g=>g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&o.add(g)):k=='F'?n[2].map(a=>col(a,o)):k=='B'?(col(n[2],o),col(n[3],o)):(k=='U'||k=='P')&&col(n[2],o)};
for(const f of fc)col(f.a,f.d=new Set);
for(const u of fc){let s=new Set,q=[...u.d],w;while(w=q.pop()){if(w==u){u.k=1;break}if(!s.has(w))s.add(w),q.push(...w.d)}}
const G=(c,r)=>{
const x=M[r*32+c];
if(!x)return null;if(!x.f)return x.v;if(x.k)return{e:C};
if(!('v'in x))try{x.v=ev(x.a)??0}catch(e){x.v={e}}
return x.v;
};
const N=v=>T(v)=='n'?v:v===null?0:T(v)=='b'?+v:(v=NUM.exec(v))?+v[1]/(v[2]?100:1):X(V);
const S=v=>T(v)=='s'?v:v===null?'':T(v)=='b'?(v?'TRUE':'FALSE'):v?String(+v.toPrecision(15)):'0';
const B=v=>T(v)=='b'?v:v===null?false:T(v)=='n'?v!=0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:X(V);
const Z=n=>trunc(N(ev(n)));
const K=(a,b)=>{
if(a===null&&b===null)return 0;
const z={n:0,s:'',b:false};a??=z[T(b)];b??=z[T(a)];
const d='nsb'.indexOf(T(a))-'nsb'.indexOf(T(b));
if(d)return d;
if(T(a)=='s')a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:+(a>b);
};
const U=(q,c2=q[3])=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=c2;c++)o.push(G(c,r));return o};
const nums=a=>a.flatMap(x=>x[0]=='R'?U(x).filter(v=>(Y(v),T(v)=='n')):N(ev(x)));
const sum=x=>x.reduce((s,v)=>s+v,0);
const ex=(a,hi)=>{const x=nums(a);return x.length?x.reduce((m,v)=>(hi?v>m:v<m)?v:m):0};
const W=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];if(x===null||x?.e||T(x)!=T(v))continue;
const o=K(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break;
}
return f;
};
const lk=a=>{const v=ev(a[0]);if(v===null)X(A);const q=a[1];if(q[0]!='R')X(V);return[v,q]};
const side=(a,lf)=>{ar(a,1,2);const t=S(ev(a[0])),n=a[1]?Z(a[1]):1;return n<0?X(V):lf?t.slice(0,n):n?t.slice(-n):''};
const dp=(a,k)=>{ar(a,1);const n=floor(N(ev(a[0])));if(!(n>=61&&n<=2958465))X(E);const d=new Date((n-25569)*864e5);return k?k<2?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear()};
const F={
SUM:a=>J(sum(nums(a))),AVERAGE:a=>{const x=nums(a);return x.length?J(sum(x)/x.length):X(D)},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){if(x[0]=='R'){for(const v of U(x))if(T(v)=='n')n++}else try{const v=ev(x);if(T(v)=='n'||T(v)=='b'||(T(v)=='s'&&(N(v),1)))n++}catch{}}return n},
IF:a=>(ar(a,2,3),B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false),
VLOOKUP:a=>{ar(a,3,4);let[v,q]=lk(a),c=Z(a[2]),p=a[3]?B(ev(a[3])):1,k;if(c<1)X(V);if(c>q[3]-q[1]+1)X(R);return(k=W(v,U(q,q[1]),p?1:0))<0?X(A):Y(G(q[1]+c-1,q[2]+k))},
INDEX:a=>{ar(a,2,3);let q=a[0];if(q[0]!='R')X(V);let r=Z(a[1]),c=a[2]?Z(a[2]):1;if(!a[2]&&q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)X(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)X(R);return Y(G(q[1]+c-1,q[2]+r-1))},
MATCH:a=>{ar(a,2,3);let[v,q]=lk(a),t=a[2]?sign(Z(a[2])):1,k;if(q[2]!=q[4]&&q[1]!=q[3])X(A);return(k=W(v,U(q),t))<0?X(A):k+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]=='R'?U(x):[ev(x)])s+=S(Y(v));return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>(ar(a,1),S(ev(a[0])).length),
DATE:a=>{ar(a,3);let[y,m,d]=a.map(Z),s=Date.UTC(y,m-1,d)/864e5+25569;return y>=1900&&y<=9999&&s>=61&&s<=2958465?s:X(E)},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2),
};
const OP={'+':(x,y)=>J(x+y),'-':(x,y)=>J(x-y),'*':(x,y)=>J(x*y),'/':(x,y)=>y?J(x/y):X(D),'^':(x,y)=>!x&&!y?X(E):!x&&y<0?X(D):J(x**y)};
function ev(n){
const k=n[0];
if(k=='L')return n[1];
if(k=='R')return n[5]?Y(G(n[1],n[2])):X(V);
if(k=='N')X(Q);
if(k=='U'){const v=ev(n[2]);return n[1]=='+'?v:-N(v)||0}
if(k=='P')return N(ev(n[2]))/100;
if(k=='F')return Object.hasOwn(F,n[1])?F[n[1]](n[2]):X(Q);
const op=n[1],a=ev(n[2]);
if(op=='&')return S(a)+S(ev(n[3]));
if('=<>'.includes(op[0])){const o=K(a,ev(n[3]));return op=='='?!o:op=='<>'?!!o:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
return OP[op](N(a),N(ev(n[3])));
}
const fmt=v=>v?.e?v.e:T(v)=='b'?(v?'TRUE':'FALSE'):T(v)=='s'?JSON.stringify(v):String(v||0);
return ord.map(([ref,c,r])=>`${ref}\t${fmt(G(c,r))}\n`).join('');
}
for(const id of fs.readdirSync(I).sort()){
fs.mkdirSync(`${O}/${id}`,{recursive:true});
fs.writeFileSync(`${O}/${id}/values.txt`,solve(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));
}
