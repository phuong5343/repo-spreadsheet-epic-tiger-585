import{readFileSync as a,mkdirSync as c,writeFileSync as d}from"node:fs";
const _v={e:"#VALUE!"},_a={e:"#N/A"},_r={e:"#REF!"},_n={e:"#NUM!"},_d={e:"#DIV/0!"},_m={e:"#NAME?"},_c={e:"#CIRC!"};
let I=v=>v&&v.e,Z=v=>isFinite(v)?v:_n,k=v=>v===+v?0:v&&v.slice?1:2,P=-2209161600000,R=/^ *([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/;
let N=v=>v===+v?v:v===null?0:I(v)?v:v===!0?1:v===!1?0:(m=>m?m[4]?+m[1]/100:+m[1]:_v)(R.exec(v));
let T=v=>v===null?"":I(v)?v:v.slice?v:v===!0?"TRUE":v===!1?"FALSE":v==0?"0":+v.toPrecision(15)+"";
let U=v=>v===!0||v===!1?v:I(v)?v:v===null?false:v===+v?v!=0:(w=>w=="TRUE"?true:w=="FALSE"?false:_v)(v.toUpperCase());
let O=(v,w)=>{if(v===null)v=w===+w?0:w&&w.slice?"":false;if(w===null)w=v===+v?0:v.slice?"":false;let a=k(v),b=k(w);if(a-b)return a<b?-1:1;if(a==1){v=v.toLowerCase();w=w.toLowerCase()}return(v>w)-(v<w)};
let Ck=(g,a,b)=>g.length<a||g.length>b;
let s,j,at,fm,cv,dp2,Lv=["&","+-","*/","^",""];
let K=()=>{while(s[j]==" ")j++};
function w(l){let a=l==5?u():w(l+1);for(;;){K();let o=s[j];if(l==0){if(!"<=>".includes(o))return a;j++;let n=s[j];if(n=="="||o=="<"&&n==">"){o+=n;j++}}else{if(!Lv[l-1].includes(o))return a;j++}a=[o,a,w(l+1)]}}
function u(){K();let o=s[j];if(o=="-"|o=="+"){j++;let b=u();return o=="-"?["-",b]:b}let a=p();while(K(),s[j]=="%"){j++;a=["%",a]}return a}
let rf=()=>{let a=j;if(s[j]=="$")j++;let c=s[j],m;if(c>="A"&&c<="Z"){j++;if(s[j]=="$")j++;m=/^\d+/.exec(s.slice(j));if(m){j+=m[0].length;if(!/\w/.test(s[j]||""))return[c.charCodeAt(0)&31,+m[0]]}}j=a;return 0};
function p(){K();let c=s[j];
if(c=="("){j++;let a=w(0);K();j++;return a}
if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(s.slice(j));j+=m[0].length;return m[1].replace(/""/g,'"')}
if(c>="0"&&c<="9"){let m=/^\d+\.?\d*/.exec(s.slice(j));j+=m[0].length;return+m[0]}
let A=rf();
if(A){K();let z;if(s[j]==":"){j++;K();let B=rf();z=["G",Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}else z=["g",A[0],A[1],A[0],A[1]];dp2.push(z);return z}
let m=/^\w[\w.]*/.exec(s.slice(j))||[""],b=j;j+=m[0].length;
let W=s.slice(b,j).toUpperCase();K();
if(s[j]=="("){j++;let g=[];K();if(s[j]!=")"){g.push(w(0));while(K(),s[j]==","){j++;g.push(w(0))}}K();j++;return["f",W,g]}
return W=="TRUE"?true:W=="FALSE"?false:["n",W]}
let V=(c,r)=>{let x=at[r*32+c];if(!x)return null;return x.f?cv[x.i]?_c:x.u??(x.u=ev(x.a)??0):x.v};
let L=n=>Array.isArray(n)&&(n[0]=="g"||n[0]=="G")?n:null;
let S=n=>{let o=[];for(let r=n[2],c;r<=n[4];r++)for(c=n[1];c<=n[3];c++)o.push(V(c,r));return o};
let G2=a=>{let v=N(ev(a));return I(v)?v:v-v%1};
let D=(v,l,t)=>{let y=-1,m=-1;for(let x of l){m++;if(x===null||I(x)||k(x)-k(v))continue;let o=O(x,v);if(t==0){if(o==0)return m}else if(t==1?o<=0:o>=0)y=m;else break}return y};
let sd=(g,l)=>{if(Ck(g,1,2))return _v;let t=T(ev(g[0]));if(I(t))return t;let n=g.length==2?G2(g[1]):1;if(I(n))return n;return n<0?_v:l?t.slice(0,n):t.slice(t.length-n)};
let pt=(g,m)=>{if(Ck(g,1,1))return _v;let n=N(ev(g[0]));if(I(n))return n;n-=n%1;if(n<61|n>2958465)return _n;let e=new Date(P+n*864e5);return[e.getUTCFullYear(),e.getUTCMonth()+1,e.getUTCDate()][m]};
let Ag=(g,d)=>{let o=[];for(let a of g){let r=L(a);if(r){for(let v of S(r)){if(I(v))return v;if(v===+v)o.push(v)}}else{let v=N(ev(a));if(I(v))return v;o.push(v)}}let s=0,m=o[0]||0;for(let v of o){s+=v;if(d==1&&v<m||d==2&&v>m)m=v}return d==0?Z(s):d==3?(o.length?Z(s/o.length):_d):m};
function ev(n){if(!Array.isArray(n))return n;let h=n[0];
if(h=="g")return V(n[1],n[2]);
if(h=="G")return _v;
if(h=="n")return _m;
if(h=="f")return Fn[n[1]]?Fn[n[1]](n[2]):_m;
if(n.length==2){let v=N(ev(n[1]));return I(v)?v:h=="-"?-v||0:v/100}
let a=ev(n[1]),b=ev(n[2]),o=h;
if(o=="&"){let x=T(a),y=T(b);return I(x)?x:I(y)?y:x+y}
if("<><=>=".includes(o)){if(I(a))return a;if(I(b))return b;let e=O(a,b);return o=="="?e==0:o=="<>"?e!=0:o=="<"?e<0:o==">"?e>0:o=="<="?e<=0:e>=0}
let x=N(a);if(I(x))return x;let y=N(b);if(I(y))return y;
if(o=="/")return y==0?_d:Z(x/y);
if(o!="^")return Z(o=="+"?x+y:o=="-"?x-y:x*y);
if(x==0)return y==0?_n:y<0?_d:0;
let r=x**y;return r!=r?_n:Z(r)}
let Fn={SUM:g=>Ag(g,0),AVERAGE:g=>Ag(g,3),MIN:g=>Ag(g,1),MAX:g=>Ag(g,2),COUNT:g=>{let n=0;for(let a of g){let r=L(a);if(r){for(let v of S(r))if(v===+v)n++}else{let v=ev(a);if(v===+v||v===!0||v===!1||v&&v.slice&&!I(N(v)))n++}}return n},IF:g=>{if(Ck(g,2,3))return _v;let c=U(ev(g[0]));if(I(c))return c;return c?ev(g[1]):g.length==3?ev(g[2]):false},VLOOKUP:g=>{if(Ck(g,3,4))return _v;let v=ev(g[0]);if(I(v)||v===null)return I(v)?v:_a;let r=L(g[1])||_v;if(I(r))return r;let o=G2(g[2]);if(I(o))return o;let h=g.length==4?U(ev(g[3])):true;if(I(h))return h;if(o<1)return _v;if(o>r[3]-r[1]+1)return _r;r[3]=r[1];let k2=D(v,S(r),h?1:0);if(k2<0)return _a;return V(r[1]+o-1,r[2]+k2)},INDEX:g=>{if(Ck(g,2,3))return _v;let r=L(g[0])||_v;if(I(r))return r;let o=G2(g[1]);if(I(o))return o;let h=1;if(g.length==3){h=G2(g[2]);if(I(h))return h}else if(r[2]==r[4]&&r[3]>r[1]){h=o;o=1}if(o<1|h<1)return _v;if(o>r[4]-r[2]+1|h>r[3]-r[1]+1)return _r;return V(r[1]+h-1,r[2]+o-1)},MATCH:g=>{if(Ck(g,2,3))return _v;let v=ev(g[0]);if(I(v)||v===null)return I(v)?v:_a;let r=L(g[1])||_v;if(I(r))return r;let t=1;if(g.length==3){t=G2(g[2]);if(I(t))return t;t=Math.sign(t)}if(r[2]!=r[4]&&r[1]!=r[3])return _a;let k2=D(v,S(r),t);return k2<0?_a:k2+1},CONCAT:g=>{let o="";for(let a of g){let r=L(a);for(let v of r?S(r):[ev(a)]){let t=T(v);if(I(t))return t;o+=t}}return o},LEFT:g=>sd(g,1),RIGHT:g=>sd(g,0),LEN:g=>{if(Ck(g,1,1))return _v;let t=T(ev(g[0]));return I(t)?t:t.length},DATE:g=>{if(Ck(g,3,3))return _v;let y=G2(g[0]),m=G2(g[1]),e=G2(g[2]),z=I(y)?y:I(m)?m:I(e)?e:0;if(z)return z;if(y<1900|y>9999)return _n;let sr=(Date.UTC(y,m-1,e)-P)/864e5;if(!(sr>=61)|sr>2958465)return _n;return sr},YEAR:g=>pt(g,0),MONTH:g=>pt(g,1),DAY:g=>pt(g,2)};
let{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OU="/output"}=process.env;
for(let k=1;k<11;k++){let id="i"+("00"+k).slice(-3),pw=IN+"/"+id+"/workbook.txt";at={};fm=[];cv={};
for(let ln of a(pw,"utf8").split("\n").slice(0,-1)){let[rf,ct]=ln.split("\t"),cc=rf.charCodeAt(0)&31,rr=+rf.slice(1),cl={f:ct[0]=="=",ref:rf,c:cc,r:rr};cl.v=ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;if(cl.f){s=ct.slice(1);j=0;dp2=[];cl.a=w(0);cl.q=dp2;cl.i=fm.length;fm.push(cl)}at[rr*32+cc]=cl}
let dp=fm.map(x=>{let o=[];for(let n of x.q)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let y=at[r*32+c];if(y&&y.f)o.push(y.i)}return o});
for(let x of fm){let sn=[x.i],st=[x.i],cc=0;while(st.length&&!cc){let y=st.pop();for(let w2 of dp[y]){if(w2==x.i){cc=1;break}if(!sn.includes(w2)){sn.push(w2);st.push(w2)}}}if(cc)cv[x.i]=1}
let out="";for(let x of fm){let v=V(x.c,x.r);out+=x.ref+"\t"+(I(v)?v.e:v===!0?"TRUE":v===!1?"FALSE":v.slice?JSON.stringify(v):v+"")+"\n"}
c(OU+"/"+id,{recursive:true});d(OU+"/"+id+"/values.txt",out)}
