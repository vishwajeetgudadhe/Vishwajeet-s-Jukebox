
{
/* ---- cloth: every picture on this page is woven, thread by thread ---- */
const hs=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const md=(a,n)=>((a%n)+n)%n, tri=(x,p)=>Math.abs(md(x,p)-p/2)/(p/2);
/* each maker answers one question: which dye is the thread at column x, row y? 0 is the ground */
const MAKE={
  ikat(x,y,s){const P=52,Q=64,j=(hs(x,s)-.5)*7+Math.sin(x*.7+s)*1.2,u=1-tri(x,P),v=1-tri(y+j,Q),d=u+v;
    if(d<.16)return 4;if(d<.34)return 1;if(d<.42)return 3;if(d<.62)return 2;if(d<.72)return 3;if(d<.95)return 0;
    const e=2-d;if(e<.2)return 4;if(e<.42)return 1;if(e<.52)return 3;return 0},
  bandhani(x,y,s){const P=65,cx=Math.round(x/P)*P,row=Math.round(y/65),X=x+(row&1?P/2|0:0),c2=Math.round(X/P)*P,cy=row*65,u=X-c2,v=y-cy,r=Math.hypot(u,v),t=Math.atan2(v,u);
    /* tied dots sit on rings, so walk the rings */
    for(const [R,n,k] of [[0,1,4],[6,7,4],[12,14,4],[18,22,1],[24,8,4],[27.5,8,4]]){const st=2*Math.PI/n,a=Math.round(t/st)*st,d=Math.max(Math.abs(u-Math.round(R*Math.cos(a))),Math.abs(v-Math.round(R*Math.sin(a)))),m=Math.abs(u-Math.round(R*Math.cos(a)))+Math.abs(v-Math.round(R*Math.sin(a)));if(m===0)return r>13&&r<22?2:R<13?3:0;if(m<=1||d<1)return k}
    if(r<9)return 1;if(r>14.5&&r<21.6)return 3;const gx=md(X,13)-6,gy=md(y,13)-6;return r>31&&Math.abs(gx)+Math.abs(gy)===1?4:0},
  leheriya(x,y,s){const t=y+16*tri(x,72)*1.6+Math.sin(x*.31+s)*.6+(hs(x,s)-.5)*1.3,b=md(Math.floor(t/5),14);return [0,4,0,4,0,1,1,2,2,1,1,0,4,3][b]},
  phulkari(x,y,s){const P=30,Q=30,a=Math.floor(x/P),b=Math.floor(y/Q),u=md(x,P)-P/2+.5,v=md(y,Q)-Q/2+.5,d=Math.abs(u)+Math.abs(v);
    if(d>P/2-.5){const e=P-d;return e<5?((a+b)&1?3:4):e<7?0:(u*v>0?1:2)}if(d>P/2-2.5)return 0;if(d<3.5)return 4;if(d<5.5)return 0;return (u*v>0)?((a+b)&1?2:1):((a+b)&1?3:2)},
  ajrakh(x,y,s){const P=54,f=(X,Y)=>{const u=md(X,P)-P/2+.5,v=md(Y,P)-P/2+.5,r=Math.hypot(u,v),t=Math.atan2(v,u);
      if(r<3)return 4;if(r<5)return 1;const q=11+4.2*Math.cos(8*t);if(r<q-1.6)return 2;if(r<q)return 4;if(r<16.5)return 1;if(r<18)return 4;const w=22+2.2*Math.cos(16*t);if(r<w-1.2)return 3;if(r<w)return 4;return -1};
    const a=f(x,y);if(a>=0)return a;const b=f(x+P/2,y+P/2);if(b>=0)return b;return 0},
  jaal(x,y,s){const P=44,Q=62,a=Q/(2*Math.PI),c=k=>{let m=1e9;for(let i=-1;i<=1;i++){const n=Math.round(x/P)+i,X=n*P+(n&1?1:-1)*P*.5*Math.sin(y/a)*.98;m=Math.min(m,Math.abs(x-X))}return m};
    const d=c();if(d<1.1)return 1;if(d<2.2)return 0;if(d<3.1)return 2;
    for(const [ox,oy] of [[P/2,Q*.25],[P*1.5,Q*.75]]){const u=md(x-ox+P,2*P)-P,v=md(y-oy+Q/2,Q)-Q/2,r=Math.hypot(u,v*.86),t=Math.atan2(v,u);const p=9.5+3.6*Math.cos(6*t);if(r<2.4)return 4;if(r<3.6)return 0;if(r<p-1.4)return (Math.floor((t+Math.PI)/(Math.PI/3))&1)?1:3;if(r<p)return 1;
      if(r<16&&Math.abs(md(t+Math.PI/6,Math.PI/3)-Math.PI/6)<.13&&r>p+1)return 2}
    return 0},
  temple(x,y,s,W,H){const h=24,b=H-1-y,z=b-9;if(b<3)return 1;if(b<5)return 4;if(b<9)return 1;if(z<h&&z<h*(1-tri(x+10,20))*1.0)return z<h*(1-tri(x+10,20))-3?1:4;
    const gx=md(x,26),gy=md(y,26);if(gx<1||gy<1)return 2;if(gx===2||gy===2)return 3;const u=gx-14,v=gy-14,r=Math.hypot(u,v),t=Math.atan2(v,u);return r<1.6?4:r<4.6+1.6*Math.cos(4*t)?1:0},
  kantha(x,y,s){const P=78,Q=66,row=Math.floor(y/Q+.5),X=x+(row&1?P/2:0),u=md(X,P)-P/2+.5,v=y-row*Q,r=Math.hypot(u,v),t=Math.atan2(v,u);
    const p1=25+4.5*Math.cos(8*t),p2=16+4*Math.cos(8*t+Math.PI),p3=8+2*Math.cos(8*t);if(r<3)return 1;if(r<p3-1)return 2;if(r<p3)return 1;if(r<p2-1.2)return md(Math.floor(t*r/2.2+r*.5),2)?4:0;if(r<p2)return 1;if(r<p1-1.4)return md(Math.floor(r-p1),3)===0?2:4;if(r<p1)return 0;if(r<p1+1.4)return 2;
    return md(y,5)===0&&md(x+Math.floor(y/5)*3,6)<3?3:0},
  quilt(x,y,s){const P=32,a=Math.floor(x/P),b=Math.floor(y/P),u=md(x,P),v=md(y,P),h=Math.floor(hs(a*3+7,b*5+s)*6),c=i=>[1,2,3,4,0][Math.floor(hs(a*7+i,b*11+i+s)*5)];
    if(u===0||v===0)return 0;if(h===0)return u>v?c(1):c(2);if(h===1)return u+v>P?c(1):c(3);if(h===2){const q=Math.min(u,v,P-u,P-v);return q<5?c(1):q<10?c(2):q<13?c(3):4}
    if(h===3)return ((Math.floor(u/8)+Math.floor(v/8))&1)?c(1):c(2);if(h===4){const w=md(v,16);return Math.abs(u-P/2)<w?c(1):c(2)}return u<P/2===v<P/2?c(1):c(2)},
  jamdani(x,y,s){if(md(y,9)===0)return 3;const P=34,Q=30,row=Math.floor(y/Q),u=md(x+(row&1?P/2:0),P)-P/2,v=md(y,Q)-Q/2;
    /* a small flowering sprig */
    const r=Math.hypot(u,v+4),t=Math.atan2(v+4,u);if(r<1.6)return 1;if(r<5.6+2.2*Math.cos(5*t+1.57)&&r>2.4)return 4;if(Math.abs(u-(v>0?Math.sin(v*.35)*1.5:0))<.8&&v>1&&v<11)return 2;
    if(v>3&&v<9){const w=v-6;if(Math.hypot((Math.abs(u)-4.2)*.8,w+Math.abs(u)*.35-1.4)<2.1)return 2}return 0},
  paithani(x,y,s,W,H){const h=54,b=H-1-y;if(b<h){if(b<2||b>h-3)return 4;if(b<4||b>h-5)return 1;const P=42,u=md(x,P)-P/2+.5,v=b-4;const top=44*Math.sqrt(Math.max(0,1-(u/19)*(u/19)));if(v<top){if(v>top-2.6||Math.abs(u)>17.2)return 1;
        const yy=v-17,r=Math.hypot(u,yy),t=Math.atan2(yy,u);if(yy>-9&&r<12+4*Math.cos(5*(t-Math.PI/2))&&t>-.5&&t<3.64)return r<4?4:(Math.floor(t*5/Math.PI*2)&1?2:3);if(Math.abs(u)<1.2&&v<11)return 3;if(v<9&&Math.hypot(Math.abs(u)-6,v-5)<3.6)return 3;return 0}return 4}
    const g=md(x+(Math.floor(y/16)&1?9:0),18)-9,k=md(y,16)-8;return Math.abs(g)+Math.abs(k)<2.6?1:Math.abs(g)+Math.abs(k)<3.6?4:0},
  kente(x,y,s){const P=26,Q=22,a=Math.floor(x/P),b=Math.floor(y/Q),u=md(x,P),v=md(y,Q);if(u===0)return 0;if((a+b)&1){const k=Math.floor(v/3);return [1,1,4,2,2,4,3,3][k]??0}
    const k=Math.floor(u/3.2);const d=Math.abs(u-P/2)+Math.abs(v-Q/2)*1.1;if(d<4)return 4;if(d<7)return 0;if(d<9.5)return 2;return [2,1,1,3,3,1,1,2][k]??1},
  swing(x,y,s){const P=36,a=Math.floor(x/P),b=Math.floor(y/P),u=md(x,P)+.5,v=md(y,P)+.5,h=Math.floor(hs(a*5+1,b*3+s)*4),X=h&1?u:P-u,Y=h&2?v:P-v,r=Math.hypot(X,Y),k=Math.floor(hs(a+9,b*2+s)*4);
    const A=[[1,2],[3,0],[2,4],[4,1]][k];return r<P*.36?A[1]:r<P*.68?A[0]:r<P?[0,4,3,2][k]:(k&1?0:3)},
  damask(x,y,s){const P=52,f=(X,Y)=>{const u=md(X,P)-P/2+.5,v=md(Y,P)-P/2+.5,a=Math.abs(u),b=Math.abs(v),r=Math.hypot(u,v),t=Math.atan2(v,u);const q=Math.min(Math.hypot(a-9,b),Math.hypot(a,b-9));/* a rose window: four lobes, a rose inside */
      if(r<2)return 4;if(r<5+1.4*Math.cos(6*t))return 3;if(r<6.6)return 0;if(q<7.6)return Math.abs(Math.sin(4*t))<.2?3:(Math.hypot(a-9,b)<3||Math.hypot(a,b-9)<3)?4:1;if(q<9.2)return 0;if(q<11)return 3;if(q<12.4)return 2;return -1};
    const a=f(x,y);if(a>=0)return a;const u=md(x+P/2,P)-P/2+.5,v=md(y+P/2,P)-P/2+.5,m=Math.abs(u)+Math.abs(v);return m<3?3:m<6?0:m<7.4?2:0},
  mashru(x,y,s){const w=[7,2,16,2,7,2,16,2];let u=md(x,54),k=0;while(u>=w[k]){u-=w[k];k++}if(k&1)return 4;if(k===0||k===4)return k?1:3;
    /* ikat arrowheads run down the broad stripes like bows on strings */
    const j=(hs(x,s)-.5)*4,v=md(y+j+Math.abs(u-7.5)*1.7*(k===2?1:-1),30);return v<4?4:v<9?1:v<12?4:k===2?0:2},
  suzani(x,y,s){const P=60,f=(X,Y)=>{const u=md(X,P)-P/2+.5,v=md(Y,P)-P/2+.5,r=Math.hypot(u,v),t=Math.atan2(v,u);if(r<4)return 4;if(r<7.5)return 1;if(r<9)return 0;if(r<15+1.6*Math.cos(10*t))return md(Math.floor((t+Math.PI)/(Math.PI/10)),2)?2:1;if(r<17)return 4;if(r<23+2*Math.cos(14*t))return 3;if(r<24.5+2*Math.cos(14*t))return 4;return -1};const a=f(x,y);if(a>=0)return a;const u=md(x+P/2,P)-P/2+.5,v=md(y+P/2,P)-P/2+.5,r=Math.hypot(u,v),t=Math.atan2(v,u);return r<2?4:r<7+3*Math.cos(4*t)?2:0}
};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), sh=(c,k)=>'rgb('+rgb(c).map(v=>Math.max(0,Math.min(255,Math.round(v*k)))).join()+')';
/* W and H in threads, c = size of one thread crossing in canvas pixels */
function weave(cv,W,H,c,fn,pal,seed=1,fringe=0){
  cv.width=W*c;cv.height=(H+fringe)*c;const g=cv.getContext('2d'),n=pal.length,S=pal.map(p=>[sh(p,.7),sh(p,1.05),sh(p,.98),sh(p,.92),sh(p,1.0),sh(p,.86)]),gap=Math.max(.5,c*.09);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=typeof fn==='string'?MAKE[fn](x,y,seed,W,H):fn(x,y),q=S[i]||S[0],X=x*c,Y=y*c,v=hs(x*3+1,y>>1)>.5?0:1;
    g.fillStyle=q[0];g.fillRect(X,Y,c,c);if((x+y)&1){g.fillStyle=q[1+v];g.fillRect(X+gap,Y,c-2*gap,c)}else{g.fillStyle=q[3+v*2-(v?1:0)];g.fillRect(X,Y+gap,c,c-2*gap)}}
  if(fringe)for(let x=0;x<W;x++){const i=typeof fn==='string'?MAKE[fn](x,H-1,seed,W,H):fn(x,H-1),l=fringe*(.45+.55*hs(x*5,seed))*c;g.fillStyle=S[i][x&1?1:3];g.fillRect(x*c+gap,H*c,c-2*gap,l)}
}
/* cloths from the rest of the world */
Object.assign(MAKE,{
  /* Scotland, Ireland: sett of a tartan, same stripes both ways, crossed in a twill */
  tartan(x,y){const S=[[9,0],[2,4],[9,0],[7,1],[2,3],[7,1],[9,0],[2,4],[9,2]],n=56,f=v=>{let a=md(v,n);for(const [w,c] of S){if(a<w)return c;a-=w}return 0};return ((x+y)&3)<2?f(x):f(y)},
  /* Anatolia, Persia: stepped diamonds of a kilim */
  kilim(x,y){const P=44,Q=36,u=Math.abs(md(x,P)-P/2+.5),b=Math.floor(y/Q),v=Math.abs(md(y,Q)-Q/2+.5),d=Math.floor(u/3)*3+Math.floor(v/2)*2*1.15;
    if(d<4)return 4;if(d<8)return b&1?1:3;if(d<13)return 0;if(d<17)return b&1?3:1;if(d<19)return 4;const e=Math.floor((P/2-u)/3)*3+Math.floor((Q/2-v)/2)*2;return e<6?2:e<9?4:0},
  /* Mali: mud cloth, white marks on earth */
  bogolan(x,y,s){const P=30,Q=24,a=Math.floor(x/P),b=Math.floor(y/Q),u=md(x,P),v=md(y,Q);if(v===0||v===1)return 2;const k=Math.floor(hs(a%3+b*7,s+b)*6);
    const X=u-P/2+.5,Y=v-Q/2-.5;if(k===0)return Math.abs(Math.abs(X)-Math.abs(Y))<1.3?4:0;if(k===1)return md(v+Math.abs(X)*.8,7)<2?4:0;if(k===2){const r=Math.hypot(X,Y);return r<2.6||(r>6&&r<8.4)?1:0}if(k===3)return md(u,6)<2&&md(v,8)>2?4:0;if(k===4)return (Math.abs(X)<1.2&&Math.abs(Y)<8)||(Math.abs(Y)<1.2&&Math.abs(X)<8)||Math.abs(X)+Math.abs(Y)>18?1:0;return md(Math.floor(u/5)+Math.floor(v/4),2)&&md(u,5)>0&&md(v,4)>0?3:0},
  /* Java: parang, the broken blade that runs on the slant */
  batik(x,y){const t=x+y*1.35,b=md(t,38),w=md(y*1.1-x*.55,19)-9.5,c=b-15;if(b>31)return Math.abs(md(y-x*.6,10)-5)<2.2&&Math.abs(b-34.5)<2?1:3;if(b>29.6)return 4;const r=Math.hypot(c*.8,w);if(r<2.2)return 4;if(r<4.6)return 2;const e=Math.hypot((c+Math.sin(w*.35)*4)*.62,w*.95);return e<7.2?1:e<8.4?4:0},
  /* Japan: waves of the blue sea */
  waves(x,y){const R=15;for(let j=1;j>=-1;j--){const row=Math.floor(y/(R/2))+j,cy=row*(R/2)+R/2,off=row&1?R:0,cx=Math.round((x-off)/(2*R))*2*R+off,d=Math.hypot(x-cx,y-cy-R/2+1);if(d<=R)return [4,1,0,2,0,3,0][Math.min(6,Math.floor((R-d)/2.2))]??0}return 0},
  /* Mexico: a serape's shaded stripes and its diamond */
  serape(x,y){const P=74,u=Math.abs(md(x,P)-P/2+.5),v=md(y,64)-32,d=u*.9+Math.abs(v)*.8;if(d<16){const k=Math.floor(d/2.7);return [4,1,3,0,2,4][k]??0}const z=md(y,32),k=[0,0,0,2,0,2,2,1,2,1,1,4,1,3,3,1,3,0,3,0,0,4,0,2,2,0,2,1,1,2,1,0][z];return k},
  /* America: a printed bandana, teardrops and dots */
  bandana(x,y){const P=46,f=(X,Y,q)=>{const u=(md(X,P)-P/2)*q,v=md(Y,P)-P/2,w=u-Math.sin((v+6)*.16)*4,r=v>0?Math.hypot(w,v*.95):Math.hypot(w*1.55,v*.62);if(r<2.2)return 1;if(r<4.6)return 0;if(r<6.4)return 4;if(r<8.4)return 0;if(r<10&&md(Math.atan2(v,w)*7,2)<1.2)return 4;return -1};const a=f(x,y,1);if(a>=0)return a;const b=f(x+P/2,y+P/2,-1);if(b>=0)return b;return md(x,P/2)===0&&md(y,P/2)===0||Math.abs(md(x+11,P/2)-0)+Math.abs(md(y+11,P/2))<2?2:0},
  /* the North: a knitted jumper, stars between small bands */
  knit(x,y){const Q=46,v=md(y,Q),b=Math.floor(y/Q);if(v<2||v===8||v===9)return 1;if(v<8)return md(x+(v>4?2:0),4)<2?3:0;const u=md(x+(b&1?17:0),34)-17,w=v-28,a=Math.abs(u),c=Math.abs(w);if(a+c<2)return 1;if(a<14&&c<14){if(Math.abs(a-c)<2&&a<10)return 4;if((a<1&&c<13)||(c<1&&a<13))return 4;if(a+c>11&&a+c<14&&Math.abs(a-c)<7&&Math.abs(a-c)>2)return 1}return md(x,6)===0&&md(y,6)===0?2:0},
  /* Jacquard's punched cards, where weaving first met computing */
  punch(x,y,s){const P=64,Q=30,a=Math.floor(x/P),b=Math.floor(y/Q),u=md(x,P),v=md(y,Q);if(v<2||u<2)return 0;if(v===2||v===Q-1||u===2||u===P-1)return 2;const c=Math.floor((u-5)/5),r=Math.floor((v-4)/5),p=md(u-5,5),q=md(v-4,5);if(c<0||c>10||r<0||r>4)return a+b&1?1:3;if(Math.hypot(p-2,q-2)<2.1)return hs(c+a*13,r+b*7+s)>.46?0:4;return a+b&1?1:3},
  /* England: houndstooth, with one bright line */
  hound(x,y){const u=md(x,16),v=md(y,16),a=u<8,b=v<8;if(md(y,64)===3||md(x,64)===3)return 1;if(a&&b)return 4;if(!a&&!b)return 0;return md(u-v,8)<4?4:0},
  /* China, Korea: brocade clouds on silk */
  brocade(x,y){const P=54,Q=40,row=Math.floor(y/Q),u=md(x+(row&1?P/2:0),P)-P/2,v=md(y,Q)-Q/2,m=[[0,-5,7],[-9,0,6],[9,0,6],[-3,5,5],[6,5,5]];let d=9e9,k=0;for(let i=0;i<5;i++){const r=Math.hypot(u-m[i][0],(v-m[i][1])*1.1)-m[i][2];if(r<d){d=r;k=i}}if(d<-3.4)return 4;if(d<-2)return 0;if(d<0)return 1;if(d<1.2)return 3;const t=Math.abs(v-12+Math.sin(u*.3)*1.6);if(u>10&&u<24&&t<1)return 1;return md(x+y,9)===0&&md(x-y,9)===0?2:0},
  /* Persia: the boteh garden of a termeh shawl */
  termeh(x,y){const P=36,Q=44,row=Math.floor(y/Q),q=row&1?-1:1,u=(md(x+(row&1?P/2:0),P)-P/2)*q,v=md(y,Q)-Q/2,w=u-Math.max(0,-v-4)*.42,k=v>-6?1:Math.max(.18,1-(-6-v)/15),r=Math.hypot(w/k,v>-6?v*.86-2:0);if(v<-19||v>19)return md(x+y,5)===0?2:0;if(r<2.4)return 4;if(r<5)return 3;if(r<6.4)return 0;if(r<9)return md(Math.floor(Math.atan2(v,w)*4),2)?1:4;if(r<10.6)return 1;if(r<12)return 4;return md(x,9)===4&&md(y,11)===5?2:0},
  /* Andes: aguayo bands with little birds */
  aguayo(x,y){const W_=[3,2,14,2,3,2,6,2],C=[1,4,-1,4,2,0,3,0];let v=md(y,34),k=0;while(v>=W_[k]){v-=W_[k];k++}if(C[k]>=0)return C[k];const u=md(x,22)-11,w=v-6.5,a=Math.abs(u),c=Math.abs(w);if(a+c<2.5)return 4;if(a<8&&c<6&&Math.floor(a/2)+Math.floor(c/2)<4&&Math.floor(a/2)+Math.floor(c/2)>1)return (Math.floor(x/22)&1)?1:3;return 0}
});
/* a woven name: the poet's own script between two borders. b = {w,h,at(x,y)} */
const BORDER=[(x,v)=>v<2?1:v<4?4:v<9?(tri(x,10)*5>v-4?1:0):v<10?0:0,(x,v)=>v<2?3:v<8?(Math.abs(md(x,12)-6)+Math.abs(v-5)<3.6?4:1):v<10?3:0,(x,v)=>v<1?4:v<3?1:v<9?(md(x+v,8)<4?3:0):v<10?1:0,(x,v)=>v<2?1:v<9?(Math.hypot(md(x,9)-4,v-5.5)<2.4?4:0):v<10?1:0,(x,v)=>v<3?1:v<4?0:v<6?4:v<7?0:v<10?3:0];
const plate=(b,W,H,n)=>{const x0=Math.round((W-b.w)/2),y0=Math.round((H-b.h)/2),e=BORDER[n%BORDER.length],near=(x,y)=>{for(let j=-3;j<=3;j+=3)for(let i=-3;i<=3;i+=3)if(b.at(x+i,y+j))return 1;return 0};
  return (x,y)=>{const v=Math.min(y,H-1-y);if(v<10)return e(x,v);const u=x-x0,w=y-y0;if(b.at(u,w))return 4;if(n&1?md(x+(Math.floor(y/9)&1?7:0),14)===3&&md(y,9)===4:md(x,11)===5&&md(y+x,11)===2)return near(u,w)?0:2;return 0}};
const unbit=([w,h,s])=>{const q=atob(s);return {w,h,at:(x,y)=>x<0||y<0||x>=w||y>=h?0:(q.charCodeAt((y*w+x)>>3)>>(7-((y*w+x)&7)))&1}};
/* ================= the app ================= */
const $=i=>document.getElementById(i), fmt=n=>n.toLocaleString('en-IN');
const E=(t,p,...k)=>{const e=document.createElement(t);for(const a in p||{}){if(a==='cls')e.className=p[a];else if(a==='text')e.textContent=p[a];else if(a.startsWith('on'))e[a]=p[a];else if(p[a]===true)e.setAttribute(a,'');else if(p[a]!==false&&p[a]!=null)e.setAttribute(a,p[a])}e.append(...k.flat(9).filter(x=>x));return e};
const MOODS=['Calm','Romance','Heartbreak','Life and hope','Light and happy','Dance','Energy','Sufi and Kabir','Ghazal','Classical','Devotional','Folk and festival','Home and childhood','Patriotic','Instrumental','Poetry'];
const THEMES=['Rain and monsoon','Moon and night','Road and travel','Friendship','Memories','Alone','River and sea','Morning','Eyes','Protest and fire','Krishna, Radha and Meera'];
const ON={spotify:'Spotify',apple:'Apple Music',youtube:'YouTube',ytmusic:'YT Music',alexa:'Alexa'};
const HOME={spotify:'open.spotify.com',apple:'music.apple.com',youtube:'www.youtube.com',ytmusic:'music.youtube.com',alexa:'alexa.amazon.com'};
const SVC=['Spotify','Apple Music'];
/* the shared list, and the moment these files were made from it */
const SHEET='1yiwlRPB0U9rYi7m5vUfAR3pBpYLOmob0aZS2bjIv3Qw';let SHEET0='', SROW={}, TOSEND=new Set(), FIX={}, YTX={};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, put=(k,v)=>{const t=JSON.stringify(v);try{localStorage.setItem(k,t);return true}catch{}
  /* no room: what can be looked up again makes way for the songs, which cannot */
  if(!/^jukebox\.(saved|queue)$/.test(k))return false;for(const x of ['jukebox.new','jukebox.apple','jukebox.covers','jukebox.faces'])try{localStorage.removeItem(x)}catch{}
  try{localStorage.setItem(k,t);return true}catch{noSave=1;return false}};
let noSave=0;try{navigator.storage?.persist?.().catch(()=>{})}catch{}
const use=n=>{try{return Promise.resolve(window.claude?.use?.(n)??null).catch(()=>null)}catch{return Promise.resolve(null)}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const num=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%99991;return h};
const and=a=>a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* the same shuffle for the same seed */
const mixed=(a,seed)=>a.map((x,i)=>[hs(i*7+1,seed),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);

/* ---------- dyes: k = cloth, c = thread colours, p = panel, i = ink, a = accent, x = ink on the accent ---------- */
const L=(k,c,p,i,a,x)=>({k,c,p,i,a,x}), W='#ffffff';
const CL={
 raag:L('ikat',['#8c1026','#f2a81d','#0b6b57','#fff3d6','#f05a1a'],'#f2a81d','#45091a','#8c1026',W),
 khayal:L('jaal',['#7a0f2b','#e9a820','#c2542b','#1f6b5c','#ffe9b8'],'#5c0a20','#fff1d2','#e9a820','#3b0513'),
 thumri:L('leheriya',['#d81b66','#ffd23f','#f47b20','#7d1a5b','#fff1f5'],'#b8124f',W,'#ffd23f','#4a0826'),
 ghazal:L('jamdani',['#2a1b5e','#f7b733','#8fb7e8','#3a2a78','#f4ecff'],'#2a1b5e',W,'#f7b733','#21134d'),
 qawwali:L('ajrakh',['#14235a','#a81e2c','#0e173f','#a81e2c','#f6ebdd'],'#a81e2c',W,'#f6ebdd','#14235a'),
 kabir:L('bandhani',['#0b6048','#e2521b','#0b6048','#ffc72c','#ffffff'],W,'#063a2b','#0b6048',W),
 folk:L('phulkari',['#7e0f3c','#f5a31a','#f04e23','#ffd75a','#fde7f0'],'#c4400f',W,'#ffd75a','#5a1403'),
 instr:L('mashru',['#0c4f8a','#f0b323','#d5263c','#12867e','#f4f7fa'],'#0c4f8a',W,'#f0b323','#072f54'),
 natya:L('paithani',['#8e1558','#f0b429','#0d7a5f','#2e9b4f','#5b0d3a'],'#7a1049',W,'#f0b429','#3f0624'),
 song:L('quilt',['#16305c','#e8472c','#f3b61f','#2c7da0','#f1f4f8'],'#256e8f',W,'#f3b61f','#16305c'),
 jazz:L('swing',['#0e1b3d','#f2542d','#127e8c','#f5b82e','#eaf2f5'],'#0f7280',W,'#f5b82e','#0b2a33'),
 west:L('damask',['#0f3f45','#4e9c95','#2c7072','#f0c64a','#f1f7e9'],'#0f3f45',W,'#f0c64a','#0b2c30'),
 carnatic:L('temple',['#0f6a3c','#f2b01e','#0a4e2c','#178a50','#c81e4a'],'#0f6a3c',W,'#f2b01e','#06301b'),
 world:L('kente',['#1a1230','#f2b705','#d7263d','#1b998b','#f6f1e7'],'#f2b705','#1a1230','#c41c32',W),
 bengal:L('kantha',['#b3152b','#ffd36b','#ffffff','#cf4a58','#f7c4c9'],W,'#8e0f22','#b3152b',W)};
const MC=[
 L('damask',['#0f5e7a','#8fd3d8','#3f93a6','#f4c95d','#eaf7f7'],'#0f5e7a',W,'#f4c95d','#08333f'),
 L('suzani',['#c2185b','#ffc93c','#ff8fb1','#7d1240','#fff1f5'],'#a8124c',W,'#ffc93c','#4f0725'),
 L('ikat',['#4a1440','#e4577c','#8d3b72','#f2a65a','#f8e9f2'],'#4a1440',W,'#f2a65a','#2e0a27'),
 L('suzani',['#f2a81d','#d6402b','#7a0f2b','#0b6b57','#fff3d6'],'#f2a81d','#45091a','#0b5e4c',W),
 L('kente',['#2f7d32','#f9d923','#e8452c','#7fb32b','#ffffff'],'#f9d923','#173d19','#c93a22',W),
 L('swing',['#7d1a5b','#ffcb2e','#e8471f','#1aa6a6','#fff4e0'],'#c4400f',W,'#ffcb2e','#5a1403'),
 L('phulkari',['#2b0a3d','#c4161c','#ff6b35','#ffb400','#fff1e6'],'#b01218',W,'#ffb400','#4a0508'),
 L('ajrakh',['#0b6048','#14235a','#083e2f','#ffc72c','#f6ebdd'],'#0b6048',W,'#ffc72c','#063a2b'),
 CL.ghazal,CL.khayal,
 L('leheriya',['#f07f13','#ffd75a','#c2410c','#7a0f2b','#fff6df'],'#f28c1b','#45071b','#7a0f2b',W),
 CL.folk,
 L('quilt',['#175e92','#ffd23f','#f05a5b','#2a86c8','#f3faff'],'#175e92',W,'#ffd23f','#0c3a5c'),
 L('mashru',['#123f8c','#f58a1f','#1b7a4b','#ffffff','#ffffff'],'#123f8c',W,'#f58a1f','#2b1400'),
 CL.instr,
 L('jamdani',['#3b2f8f','#ffd166','#f49ac2','#4b3fa3','#f2efff'],'#3b2f8f',W,'#ffd166','#241b5e')];
const DYE=[['#12798c',W],['#c2185b',W],['#5a1a4e',W],['#f2a81d','#45091a'],['#447d1d',W],['#c4400f',W],['#b01218',W],['#0b6048',W],['#35247a',W],['#7a0f2b',W],['#ff9a2e','#45071b'],['#ffc93c','#560a2a'],['#175e92',W],['#123f8c',W],['#46606e',W],['#6a4bb5',W]];
const ALT=['suzani','jaal','jamdani','ikat','kantha','damask','leheriya'];
/* every kind of music wears the cloth of its own place */
const GK={};for(const w of 'termeh:pclass,ppop,kashmir damask:tarab,tango,fado,italy,early,baroque,vienna,romantic,opera,score suzani:leban,afghan,throat,hgold,sixties kilim:turk,rai,duduk,greece,balkan,himal bogolan:kora,mali,desert,gnawa,mbalax kente:afrobeat,highlife,afropop,rumba,mbira,hiphop quilt:southaf,klezmer,country,folkrev,pop,pakrock,h90,indipop,pacific,oz,calypso,reggae temple:ethio,carvoc,carins,tamil,purab ajrakh:morna,qawwali,kalam,sindh,indie,coke,metal bandana:swahili,delta,eblues,classicr swing:son,swing,bop,modal,free,jrock,jnow,soul,funk,prog,h70,triphop serape:bolero,ranchera,salsa waves:bossa,samba,mpb,ambient,citypop,japan aguayo:nueva,cumbia,assam bandhani:flamenco,kabir,rajasthan hound:chanson,punk,shock tartan:celtic,engfolk,alt,acoustic,goa knit:nordic,bards,indiefolk leheriya:dream,postrock,thumri,bhajan ikat:arena,minimal,khmer,gujarat,hnow,telkan punch:house,kraut,synth,desihop jamdani:impress,ghazal,spoken,neo brocade:china,korea batik:gamelan,lanka jaal:dhrupad,khayal mashru:sitar,tabla,fusion,malayalam paithani:winds,natya,abhang,bhavgeet,mghazal,lavani,marfilm kantha:tagore,baul,bangla phulkari:punjab,gurbani,pakfilm'.split(' ')){const [k,g]=w.split(':');for(const x of g.split(','))GK[x]=k}
const PALS=[...Object.values(CL),MC[0],MC[1],MC[2],MC[3],MC[4],MC[5],MC[6],MC[7],MC[10],MC[12],MC[13],MC[15]];
const glook=g=>({...PALS[(num(g.id)*7+g.i)%PALS.length],k:GK[g.id]||'quilt'});
const DARK=['#33213f','#4d3860','#3d2a4b','#5a446d','#705a86'];
const look=s=>{const st=STEP.get(s.id);if(st)return CL[st.p.id];const g=GEN[s.gi];if(g&&!/^h(gold|70|90|now)$/.test(g.id))return glook(g);const m=MC[s.m>=0&&s.m<16?s.m:1],n=num(s.id);return n%5<2?m:{...m,k:ALT[n%ALT.length]}};
const dress=(e,l)=>{e.style.setProperty('--p',l.p);e.style.setProperty('--ink',l.i);e.style.setProperty('--a',l.a);e.style.setProperty('--ai',l.x);e.style.setProperty('--b',`color-mix(in srgb,${l.p} ${l.i===W||l.i==='#fff1d2'?'80%,#000':'86%,'+l.i})`);return e};
const T3=()=>Math.min(3,Math.max(2,devicePixelRatio||1));
/* weave a canvas to fill its box; fr = rows of loose thread at the end; z = thread size */
function paint(cv,l,seed=1,fr=0,fn,z,sh=T3()){
  const b=cv.parentElement.getBoundingClientRect(),w=Math.max(30,b.width),h=Math.max(20,b.height),th=z||(w>560?4:3);
  const Wn=Math.ceil(w/th),Hn=Math.ceil(h/th);weave(cv,Wn,Hn,Math.max(2,Math.round(th*sh)),typeof fn==='function'&&fn.length===1?fn([Wn,Hn]):fn||l.k,l.c,seed,fr);cv.style.width=Wn*th+'px';cv.style.height=(Hn+fr)*th+'px';
}
/* pictures are woven as they come into view, and put away again when they are far off */
const wait=[];let spin=0;
const eye='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es){const c=e.target;if(e.isIntersecting){if(!c.done&&!wait.includes(c))wait.push(c)}else if(c.done){c.done=0;c.width=c.height=0}}if(!spin&&wait.length)spin=requestAnimationFrame(turn)},{rootMargin:'500px 0px'}):null;
function turn(){const t=performance.now();while(wait.length&&performance.now()-t<12){const c=wait.shift();if(c.isConnected){c.done=1;c.job(c)}}spin=wait.length?requestAnimationFrame(turn):0}
const cloth=job=>{const c=E('canvas',{'aria-hidden':'true'});c.job=job;if(eye)eye.observe(c);else setTimeout(()=>c.isConnected&&job(c),60);return c};

/* ---------- songs ---------- */
const by=new Map(), STEP=new Map(), PATHS=[], own=new Map(), fold=[], kids=new Map(), nodeOf=new Map(), paths=[];
let LIB=[], OLD=[], SINCE=null, FACT={}, BASE=6520, ready={};
/* from the atlas: kinds of music, countries, credits, poets, albums, versions, guides */
let GEN=[], FAM=[], CC={}, N=[''], POOL=[], POETS=[], MORE=[], SHELF=[], WCL=[], VOX=[], GUIDE=new Map();
const GID=new Map(), LG=new Map(), CRED=new Map(), PK=new Map(), VOF=new Map(), WOF=new Map(), ALB=new Map(), AN=new Map();
/* videos that are gone from YouTube, and what took their place; an empty name means open a search instead */
const LINK=new Map(), fx=v=>v&&LINK.has(v)?LINK.get(v):v;
const mend=s=>{if(LINK.size){if(s.v)s.v=fx(s.v);if(s.w)s.w=fx(s.w)}return s};
const reg=s=>{const o=by.get(s.id);if(o)return o;by.set(s.id,mend(s));return s};
const fold1=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* one key for the many spellings of a name */
function akey(n){
  const o=AN.get(n);if(o!==undefined)return o;const k0=n;
  n=fold1(n).replace(/[.&-]/g,' ').replace(/['’]/g,'').replace(/\b(ustad|pandit|pt|shri|smt|dr|late)\b/g,' ').replace(/[^a-z0-9\u0900-\u097f ]+/g,' ').replace(/\s+/g,' ').trim();
  n=n==='k k'?'kk':n.replace('a r rahman','ar rahman').replace('r d burman','rd burman').replace('s d burman','sd burman');
  n=n.replace(/ /g,'').replace(/ee/g,'i').replace(/oo/g,'u').replace(/aa/g,'a').replace(/th/g,'t').replace(/dh/g,'d').replace(/sh/g,'s').replace(/bh/g,'b').replace(/kh/g,'k').replace(/gh/g,'g').replace(/ph/g,'f').replace(/w/g,'v').replace(/y/g,'i').replace(/z/g,'j').replace(/q/g,'k').replace(/(.)\1+/g,'$1');
  AN.set(k0,n);return n;
}
const names=s=>s.split(',').map(x=>x.trim()).filter(Boolean), lead=s=>names(s.a)[0]||'';
const short=t=>t.replace(/\s*[\(\[].*?[\)\]]/g,'').trim()||t, inside=t=>(t.match(/[\(\[](.+?)[\)\]]/)||[])[1]||'';
function node(name,p){const k=p+'|'+name;if(nodeOf.has(k))return nodeOf.get(k);const i=fold.length;fold.push([name,p]);nodeOf.set(k,i);if(!kids.has(p))kids.set(p,[]);kids.get(p).push(i);return i}
const fpath=i=>paths[i]??=(fold[i][1]<0?'':fpath(fold[i][1])+' > ')+fold[i][0];
const nodeFor=path=>path.split(' > ').reduce((p,n)=>node(n,p),-1);
const filmPath=(f,y)=>'Movie Albums > Bollywood Movie Albums > '+(y<=2000?'Till 2000 > '+(y===2000?'2000':Math.floor(y/10)*10+'s Decade'):'Post 2000 > '+y)+' > '+f+' ('+y+')';
const worldPath=s=>{const g=GEN[s.gi],a=s.a.replace(/ > /g,' ');if(!g)return 'Artists > '+a;const f=g.fam;
  if(f==='words')return g.id==='tagore'||g.id==='baul'?'Bengali Songs':/^(bhavgeet|mghazal|abhang)$/.test(g.id)?'Music Albums > Marathi Albums':/^(bhajan|gurbani)$/.test(g.id)?'Bhakti Songs':g.id==='ghazal'||g.id==='spoken'?'Ghazals & Sufism > Ghazals > Urdu-Hindi Ghazals':'Ghazals & Sufism > Sufiana';
  if(g.id==='tamil')return 'Tamil Songs';if(g.id==='bangla')return 'Bengali Songs';if(f==='india'||f==='sfolk'||f==='spop')return 'Artists > '+a;
  if(f==='classical')return 'World Music > Western classical > '+a;if(/^(US|GB|IE|CA|AU|NZ)$/.test(s.cc))return 'English Songs > Artists > '+a;return 'World Music > '+(CC[s.cc]||g.name)+' > '+a};
const place=s=>s.fp||(fold[s.fo]?fpath(s.fo):s.film?filmPath(s.f,s.y):s.cc?worldPath(s):s.f?'Music Albums > Hindi Albums > '+s.f:'Artists > #Singles');
/* who made it: words, music, album page, year */
const NONE={al:-1,ly:'',mu:[],y:0};
/* a lyricist you typed in yourself wins over what came with the app */
let NOLY=new Set(), WORDS=new Map(), TEN=[], TENB={};
/* AUTO: found by the workflow or by a lookup; CHK: filled from memory, so a found name replaces it */
const AUTO=new Map();let CHK=new Set();
function cr(s){const w=WORDS.get(s.id),c1=cr0(s),a=AUTO.size&&(!c1.ly||CHK.has(s.id))&&AUTO.get(s.id),c=a?{...c1,ly:a}:c1;return w?{...c,ly:w,trad:0}:c.ly==='Traditional'?{...c,ly:'',trad:1}:c}
function cr0(s){if(s.c)return s.c;const r=CRED.get(s.id);if(!r)return s.y?{...NONE,y:s.y}:NONE;return {al:r[1],ly:N[r[2]]||'',mu:r.slice(4).map(i=>N[i]).filter(Boolean),y:s.y||r[3]||0}}
/* ST: well-known songs that came with the app from languages the library hardly had; any of them can be taken out */
const ST=new Set();let NX=0, gl=[];
const kept=id=>SROW[id]&&!TOSEND.has(id)?SROW[id].st!=='Removed':picks.has(id)||LG.has(id)&&!(ST.has(id)&&skips.has(id));
const vid=s=>s.v||s.w||'';
/* which kind of music a song is */
const GBY={1:'pakrock',2:'indie',3:'marfilm',4:'ghazal',5:'spoken',6:'qawwali',7:'pop',8:'hnow',9:'khayal',10:'fusion',11:'punjab',12:'bhajan'};
const era4=y=>y&&y<1970?'hgold':y&&y<1990?'h70':y&&y<2005?'h90':'hnow';
const gOf=s=>{const b=LG.get(s.id);if(b!==undefined)return b;const o=by.get(s.id);if(o?.gi>=0)return o.gi;return GID.get(s.g===0?era4(s.y||cr(s).y):GBY[s.g])??-1};
const poet=n=>PK.get(akey(n));
const whoHref=n=>{const p=poet(n);return p?'#lyricists/'+p.k:'#explore/who/'+encodeURIComponent(n)};
const nameLink=n=>E('a',{href:whoHref(n),text:n,onclick:()=>dlg.open&&dlg.close()});
const joined=(a,f)=>a.flatMap((x,i)=>i?[i===a.length-1?' and ':', ',f(x)]:[f(x)]);
const albHref=s=>{const c=cr(s);if(c.al>=0)return '#explore/album/h'+c.al;const w=WOF.get(s.id);if(w!=null)return '#explore/album/w'+w;const leaf=s.fo>=0&&fold[s.fo]?fold[s.fo][0]:'';return s.f||/\(\d{4}\)$/.test(leaf)&&!/Season/.test(leaf)?'#explore/album/x'+s.id:''};
function fact(s){
  const st=STEP.get(s.id);if(st)return ['Trivia',st.fact];const sx=SENSE.get(s.id);if(sx?.[3])return ['The story',sx[3]];
  const f=[];for(const n of names(s.a))for(const x of FACT[akey(n)]||[])f.push(x);if(f.length)return ['Trivia',f[num(s.id)%f.length]];
  const c=cr(s),p=c.ly&&poet(c.ly);if(p&&p.tr.length)return [p.n,p.tr[num(s.id)%p.tr.length]];
  const g=GEN[gOf(s)];return g&&g.fam!=='spop'?['The music',g.line]:['',''];
}
function why(s){
  const st=STEP.get(s.id);if(st)return st.why;
  const L8=later.get(s.id);if(L8&&!kept(s.id))return `You asked for time with this one. Listen number ${L8.n+1}.`;
  if(kept(s.id)){const p=place(s).split(' > ');return 'You keep it in '+p[p.length-1]+'.'}
  const c=cr(s),l=c.ly?ownL.get(c.ly)||0:0,m=Math.max(0,...c.mu.map(x=>ownM.get(x)||0)),mn=c.mu.find(x=>(ownM.get(x)||0)===m),n=own.get(akey(lead(s)))||0,a=lead(s),g=GEN[gOf(s)];
  if(l>=4)return `Words by ${c.ly}. You keep ${fmt(l)} of those songs, and not this one.`;
  if(m>=8)return `Music by ${mn}. You keep ${fmt(m)} of those tunes, and not this one.`;
  if(n>1)return n>=20?`You keep ${fmt(n)} songs by ${a}. This one got away.`:`You keep ${n} songs by ${a}. Here is one more.`;
  if(n===1)return `You keep one song by ${a}. Here is a second.`;
  if(g&&gn[g.i]<3){const d=g.adj.map(x=>GEN[GID.get(x)]).filter(x=>gn[x.i]>=8).sort((p,q)=>gn[q.i]-gn[p.i])[0];return d?`${g.name} is new to you. It lives next door to ${low(d.name)}, which you know.`:`${g.name}. Nothing like it in your library yet.`}
  return a?`Nothing by ${a} in your library yet.`:'';
}
const low=n=>n==='Poems, spoken'?'spoken poetry':n==='Songwriters'?'the great songwriters':n==='One person, one guitar'?'one voice and a guitar':n==='The great voices'?'the great jazz voices':/^(Film|Hindi|Indi|Paki|Punj|Raja|Sind|Bhoj|Assa|Guja|Kash|Goa|Sri|Tami|Mala|Telu|Mara|Bang|Cong|Sout|Cape|Daka|Zimb|The |Afro|Swah|Mexi|Brit|Engl|Iris|Ital|Gree|Balk|Irel|Russ|Chin|Japa|Kore|Camb|Indo|Hawa|Aust|Mozar|Pari|Teh|Ara|Bei|Ana|Kab|Mor|Arm|Kor|Bam|Eth|Son|Bra|Nor|Mod|Rom|Gur|Kabir|Carn|Him|Car|Folk of)/.test(n)?n:n[0].toLowerCase()+n.slice(1);

/* ---------- what the person saved ----------
   picks/<month>  {items:{id:{t,a,f,y,m,h,g,p,v,s,at}}}   0 = taken back
   skips/<month>  {items:{id:1}}                          0 = taken back
   moves/all      {items:{id:'folder path'}}
   notes/all      {items:{id:{s,n}}}                      stars and a note
   later/all      {items:{id:{n,due,r}}}                  songs that asked for time
   history/all    summary of a Spotify history file
   state/settings {on, svc, str, years:{2021:1}, caught:1} */
let SPX=get('jukebox.spx',{});
let picks=new Map(), skips=new Set(), moves=new Map(), notes=new Map(), later=new Map(), hist=null, set={on:'spotify',svc:'Spotify',str:3,years:{},caught:0};
const srv=get('jukebox.saved',{picks:{},skips:{},moves:{},state:{}}); let ops=get('jukebox.queue',[]), db=null, live={picks:false,skips:false,moves:false,state:false,notes:false,later:false,history:false,words:false}, dbOff=false, busy=false, note='';
const month=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
/* a month's list is split before it gets too long to save in one piece */
const slot=c=>{let m=month(),k=m,n=1;while(Object.keys(srv[c]?.[k]?.items||{}).length+ops.filter(o=>o.c===c&&o.d===k).reduce((a,o)=>a+Object.keys(o.p).length,0)>=500)k=m+'-'+String.fromCharCode(97+n++);return k};
function rebuild(){
  const m=JSON.parse(JSON.stringify(srv));
  for(const o of ops){const c=m[o.c]??={},d=c[o.d]??={};if(o.f)Object.assign(d[o.f]??={},o.p);else Object.assign(d,o.p)}
  picks=new Map();skips=new Set();moves=new Map();notes=new Map();later=new Map();
  for(const d of Object.keys(m.picks||{}).sort())for(const [id,v] of Object.entries(m.picks[d].items||{}))v&&typeof v==='object'?picks.set(id,v):picks.delete(id);
  for(const d of Object.keys(m.skips||{}).sort())for(const [id,v] of Object.entries(m.skips[d].items||{}))v?skips.add(id):skips.delete(id);
  for(const [id,v] of Object.entries(m.moves?.all?.items||{}))if(v)moves.set(id,String(v));
  for(const [id,v] of Object.entries(m.notes?.all?.items||{}))if(v&&typeof v==='object')notes.set(id,{s:Math.min(5,Math.max(0,+v.s||0)),n:String(v.n||'')});
  for(const [id,v] of Object.entries(m.later?.all?.items||{}))if(v&&typeof v==='object'){later.set(id,{n:+v.n||1,due:+v.due||0});if(v.r&&!by.has(id))reg(fromRec(id,v.r))}
  WORDS=new Map();for(const [id,v] of Object.entries(m.words?.all?.items||{}))if(typeof v==='string'&&v)WORDS.set(id,poet(v)?.w||v);
  hist=m.history?.all?.plays&&!(HIST0&&HIST0.to>m.history.all.to)?m.history.all:HIST0;
  const st=m.state?.settings||{};if(ON[st.on])set.on=st.on;if(SVC.includes(st.svc))set.svc=st.svc;if(st.str>=1&&st.str<=5)set.str=Math.round(st.str);set.years=st.years&&typeof st.years==='object'?st.years:{};set.caught=st.caught?1:0;
}
/* the Spotify history that came with the files, and how often each song here was played */
let HIST0=null,HEARD={};
const playsOf=s=>HEARD[s.id]?.[0]||0;
const fromRec=(id,p)=>{const b=by.get(id);return {id,t:String(p.t||''),a:String(p.a||''),f:p.f?String(p.f):'',y:+p.y||0,m:Number.isInteger(p.m)?p.m:-1,th:Array.isArray(p.h)?p.h:[],g:Number.isInteger(p.g)?p.g:13,v:/^[\w-]{11}$/.test(p.v||'')?fx(p.v):'',sp:/^[A-Za-z0-9]{22}$/.test(p.s||'')?p.s:b?.sp||'',fp:String(p.p||'Artists > #Singles'),...(p.l?{c:{...NONE,ly:String(p.l),y:+p.y||0}}:{})}};
const sig=()=>[picks.size,skips.size,moves.size,later.size,set.on,set.svc,set.str,set.caught,hist?.plays||0,Object.keys(set.years).length,WORDS.size,[...picks.values()].reduce((n,p)=>n+(+p.at||0)+String(p.p).length,0),[...notes.values()].reduce((n,p)=>n+p.s*7+p.n.length+3,0)].join('|');
function write(c,d,f,p){ops.push({c,d,f,p});put('jukebox.queue',ops);rebuild();flush();
  /* whatever changes in the library also goes to the sheet */
  if(f==='items'&&/^(picks|moves|notes|words|skips)$/.test(c)){const i=Object.keys(p).filter(i=>c!=='skips'&&c!=='notes'||kept(i)||ST.has(i));if(i.length)toSheet(i)}}
const setting=p=>write('state','settings','',p);
async function flush(){
  if(busy||!ops.length)return;
  if(dbOff){for(const o of ops){const c=srv[o.c]??={},d=c[o.d]??={};if(o.f)Object.assign(d[o.f]??={},o.p);else Object.assign(d,o.p)}ops=[];put('jukebox.saved',srv);put('jukebox.queue',ops);return}
  if(!db||!Object.values(live).every(Boolean))return;
  busy=true;let tries=0;
  while(ops.length){
    const o=ops[0], same=ops.filter(x=>x.c===o.c&&x.d===o.d&&x.f===o.f), p=Object.assign({},...same.map(x=>x.p));
    try{
      const ref=db.doc(o.c+'/'+o.d), body=o.f?{[o.f]:p}:p;
      if(srv[o.c]?.[o.d])await ref.update(body);else await ref.set(body);
      const c=srv[o.c]??={},d=c[o.d]??={};if(o.f)Object.assign(d[o.f]??={},p);else Object.assign(d,p);
      ops=ops.filter(x=>!same.includes(x));put('jukebox.queue',ops);put('jukebox.saved',srv);tries=0;
    }catch(e){
      if(e?.code==='invalid_argument'&&tries<1&&srv[o.c]?.[o.d]){delete srv[o.c][o.d];tries++;continue}
      if(++tries<3){await new Promise(r=>setTimeout(r,1500*tries));continue}
      note='Your last change is kept on this device and has not reached your account yet. It will be sent the next time you open this page.';break;
    }
  }
  busy=false;if(!ops.length)note='';
}
const saved=()=>note||(dbOff?'Your additions are saved in this browser only. Save a backup now and then.':'Your additions are saved to your account, so they are here on any device. Only names are kept, never the music.');
async function connect(){
  db=await use('db');if(!db){dbOff=true;flush();return}
  const got=(c,s)=>{if(s.metadata?.fromCache)return;const was=sig();srv[c]={};for(const d of s.docs)srv[c][d.id]=JSON.parse(JSON.stringify(d.data()||{}));live[c]=true;put('jukebox.saved',srv);rebuild();if(sig()!==was)changed();flush()};
  try{for(const c of Object.keys(live))db.collection(c).onSnapshot(s=>got(c,s),()=>{note='Could not reach your saved list. Showing the copy on this device.'})}catch{}
}

/* ---------- links and the six buttons ---------- */
function link(s,on){
  const q=encodeURIComponent(short(s.t)+' '+lead(s)),v=s.v;
  if(on==='spotify')return s.sp?'https://open.spotify.com/track/'+encodeURIComponent(s.sp):'https://open.spotify.com/search/'+q;
  if(on==='youtube'||on==='alexa')return v?'https://www.youtube.com/watch?v='+encodeURIComponent(v):'https://www.youtube.com/results?search_query='+q;
  if(on==='ytmusic')return v?'https://music.youtube.com/watch?v='+encodeURIComponent(v):'https://music.youtube.com/search?q='+q;
  return appleHit(s)||'https://music.apple.com/in/search?term='+q;
}
const out={target:'_blank',rel:'noopener'};
/* each app's own icon, asked from the web by its address; if it will not come, the name is enough */
const badge=on=>{const e=E('span',{cls:'lg','aria-hidden':'true'});if(!COVERS){e.hidden=true;return e}
  const src=['https://www.google.com/s2/favicons?domain='+HOME[on]+'&sz=128','https://icons.duckduckgo.com/ip3/'+HOME[on]+'.ico'],i=new Image();let n=0;i.alt='';i.decoding='async';i.referrerPolicy='no-referrer';i.onerror=()=>{if(++n<src.length)i.src=src[n];else{e.replaceChildren(ON[on][0]);e.classList.add('no')}};i.src=src[0];e.append(i);return e};
/* the button used last is the marked one */
const mark=()=>document.querySelectorAll('.play>[data-on]').forEach(b=>b.classList.toggle('on',b.dataset.on===set.on));
const chose=on=>{if(set.on!==on){setting({on});mark()}};
function buttons(s){
  return E('div',{cls:'play',role:'group','aria-label':'Play on'},Object.entries(ON).map(([on,n])=>{
    const cls=set.on===on?'on':'';
    if(on==='alexa')return E('button',{type:'button','data-on':on,cls,'aria-label':'Ask Alexa',onclick:()=>{chose(on);alexaSheet(s)}},badge(on),E('b',{text:n}));
    const a=E('a',{'data-on':on,cls,href:link(s,on),...out,'aria-label':'Play on '+(on==='ytmusic'?'YouTube Music':n)},badge(on),E('b',{text:n}));
    a.onclick=()=>chose(on);
    /* Apple Music opens the song itself, once its page has been looked up */
    if(on==='apple'&&COVERS&&!appleHit(s)){const go=appleOf(s).then(u=>{a.ready=1;if(u)a.href=u;return u});
      a.onclick=e=>{chose(on);if(a.ready)return;e.preventDefault();const b=a.lastChild;b.textContent='Finding it';Promise.race([go,new Promise(r=>setTimeout(r,4500))]).then(()=>{b.textContent=n;location.href=a.href})}}
    return a}));
}
/* in a list, Hear opens the row of apps under the song */
const hear=s=>{const b=E('button',{cls:'back',type:'button','aria-label':'Hear '+s.t,'aria-expanded':'false'},'Hear');
  b.onclick=e=>{e.stopPropagation();const li=b.closest('li')||b.parentElement,o=li.querySelector(':scope>.strip');document.querySelectorAll('.strip').forEach(x=>{x.remove()});document.querySelectorAll('[aria-expanded=true]').forEach(x=>x.setAttribute('aria-expanded','false'));
    if(!o){li.append(E('div',{cls:'strip'},buttons(s)));b.setAttribute('aria-expanded','true')}};return b};
/* up to fifty in a row on YouTube; none comes back until the whole choice has played */
let played=new Set(get('moodshuffle.played',[]));
const rowName=()=>'YouTube', rowUrl=l=>'https://www.youtube.com/watch_videos?video_ids='+l.map(vid).join(',');
function fifty(list){const sv=new Set(),a=shuffle(list.filter(s=>vid(s)&&!sv.has(vid(s))&&sv.add(vid(s))));let l=a.filter(s=>!played.has(vid(s)));if(l.length<Math.min(50,a.length)){a.forEach(s=>played.delete(vid(s)));l=a}const r=l.slice(0,50);r.forEach(s=>played.add(vid(s)));put('moodshuffle.played',[...played]);return r}
function rowButton(list,cls='btn fill',inOrder){
  const q=E('a',{cls,...out}),load=()=>{const z=inOrder?list.filter(vid).slice(0,50):fifty(list);if(z.length){q.href=rowUrl(z);q.textContent=z.length===1?'Play 1 song on '+rowName():`Play ${z.length} in a row on ${rowName()}`}else q.hidden=true};load();if(!inOrder)q.onclick=()=>setTimeout(load,1500);return q}

/* ---------- the count ---------- */
const total=()=>ready.lib&&mine.length?mine.length:BASE-NX+picks.size;
function odo(n){const e=E('b',{cls:'odo',role:'img','aria-label':fmt(n)});e.append(...[...fmt(n)].map(c=>/\d/.test(c)?E('i',{style:'--d:'+c}):E('i',{text:c})));return e}
function roll(){
  const t=fmt(total());put('jukebox.n',total());
  document.querySelectorAll('.odo').forEach(e=>{if(e.getAttribute('aria-label')===t)return;
    if(e.children.length===t.length){e.setAttribute('aria-label',t);[...t].forEach((c,i)=>/\d/.test(c)&&e.children[i].style.setProperty('--d',c))}else e.replaceWith(odo(total()))});
}

/* ---------- the library, counted every way ---------- */
let mine=[], cnt=new Map(), gn=[], ownL=new Map(), ownM=new Map(), ownE={}, ownC=new Map(), love={L:new Map(),M:new Map(),S:new Map()};
const bump=(m,k,n=1)=>m.set(k,(m.get(k)||0)+n);
/* ten songs by one hand in your library, and that person joins the lyricists */
function tenOrMore(){
  if(!POETS.length)return;const was=new Set(TEN.map(p=>p.w));
  TEN=[...ownL].filter(([n,c])=>c>=10&&!POETS.some(p=>p.w===n)).sort((a,b)=>b[1]-a[1]).map(([n])=>{const m=MORE.find(p=>p.w===n),b=TENB[n]||[];return {...(m||{tr:[],words:[],wth:[],ids:[],tot:0,co:[],si:[],w:n}),n:m?.n||n,k:'w/'+encodeURIComponent(n),yr:b[0]||'',where:b[1]||'',line:b[2]||''}});
  for(const p of TEN)PK.set(akey(p.w),p);
  return TEN.filter(p=>!was.has(p.w));
}
function buildMine(){
  let a=[];own.clear();ownL.clear();ownM.clear();ownC.clear();ownE={};gn=GEN.map(()=>0);gl=GEN.map(()=>0);NX=0;const pk=new Set();if(ST.size)for(const p of picks.values())pk.add(akey(short(String(p.t||'')))+'|'+akey(lead({a:String(p.a||'')})));love={L:new Map(),M:new Map(),S:new Map()};
  for(const s of LIB){if(s.x&&(picks.has(s.id)||skips.has(s.id)||pk.has(akey(short(s.t))+'|'+akey(lead(s))))){NX++;continue}const m=moves.get(s.id);a.push(m?{...s,fo:nodeFor(m)}:s)}
  for(const [id,p] of picks){const s=fromRec(id,p),b=by.get(id);a.push({...s,fp:undefined,fo:nodeFor(s.fp),gi:b?.gi,w:b?.w,c:s.c||b?.c,mine:1,at:+p.at||0})}
  /* the sheet has the last word: rows added or changed there since these files were made */
  const inA=new Set(a.map(s=>s.id));for(const id in SROW){const r=SROW[id];if(inA.has(id)||r.st==='Removed'||!r.t||TOSEND.has(id)&&!picks.has(id))continue;const b=by.get(id),s={id,t:r.t,a:r.a,f:r.f,y:r.y,m:r.m,th:r.h||[],g:b?.g??(/^Movie/.test(r.p)?0:13),v:r.v,sp:r.sp,c:b?.c||{...NONE,ly:r.ly,y:r.y}};a.push({...s,fp:undefined,fo:nodeFor(r.p||'Artists > #Singles'),gi:b?.gi,w:b?.w,mine:r.x?0:1,x:r.x?1:0,at:r.at||0});if(!by.has(id))reg({...s,fp:r.p})}
  a=a.flatMap(s=>{const r=TOSEND.has(s.id)?null:SROW[s.id];if(r?.st==='Removed')return [];const x=FIX[s.id];if(!s.sp)s.sp=r?.sp||SPX[s.id]||HEARD[s.id]?.[1]||x?.[0]||'';if(!(s.m>=0)&&x?.[1]>=0)s.m=x[1];if(!s.v&&YTX[s.id])s.v=YTX[s.id];if(!s.y&&!cr(s).y&&s.fo>=0){const m=fpath(s.fo).match(/.*\((\d{4})\)/);if(m)s.y=+m[1]}if(!r)return [s];
    const o={...s};for(const k of ['t','a','f'])if(r[k])o[k]=r[k];if(r.y)o.y=r.y;if(r.m>=0)o.m=r.m;if(r.v)o.v=r.v;if(r.sp)o.sp=r.sp;if(r.p&&r.p!==(s.fo>=0?fpath(s.fo):''))o.fo=nodeFor(r.p);if(r.ly&&r.ly!==cr(s).ly&&r.ly!=='Traditional'&&!WORDS.has(s.id))WORDS.set(s.id,poet(r.ly)?.w||r.ly);if((r.s||r.n)&&!notes.has(s.id))notes.set(s.id,{s:Math.min(5,r.s),n:r.n});return [o]});
  mine=a;cnt=new Map();
  for(const s of a){
    for(let i=s.fo;i>=0;i=fold[i][1])bump(cnt,i);
    const st=notes.get(s.id)?.s||0,k=st>=5?8:st===4?4:st&&st<3?-2:1+Math.min(3,Math.log2(1+playsOf(s))*.8),c=cr(s);
    const tz=!s.x||st>=4;for(const n of new Set(names(s.a).map(akey))){bump(own,n);if(tz)bump(love.S,n,k)}
    if(c.ly){bump(ownL,c.ly);if(tz)bump(love.L,c.ly,k)}for(const m of c.mu){bump(ownM,m);bump(love.M,m,k)}
    if(c.y||s.y){const e=eraOf(s.y||c.y);ownE[e]=(ownE[e]||0)+1}
    if(GEN.length){const g=gOf(s);if(g>=0){gn[g]++;if(tz)gl[g]++;const b=by.get(s.id);bump(ownC,b?.cc||GEN[g].cc)}}
  }
  tenOrMore();
}
const inFold=i=>s=>{for(let j=s.fo;j>=0;j=fold[j][1])if(j===i)return true;return false};
/* how close a song sits to what is loved already */
const ln=n=>Math.log1p(Math.max(0,n||0));
const near=s=>{const c=cr(s);return 1.5*ln(love.L.get(c.ly))+1.1*Math.max(0,...c.mu.map(m=>ln(love.M.get(m))))+Math.max(0,...names(s.a).map(n=>ln(love.S.get(akey(n)))))+(s.r>=40?(s.r-38)*.16:0)};

/* ================= covers =================
   Claude lets a page show only its own pictures, so this part sleeps there and wakes in the copy that has its own address.
   No picture is stored. Each one comes live from Spotify, Apple Music, Deezer or YouTube, and leads back to where it came from. */
const COVERS=typeof window.claude?.use!=='function';
if(COVERS)document.documentElement.classList.add('cov');
/* what is known: album or song -> [picture, page, from] */
const art=new Map(Object.entries(COVERS?get('jukebox.art',{}):{})), exact=new Map(), seenV=new Map(), inAir=new Map(), missed=new Set(), offAt={};
let artT=0;
const keepArt=(k,x)=>{art.delete(k);art.set(k,x);clearTimeout(artT);artT=setTimeout(()=>put('jukebox.art',Object.fromEntries([...art].slice(-2500))),1500)};
/* songs of one album share one cover */
function ckey(s){
  if(s.ck)return s.ck;const c=cr(s);if(c.al>=0)return 'h'+c.al;const w=WOF.get(s.id);if(w!=null)return 'w'+w;
  if(s.f)return 'f'+akey(s.f)+'|'+(s.y||c.y||'');
  const leaf=fold[s.fo]?.[0]||'';return /\(\d{4}\)$/.test(leaf)&&!/Season/.test(leaf)?'d'+s.fo:'s'+s.id;
}
const albName=s=>s.f||(fold[s.fo]?.[0]||'').replace(/\s*\(\d{4}\)$/,'');
/* one exact Spotify song per album is enough to find its cover */
function learnCovers(){if(!COVERS)return;for(const s of by.values()){const k=ckey(s);if(s.sp&&!exact.has(k))exact.set(k,s.sp);if(vid(s)&&!seenV.has(k))seenV.set(k,vid(s))}}
const okPic=u=>{try{const h=new URL(u);return h.protocol==='https:'&&/(^|\.)(spotifycdn\.com|scdn\.co|mzstatic\.com|dzcdn\.net|ytimg\.com|wikimedia\.org)$/.test(h.hostname)?h.href:''}catch{return ''}};
const okPage=u=>{try{const h=new URL(u);return h.protocol==='https:'&&/(^|\.)(spotify\.com|apple\.com|deezer\.com|youtube\.com|wikipedia\.org)$/.test(h.hostname)?h.href:''}catch{return ''}};
const quick=async(u,ms=8000)=>{const a=new AbortController(),t=setTimeout(()=>a.abort(),ms);try{const r=await fetch(u,{signal:a.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw r.status;return await r.json()}finally{clearTimeout(t)}};
/* Deezer answers other sites only this way */
const jsonp=(u,ms=8000)=>new Promise((ok,no)=>{const f='dz'+Math.random().toString(36).slice(2),sc=document.createElement('script'),end=g=>{clearTimeout(t);delete window[f];sc.remove();g()},t=setTimeout(()=>end(()=>no('slow')),ms);window[f]=j=>end(()=>ok(j));sc.onerror=()=>end(()=>no('blocked'));sc.referrerPolicy='no-referrer';sc.src=u+'&output=jsonp&callback='+f;document.head.append(sc)});
const bare=t=>String(t||'').replace(/\s*[\(\[].*$/,'').replace(/\s+-\s+(EP|Single)\b.*$/i,'').trim();
const alike=(a,b)=>{a=akey(bare(a));b=akey(bare(b));return !!a&&!!b&&(a===b||a.length>6&&b.startsWith(a)||b.length>6&&a.startsWith(b))};
const shares=(who,t)=>{const z=akey(String(t||''));return who.some(n=>{const k=akey(n);return k.length>2&&z.includes(k)})};
/* the right one out of a list of answers: the name must match, and the singer or composer too unless the year does */
function pickArt(l,q){let b=null,bs=0;for(const x of l){if(!alike(x.name,q.album||q.song))continue;const w=shares(q.who,x.who+' '+(x.also||'')),y=q.y&&x.y&&Math.abs(q.y-x.y)<=1,v=(w?3:0)+(y?2:0)+(akey(bare(x.name))===akey(bare(q.album||q.song))?1:0);if((w||y)&&v>bs){bs=v;b=x}}return b}
const bySpotify=async id=>{const j=await quick('https://open.spotify.com/oembed?url='+encodeURIComponent('https://open.spotify.com/track/'+id)),u=okPic(j.thumbnail_url);return u?[u,'https://open.spotify.com/track/'+id,'Spotify']:null};
async function byApple(q){
  const go=async t=>{const j=await quick(`https://itunes.apple.com/search?term=${encodeURIComponent(t)}&country=IN&entity=${q.album?'album':'song'}&limit=15`);
    return pickArt((j.results||[]).map(r=>({name:q.album?r.collectionName:r.trackName,who:r.artistName||'',also:r.collectionName,y:+String(r.releaseDate||'').slice(0,4),pic:okPic(String(r.artworkUrl100||'').replace('100x100bb','400x400bb')),page:okPage(r.collectionViewUrl||r.trackViewUrl||'')})).filter(x=>x.pic),q)};
  const t=q.album||q.song,x=await go(t+(q.who[0]?' '+q.who[0]:''))||(q.album&&q.who[0]?await go(t):null);return x?[x.pic,x.page||'https://music.apple.com/in/search?term='+encodeURIComponent(t),'Apple Music']:null;
}
async function byDeezer(q){
  const t=(q.album||q.song)+(q.who[0]&&!q.album?' '+q.who[0]:''),j=await jsonp(`https://api.deezer.com/search/${q.album?'album':'track'}?q=${encodeURIComponent(t)}&limit=15`);
  const x=pickArt((j.data||[]).map(r=>({name:r.title,who:r.artist?.name||'',also:'',y:0,pic:okPic(r.cover_big||r.album?.cover_big||''),page:okPage(r.link||'')})).filter(x=>x.pic),q);return x?[x.pic,x.page||'https://www.deezer.com','Deezer']:null;
}
const still=v=>[`https://i.ytimg.com/vi/${v}/mqdefault.jpg`,'https://www.youtube.com/watch?v='+v,'YouTube'];
/* a source that fails twice rests for a minute */
async function ask(n,f){const o=offAt[n];if(o?.n>=2&&Date.now()-o.t<6e4)return null;try{const x=await f();offAt[n]=null;return x}catch{offAt[n]={n:(offAt[n]?.n||0)+1,t:Date.now()};return null}}
/* four at a time, the newest wish first */
const line4=[];let busy4=0;
const queued=f=>new Promise(r=>{line4.push([f,r]);turn4()});
function turn4(){while(busy4<4&&line4.length){const [f,r]=line4.pop();busy4++;f().catch(()=>null).then(x=>{busy4--;r(x);turn4()})}}
/* big = worth a search by name; a small one makes do with the YouTube picture */
function cover(s,big){
  const k=ckey(s),hit=art.get(k);if(hit)return Promise.resolve(hit);
  const id=exact.get(k)||s.sp,v=vid(s)||seenV.get(k);if(!id&&v&&!big)return Promise.resolve(still(v));
  if(missed.has(k))return Promise.resolve(v?still(v):null);
  if(inAir.has(k))return inAir.get(k);
  const c=cr(s),one=k[0]==='s',w=k[0]==='w'&&WCL[k.slice(1)],q=w?{album:w[0],song:'',who:[w[1]],y:w[2]}:{album:one?'':albName(s),song:one?short(s.t):'',who:[...c.mu,...names(s.a)],y:s.y||c.y||0};
  const p=queued(async()=>{
    const x=id&&await ask('sp',()=>bySpotify(id))||(q.album||q.song)&&(await ask('am',()=>byApple(q))||await ask('dz',()=>byDeezer(q)));
    if(x){keepArt(k,x);return x}missed.add(k);return v?still(v):null}).finally(()=>inAir.delete(k));
  inAir.set(k,p);return p;
}
const loadPic=u=>new Promise(r=>{const i=new Image();i.alt='';i.decoding='async';i.referrerPolicy='no-referrer';i.onload=()=>r(/ytimg/.test(u)&&i.naturalWidth<=120?null:i);i.onerror=()=>r(null);i.src=u});
/* hang a cover in a box; if its picture is gone, try the YouTube one */
async function hang(e,s,big){
  let x=await cover(s,big),i=x&&await loadPic(x[0]);
  if(!i&&x&&x[2]!=='YouTube'){art.delete(ckey(s));const v=vid(s)||seenV.get(ckey(s));if(v){x=still(v);i=await loadPic(x[0])}}
  if(!i||!e.isConnected)return null;e.querySelector('img')?.remove();e.append(i);if(!calm)i.animate([{opacity:0},{opacity:1}],240);return x;
}
/* small ones are fetched as they come into view */
const eyeC=COVERS&&'IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){eyeC.unobserve(e.target);e.target.go?.()}},{rootMargin:'200px 0px'}):null;
const lookOut=(e,f)=>{e.go=f;if(eyeC)eyeC.observe(e);else setTimeout(f,60)};
const thumb=s=>{if(!COVERS)return null;const e=E('span',{cls:'th','aria-hidden':'true',style:'background:'+look(s).p});lookOut(e,()=>hang(e,s));return e};
/* an album on the wall */
const wall=(box,s)=>{if(COVERS&&s)lookOut(box,()=>hang(box,s,1));return box};
/* the big one lies on the cloth and opens where it came from */
const shownArt=new Map();
function sleeveOn(box,s,l){
  if(!COVERS||!box)return;const a=E('a',{cls:'sl',...out,hidden:true});dress(a,l);box.append(a);
  const set2=(x,i,quiet)=>{a.href=x[1];a.setAttribute('aria-label',`Cover of ${short(albName(s)||s.t)}, open it on ${x[2]}`);a.replaceChildren(i);a.hidden=false;if(!calm&&!quiet)a.animate([{opacity:0,scale:.9,rotate:'5deg'},{opacity:1,scale:1,rotate:'0deg'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})};
  const old=shownArt.get(s.id);if(old){const i=old[3].cloneNode();set2(old,i,1);return}
  (async()=>{let x=await cover(s,1),i=x&&await loadPic(x[0]);if(!i&&x&&x[2]!=='YouTube'){art.delete(ckey(s));const v=vid(s)||seenV.get(ckey(s));if(v){x=still(v);i=await loadPic(x[0])}}
    if(!i)return;shownArt.set(s.id,[...x,i]);if(shownArt.size>60)shownArt.delete(shownArt.keys().next().value);if(a.isConnected)set2(x,i.cloneNode())})();
}
/* an album without a song in hand */
const asSong=(k,t,who,y)=>({ck:k,id:'~'+k,t,a:who,f:t,y,m:1,th:[],g:0,v:'',sp:'',c:{al:k[0]==='h'?+k.slice(1):-1,ly:'',mu:who?[who]:[],y}});


/* ---------- the song's own page on Apple Music ---------- */
const appleM=new Map(Object.entries(COVERS?get('jukebox.apple',{}):{})), appleAir=new Map();let appleT=0;
/* apple.json from the GitHub job: {song: 'album.track'} */
let APPLE={};
const appleHit=s=>{const f=APPLE[s.id],m=typeof f==='string'&&/^(\d+)\.(\d+)$/.exec(f);if(m)return `https://music.apple.com/in/album/${fold1(short(s.t)).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'song'}/${m[1]}?i=${m[2]}`;const u=appleM.get(s.id);return typeof u==='string'?okPage(u):''};
/* an iPhone is sent to the Music app when the question says "media", so it is never said; if the answer is held back, ask the other way */
const itunes=async u=>{try{return await quick(u)}catch{return await jsonp(u)}};
function appleOf(s){
  const f0=appleHit(s);if(f0)return Promise.resolve(f0);const h=appleM.get(s.id);if(typeof h==='string')return Promise.resolve(okPage(h));if(h&&Date.now()-h<864e5)return Promise.resolve('');
  if(appleAir.has(s.id))return appleAir.get(s.id);
  const t=short(s.t),c=cr(s),who=[...names(s.a),...c.mu],f=s.f||'';
  const go=async term=>{const j=await itunes(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=IN&entity=song&limit=25`);let b='',bs=0;
    for(const r of j.results||[]){const u=okPage(r.trackViewUrl||'');if(!u||!alike(r.trackName,t))continue;const w=shares(who,r.artistName||''),al=f&&alike(r.collectionName,f),v=(w?3:0)+(al?2:0)+(akey(bare(r.trackName))===akey(bare(t))?1:0);if((w||al)&&v>bs){bs=v;b=u}}return b.replace(/&uo=\d+/,'')};
  const p=(async()=>{let bad=0,u='';try{u=await go(t+' '+lead(s))||(f?await go(t+' '+f):'')}catch{bad=1}
    if(!bad){appleM.set(s.id,u||Date.now());clearTimeout(appleT);appleT=setTimeout(()=>put('jukebox.apple',Object.fromEntries([...appleM].slice(-3000))),1200)}return u})().finally(()=>appleAir.delete(s.id));
  appleAir.set(s.id,p);return p;
}
/* ---------- faces ----------
   Asked live from Wikipedia, many names at a time. Its own short description has to say this is a poet, a singer or the like;
   otherwise no face is shown and the woven name stays. Nothing is stored but the address. */
const WIKI={'Shailendra':['Shailendra (lyricist)'],'Yogesh Gaud':['Yogesh (lyricist)'],'Neeraj':['Gopaldas Neeraj'],'Anjaan':['Anjaan (lyricist)'],'Sameer':['Sameer Anjaan','Sameer (lyricist)'],'Pradeep':['Kavi Pradeep'],'Mehboob Kotwal':['Mehboob Kotwal','Mehboob (lyricist)'],'Shahryar':['Akhlaq Mohammed Khan','Shahryar (poet)'],'Varun Grover':['Varun Grover (writer)'],'Raj Shekhar':['Raj Shekhar (lyricist)'],'Mirza Ghalib':['Ghalib'],'Ahmed Faraz':['Ahmad Faraz'],'Shah Abdul Latif':['Shah Abdul Latif Bhittai'],'Meera Bai':['Meera','Mirabai'],'Kusumagraj':['Kusumagraj','Vishnu Vaman Shirwadkar'],'Sant Tukaram':['Tukaram'],'Sant Dnyaneshwar':['Dnyaneshwar'],'Anvita Dutt':['Anvita Dutt','Anvita Dutt Guptan'],'Soumitra':['Kishor Kadam'],'Vayu':['Vayu (lyricist)'],'Arko':['Arko Pravo Mukherjee'],'Siddharth - Garima':['Siddharth–Garima'],'A.M. Turaz':['A. M. Turaz'],'P.K. Mishra':['P. K. Mishra (lyricist)','P. K. Mishra'],'Silk Route':['Silk Route (band)'],'Advaita':['Advaita (band)'],'Kunaal Verma':['Kunaal Vermaa'],'Jaani':['Jaani (lyricist)','Jaani (songwriter)'],'Shabbir Ahmed':['Shabbir Ahmed (lyricist)'],'S.H. Bihari':['S. H. Bihari'],'Kumaar':['Kumaar'],'KK':['KK (singer)'],'Björk':['Björk'],'Mina':['Mina (Italian singer)'],'Barbara':['Barbara (singer)'],'Bonga':['Bonga (musician)'],'Can':['Can (band)'],'Kino':['Kino (band)'],'Aquarium':['Aquarium (band)'],'Aurora':['Aurora (singer)'],'IU':['IU (entertainer)'],'Alif':['Alif (band)'],'Abing':['Abing'],'Nas':['Nas'],'Prince':['Prince (musician)'],'Blur':['Blur (band)'],'Yes':['Yes (band)'],'Boston':['Boston (band)'],'Slint':['Slint'],'Tool':['Tool (band)'],'Rush':['Rush (band)'],'Television':['Television (band)'],'Pulp':['Pulp (band)'],'Ride':['Ride (band)'],'Tricky':['Tricky (musician)'],'Anri':['Anri'],'Kodo':['Kodō (taiko group)'],'Vigen':['Vigen Derderian'],'Aref':['Aref Arefkia'],'Sattar':['Sattar (singer)'],'Googoosh':['Googoosh'],'Hayedeh':['Hayedeh'],'Warda':['Warda Al-Jazairia'],'Alcione':['Alcione Nazareth'],'Cartola':['Cartola'],'Mariza':['Mariza'],'Tinariwen':['Tinariwen'],'Bombino':['Bombino (musician)'],'Franco & TPOK Jazz':['Franco Luambo'],'Ketama':['Ketama (band)'],'Planxty':['Planxty'],'Clannad':['Clannad'],'The Chieftains':['The Chieftains'],'Pentangle':['Pentangle (band)']};
const faces=new Map(Object.entries(COVERS?get('jukebox.face',{}):{})), faceAsk=new Map();let faceT=0,faceS=0;
const RIGHT=/poet|lyric|song|sing|vocal|music|compos|writer|rapper|band|saint|mystic|playwright|author|novelist|screenwriter|guitar|pianist|violin|cell|sitar|sarod|flaut|flut|drum|percussion|trumpet|saxoph|bassist|duo|trio|quartet|ensemble|orchestra|qawwal|griot|kora|oud|player|DJ|group/i, WRONG=/album|\b(19|20)\d\d (film|song|novel)|song by|disambiguation|topics referred|given name|surname|genre|instrument\b/i;
function face(name,singer){
  if(!COVERS||!name)return Promise.resolve(null);const h=faces.get(name);if(Array.isArray(h))return Promise.resolve(okPic(h[0])?h:null);if(h&&Date.now()-h<12096e5)return Promise.resolve(null);
  if(!faceAsk.has(name)){let ok;const p=new Promise(r=>ok=r);faceAsk.set(name,{p,ok,singer});clearTimeout(faceT);faceT=setTimeout(askFaces,70)}
  return faceAsk.get(name).p;
}
async function askFaces(){
  const L=[...faceAsk].filter(([,x])=>!x.sent);let part=[],n=0;const parts=[part];
  for(const [name,x] of L){x.sent=1;const t=WIKI[name]||[name];if(n+t.length>45){parts.push(part=[]);n=0}part.push([name,x,t]);n+=t.length}
  for(const q of parts)if(q.length)await (async()=>{
    let to=new Map(),pg=new Map(),bad=0;
    try{const j=(await quick('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageimages%7Cdescription&piprop=thumbnail&pithumbsize=500&pilimit=50&titles='+encodeURIComponent(q.flatMap(x=>x[2]).join('|')),12000)).query||{};
      for(const x of [...(j.normalized||[]),...(j.redirects||[])])to.set(x.from,x.to);for(const x of j.pages||[])pg.set(x.title,x)}catch{bad=1}
    await Promise.all(q.map(async([name,x,ts])=>{let hit=null;
      for(let t of ts){for(let i=0;i<4&&to.has(t);i++)t=to.get(t);const p=pg.get(t),d=p?.description||'',u=okPic(p?.thumbnail?.source||'');if(u&&RIGHT.test(d)&&!WRONG.test(d)){hit=[u,'https://en.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_')),'Wikipedia'];break}}
      /* singers and bands may also be on Deezer under exactly the same name */
      if(!hit&&x.singer)hit=await ask('dz',async()=>{const j=await jsonp('https://api.deezer.com/search/artist?q='+encodeURIComponent(name)+'&limit=6');for(const r of j.data||[])if(akey(r.name||'')===akey(name)&&okPic(r.picture_big||'')&&!/\/artist\/\//.test(r.picture_big))return [okPic(r.picture_big),okPage(r.link||'')||'https://www.deezer.com','Deezer'];return null});
      if(hit||!bad)faces.set(name,hit||Date.now());faceAsk.delete(name);x.ok(hit)}));
    clearTimeout(faceS);faceS=setTimeout(()=>put('jukebox.face',Object.fromEntries([...faces].slice(-1500))),900)})();
}
/* a portrait in a box; the box stays hidden, or keeps its cloth, until a face is found */
const portrait=(name,cls,singer,href)=>{if(!COVERS)return null;const e=E(href?'a':'span',{cls:'face '+(cls||''),hidden:!/keep/.test(cls||'')});
  lookOut2(e,async()=>{const x=await face(name,singer),i=x&&await loadPic(x[0]);if(!i||!e.isConnected)return;if(href){e.href=x[1];e.target='_blank';e.rel='noopener';e.setAttribute('aria-label',`Photo of ${name}, open it on ${x[2]}`)}e.append(i);if(href)e.append(E('i',{text:x[2]}));e.hidden=false;if(!calm)i.animate([{opacity:0},{opacity:1}],260)});return e};
/* a hidden box is never seen, so its parent is watched instead */
const lookOut2=(e,f)=>setTimeout(()=>{const p=e.parentElement;if(!p)return;if(!eyeC){f();return}const o=new IntersectionObserver(s=>{if(s.some(x=>x.isIntersecting)){o.disconnect();f()}},{rootMargin:'300px 0px'});o.observe(p)},0);
/* ---------- a song, full size ---------- */
const hr=h=>{h%=24;return (h%12||12)+(h<12?' am':' pm')};
const VIA=new Map();
const NSS='http://www.w3.org/2000/svg';
const starIcon=()=>{const s=document.createElementNS(NSS,'svg'),p=document.createElementNS(NSS,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d','M12 2.8l2.8 6 6.5.8-4.8 4.5 1.3 6.5L12 17.4l-5.8 3.2 1.3-6.5L2.7 9.6l6.5-.8z');s.append(p);return s};
function starRow(s){
  const e=E('div',{cls:'stars'}),draw=()=>{const x=notes.get(s.id)||{s:0,n:''};
    e.replaceChildren(...[1,2,3,4,5].map(n=>E('button',{type:'button','data-n':n,cls:n<=x.s?'on':'','aria-label':n+(n===1?' star':' stars'),'aria-pressed':String(n===x.s),onclick:()=>{const v=n===x.s?0:n;write('notes','all','items',{[s.id]:v||x.n?{s:v,n:x.n}:0});buildMine();draw()}},starIcon())),
      E('button',{type:'button',cls:'nt',onclick:()=>noteSheet(s)},x.n?'Edit note':'Add a note'),...(x.n?[E('p',{text:x.n})]:[]))};draw();return e;
}
/* the doors out of a song: its album, songs like it, other singers, how to listen */
const doors=s=>{const a=albHref(s),v=VOF.get(s.id),shut=()=>dlg.open&&dlg.close();
  return E('div',{cls:'doors'},SENSE.has(s.id)&&E('button',{type:'button',onclick:()=>senseSheet(s)},'What it means'),a&&E('a',{href:a,onclick:shut},'Whole album'),E('a',{href:'#explore/like/'+s.id,onclick:shut},'More like this'),v!=null&&E('a',{href:'#explore/voices/'+v,onclick:shut},'Other voices'),GUIDE.has(s.id)&&E('button',{type:'button',onclick:()=>guideSheet(s)},'How to listen'))};
function topLine(s){
  const st=STEP.get(s.id),shut=()=>dlg.open&&dlg.close();
  if(st)return [E('a',{href:'#explore/paths/'+st.p.id,onclick:shut},st.p.name),`, step ${st.n+1} of ${st.p.steps.length}`+(st.p.id==='raag'&&st.h?`, best ${hr(st.h[0])} to ${hr(st.h[1])}`:'')];
  const g=GEN[gOf(s)];if(!g)return [];
  return [E('a',{href:'#explore/g/'+g.id,onclick:shut},g.name),whereFrom(s)&&whereFrom(s)!==g.name?', '+whereFrom(s):'',VIA.get(s.id)==='due'?', back as you asked':''];
}
function byLine(s){
  const c=cr(s),ex=inside(s.t),f=s.f&&s.f!==short(s.t)?s.f:'',a=albHref(s),y=s.y||c.y,rest=[];
  if(ex&&ex!==f)rest.push(ex);if(f)rest.push(a?E('a',{href:a,text:f,onclick:()=>dlg.open&&dlg.close()}):f);if(y)rest.push(String(y));
  return E('p',{cls:'by'},joined(names(s.a),nameLink),rest.flatMap(x=>[', ',x]));
}
function creditLine(s){const c=cr(s),own1=kept(s.id);if(!c.ly&&!c.mu.length&&!own1)return null;return E('p',{cls:'cr'},c.ly?['Words ',nameLink(c.ly)]:c.trad?'Words traditional':NOLY.has(s.id)?'No words, only music':own1&&COVERS&&['Words not known yet. ',E('button',{type:'button',style:'text-decoration:underline;font-weight:600',onclick:()=>wordsSheet(s)},'Add')],(c.ly||own1)&&c.mu.length>0&&'. ',c.mu.length>0&&['Music ',...joined(c.mu,nameLink)])}
function card(s,o={}){
  const l=look(s),own1=kept(s.id),t=short(s.t),n=t.length,f=fact(s);
  const c=dress(E('article',{cls:'card'}),l),cv=E('canvas',{'aria-hidden':'true'});
  c.style.setProperty('--fs',(n<13?58:n<20?48:n<30?39:n<42?33:28)+'px');
  const cl=E('div',{cls:'cloth'},cv,E('a',{cls:'tag',href:'#library'},odo(total()),E('span',{text:'songs'})),!o.sheet&&(deck.name?E('button',{cls:'from',type:'button',onclick:()=>{deck=fresh();deck.pos=deck.hist.length-1;advance(1)}},'Leave '+deck.name):E('button',{cls:'stretch',type:'button','aria-label':`How far from home: ${set.str} of 5`,onclick:stretchSheet},[1,2,3,4,5].map(i=>E('i',{cls:i<=set.str?'on':''})))));
  sleeveOn(cl,s,l);
  const act=own1?[E('button',{cls:'no',type:'button',onclick:()=>editSheet(s)},'Change folder'),!o.sheet&&E('button',{cls:'add',type:'button',onclick:()=>advance(1)},'Next song')]
    :[E('button',{cls:'no',type:'button',onclick:()=>{skip([s.id]);o.sheet?dlg.close():advance(1)}},'Not for me'),E('button',{cls:'lt',type:'button',onclick:()=>{giveTime(s);o.sheet?dlg.close():advance(1)}},'Later'),!o.sheet&&E('button',{cls:'nx',type:'button',onclick:()=>advance(1)},'Next'),E('button',{cls:'add',type:'button',onclick:e=>keep(s,c,e.currentTarget,o)},o.sheet?'Add to library':'Add')];
  const tl=topLine(s);
  c.append(cl,E('div',{cls:'panel'},tl.length>0&&E('p',{cls:'path'},tl),E('h1',{text:t}),byLine(s),creditLine(s),E('p',{cls:'why',text:why(s)}),pvText(s,null,'btn',undefined,1),buttons(s),own1&&starRow(s),doors(s),f[1]&&E('p',{cls:'fact'},E('b',{text:f[0]+'. '}),f[1]),E('div',{cls:'act'},act)));
  let pw=0,ph=0;c.paint=()=>{pw=cl.clientWidth;ph=cl.clientHeight;paint(cv,l,num(s.id)%9+1,innerWidth>=820&&!o.sheet?0:4)};
  /* the box settles once the typefaces arrive, so weave again if it moved */
  const ro=new ResizeObserver(()=>{if(!c.isConnected){ro.disconnect();return}if(cl.clientWidth&&(Math.abs(cl.clientWidth-pw)>3||Math.abs(cl.clientHeight-ph)>3))c.paint()});ro.observe(cl);
  return c;
}
/* adding: a thread runs across the cloth, then the count goes up */
function keep(s,c,b,o){
  b.disabled=true;b.textContent='Added';
  if(!calm){const y=E('div',{cls:'shuttle'}),k=c.querySelector('.cloth');k.append(y);const h=k.clientHeight;y.style.top=Math.min(h-5,70)+'px';y.animate([{transform:'scaleX(0)',transformOrigin:'right'},{transform:'scaleX(1)',transformOrigin:'right'}],{duration:380,easing:'ease-out',fill:'forwards'});setTimeout(()=>y.remove(),1300)}
  setTimeout(()=>{add([s.id]);roll()},calm?0:300);
  if(o.sheet)setTimeout(()=>dlg.close(),900);else setTimeout(()=>{if(deck.cur===s)advance(1)},calm?300:1500);
}

/* ---------- adding, hiding, moving, waiting ---------- */
const record=(s,p)=>{const c=cr(s),r={t:s.t,a:s.a,g:s.g,m:s.m,p:p||place(s),at:Date.now()};if(s.f)r.f=s.f;if(s.y||c.y)r.y=s.y||c.y;if(s.th?.length)r.h=s.th;if(s.v)r.v=s.v;if(s.sp)r.s=s.sp;if(c.ly&&!CRED.has(s.id))r.l=c.ly;return r};
const backAll=(c,ids)=>{const in_=new Map();for(const id of ids){let hit=0;for(const d of Object.keys(srv[c]||{}))if(srv[c][d].items?.[id]){(in_.get(d)||in_.set(d,{}).get(d))[id]=0;hit=1}for(const o of ops)if(o.c===c&&o.p[id]){(in_.get(o.d)||in_.set(o.d,{}).get(o.d))[id]=0;hit=1}if(!hit)(in_.get(month())||in_.set(month(),{}).get(month()))[id]=0}for(const [d,p] of in_)write(c,d,'items',p)};
function add(ids,path,ly){
  const items={};for(const id of ids){const s=by.get(id);if(s&&!kept(id)){items[id]=record(s,path);if(ly&&!cr(s).ly)items[id].l=ly}}
  const k=Object.keys(items),n=k.length;if(!n){toast('Already in your library');return 0}write('picks',slot('picks'),'items',items);const w=k.filter(i=>later.has(i));if(w.length)write('later','all','items',Object.fromEntries(w.map(i=>[i,0])));changed();
  toast(noSave?'This browser will not let me save. Leave private browsing and try again.':n===1?`Added, now on top of Library. You have ${fmt(total())} songs.`:`${n} songs added, now on top of Library. You have ${fmt(total())}.`,'Undo',()=>{backAll('picks',k);changed(1);toast('Taken back',0,0,'Taken back')},n===1?'Added':0);wantWords(k);return n;
}
function skip(ids){write('skips',slot('skips'),'items',Object.fromEntries(ids.map(i=>[i,1])));changed();toast('It will not come back','Undo',()=>{backAll('skips',ids);changed(1);toast('Back in your paths',0,0,'It will come back')},'Set aside')}
const WAIT=[3,10,30];
function giveTime(s){const n=(later.get(s.id)?.n||0)+1,d=WAIT[Math.min(n,3)-1];write('later','all','items',{[s.id]:{n,due:Date.now()+d*864e5,r:record(s)}});changed();
  toast(`It will come back in ${d} days`,'Undo',()=>{write('later','all','items',{[s.id]:0});changed(1);toast('Taken back',0,0,'Taken back')},`Back in ${d} days`)}
let toastT=0;
function toast(t,b,f,sm){const e=$('toast'),mini=sm&&tab==='play'&&!dlg.open;(dlg.open?dlg:document.body).append(e);e.className=mini?'mini low':document.querySelector('.addbar:not([hidden]),.stick')?'high':'';e.firstElementChild.textContent=mini?sm:t;const k=e.lastElementChild;k.hidden=!b;k.textContent=b||'';k.onclick=()=>{e.hidden=true;f&&f()};e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,b?7000:3000)}

/* ---------- Listen: what comes next ----------
   five sources, mixed by how far from home the person wants to go */
const fresh=()=>({name:'',list:null,path:null,hist:deck?.hist||[],pos:deck?.pos??-1,cur:deck?.cur||null,last:deck?.last||[],src:deck?.src||[]});
let deck={}, seen=get('jukebox.shown',{});deck=fresh();
const HM=h=>h<4?[8,0,15,2,14]:h<8?[10,9,0,14]:h<12?[3,9,4,11,10]:h<16?[11,1,4,12]:h<19?[7,9,14,1]:h<22?[8,1,7,11]:[8,0,15,7,14];
const fits=h=>{if(!h)return .4;const H=new Date().getHours()+new Date().getMinutes()/60;return (H>=h[0]&&H<h[1])||(H+24>=h[0]&&H+24<h[1])||(h[1]<h[0]&&(H>=h[0]||H<h[1]))?1:0};
const free=s=>s&&!kept(s.id)&&!skips.has(s.id)&&!later.has(s.id);
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const LEVEL=[['Close to home','Mostly India and its neighbours, beyond the films.'],['The next street','Half from here, half from everywhere else.'],['Across town','Mostly the world, in the moods and words you love.'],['Another country','Nearly all of it from elsewhere.'],['The far side','Gamelan, free jazz, throat singing. Bring patience.']];
/* songs of one kind of music, in the order they are worth hearing */
const inGen=new Map();
function genSongs(g){
  if(inGen.has(g.id)&&inGen.get(g.id).n===POOL.length)return inGen.get(g.id).l;
  const l=g.ids.map(i=>by.get(i)).filter(Boolean),sv=new Set(l.map(s=>s.id));
  for(const s of POOL)if(s.gi===g.i&&!sv.has(s.id)){l.push(s);sv.add(s.id)}
  inGen.set(g.id,{n:POOL.length,l});return l;
}
/* kinds of music just past the edge of what is known */
function edge(far){
  const o=[];for(const g of GEN){if(gn[g.i]>=3||g.lv>set.str+(far?1:0)&&set.str<5)continue;const w=g.adj.reduce((a,x)=>a+ln(Math.max(0,gn[GID.get(x)]-4)),0),home=w>=2.5||/^(india|words|sfolk|spop)$/.test(g.fam);if(far?!home:home)o.push([w,g])}
  return o.sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
const pickBest=(l,f,n=36)=>{let b=null,bs=-1e9;for(let i=0;i<Math.min(n,l.length);i++){const s=l[Math.random()*l.length|0],v=f(s)+Math.random()*1.4-((Date.now()-(seen[s.id]||0))/36e5<48?3:0);if(v>bs){bs=v;b=s}}return b};
function choose(){
  const done=new Set(deck.hist.map(s=>s.id));
  if(deck.list){const l=deck.list;for(let j=0;j<l.length;j++){deck.i=((deck.i??-1)+1)%l.length;const s=l[deck.i];if(!deck.only||free(s))return s}return null}
  if(deck.path){const p=PATHS.find(p=>p.id===deck.path),c=p.steps.map(x=>by.get(x.id)).filter(free);return c.find(s=>!done.has(s.id))||c[0]||null}
  /* songs that asked for time come first when their day arrives */
  for(const [id,x] of later)if(x.due<=Date.now()&&!done.has(id)&&!kept(id)&&!skips.has(id)&&by.get(id)){VIA.set(id,'due');return by.get(id)}
  return wander();
}
function put1(s,dir){
  const box=$('v-play'),old=box.querySelector('.card:last-of-type');deck.cur=s;
  if(!s){box.replaceChildren(dress(E('article',{cls:'card'},E('div',{cls:'panel',style:'margin:auto'},E('h1',{text:'You have heard everything here'}),E('p',{cls:'why',text:'Every song in this list is in your library, waiting for its day, or set aside.'}),E('div',{cls:'act'},E('button',{cls:'add',type:'button',onclick:()=>{deck=fresh();deck.pos=deck.hist.length-1;advance(1)}},'Hear something else')))),CL.ghazal));return}
  const st=STEP.get(s.id);if(st){deck.last=[...deck.last.filter(x=>x!==st.p.id),st.p.id].slice(-8)}
  seen[s.id]=Date.now();put('jukebox.shown',seen);put('jukebox.at',{id:s.id,t:Date.now()});
  const c=card(s);box.append(c);c.paint();
  if(old){if(dir&&!calm){const z={duration:300,easing:'cubic-bezier(.3,.7,.2,1)'};old.style.pointerEvents='none';old.animate([{transform:old.style.transform||'none'},{transform:`translateX(${-dir*104}%)`}],z).onfinish=()=>old.remove();c.animate([{transform:`translateX(${dir*104}%)`},{transform:'none'}],z)}else old.remove()}
  drag(c);
}
/* the same song again, with what has loaded since */
function redraw(){const s=deck.cur;if(!s||tab!=='play')return;const old=$('v-play').querySelector('.card:last-of-type');if(old?.style.transform)return;const y=old?.scrollTop||0,c=card(s);old?old.replaceWith(c):$('v-play').append(c);c.paint();c.scrollTop=y;drag(c)}
function advance(dir){
  if(dir<0){if(deck.pos>0){deck.pos--;put1(deck.hist[deck.pos],-1)}else snap();return}
  if(deck.pos<deck.hist.length-1){deck.pos++;put1(deck.hist[deck.pos],1);return}
  const s=choose();if(s){deck.hist.push(s);if(deck.hist.length>60)deck.hist.shift();deck.pos=deck.hist.length-1}put1(s,1);
}
const snap=()=>{const c=$('v-play').querySelector('.card:last-of-type');if(c?.style.transform){c.animate([{transform:c.style.transform},{transform:'none'}],{duration:180});c.style.transform=''}};
function drag(c){
  let x0=0,y0=0,on=0,dx=0,moved=0;c.ondragstart=e=>e.preventDefault();c.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault()}},true);
  c.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button)return;x0=e.clientX;y0=e.clientY;on=1;dx=0};
  c.onpointermove=e=>{if(!on)return;const x=e.clientX-x0,y=e.clientY-y0;if(on===1){if(Math.abs(x)<10&&Math.abs(y)<10)return;if(Math.abs(y)>=Math.abs(x)){on=0;return}on=2;try{c.setPointerCapture(e.pointerId)}catch{}}dx=x;c.style.transform=`translateX(${dx}px)`};
  const end=()=>{if(on===2){moved=1;setTimeout(()=>moved=0,60);if(dx<-70)advance(1);else if(dx>70)advance(-1);else snap()}on=0};
  c.onpointerup=end;c.onpointercancel=()=>{if(on===2)snap();on=0};
}
addEventListener('keydown',e=>{if(tab!=='play'||dlg.open||/input|select|textarea/i.test(e.target.tagName))return;if(e.key==='ArrowRight')advance(1);if(e.key==='ArrowLeft')advance(-1)});
/* only = new songs in the order given; otherwise a shuffle */
function playList(name,list,only){const a=only?list.filter(free):shuffle([...list]);if(!a.length){toast('Nothing new left here');return}deck=fresh();deck.name=name;deck.list=a;deck.only=only;deck.i=-1;const s=choose();deck.hist.push(s);deck.pos=deck.hist.length-1;deck.cur=null;$('v-play').replaceChildren();location.hash='play';put1(s,0)}
function openStep(p,s){deck=fresh();deck.path=p?p.id:null;deck.name=p?'path':'';if(!s)s=choose();if(s){deck.hist.push(s);deck.pos=deck.hist.length-1}$('v-play').replaceChildren();location.hash='play';put1(s,0)}
const setStretch=n=>{if(n!==set.str){set.str=n;setting({str:n})}};
function stretchSheet(){
  sheet(E('h2',{text:'How far from home?'}),E('p',{style:'color:var(--soft)',text:'This decides what Listen brings next, and what Explore suggests.'}),
    E('div',{cls:'lvl',style:'margin-top:8px'},LEVEL.map(([a,b],i)=>E('button',{type:'button','aria-pressed':String(set.str===i+1),onclick:()=>{setStretch(i+1);dlg.close();if(tab==='play'&&!deck.name){deck.hist=deck.hist.slice(0,deck.pos+1);advance(1)}else{gate=null;show()}}},E('span',{cls:'st','aria-hidden':'true'},[0,1,2,3,4].map(j=>E('i',{cls:j<=i?'on':''}))),E('span',{},E('b',{text:a}),E('span',{text:b}))))));
}
/* ---------- moving between pages ---------- */
const trail=[], scrolls=new Map();
const goBack=()=>{trail.length>1?history.back():location.hash=tab==='lyricists'?'lyricists':'explore'};
const backBtn=(t='Back')=>E('button',{cls:'back',type:'button',style:'text-decoration:underline',onclick:goBack},t);
const body=(...k)=>E('div',{cls:'sheetbody'},E('div',{cls:'w'},...k));
/* a band of cloth with a coloured block under it */
const headOf=(l,seed,...k)=>[E('div',{cls:'pathtop'},cloth(cv=>paint(cv,l,seed))),dress(E('div',{cls:'pathbody'},E('div',{cls:'w'},...k)),l)];

/* ---------- long lists to tick ----------
   groups: {h heading, p line, l songs, meta(s), n how many to show first} */
function tickList(groups,o={}){
  const on=new Set(), root=E('div',{cls:'tl'}), b=E('button',{cls:'btn fill',type:'button',style:'width:100%'}), bar=E('div',{cls:'addbar',hidden:true},E('div',{cls:'w'},b)), rows=[];
  const say=()=>{bar.hidden=!on.size;b.textContent=on.size===1?'Add 1 song':`Add ${on.size} songs`};
  const row=(s,i,g)=>{
    const k=kept(s.id),box=k?E('span',{cls:'kept',role:'img','aria-label':'In your library'}):E('input',{type:'checkbox','aria-label':'Tick '+s.t});
    if(!k){box.checked=on.has(s.id);box.onchange=()=>{box.checked?on.add(s.id):on.delete(s.id);say()}}
    const y=s.y||cr(s).y,m=(g.meta?g.meta(s):[s.a,s.f&&s.f!==short(s.t)?s.f:'',y||''].filter(Boolean).join(', '))+(k?', yours':'');
    const li=E('li',{},E('div',{cls:o.num?'trk':COVERS?'tick pic':'tick'},o.num&&pvBtn(s,()=>g.now||g.l,i+1),E('label',{cls:'bx'},box),!o.num&&pvBtn(s,()=>g.now||g.l),E('button',{type:'button',cls:'nm',onclick:()=>songSheet(s)},E('b',{text:short(s.t)}),E('span',{text:m})),hear(s)));
    li.k=k;return li};
  for(const g of groups){if(!g.l.length)continue;let n=g.n||30,gl1=g.now=g.sort?sorted(g.l,sortNow('songs','new')):g.l;const ul=E('ul',{cls:'rows'}),more=E('button',{cls:'btn',type:'button',style:'width:100%;margin:12px 0 4px'});
    const fill=()=>{const at=ul.children.length;gl1.slice(at,n).forEach((s,j)=>{const li=row(s,at+j,g);ul.append(li);rows.push({s,i:at+j,g,li})});const left=g.l.length-n;more.hidden=left<=0;more.textContent=`Show ${Math.min(left,40)} more`};more.onclick=()=>{n+=40;fill()};
    root.append(...[g.h&&E('h2',{},g.href?E('a',{href:g.href,text:g.h}):g.h),g.p&&E('p',{text:g.p}),g.l.length>1&&pvAll(()=>g.now||g.l),g.sort&&g.l.length>5&&sortBar('songs','new',k=>{gl1=g.now=sorted(g.l,k);for(let i=rows.length-1;i>=0;i--)if(rows[i].g===g)rows.splice(i,1);n=g.n||30;ul.replaceChildren();fill()}),ul,more].filter(Boolean));fill()}
  root.sync=()=>{for(const r of rows)if(r.li.k!==kept(r.s.id)){if(kept(r.s.id))on.delete(r.s.id);const li=row(r.s,r.i,r.g);r.li.replaceWith(li);r.li=li}say()};
  b.onclick=()=>{const ids=[...on];on.clear();if(add(ids))roll();root.sync()};
  return [root,bar];
}
const newOnly=l=>l.filter(s=>!skips.has(s.id)&&!kept(s.id));
const notSet=l=>l.filter(s=>!skips.has(s.id));

/* ---------- Explore ---------- */
const WAYS=[['','Atlas'],['genres','Genres'],['moods','Moods'],['world','World'],['time','Time'],['albums','Albums'],['voices','Voices'],['poets','Poets'],['paths','Paths'],['mix','Mix'],['new','New songs'],['tonight','Tonight'],['radio','Radio'],['today','Today']];
const ways=(k,h,p)=>[E('nav',{cls:'ways w','aria-label':'Ways to explore'},WAYS.map(([i,n])=>E('a',{href:i==='poets'?'#lyricists/poets':'#explore'+(i&&'/'+i),'aria-current':i===k?'page':null},n))),seek(),h&&E('header',{cls:'top sm w'},E('h1',{text:h}),p&&E('p',{text:p}))].filter(Boolean);
function drawExplore(k='',val=''){
  const v=$('v-explore');
  if(!ready.all){v.replaceChildren(E('header',{cls:'top w'},E('h1',{text:'Explore'}),E('p',{text:ready.fail?'This part did not load. Check your connection and open the page again.':'Unrolling the cloth…'})));return}
  if(k==='poets'){location.replace('#lyricists/poets');return}
  if(k==='g')return drawGenre(v,val);if(k==='moods')return drawMoods(v,val);if(k==='world')return drawWorld(v,val);if(k==='time')return drawTime(v,val);if(k==='albums')return drawAlbums(v);if(k==='album')return drawAlbum(v,val);
  if(k==='voices')return drawVoices(v,val);if(k==='paths')return drawPaths(v,val);if(k==='mix')return drawMix(v);if(k==='tonight')return drawTonight(v);if(k==='new')return drawNew(v);if(k==='genres')return drawGenres(v);if(k==='genre')return drawSub(v,val);if(k==='radio')return drawRadio(v);if(k==='today')return drawToday(v);if(k==='like')return drawLike(v,val);if(k==='who')return drawWho(v,decodeURIComponent(val));
  drawAtlas(v);
}
/* all of music in one strip: a lit patch for every kind that is known, a dark one for every kind that is not */
const nightDye=()=>['#24102e',...GEN.flatMap(g=>{const l=glook(g);return gn[g.i]?[l.c[0],l.c[1]===l.c[0]?l.c[4]:l.c[1]]:['#35223f','#48325a']})];
const nightFn=([W1,H1])=>{const n=GEN.length,cols=Math.max(1,Math.round(Math.sqrt(n*W1/H1))),rows=Math.ceil(n/cols),cw=W1/cols,ch=H1/rows;
  return (x,y)=>{const c=Math.floor(x/cw),r=Math.floor(y/ch),i=r*cols+c;if(i>=n)return 0;const u=x-Math.floor(c*cw),v=y-Math.floor(r*ch),a=Math.floor((c+1)*cw)-Math.floor(c*cw),b=Math.floor((r+1)*ch)-Math.floor(r*ch);if(u===a-1||v===b-1)return 0;const p=Math.abs(u-(a-2)/2),q=Math.abs(v-(b-2)/2),k=i%4;
    return 1+i*2+((k===0?p+q<Math.min(a,b)/2.6:k===1?Math.max(p,q)<Math.min(a,b)/5:k===2?md(u+v,4)<2:p<1.1||q<1.1)?1:0)}};
/* a taste of one kind of music: what is new to the person first */
const genTaste=g=>{const l=notSet(genSongs(g));return [...l.filter(s=>!kept(s.id)),...l.filter(s=>kept(s.id))].slice(0,8)};
/* the atlas is also the map of a taste: cloth is dyed where songs are kept, dark where there are none */
function drawAtlas(v){
  const known=GEN.filter(g=>gn[g.i]).length;
  const dial=E('div',{cls:'dial'}),next=E('div',{cls:'doors4'});
  const doorsNow=()=>{
    const near1=edge(),far1=edge(1),l=set.str>=4?[...near1.slice(0,2),...far1]:near1.slice(0,8),seen1=new Set(),pick=[];
    for(const g of mixed(l,day()+set.str))if(!seen1.has(g.fam)||l.length<6){seen1.add(g.fam);pick.push(g);if(pick.length===4)break}
    next.replaceChildren(...pick.map(g=>{const d=g.adj.map(x=>GEN[GID.get(x)]).sort((a,b)=>gn[b.i]-gn[a.i])[0],l=glook(g);
      return dress(E('a',{cls:'fold',href:'#explore/g/'+g.id},cloth(cv=>paint(cv,l,3)),E('span',{cls:'lb'},E('b',{text:g.name}),E('span',{text:gn[d.i]>=5?'Next to '+d.name:g.city}))),l)}).map((t,i)=>pvOver(t,pick[i].name,()=>genTaste(pick[i]))))};
  const dialNow=()=>{dial.replaceChildren(E('div',{role:'group','aria-label':'How far from home'},[1,2,3,4,5].map(i=>E('button',{type:'button','aria-label':`${i} of 5, ${LEVEL[i-1][0]}`,'aria-pressed':String(i===set.str),cls:i<=set.str?'on':'',onclick:()=>{setStretch(i);dialNow();doorsNow()}},E('i')))),E('b',{text:LEVEL[set.str-1][0]}))};
  dialNow();doorsNow();
  const quilt=FAM.map(([f,n])=>{const gs=GEN.filter(g=>g.fam===f).sort((a,b)=>gn[b.i]-gn[a.i]||a.i-b.i),h=gs.filter(g=>gn[g.i]).length;
    return [E('h3',{cls:'famh'},n,E('span',{text:h?`${h} of ${gs.length}`:'not yet'})),E('div',{cls:'quilt'},gs.map(g=>{const c=gn[g.i],l=glook(g),d=c?l:{...l,c:DARK,p:'#2f1d3b',i:'#efe4f6'};
      return dress(E('a',{cls:'patch'+(c>=100?' l':c>=10?' m':''),href:'#explore/g/'+g.id},E('span',{cls:'c'},cloth(cv=>paint(cv,d,2,0,0,2,2))),E('b',{text:g.name}),E('i',{text:c?fmt(c)+' kept':g.city})),d)}))]});
  v.replaceChildren(...ways('',`${GEN.length} kinds of music`,`From everywhere there is. You keep songs from ${known} of them.`),E('div',{cls:'night'},cloth(cv=>paint(cv,{c:nightDye()},1,0,nightFn,3))),
    E('div',{cls:'w dk'},E('h2',{text:'How far from home?'}),dial,next,E('h2',{text:'Your taste, on cloth'}),E('p',{text:'Dyed cloth is music you keep. The bigger the piece, the more you keep. Dark cloth is still waiting.'}),quilt,E('p',{cls:'note',style:'color:#d3c1de',text:'I placed your songs myself, from singers, folders and films, so a few may sit under the wrong cloth.'})));
}
const PATIENCE=['','Easy to like','Easy with a little time','Give it two listens','Takes patience','Hard at first'];
function drawGenre(v,id){
  const g=GEN[GID.get(id)];if(!g){location.hash='explore';return}
  const l=glook(g),all=notSet(genSongs(g)),nw=all.filter(s=>!kept(s.id)),c=gn[g.i],here=mine.filter(s=>gOf(s)===g.i);
  const extra=(SINCE||[]).filter(s=>gOf(s)===g.i&&free(s)&&s.p>=.45);
  if(!SINCE&&/^(coke|pakrock|indie|marfilm|hnow)$/.test(id))since().then(()=>location.hash==='#explore/g/'+id&&drawGenre(v,id)).catch(()=>{});
  const q=encodeURIComponent(g.name),mixUrl=set.on==='ytmusic'||set.on==='youtube'?'https://music.youtube.com/search?q='+q+'%20playlist':set.on==='apple'?'https://music.apple.com/in/search?term='+q+'%20playlist':'https://open.spotify.com/search/'+q+'/playlists';
  v.replaceChildren(...headOf(l,3,backBtn(),E('h1',{text:g.name}),E('p',{cls:'line',text:g.line}),
      E('p',{cls:'facts2'},E('span',{text:g.city}),E('span',{text:PATIENCE[g.lv]}),E('span',{text:c?`You keep ${fmt(c)}`:'None kept yet'})),earOf(g),E('p',{style:'margin-top:4px',text:'A way in: '+g.near+(/[.!?]$/.test(g.near)?'':'.')}),
      E('div',{cls:'acts'},rowButton(all.length?all:here,'go',1),nw.length>0&&E('button',{cls:'btn',type:'button',onclick:()=>playList(g.name,[...nw,...extra],1)},'One by one'),E('a',{cls:'btn',href:mixUrl,...out},'Ready-made mixes'))),
    body(...tickList([{h:'Start here',l:nw,n:24},{h:'Since 2021',l:extra.sort((a,b)=>b.p-a.p),n:12},{h:'You keep these',l:here,n:8,sort:1}]),
      branches(g),E('h2',{text:'Next door'}),E('div',{cls:'chips',style:'margin-top:6px'},g.adj.map(x=>E('a',{href:'#explore/g/'+x},GEN[GID.get(x)].name))),
      nw.some(s=>s.cc&&!/^(IN|PK)$/.test(s.cc))&&E('p',{cls:'note',text:'I chose these from memory. If a title is spelt differently on your app, the singer’s name will find it.'})));
}

/* ---------- the world ---------- */
let MAP=null;
const ccOf=s=>s.cc||GEN[gOf(s)]?.cc||'';
function unroll(j){const a=new Uint8Array(j.w*j.h);let p=0;for(let i=0;i<j.r.length;i+=2){a.fill(j.r[i],p,p+j.r[i+1]);p+=j.r[i+1]}MAP={...j,a,ix:Object.fromEntries(j.c.map((c,i)=>[c,i+2]))};return MAP}
async function drawWorld(v,cc){
  if(!MAP){v.replaceChildren(...ways('world','World'));try{unroll(await load('map'))}catch{v.append(E('p',{cls:'note w',text:'The map did not load. Try again.'}));return}if(!location.hash.startsWith('#explore/world'))return}
  const n={};for(const s of by.values())if(s.cc)n[s.cc]=(n[s.cc]||0)+1;for(const g of GEN)n[g.cc]=(n[g.cc]||0)+g.ids.length;
  const T=3,w=MAP.w*T,h=MAP.h*T,box=E('div',{style:`width:${w}px;height:${h}px`}),wrap=E('div',{cls:'mapbox',tabindex:'0',role:'img','aria-label':'A woven map of the world. Countries are also listed below.'},box);
  const cv=cloth(c=>{const sel=MAP.ix[cc];weave(c,MAP.w,MAP.h,T*2,(x,y)=>{const k=MAP.a[y*MAP.w+x];if(!k)return 0;if(k===1)return 1;if(k===sel)return 4;return ownC.get(MAP.c[k-2])?3:2},['#1b0f25','#3b2a48','#8b5fa3','#f0a31f','#ffffff'],2)});cv.style.cssText=`width:${w}px;height:${h}px`;box.append(cv);
  /* names go where there is room for them */
  const put2=[],lab=(c,on)=>{const [x,y]=MAP.at[MAP.ix[c]-2],t=CC[c],W2=t.length*7.4+12,r=[x*T-W2/2,y*T+4,x*T+W2/2,y*T+26];if(!on&&put2.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])||r[0]<0||r[2]>w)return;put2.push(r);box.append(E('span',{cls:on?'on':'',style:`left:${x*T}px;top:${y*T}px`,text:t}))};
  if(CC[cc])lab(cc,1);for(const c of Object.keys(n).filter(c=>MAP.ix[c]&&c!==cc).sort((a,b)=>n[b]-n[a]))lab(c);
  wrap.onclick=e=>{const r=box.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/T),y=Math.floor((e.clientY-r.top)/T);let k=MAP.a[y*MAP.w+x],c=k>1&&n[MAP.c[k-2]]?MAP.c[k-2]:'';if(!c){let b=17;MAP.c.forEach((q,i)=>{if(!n[q])return;const d=Math.hypot(MAP.at[i][0]-x,MAP.at[i][1]-y);if(d<b){b=d;c=q}})}if(c)location.hash='explore/world/'+c};
  const g=GEN.filter(g=>g.cc===cc||g.ids.some(i=>by.get(i)?.cc===cc)),songs=CC[cc]?[...by.values()].filter(s=>s.cc===cc&&!s.k2&&!skips.has(s.id)):[];
  const old=cc==='IN'||cc==='PK'?[]:songs;
  v.replaceChildren(...ways('world',CC[cc]||'World',CC[cc]?(ownC.get(cc)?`You keep ${fmt(ownC.get(cc))} songs from here.`:'Nothing from here in your library yet.'):`Drag the map and tap a place. ${Object.keys(n).length} countries have music here. The gold ones are already in your library.`),wrap);
  if(CC[cc]){const l=old.sort((a,b)=>kept(a.id)-kept(b.id));
    v.append(body(g.length>0&&E('h2',{text:'Kinds of music'}),E('div',{cls:'chips',style:'margin-top:6px;padding-bottom:4px'},g.map(x=>E('a',{href:'#explore/g/'+x.id},x.name))),
      l.length>0&&E('div',{cls:'acts',style:'margin-bottom:8px'},rowButton(l,'btn fill',1),E('button',{cls:'btn',type:'button',onclick:()=>playList(CC[cc],l,1)},'One by one'),E('a',{cls:'btn',href:'#explore/world'},'Another country')),
      ...tickList([{h:l.length?'Songs':'',l,n:40}])))}
  else v.append(E('div',{cls:'w dk'},E('h2',{text:'Or pick from the list'}),E('div',{cls:'chips',style:'margin-top:8px'},Object.keys(n).filter(c=>CC[c]).sort((a,b)=>CC[a].localeCompare(CC[b])).map(c=>E('button',{type:'button',onclick:()=>{location.hash='explore/world/'+c}},CC[c])))));
  const at=MAP.at[MAP.ix[CC[cc]?cc:'IN']-2];wrap.scrollLeft=at[0]*T-innerWidth/2;
}

/* ---------- the time machine ---------- */
const ERA=[['Before 1930','Old',0,1929,'First, music that somebody wrote down. Then, in 1902, Gauhar Jaan sang into a brass horn in Calcutta, and it could be kept.'],['1930s','30s',1930,1939,'Films learn to sing. Saigal in Calcutta, Robert Johnson in a Texas hotel room.'],['1940s','40s',1940,1949,'War, then Partition. Noor Jehan leaves Bombay, and Lata steps up to the microphone.'],['1950s','50s',1950,1959,'Poets take over Bombay’s films. New York plays bebop, Accra plays highlife.'],['1960s','60s',1960,1969,'Everyone hears everyone. A Beatle buys a sitar.'],['1970s','70s',1970,1979,'Pancham in Bombay, Fela in Lagos, Marley in Kingston, and disco everywhere.'],['1980s','80s',1980,1989,'Cassettes. Ghazals in every Indian home, synthesisers in everybody else’s.'],['1990s','90s',1990,1999,'Roja in 1992 changes how Indian films sound. Nusrat dies in 1997, at forty-eight.'],['2000s','00s',2000,2009,'Discs turn into files. In 2008 Coke Studio opens in Karachi.'],['2010s','10s',2010,2019,'The whole world’s music fits in one phone.'],['2020s','20s',2020,2029,'Still being written.']];
const eraOf=y=>y<1930?0:Math.min(10,Math.floor(y/10)-192);
function drawTime(v,val){
  const e=/^\d+$/.test(val)&&ERA[+val]?+val:4,[name,,a,b,line]=ERA[e],max=Math.max(1,...ERA.map((_,i)=>ownE[i]||0)),IN=s=>{const y=s.y||cr(s).y;return y>=a&&y<=b&&y>0};
  const place2=s=>{const g=GEN[gOf(s)];return s.cc&&!/^(IN|PK)$/.test(s.cc)?CC[s.cc]:g?.fam==='spop'&&/^(hgold|h70|h90|hnow)$/.test(g.id)?'Bombay films':g?g.name:'Elsewhere'};
  const m=new Map();for(const s of by.values()){if(s.k2||!IN(s)||!free(s))continue;const p=place2(s);let q=m.get(p);if(!q)m.set(p,q=new Map());q.set(s.id,s)}
  const gs=[...m].map(([h,q])=>({h,l:[...q.values()].sort((x,y)=>(y.r||0)-(x.r||0)||near(y)-near(x)),n:h==='Bombay films'?14:6})).sort((x,y)=>(x.h==='Bombay films')-(y.h==='Bombay films')||y.l.length-x.l.length),all=gs.flatMap(g=>g.l.slice(0,g.h==='Bombay films'?14:4));
  v.replaceChildren(...ways('time'),
    E('div',{cls:'w'},E('nav',{cls:'eras','aria-label':'Decades'},ERA.map((x,i)=>E('a',{href:'#explore/time/'+i,'aria-current':i===e?'page':null,'aria-label':`${x[0]}, you keep ${ownE[i]||0}`},E('i',{style:`height:${Math.max(4,Math.round(78*Math.sqrt((ownE[i]||0)/max)))}px`}),x[1]))),
      E('div',{cls:'huge',text:name}),E('p',{style:'font-size:18px;max-width:46ch;margin:6px 0 4px',text:line}),E('p',{style:'font-weight:600;margin-bottom:18px;color:#e2d3ec',text:ownE[e]?`You keep ${fmt(ownE[e])} songs from then.`:'You keep nothing from then yet.'})),
    body(E('div',{cls:'acts',style:'margin-top:0'},rowButton(all),E('button',{cls:'btn',type:'button',onclick:()=>playList(name,all,1)},'One by one'),E('button',{cls:'btn',type:'button',onclick:()=>playlistSheet(name,all)},'Send to Spotify')),...tickList(gs)));
}

/* ---------- albums ---------- */
const sleeveLook=(k,g)=>g>=0?glook(GEN[g]):PALS[num(k)%PALS.length];
const keptOf=ids=>ids.filter(kept).length;
/* the songs of an album tile, the best loved first, five at most */
const tileSongs=async ref=>{if(ref[0]==='w'){const w=WCL[+ref.slice(1)];return w?w[6].map(i=>by.get(i)).filter(Boolean).slice(0,5):[]}const a=await album(+ref.slice(1));return [...a.songs].sort((x,y)=>(y.r||0)-(x.r||0)).slice(0,5)};
const sleeve=(href,t,sub,l,k,as)=>{const a=sleeve0(href,t,sub,l,k,as),m=/album\/([hw]\d+)$/.exec(href);return m?pvOver(a,t,()=>tileSongs(m[1])):a};
const sleeve0=(href,t,sub,l,k,as)=>E('a',{cls:'sleeve',href},wall(E('span',{cls:'c',style:'display:block'},cloth(cv=>paint(cv,l,num(t)%9+1,0,0,3,2))),as),E('b',{text:t}),E('span',{text:sub}),k&&E('span',{text:k}));
const HK2=['suzani','ikat','quilt','swing','jaal','ajrakh','damask','phulkari','leheriya','kantha','jamdani','temple','paithani','mashru','bandhani'];
const hindiLook=t=>({...PALS[num(t)%PALS.length],k:HK2[num(t+'x')%HK2.length]});
function drawAlbums(v){
  const h=SHELF.map(a=>({ref:a[0],t:a[1],y:a[2],mu:a[3].map(i=>N[i]),ids:a[5],k:keptOf(a[5])})),none=h.filter(a=>a.k<=1),some=h.filter(a=>a.k>1);
  const grid=(l,f)=>{let n=12;const g=E('div',{cls:'sleeves'}),b=E('button',{cls:'btn',type:'button',style:'width:100%;margin-top:14px;border-color:#8d739f'});const fill=()=>{g.append(...l.slice(g.children.length,n).map(f));b.hidden=l.length<=n;b.textContent=`Show ${Math.min(24,l.length-n)} more`};b.onclick=()=>{n+=24;fill()};fill();return [g,b]};
  const hs2=a=>sleeve('#explore/album/h'+a.ref,a.t,a.mu.join(', ')+', '+a.y,hindiLook(a.t),a.k?`You keep ${a.k} of ${a.ids.length}`:`${a.ids.length} songs, all new`,COVERS&&asSong('h'+a.ref,a.t,a.mu[0]||'',a.y));
  v.replaceChildren(...ways('albums','Albums','Heard whole, in order, the way they were made.'),E('div',{cls:'w dk',style:'padding-bottom:28px'},
    E('h2',{text:'From the rest of the world'}),grid(mixed(WCL.map((a,i)=>[a,i]),day()),([a,i])=>sleeve('#explore/album/w'+i,a[0],a[1]+', '+a[2],glook(GEN[GID.get(a[3])]),keptOf(a[6])?`You keep ${keptOf(a[6])} of ${a[6].length}`:'',COVERS&&asSong('w'+i,a[0],a[1],a[2]))),
    E('h2',{text:'Hindi albums you have hardly opened'}),E('p',{text:'Loved from the first song to the last.'}),grid(mixed(none,day()),hs2),
    E('h2',{text:'Ones you know, to hear again whole'}),grid(some,hs2)));
}
/* track lists come in files of 110 albums, fetched only when one is opened */
async function album(ref){
  const f=Math.floor(ref/1000);if(!ALB.has(f))ALB.set(f,load('al-'+String(f).padStart(2,'0')).catch(e=>{ALB.delete(f);throw e}));const a=(await ALB.get(f))[ref%1000];if(!a)throw 0;
  const ls=a[3].map(i=>N[i]),mu=a[2].map(i=>N[i]);
  return {t:a[0],y:a[1],mu,ly:ls,film:a[5],songs:a[4].map(x=>reg({id:x[4],t:x[0],a:x[1],f:a[0],y:a[1],v:x[2],r:x[3],m:x[6],th:[],g:a[5]?0:4,sp:'',film:a[5],k2:1,c:{al:ref,ly:x[5]?N[x[5]]:ls.length===1?ls[0]:'',mu,y:a[1]}})),stars:a[4].map(x=>x[3])};
}
async function drawAlbum(v,val){
  const k=val[0],id=val.slice(1),here='#explore/album/'+val;let A;
  if(k==='h'){v.replaceChildren(E('p',{cls:'note w',style:'color:#fff',text:'Opening the album…'}));try{A=await album(+id)}catch{v.replaceChildren(E('div',{cls:'w',style:'padding-block:20px'},backBtn(),E('p',{text:'The album did not load. Check your connection and try again.'})));return}if(location.hash!==here)return}
  else if(k==='w'&&WCL[id]){const w=WCL[id];A={t:w[0],by:w[1],y:w[2],line:w[5],g:GID.get(w[3]),mu:[],ly:[],songs:w[6].map(i=>by.get(i)).filter(Boolean)}}
  else return drawLoose(v,mine.find(s=>s.id===id)||by.get(id));
  if(k==='h')A.songs=[...A.songs,...ownRest(A)];
  const draw=(st,extra)=>{
  const l=A.g>=0?glook(GEN[A.g]):hindiLook(A.t),n=keptOf(A.songs.map(s=>s.id)),q=encodeURIComponent(A.t+' '+(A.by||A.mu[0]||'')),nw=A.songs.filter(s=>!kept(s.id)),lov=new Set(A.songs.filter((s,i)=>(A.stars?.[i]||0)>=42));
  v.replaceChildren(...headOf(l,num(A.t)%9+1,backBtn(),E('h1',{text:A.t}),E('p',{cls:'line'},A.by?nameLink(A.by):joined(A.mu,nameLink),A.y?', '+A.y:''),A.ly.length>0&&E('p',{},'Words ',joined(A.ly.slice(0,4),nameLink)),A.line&&E('p',{style:'margin-top:8px;font-size:17px;max-width:54ch',text:A.line}),
      E('p',{cls:'facts2'},E('span',{text:`${A.songs.length} songs`}),E('span',{text:n?`You keep ${n}`:'None kept yet'})),E('p',{role:'status',cls:'albst',text:st||''}),
      E('div',{cls:'acts'},A.songs.some(vid)?rowButton(A.songs,'go',1):E('a',{cls:'go',href:'https://music.youtube.com/search?q='+q,...out},'Find it on YouTube Music'),E('a',{cls:'btn',href:'https://open.spotify.com/search/'+q+'/albums',...out},'Album on Spotify'),wholeButton(A.songs),A.songs.length>1&&E('button',{cls:'btn',type:'button',onclick:()=>playList(A.t,A.songs,1)},'One by one'))),
    body(...tickList([{l:A.songs,n:60,meta:s=>[s.a===A.by?'':s.a,lov.has(s)?'well loved':''].filter(Boolean).join(', ')||A.by||''}],{num:1}),
      A.g>=0&&E('h2',{text:'More of this kind'}),A.g>=0&&E('div',{cls:'chips',style:'margin-top:6px'},E('a',{href:'#explore/g/'+GEN[A.g].id},GEN[A.g].name))));
  sleeveOn(v.querySelector('.pathtop'),asSong(val,A.t,A.by||A.mu[0]||'',A.y),l)};
  const old=albMore.get(val);if(old){A.songs=[...A.songs,...old];draw();return}
  draw(COVERS?'Checking for songs missing from this list…':'');if(!COVERS)return;
  let more=null;try{more=await restOf(val,A)}catch{}if(location.hash!==here)return;const st=v.querySelector('.albst');
  if(!more){if(st)st.textContent='Could not check for missing songs just now.';return}
  if(!more.length){if(st)st.textContent='';return}
  const put1=()=>{A.songs=[...A.songs,...more];draw(more.length===1?'1 more song found and added to this list.':`${more.length} more songs found and added to this list.`)};
  /* never wipe ticks somebody has already made */
  if(v.querySelector('.tl input:checked')&&st)st.replaceChildren(E('button',{cls:'btn',type:'button',onclick:put1},`Show ${more.length} more songs`));else put1();
}
/* ---------- one song, many voices ---------- */
function drawVoices(v,val){
  const x=VOX[+val];
  if(val===''||!x){
    v.replaceChildren(...ways('voices','Voices',`${VOX.length} songs, each by two singers or more. Hear what stays and what changes.`),
      body(E('ul',{cls:'rows'},VOX.map((x,i)=>linkRow(x[0],and([...new Set(x[3].map(y=>lead(by.get(y[0])||{a:''})))].filter(Boolean)),x[3].length,'#explore/voices/'+i)))));return}
  const S=x[3].map(([i,y])=>({s:by.get(i),y})).filter(q=>q.s),l=look(S[0].s);
  v.replaceChildren(...headOf(l,4,backBtn(),E('h1',{text:x[0]}),E('p',{cls:'line',text:x[2]}),E('p',{},poet(x[1])?nameLink(x[1]):x[1]),
      E('div',{cls:'acts'},S.filter(q=>vid(q.s)).length>1?rowButton(S.map(q=>q.s),'go',1):E('a',{cls:'go',href:'https://www.youtube.com/results?search_query='+encodeURIComponent(x[0]),...out},'Find them on YouTube'),E('button',{cls:'btn',type:'button',onclick:()=>playList(x[0],S.map(q=>q.s))},'One by one'))),
    body(...tickList([{h:'In order',l:S.map(q=>q.s),meta:s=>{const q=S.find(q=>q.s===s);return [s.a,q.y||''].filter(Boolean).join(', ')}}]),E('p',{cls:'note',text:'Older years are close, not exact.'})));
}

/* ---------- paths ---------- */
const got=p=>p.steps.filter(x=>picks.has(x.id)).length;
function drawPaths(v,id){
  const p=PATHS.find(p=>p.id===id);
  if(!p){
    v.replaceChildren(...ways('paths','Paths','Each one starts from songs you already keep, and every step goes a little deeper.'),
      E('div',{cls:'shelf'},PATHS.map(p=>{const n=got(p),l=CL[p.id];return dress(E('a',{cls:'fold',href:'#explore/paths/'+p.id},cloth(cv=>paint(cv,l,3)),E('span',{cls:'lb'},E('b',{text:p.name}),E('span',{text:n?`${n} of ${p.steps.length} added`:`${p.steps.length} songs`}))),l)})));return}
  const l=CL[p.id];
  v.replaceChildren(E('div',{cls:'pathtop'},cloth(cv=>paint(cv,l,3))),dress(E('div',{cls:'pathbody',style:'min-height:80%'},E('div',{cls:'w'},backBtn('All paths'),E('h1',{text:p.name}),E('p',{cls:'line',text:p.line}),
    E('button',{cls:'go',type:'button',onclick:()=>openStep(p)},got(p)?'Carry on':'Start listening'),
    E('ul',{cls:'steps'},p.steps.map(x=>{const s=by.get(x.id),h=picks.has(x.id);return E('li',{},E('button',{type:'button',cls:h?'have':'',onclick:()=>openStep(p,s)},E('span',{cls:'k','aria-hidden':'true'}),E('span',{},E('b',{text:s.t}),E('span',{text:s.a+(h?', in your library':skips.has(x.id)?', set aside':later.has(x.id)?', coming back later':'')}))))})))),l));
}

/* ---------- mix your own ---------- */
let mixer={m:'',t:'',o:'',e:'',l:'',w:'new'};
const ORG=[['film','Hindi films'],['ind','India, beyond films'],['pak','Pakistan'],['world','The rest of the world']];
const orgOf=s=>{const g=GEN[gOf(s)];if(!g)return s.g===0?'film':'';if(/^(hgold|h70|h90|hnow)$/.test(g.id))return 'film';const c=s.cc||g.cc;return c==='IN'?'ind':c==='PK'?'pak':'world'};
function drawMix(v){
  const res=E('div',{}),cntL=E('p',{style:'font-weight:600;font-size:18px;margin:16px 0 0'});
  const sel=(k,n,opts)=>E('label',{cls:'fld'},n,E('select',{id:'mx-'+k,onchange:e=>{mixer[k]=e.target.value;run()}},E('option',{value:'',text:'Any'}),opts.map(([i,t])=>E('option',{value:i,text:t,selected:String(i)===mixer[k]}))));
  const ps=POETS.filter(p=>ownL.get(p.w)>=5||POOL.some(s=>s.c.ly===p.w)).map(p=>[p.w,p.n]).sort((a,b)=>a[1].localeCompare(b[1]));
  const seg3=E('div',{cls:'sg3',role:'group','aria-label':'Which songs'}),segNow=()=>seg3.replaceChildren(...[['new','New to me'],['mine','Mine'],['both','Both']].map(([i,n])=>E('button',{type:'button','aria-pressed':String(mixer.w===i),onclick:()=>{mixer.w=i;segNow();run()}},n)));segNow();
  function run(){
    const M=mixer,src=M.w==='mine'?mine:M.w==='new'?[...by.values()].filter(s=>free(s)&&!s.k2):[...mine,...[...by.values()].filter(s=>free(s)&&!s.k2)];
    const l=src.filter(s=>{if(M.m!==''&&!feelOf(s).includes(M.m))return false;if(M.t!==''&&!s.th?.includes(+M.t))return false;if(M.o&&orgOf(s)!==M.o)return false;const c=cr(s);if(M.l&&c.ly!==M.l)return false;if(M.e!==''){const y=s.y||c.y;if(!y||eraOf(y)!==+M.e)return false}return true});
    const any=Object.entries(M).some(([k,x])=>k!=='w'&&x!==''),o=l.map(s=>[near(s)+Math.random()*2.5,s]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
    cntL.textContent=!l.length?'Nothing fits all of that. Loosen one of them.':l.length===1?'1 song fits':`${fmt(l.length)} songs fit`;
    const nm=[M.l,M.m!==''&&FE.get(M.m).n,M.t!==''&&THEMES[M.t],M.o&&ORG.find(x=>x[0]===M.o)[1],M.e!==''&&ERA[M.e][0]].filter(Boolean).join(', ')||'My mix';
    res.replaceChildren(...(l.length?[E('div',{cls:'acts'},rowButton(o),E('button',{cls:'btn',type:'button',onclick:()=>playList(nm,o)},'One by one'),E('button',{cls:'btn',type:'button',onclick:()=>playlistSheet(nm,o)},'Send to Spotify')),...tickList([{l:any?o:o.slice(0,60),n:30}])]:[]));
  }
  v.replaceChildren(...ways('mix','Mix','Say what you want. Leave the rest as Any.'),
    body(E('div',{cls:'sels'},sel('m','Mood',FEEL.map(f=>[f[0],f[1]])),sel('t','About',THEMES.map((m,i)=>[i,m])),sel('o','From',ORG),sel('e','Years',ERA.map((x,i)=>[i,x[0]])),E('div',{style:'grid-column:1/-1'},sel('l','Words by',ps))),seg3,cntL,res));run();
}

/* ---------- tonight ---------- */
let spinN=get('jukebox.tonight',{d:0,n:0});
function evening(){
  const sd=day()*13+spinN.n*101+set.str,H=new Date().getHours(),hm=HM(H<16?20:H),used=new Set(),take=(l,why2,f)=>{const c=mixed(l.filter(s=>vid(s)&&!used.has(s.id)&&!used.has(lead(s))),sd+used.size).slice(0,60).sort((a,b)=>f(b)-f(a)).slice(0,6),s=c[Math.floor(hs(sd,used.size+3)*c.length)];if(!s)return null;used.add(s.id);used.add(lead(s));return {s,w:why2}};
  const M=s=>hm.includes(s.m)?1.5:0,st=s=>(notes.get(s.id)?.s||3)*.8,nw=[...POOL,...OLD].filter(free),deep=[...by.values()].filter(s=>{const g=GEN[gOf(s)];return free(s)&&g&&g.lv>=Math.min(4,1+set.str)-1&&g.lv<=set.str+1&&gn[g.i]<60&&!s.k2});
  return [take(mine,'Something you know, to start',s=>st(s)+M(s)+near(s)*.3),take(nw,'The same kind of pen, a new song',s=>near(s)+M(s)),take(mine,'An old friend',s=>st(s)+M(s)),take(nw,'One that got away',s=>near(s)*.8+M(s)),take(deep,'A step further out',s=>2-Math.abs((GEN[gOf(s)]?.lv||3)-set.str)),take(deep,'The deep one. Lights down.',s=>(GEN[gOf(s)]?.lv||1)),take(mine.filter(s=>[0,2,4,8,9,15].includes(s.m)),'Home again',s=>st(s)+near(s)*.3)].filter(Boolean);
}
function drawTonight(v){
  if(spinN.d!==day())spinN={d:day(),n:0};const set7=evening(),l=set7.map(x=>x.s),L0=CL.ghazal;
  const steps=E('ol',{cls:'steps3'},E('li',{text:'Say “Alexa, connect to my phone”. The first time, say “Alexa, pair” and pick the Echo in your phone’s Bluetooth list.'}),E('li',{text:'Tap Play the evening. All seven play in a row, through the Echo.'}),E('li',{},'Or keep it: ',E('button',{type:'button',style:'text-decoration:underline;font-weight:600;min-height:44px',onclick:()=>playlistSheet('Tonight',l)},'make it a playlist'),' and ask Alexa for it by name.'));
  const root=E('ul',{cls:'setl'},set7.map((x,i)=>{const s=x.s,k=kept(s.id);return E('li',{cls:COVERS?'pic':null},E('em',{text:String(i+1)}),pvBtn(s,()=>l),E('button',{type:'button',onclick:()=>songSheet(s)},E('b',{text:short(s.t)}),E('span',{},E('span',{text:s.a}),E('span',{style:'color:var(--text)',text:x.w}))),k?E('span',{cls:'mt',style:'font-weight:600;color:var(--soft)',text:'Yours'}):E('button',{cls:'back',type:'button',style:'text-decoration:underline',onclick:e=>{const b=e.currentTarget;if(add([s.id])){roll();b.textContent='Added';b.disabled=true}}},'Add'))}));
  v.replaceChildren(...ways('tonight'),...headOf(L0,5,E('h1',{text:'Seven songs, about half an hour'}),E('p',{cls:'line',text:'It starts at home, wanders off, and brings you back.'}),
      E('div',{cls:'acts'},E('a',{cls:'go',href:rowUrl(l),...out},'Play the evening'),E('button',{cls:'btn',type:'button',onclick:()=>{spinN.n++;put('jukebox.tonight',spinN);drawTonight(v)}},'Another evening'),E('button',{cls:'btn',type:'button',onclick:stretchSheet},'How far from home'))),
    body(pvAll(()=>l),root,E('h2',{text:'On your Echo'}),steps));
}

/* ---------- more like this ---------- */
function drawLike(v,id){
  const s=by.get(id)||mine.find(x=>x.id===id);if(!s){location.hash='explore';return}
  const c=cr(s),g=GEN[gOf(s)],used=new Set([s.id]),y=s.y||c.y,al=c.al;
  const score=x=>{const d=cr(x),yy=x.y||d.y;return (x.m===s.m?1.4:0)+(x.th||[]).filter(t=>s.th?.includes(t)).length*1.1+(gOf(x)===g?.i?1:0)+(y&&yy&&Math.abs(y-yy)<=8?.8:0)+(d.mu.some(m=>c.mu.includes(m))?.7:0)+(x.r>=40?(x.r-38)*.08:0)+near(x)*.12+hs(num(x.id),num(s.id)%97)*.5};
  const pool=[...by.values()].filter(x=>free(x)&&!x.k2&&!(al>=0&&cr(x).al===al));
  const take=(f,n)=>{const cap=new Map(),o=[];for(const x of pool.filter(x=>!used.has(x.id)&&f(x)).map(x=>[score(x),x]).sort((a,b)=>b[0]-a[0]).map(q=>q[1])){const k=lead(x),z=cap.get(k)||0;if(z>=6&&n>8)continue;cap.set(k,z+1);o.push(x);used.add(x.id);if(o.length>=n)break}return o};
  const groups=[],sg=new Set(names(s.a).map(akey));
  if(c.ly)groups.push({h:'The same pen',p:'Words by '+c.ly+'.',href:whoHref(c.ly),l:take(x=>cr(x).ly===c.ly,14),n:7});
  if(c.mu.length)groups.push({h:'The same composer',p:'Music by '+and(c.mu)+'.',l:take(x=>cr(x).mu.some(m=>c.mu.includes(m)),14),n:7});
  if(sg.size)groups.push({h:'The same voice',p:and(names(s.a))+'.',l:take(x=>names(x.a).some(n=>sg.has(akey(n))),14),n:7});
  if(g)groups.push({h:'The same kind',p:g.name+(s.m>=0?', '+MOODS[s.m].toLowerCase()+' first.':'.'),href:'#explore/g/'+g.id,l:take(x=>gOf(x)===g.i,24),n:12});
  if(g&&set.str>1){const a=new Set(g.adj.map(x=>GID.get(x)));if(set.str>=4)for(const x of g.adj)for(const z of GEN[GID.get(x)].adj)a.add(GID.get(z));a.delete(g.i);groups.push({h:'A little further out',p:and(g.adj.map(x=>GEN[GID.get(x)].name))+'.',l:take(x=>a.has(gOf(x)),6+set.str*3),n:6+set.str})}
  const all=groups.flatMap(q=>q.l),l=look(s);
  v.replaceChildren(...headOf(l,num(s.id)%9+1,backBtn(),E('p',{style:'font-weight:600;margin-top:2px',text:'More like'}),E('h1',{text:short(s.t)}),E('p',{cls:'line',text:s.a}),
      E('div',{cls:'acts'},all.some(vid)?rowButton(all,'go'):null,all.length>0&&E('button',{cls:'btn',type:'button',onclick:()=>playList('this mood',mixed(all,num(s.id)),1)},'One by one'),E('button',{cls:'btn',type:'button',onclick:stretchSheet},'How far from home'))),
    body(all.length?tickList(groups):E('p',{text:'I have nothing close to this one yet.'})));
}

/* ---------- anyone who sang, wrote or composed ---------- */
const barRow=(n,c,max,col,href)=>E('a',{cls:'thr',href:href||whoHref(n),style:`--c:${col}`},E('span',{},E('b',{style:'font-weight:600',text:n}),E('span',{text:fmt(c)})),E('i',{style:`width:${Math.max(4,Math.round(100*c/max))}%`}));
const bars=(l,col)=>{const m=Math.max(...l.map(x=>x[1]));return E('div',{},l.map(([n,c])=>barRow(n,c,m,col)))};
function drawWho(v,name){
  const k=akey(name),p=PK.get(k);if(p){history.replaceState(null,'','#lyricists/'+p.k);show();return}
  const role={s:0,m:0,l:0},co=new Map(),hit=s=>{const c=cr(s);let h=0;const sn=names(s.a);if(sn.some(n=>akey(n)===k)){role.s++;h=1}if(c.mu.some(n=>akey(n)===k)){role.m++;h=1}if(c.ly&&akey(c.ly)===k){role.l++;h=1}if(h)for(const [n,r] of [...sn.map(n=>[n,'sang']),...c.mu.map(n=>[n,'composed']),...(c.ly?[[c.ly,'wrote']]:[])])if(akey(n)!==k){const o=co.get(akey(n))||{n,c:0,r:{}};o.c++;o.r[r]=(o.r[r]||0)+1;co.set(akey(n),o)}return h};
  const have=mine.filter(hit),nw=[...by.values()].filter(s=>free(s)&&!s.k2&&hit(s)).sort((a,b)=>(b.r||0)-(a.r||0)||near(b)-near(a));
  const l=PALS[num(k)%PALS.length],top=[...co.values()].sort((a,b)=>b.c-a.c).slice(0,8),did=[role.s&&'sings',role.m&&'composes',role.l&&'writes'].filter(Boolean);
  v.replaceChildren(...headOf({...l,k:HK2[num(k)%HK2.length]},3,backBtn(),portrait(name,'big',1,1),E('h1',{text:name}),PINFO.has(k)?E('p',{cls:'line',text:[poetYears(PINFO.get(k)),PINFO.get(k).line].join('. ')}):E('p',{cls:'line',text:did.length?did.join(', ')[0].toUpperCase()+did.join(', ').slice(1)+'.':''}),E('p',{cls:'facts2'},E('span',{text:have.length?`You keep ${fmt(have.length)}`:'None kept yet'}),E('span',{text:nw.length?`${fmt(nw.length)} new to you here`:''})),
      E('div',{cls:'acts'},rowButton([...nw,...have],'go'),E('button',{cls:'btn',type:'button',onclick:()=>addSheet({q:name})},'Add songs'),nw.length>0&&E('button',{cls:'btn',type:'button',onclick:()=>playList(name,nw,1)},'One by one'),have.length>0&&E('button',{cls:'btn',type:'button',onclick:()=>playlistSheet(name,[...have,...nw])},'Send to Spotify'))),
    body(top.length>1&&[E('h2',{text:'Worked with'}),E('p',{text:'Counted over the songs in this app.'}),bars(top.map(o=>[o.n,o.c]),'#c2185b')],...tickList([{h:'New to you',l:nw,n:20},{h:'In your library',l:have,n:10,sort:1}])));
}
/* ---------- Lyricists: every name woven in its own script ---------- */
let NAMES=null, lgrp='All', lsort=get('jukebox.lsort','many');
const LPAL=[['#14235a','#f0b323','#22357a','#d5263c','#f6ebdd'],['#0b6048','#ffc72c','#12775b','#e2521b','#ffffff'],['#7a0f2b','#f2a81d','#96203f','#e2521b','#ffe9b8'],['#4a1440','#f2a65a','#63245a','#e4577c','#fbeef6'],['#0f3f45','#f0c64a','#1a565d','#4e9c95','#f1f7e9'],['#b8124f','#ffd23f','#cc2f67','#7d1a5b','#fff1f5'],['#2a1b5e','#f7b733','#3a2a78','#8fb7e8','#f4ecff'],['#a8460a','#ffe08a','#bd5a1b','#7a0f2b','#fff6df']];
const LDR=[L('',LPAL[0],'#14235a',W,'#f0b323','#0b1536'),L('',LPAL[1],'#0b6048',W,'#ffc72c','#063a2b'),L('',LPAL[2],'#7a0f2b',W,'#f2a81d','#45091a'),L('',LPAL[3],'#4a1440',W,'#f2a65a','#2e0a27'),L('',LPAL[4],'#0f3f45',W,'#f0c64a','#0b2c30'),L('',LPAL[5],'#a8124c',W,'#ffd23f','#4a0826'),L('',LPAL[6],'#2a1b5e',W,'#f7b733','#21134d'),L('',LPAL[7],'#a8460a',W,'#ffe08a','#4a1a03')];
const bits=new Map();
/* a name that has no woven letters yet is set in the display face and woven from that */
function nameBits(k,t){
  if(bits.has(k))return bits.get(k);let b;
  const nk=NAMES?.[k]||NAMES?.['@'+t];if(nk)b=unbit(nk);
  else{const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});let z=52;g.font=z+'px Rozha';while(g.measureText(t).width>176&&z>16){z--;g.font=z+'px Rozha'}const w=Math.ceil(g.measureText(t).width)+4,h=Math.ceil(z*1.12);c.width=w;c.height=h;g.font=z+'px Rozha';g.textBaseline='alphabetic';g.fillText(t,2,Math.round(z*.86));const d=g.getImageData(0,0,w,h).data;b={w,h,at:(x,y)=>x<0||y<0||x>=w||y>=h?0:d[(y*w+x)*4+3]>120?1:0}}
  bits.set(k,b);return b;
}
const plateFn=(k,t,n)=>([w,h])=>plate(nameBits(k,t),w,h,n);
const lstat=p=>ownL.get(p.w)||0;
function drawLyricists(k='',val=''){
  const v=$('v-lyricists');
  if(!ready.all||!NAMES){v.replaceChildren(E('header',{cls:'top w'},E('h1',{text:'Lyricists'}),E('p',{text:ready.fail?'This part did not load. Check your connection and open the page again.':'Threading the loom…'})));return}
  if(k==='poets')return drawPoets(v);
  if(k==='n'&&MORE[+val])return drawPen(v,MORE[+val]);
  if(k==='w'){let n=val;try{n=decodeURIComponent(val)}catch{}const p=TEN.find(p=>p.w===n)||poet(n);if(p)return drawPen(v,p);if(n){location.replace('#explore/who/'+encodeURIComponent(n));return}}
  const all=[...POETS,...TEN],p=POETS.find(p=>p.k===k);if(p)return drawPen(v,p);
  const grp=['All','Ten or more',...new Set(all.map(p=>p.where).filter(Boolean))],list=E('div',{cls:'plates'}),chips=E('div',{cls:'chips w',role:'group','aria-label':'Show'}),known=all.filter(p=>lstat(p)).length;
  const fill=()=>{chips.replaceChildren(...grp.map(g=>E('button',{type:'button','aria-pressed':String(g===lgrp),onclick:()=>{lgrp=g;fill()}},g)));
    list.replaceChildren(...all.map((p,i)=>[p,i]).filter(([p])=>lgrp==='All'||(lgrp==='Ten or more'?lstat(p)>=10:p.where===lgrp)).sort((a,b)=>lsort==='az'?words1(a[0].n,b[0].n):lsort==='few'?lstat(a[0])-lstat(b[0])||a[1]-b[1]:lsort==='born'?(+(a[0].yr||'9999').slice(0,4))-(+(b[0].yr||'9999').slice(0,4)):lstat(b[0])-lstat(a[0])||a[1]-b[1]).map(([p,i])=>{const c=lstat(p);
      return E('a',{cls:'plate',href:'#lyricists/'+p.k,'aria-label':`${p.n}, ${c?'you keep '+c:'none kept yet'}`},E('span',{cls:'c',style:'display:block'},cloth(cv=>paint(cv,{c:LPAL[i%8]},2,0,plateFn(p.k,p.n,i),1.5,2))),E('span',{cls:'n'},portrait(p.n,'sm',own.has(akey(p.w))),E('b',{text:p.n}),E('i',{text:c?`You keep ${fmt(c)}`:'New to you'})))}));};
  fill();
  v.replaceChildren(E('header',{cls:'top w'},E('h1',{text:'Lyricists'}),E('p',{text:`${all.length} people who found the words. You keep songs by ${known} of them. Anyone with ten of your songs joins by themselves.`})),duo('Lyricists'),seek('lyricists'),E('div',{cls:'dk'},chips,E('div',{cls:'w'},E('label',{cls:'sorter'},E('span',{text:'Sort lyricists'}),E('select',{'aria-label':'Sort lyricists by',onchange:e=>{lsort=e.target.value;put('jukebox.lsort',lsort);fill()}},[['many','Most kept'],['few','Fewest kept'],['az','Name, A to Z'],['born','Oldest first']].map(([k,n])=>E('option',{value:k,text:n,selected:k===lsort})))))),list,
    MORE.some(m=>!TEN.some(t=>t.w===m.w))&&E('div',{cls:'w dk',style:'padding-bottom:26px'},E('h2',{text:'More names'}),E('div',{cls:'chips',style:'margin-top:6px'},MORE.map((m,i)=>!TEN.some(t=>t.w===m.w)&&E('button',{type:'button',onclick:()=>{location.hash='lyricists/n/'+i}},m.n)))));
}
function drawPen(v,p){
  const i=Math.max(0,[...POETS,...TEN].findIndex(q=>q.w===p.w)),l=LDR[i%8],mineL=mine.filter(s=>cr(s).ly===p.w),ids=new Set(p.ids),nw=[...p.ids.map(x=>by.get(x)).filter(free),...[...by.values()].filter(s=>free(s)&&!ids.has(s.id)&&cr(s).ly===p.w&&!s.k2).sort((a,b)=>(b.r||0)-(a.r||0)||near(b)-near(a))],c=mineL.length;
  const later1=[...by.values()].filter(s=>s.k2&&free(s)&&cr(s).ly===p.w);
  v.replaceChildren(E('div',{cls:'bigplate'},cloth(cv=>paint(cv,{c:LPAL[i%8]},2,0,plateFn(p.k,p.n,i),2,2))),
    dress(E('div',{cls:'pathbody'},E('div',{cls:'w'},backBtn(),portrait(p.n,'big',own.has(akey(p.w)),1),E('h1',{text:p.n}),E('p',{cls:'facts2'},p.yr&&E('span',{text:/^\d{4}$/.test(p.yr)?'born '+p.yr:p.yr.replace('-',' to ')}),p.where&&E('span',{text:p.where}),E('span',{text:c?`You keep ${fmt(c)}`:'None kept yet'}),E('span',{text:p.tot?`${fmt(p.tot)} songs in Hindi films and albums`:''})),p.line&&E('p',{cls:'line',style:'margin-top:10px',text:p.line}),
      E('div',{cls:'acts'},rowButton([...nw,...mineL],'go'),E('button',{cls:'btn',type:'button',onclick:()=>addSheet({ly:p.w})},'Add songs'),nw.length>0&&E('button',{cls:'btn',type:'button',onclick:()=>playList(p.n,nw,1)},'One by one'),mineL.length>0&&E('button',{cls:'btn',type:'button',onclick:()=>playlistSheet(p.n,[...mineL,...nw])},'Send to Spotify'),shufBtn(p.n,mineL)))),l),
    body(p.words.length>0&&[E('h2',{text:'Words to listen for'}),E('dl',{cls:'words',style:'margin-bottom:0'},p.words.map(([w,m])=>E('div',{},E('dt',{text:w}),E('dd',{text:m}))))],
      (p.co.length>0||p.wth.length>0)&&E('h2',{text:'Who set the tunes, who sang them'}),p.co.length>0&&E('p',{text:'Counted over every Hindi song I have on file.'}),
      p.co.length>0?[bars(p.co,'#c2185b'),E('div',{style:'height:10px'}),bars(p.si,'#0c4f8a')]:p.wth.length>0&&E('div',{cls:'chips',style:'margin-top:8px;padding-bottom:2px'},p.wth.map(n=>E('a',{href:whoHref(n)},n))),
      p.tr.length>0&&[E('h2',{text:'About'}),p.tr.map(t=>E('p',{cls:'tri2',style:'color:var(--text)',text:t}))],
      ...tickList([{h:'New to you',p:p.co.length?'The best loved come first.':'',l:nw,n:20},{h:'In your library',l:mineL,n:12,sort:1}])));
}

/* ---------- people: birthdays, and what the poet means ---------- */
let PEOPLE=[], SENSE=new Map();
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const dkey=d=>String(d.getDate()).padStart(2,'0')+'-'+String(d.getMonth()+1).padStart(2,'0');
const dname=k=>+k.slice(0,2)+' '+MON[+k.slice(3)-1];
const songsOf=p=>{if(p.hit)return p.hit;const K=new Set(p.keys);p.hit=[...by.values()].filter(s=>{if(s.k2)return false;const c=cr(s);return K.has(akey(c.ly||''))||c.mu.some(m=>K.has(akey(m)))||names(s.a).some(n=>K.has(akey(n)))});return p.hit};
function onDay(k){const o=[];for(const p of PEOPLE)for(const [f,y] of [['b',p.by],['d',p.dy]])if(p[f]===k&&(songsOf(p).length||mineOf(p).length))o.push({p,b:f==='b',y});return o.sort((a,b)=>mineOf(b.p).length-mineOf(a.p).length)}
const mineOf=p=>{const K=new Set(p.keys);return mine.filter(s=>{const c=cr(s);return K.has(akey(c.ly||''))||c.mu.some(m=>K.has(akey(m)))||names(s.a).some(n=>K.has(akey(n)))})};
const dayLine=x=>x.b?`Born on this day${x.y?' in '+x.y:''}`:`Died on this day${x.y?' in '+x.y:''}`;
const setOf=p=>{const a=mixed(mineOf(p).filter(vid),day()).slice(0,4),n=songsOf(p).filter(s=>free(s)&&vid(s)).sort((x,y)=>(y.r||0)-(x.r||0)||near(y)-near(x)).slice(0,3),l=[];while(a.length||n.length){if(a.length)l.push(a.shift());if(a.length)l.push(a.shift());if(n.length)l.push(n.shift())}return l.length?l:[...mineOf(p),...songsOf(p)].slice(0,7)};
const tale=p=>{const q=POETS.find(q=>q.k===p.k);return p.line||(FACT[p.keys[0]]||[])[0]||q?.tr[0]||''};
const plateOf=(p,i,z=2)=>cloth(cv=>paint(cv,{c:LPAL[i%8]},2,0,plateFn(p.k,p.n,i),z,2));
/* the first card of a birthday */
function dayCard(x){
  const p=x.p,i=num(p.k)%8,l=LDR[i],n=mineOf(p).length,cv=E('canvas',{'aria-hidden':'true'}),cl=E('div',{cls:'cloth'},cv);
  const c=dress(E('article',{cls:'card dayc'},cl,E('div',{cls:'panel'},E('p',{cls:'path',text:dname(dkey(new Date()))}),E('h1',{text:p.n}),E('p',{cls:'by',text:dayLine(x)+'.'+(n?` You keep ${fmt(n)} ${n===1?'song':'songs'}.`:'')}),E('p',{cls:'why',text:tale(p)}),
    E('div',{cls:'acts',style:'margin-bottom:12px'},E('button',{cls:'go',type:'button',onclick:()=>{const s=setOf(p);playList(p.n,s)}},'Hear a short set'),E('a',{cls:'btn',href:'#explore/today'},'More about today'),E('button',{cls:'btn',type:'button',onclick:()=>advance(1)},'On with the music')))),l);
  c.style.setProperty('--fs','52px');c.paint=()=>paint(cv,{c:LPAL[i]},2,0,plateFn(p.k,p.n,i),innerWidth>=820?3:2,2);
  const ro=new ResizeObserver(()=>{if(!c.isConnected)return ro.disconnect();c.paint()});ro.observe(cl);return c;
}
let seenMonth=-1;
function drawToday(v){
  const now=new Date(),t=onDay(dkey(now)),wk=[];for(let i=1;i<=30&&wk.length<8;i++){const d=new Date(now);d.setDate(d.getDate()+i);for(const x of onDay(dkey(d)))wk.push([dkey(d),x])}
  if(seenMonth<0)seenMonth=now.getMonth();
  const row=(k,x)=>linkRow(x.p.n,dayLine(x).replace('on this day','')+'.'.replace('.',''),dname(k),whoHref(x.p.n)),yr=E('ul',{cls:'rows'}),chips=E('div',{cls:'chips',style:'padding-bottom:4px'});
  const fill=()=>{chips.replaceChildren(...MON.map((m,i)=>E('button',{type:'button','aria-pressed':String(i===seenMonth),onclick:()=>{seenMonth=i;fill()}},m.slice(0,3))));const o=[];for(let d=1;d<=31;d++){const k=String(d).padStart(2,'0')+'-'+String(seenMonth+1).padStart(2,'0');for(const x of onDay(k))o.push(row(k,x))}yr.replaceChildren(...o)};fill();
  const one=(x,j)=>{const p=x.p,i=num(p.k)%8,l=setOf(p),n=mineOf(p).length;return [E('div',{cls:'bigplate'},plateOf(p,i)),dress(E('div',{cls:'pathbody'},E('div',{cls:'w'},E('h1',{text:p.n}),E('p',{cls:'facts2'},E('span',{text:dayLine(x)}),E('span',{text:n?`You keep ${fmt(n)}`:'None kept yet'})),E('p',{cls:'line',style:'margin-top:10px',text:tale(p)}),
      E('div',{cls:'acts'},rowButton(l,'go',1),E('button',{cls:'btn',type:'button',onclick:()=>playList(p.n,l)},'One by one'),E('a',{cls:'btn',href:whoHref(p.n)},'All the songs')))),LDR[i]),body(...tickList([{h:'A short set',l}]))]};
  v.replaceChildren(...ways('today',dname(dkey(now)),t.length?'Whose day it is, and a few songs to mark it.':'Nobody in your music has a day today. Here is who comes next.'),...t.slice(0,3).flatMap(one),
    body(t.length>3&&[E('h2',{text:'Also today'}),E('ul',{cls:'rows'},t.slice(3).map(x=>row(dkey(now),x)))],E('h2',{text:'Coming up'}),E('ul',{cls:'rows'},wk.map(([k,x])=>row(k,x))),E('h2',{text:'The whole year'}),chips,yr,E('p',{cls:'note',text:'Film dates were checked against a published anniversary list. Many others come from memory, so one or two may be off.'})));
}
function senseSheet(s){
  const x=SENSE.get(s.id),c=cr(s),p=c.ly&&poet(c.ly),i=p?Math.max(0,POETS.indexOf(p)):0;
  sheet(p&&E('div',{style:'height:96px;overflow:hidden;margin:-22px -18px 16px'},cloth(cv=>paint(cv,{c:LPAL[i%8]},2,0,plateFn(p.k,p.n,i),1.5,2))),E('h2',{text:short(s.t)}),E('p',{style:'font-weight:600'},c.ly?['Words by ',nameLink(c.ly)]:s.a),E('p',{style:'font-size:20px;line-height:1.45;margin-top:14px',text:x[1]}),
    x[2].length>0&&[E('h3',{text:'Words to know'}),E('dl',{cls:'words',style:'margin:6px 0 0'},x[2].map(([w,m])=>E('div',{},E('dt',{text:w}),E('dd',{text:m}))))],x[3]&&[E('h3',{text:'The story'}),E('p',{text:x[3]})],
    E('div',{style:'margin-top:20px'},E('div',{cls:'strip'},buttons(s))));
}

/* ---------- adding songs, from anywhere ---------- */
let allIn=null;
const everyAlbum=()=>allIn??=(async()=>{for(let f=0;f<30;f++){let l;try{l=await load('al-'+String(f).padStart(2,'0'))}catch{break}if(!l)break;for(let i=0;i<l.length;i++)if(l[i])await album(f*1000+i)}})();
const clean=x=>String(x||'').replace(/>/g,' ').replace(/\s+/g,' ').trim().slice(0,70);
const under=(root,n)=>{const k=akey(n);for(let i=0;i<fold.length;i++)if(akey(fold[i][0])===k&&(!root||fpath(i).startsWith(root)))return fpath(i);return ''};
/* where a song from outside belongs; a kind of music that has no folder yet gets a new one */
function autoPath(s,g){
  const a=clean(lead(s))||'Unknown',old=under('Artists',a);
  if(/bollywood/i.test(g)&&s.f&&s.y)return filmPath(clean(bare(s.f)),s.y);if(old)return old;
  if(/ghazal/i.test(g))return 'Ghazals & Sufism > Ghazals > Urdu-Hindi Ghazals';if(/sufi|qawwali/i.test(g))return 'Ghazals & Sufism > Sufiana';if(/marathi/i.test(g))return 'Music Albums > Marathi Albums';if(/tamil/i.test(g))return 'Tamil Songs';if(/bengali/i.test(g))return 'Bengali Songs';if(/devotional/i.test(g))return 'Bhakti Songs';
  if(!g||/bollywood|indian|punjabi|regional|^world|^music$/i.test(g))return 'Artists > '+a;if(/^(pop|rock|alternative|singer.songwriter|soundtrack|vocal)$/i.test(g))return 'English Songs > Artists > '+a;
  return clean(g.replace(/\//g,' and '))+' > '+a;
}
async function online(q){
  let l=await ask('am',async()=>((await itunes(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&country=IN&entity=song&limit=30`)).results||[]).map(r=>({t:r.trackName,a:r.artistName,f:r.collectionName,y:+String(r.releaseDate||'').slice(0,4),g:r.primaryGenreName||''})));
  if(!l?.length)l=await ask('dz',async()=>((await jsonp('https://api.deezer.com/search/track?q='+encodeURIComponent(q)+'&limit=30')).data||[]).map(r=>({t:r.title,a:r.artist?.name,f:r.album?.title,y:0,g:''})));
  if(!l)return null;
  return l.filter(r=>r.t&&r.a).map(r=>{const a=String(r.a).replace(/ & /g,', ').slice(0,160),f=bare(r.f||''),s={id:hid(r.t+'|'+a),t:String(r.t).slice(0,120),a,f:f===bare(r.t)?'':f.slice(0,90),y:r.y||0,m:-1,th:[],g:13,v:'',sp:''};s.fp=autoPath(s,r.g);return s});
}
/* where = {path, ly, q}: a folder to put songs in, or the lyricist whose page this is */
function addSheet(where={}){
  let path=where.path||'',q0='',run1=0;const on=new Map(),q=E('input',{type:'search',id:'aq',placeholder:where.ly?'A song by '+where.ly:'Song, singer or film',autocomplete:'off'}),res=E('div',{}),goes=E('p',{style:'margin-top:10px'}),pick=E('div',{hidden:true}),b=E('button',{cls:'btn fill',type:'button',style:'width:100%'}),bar=E('div',{cls:'addbar',hidden:true,style:'margin-top:12px'},b);
  const say1=()=>{bar.hidden=!on.size;b.textContent=on.size===1?'Add 1 song':`Add ${on.size} songs`;goes.replaceChildren(path?'Goes in ':'Each song goes to its own folder. ',path?E('b',{text:path}):'',' ',E('button',{type:'button',style:'text-decoration:underline;font-weight:600;min-height:44px',onclick:()=>{pick.hidden=!pick.hidden}},path?'Change':'Choose one'))};
  pick.append(...folderPick(x=>{path=x;pick.hidden=true;say1()}));
  const row=s=>{const k=kept(s.id),i=k?E('span',{cls:'kept',role:'img','aria-label':'In your library'}):E('input',{type:'checkbox','aria-label':'Tick '+s.t});if(!k){i.checked=on.has(s.id);i.onchange=()=>{i.checked?on.set(s.id,s):on.delete(s.id);say1()}}
    return E('li',{},E('label',{cls:COVERS?'tick pic':'tick'},i,thumb(s),E('span',{},E('b',{text:short(s.t)}),E('span',{text:[s.a,s.f&&s.f!==short(s.t)?s.f:'',s.y||cr(s).y||''].filter(Boolean).join(', ')+(k?', yours':'')})),hear(s)))};
  const local=t=>{const w=fold1(t).split(/\s+/).filter(Boolean),o=[];const see=s=>{const T=fold1(s.t),h=T+' '+fold1(s.a+' '+(s.f||'')+' '+cr(s).ly);if(!w.every(x=>h.includes(x)))return;o.push([(T.startsWith(w[0])?3:0)+(w.every(x=>T.includes(x))?3:0)+(where.ly&&cr(s).ly===where.ly?4:0)+(s.r||30)/50-(kept(s.id)?1:0),s])};for(const s of by.values())see(s);for(const s of mine)if(!by.has(s.id))see(s);const sv=new Set();return o.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).filter(s=>{const k=akey(bare(s.t))+akey(lead(s));return !sv.has(k)&&sv.add(k)}).slice(0,24)};
  const hand=t=>E('button',{cls:'btn',type:'button',style:'width:100%;margin-top:14px',onclick:()=>handSheet(t,path,where.ly)},'Type it in by hand');
  const go=async()=>{const t=q.value.trim(),r=++run1;if(t.length<2){res.replaceChildren(where.ly||t?'':E('p',{cls:'note',text:'Search here first, then everywhere.'}));return}
    const l=local(t),wait2=E('p',{role:'status',style:'color:var(--soft);margin-top:12px',text:COVERS?'Looking everywhere else…':''}),ul=E('ul',{cls:'rows'},l.map(row));res.replaceChildren(ul,wait2,hand(t));
    if(!COVERS)return;await new Promise(z=>setTimeout(z,450));if(r!==run1)return;const has=new Set(l.map(s=>akey(bare(s.t))+akey(lead(s)))),w=await online(t);if(r!==run1)return;
    if(!w){wait2.textContent='Could not search everywhere just now. Try again in a minute, or type it in.';return}
    const nw=w.filter(s=>{const k=akey(bare(s.t))+akey(lead(s));return !has.has(k)&&has.add(k)});wait2.textContent=nw.length?'From everywhere else':l.length?'Nothing more elsewhere.':'Nothing found. Try fewer words.';if(nw.length)wait2.after(E('ul',{cls:'rows'},nw.map(row)))};
  let t1=0;q.oninput=()=>{clearTimeout(t1);t1=setTimeout(go,180)};
  b.onclick=()=>{const l=[...on.values()].map(s=>reg(s));const n=add(l.map(s=>s.id),path,where.ly);dlg.close();if(n){roll();changed(1);if(tab!=='library')show()}};
  say1();sheet(E('h2',{text:'Add songs'}),goes,pick,E('label',{cls:'fld'},'Find',q),res,bar);if(where.q)q.value=where.q;q.focus();go();everyAlbum().then(()=>{if(q.isConnected&&q.value.trim().length>1&&!on.size)go()}).catch(()=>{});
}
function handSheet(t0='',path0='',ly=''){
  let path=path0;const t=E('input',{type:'text',id:'at',required:true,maxlength:120}),a=E('input',{type:'text',id:'aa',maxlength:160}),w=E('input',{type:'text',id:'aw',maxlength:80}),m=E('select',{id:'am'},MOODS.map((x,i)=>E('option',{value:i,text:x,selected:i===1}))),p=E('p',{style:'margin-top:14px'});t.value=t0;w.value=ly||'';
  const say2=()=>p.textContent='Goes in '+(path||'Artists > the singer’s name');say2();
  const f=E('form',{onsubmit:e=>{e.preventDefault();const n=t.value.trim();if(!n)return;const id='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),A=a.value.trim(),r={t:n,a:A,g:13,m:+m.value,p:path||(A?under('Artists',names(A)[0])||'Artists > '+clean(names(A)[0]):'Artists > #Singles'),at:Date.now()},W=w.value.trim();if(W)r.l=poet(W)?.w||W;
    write('picks',slot('picks'),'items',{[id]:r});dlg.close();changed(1);roll();if(tab!=='library')show();toast(`Added. You now have ${fmt(total())} songs.`);wantWords([id])}},
    E('label',{cls:'fld'},'Song',t),E('label',{cls:'fld'},'Singer',a),E('label',{cls:'fld'},'Words by (if you know)',w),E('label',{cls:'fld'},'Mood',m),p,folderPick(x=>{path=x;say2()}),E('button',{cls:'btn fill',type:'submit',style:'width:100%;margin-top:16px'},'Add to library'));
  sheet(E('h2',{text:'Type a song in'}),f);
}
function newFolder(parent=''){
  const n=E('input',{type:'text',id:'nf',required:true,maxlength:60,autocomplete:'off'});
  sheet(E('h2',{text:'New folder'}),E('p',{text:parent?'Inside '+parent:'At the top of your library'}),E('form',{onsubmit:e=>{e.preventDefault();const x=clean(n.value);if(x)addSheet({path:(parent?parent+' > ':'')+x})}},E('label',{cls:'fld'},'Name',n),E('button',{cls:'btn fill',type:'submit',style:'width:100%;margin-top:16px'},'Choose its first songs')));n.focus();
}
/* a copy to keep, and to carry to another phone */
function saveBackup(){const a=E('a',{href:URL.createObjectURL(new Blob([JSON.stringify({jukebox:1,saved:srv})],{type:'application/json'})),download:'My jukebox backup.json'});a.click();toast('Backup saved')}
function openBackup(){const f=E('input',{type:'file',accept:'.json,application/json'});f.onchange=async()=>{try{const j=JSON.parse(await f.files[0].text());if(!j.jukebox)throw 0;for(const c of Object.keys(live))for(const [d,x] of Object.entries(j.saved[c]||{})){const y=(srv[c]??={})[d]??={};if(x.items)Object.assign(y.items??={},x.items);else Object.assign(y,x)}put('jukebox.saved',srv);rebuild();changed(1);toast(`Brought back. You have ${fmt(total())} songs.`)}catch{toast('That is not a jukebox backup')}};f.click()}

/* ---------- radio: a host, a dial, one song after another ---------- */
const isEra=(a,b)=>s=>{const y=s.y||cr(s).y;return y>=a&&y<=b&&(s.film||s.g===0)}, isG=r=>s=>r.test(GEN[gOf(s)]?.id||''), isF=r=>s=>r.test(GEN[gOf(s)]?.fam||'');
const CITY=[['Colombo','Film songs before 1970',isEra(1930,1969)],['Bombay','The years of Pancham',isEra(1970,1989)],['Lahore','Ghazals',isG(/^ghazal$/)],['Delhi','Qawwali and Sufi songs',isG(/^(qawwali|kalam|kabir)$/)],['Lucknow','Poets’ hour, with the meaning told',s=>SENSE.has(s.id)],['Benares','Raag by the clock',isF(/^india$/)],['Poona','Marathi',s=>s.g===3||isG(/^(marfilm|bhavgeet|mghazal|abhang|natya|lavani)$/)(s)||s.fo>=0&&/Marathi/.test(fpath(s.fo))],['Madras','Rahman and the South',s=>cr(s).mu.includes('A.R. Rahman')||isG(/^(tamil|malayalam|telkan|carvoc|carins)$/)(s)],['Karachi','Pakistan, loud and soft',isG(/^(pakrock|coke|pakfilm|sindh)$/)],['New Delhi','Hindi films since 1990',isEra(1990,2030)],['London','English songs',isF(/^(rock|roots)$/)],['The wide world','Anywhere but home',s=>s.cc&&!/^(IN|PK)$/.test(s.cc)]];
let air=null, dialAt=get('jukebox.city',0), talk1=get('jukebox.talk',1);
function programme(c){
  const f=CITY[c][2],sd=day()*17+c*31+get('jukebox.spin',0),ok=s=>vid(s)&&f(s),a=mixed(mine.filter(ok),sd).sort((x,y)=>(SENSE.has(y.id)?1:0)-(SENSE.has(x.id)?1:0)||0).slice(0,40),b=[...by.values()].filter(s=>!s.k2&&free(s)&&ok(s)).map(s=>[near(s)+hs(num(s.id),sd)*3,s]).sort((x,y)=>y[0]-x[0]).slice(0,30).map(x=>x[1]),A=mixed(a,sd+1),B=mixed(b,sd+2),l=[],last=[];
  while(l.length<12&&(A.length||B.length)){const src=(l.length%3===2&&B.length)||!A.length?B:A,i=src.findIndex(s=>!last.includes(lead(s))),[s]=src.splice(Math.max(0,i),1);last.push(lead(s));if(last.length>3)last.shift();l.push(s)}
  if(l.length<12){const seen=new Set(l.map(lead));for(const s of mixed(mine.filter(s=>!vid(s)&&f(s)),sd)){if(l.length>11)break;if(!seen.has(lead(s))){seen.add(lead(s));l.push(s)}}}return l;
}
function intro(s,i,l,c){
  const o=[],C=cr(s),y=s.y||C.y,x=SENSE.get(s.id),me=/Gudadhe/.test(s.a),h=new Date().getHours(),n=num(s.id)%3,f=s.f&&s.f!==short(s.t)?s.f:'';
  if(i===0){o.push(`Good ${h<12?'morning':h<17?'afternoon':'evening'}. This is your own radio station, ${fmt(total())} songs strong. From ${CITY[c][0]} today: ${low(CITY[c][1])}.`);const t=onDay(dkey(new Date()))[0];if(t)o.push(`It is ${dname(dkey(new Date()))}. ${t.p.n} ${t.b?'was born':'died'} on this day${t.y?' in '+t.y:''}.`)}
  const by1=and(names(s.a).slice(0,3)),cre=[C.mu.length&&'music by '+and(C.mu),C.ly&&'words by '+C.ly].filter(Boolean).join(', ');
  o.push(n===0&&f?`From ${f}${y?', '+y:''}: ${short(s.t)}. ${by1}.`:n===1?`Here ${names(s.a).length>1?'are':'is'} ${by1}, with ${short(s.t)}${f?' from '+f:''}${y?', '+y:''}.`:`${short(s.t)}${f?', from '+f:''}${y?', '+y:''}. Sung by ${by1}.`);
  if(cre)o.push(cre[0].toUpperCase()+cre.slice(1)+'.');
  if(talk1){if(x){if(c===4||!x[3])o.push(x[1]);if(x[3])o.push(x[3])}else{const z=fact(s);if(z[1])o.push(z[1])}}
  if(me)o.push('And yes, that is the owner of this station.');else if(!kept(s.id))o.push('You do not have this one yet.');if(i===l.length-1)o.push('This is the last one for now.');return o;
}
const voiceIn=()=>{const v=speechSynthesis?.getVoices?.()||[];return v.find(x=>/en[-_]IN/i.test(x.lang))||v.find(x=>/en[-_]GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))};
const speak1=t=>new Promise(r=>{const S=window.speechSynthesis;if(!S)return r();const u=new SpeechSynthesisUtterance(t),v=voiceIn(),g=setTimeout(r,t.length*105+5000);if(v){u.voice=v;u.lang=v.lang}else u.lang='en-IN';u.rate=.95;u.onend=u.onerror=()=>{clearTimeout(g);r()};speak1.u=u;S.speak(u)});
let ytP=null;
const ytApi=()=>ytP??=new Promise((ok,no)=>{if(window.YT?.Player)return ok();const o=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{o?.();ok()};const s=E('script',{src:'https://www.youtube.com/iframe_api'});s.onerror=()=>{ytP=null;no()};document.head.append(s)});
function offAir(){if(!air)return;const a=air;air=null;try{speechSynthesis.cancel()}catch{}try{a.pl?.destroy()}catch{}clearTimeout(a.t);a.wake?.release?.().catch(()=>{})}
function drawRadio(v){
  offAir();let l=[];const n=CITY.length,box=E('div',{cls:'ytb',hidden:true},E('div',{id:'yt'})),txt=E('div',{cls:'host','aria-live':'polite'}),now=E('div',{}),big=E('div',{cls:'city'}),sub=E('p',{cls:'line'}),
    dial=E('input',{type:'range',min:0,max:n-1,step:1,value:dialAt,cls:'tuner','aria-label':'Tune the radio'}),chips=E('div',{cls:'chips w cities'}),start1=E('button',{cls:'go',type:'button',onclick:()=>begin()}),
    less=E('button',{cls:'btn',type:'button',onclick:()=>{talk1=talk1?0:1;put('jukebox.talk',talk1);lbl()}}),other=E('button',{cls:'btn',type:'button',onclick:()=>{put('jukebox.spin',get('jukebox.spin',0)+1);tune(dialAt)}},'Other songs'),lbl=()=>less.textContent=talk1?'Tell me stories':'Names only';
  const list=()=>now.replaceChildren(...tickList([{h:'In this programme',l,n:12}]));
  const tune=i=>{offAir();dialAt=i;put('jukebox.city',i);dial.value=i;dial.setAttribute('aria-valuetext',CITY[i][0]);big.textContent=CITY[i][0];sub.textContent=CITY[i][1]+'.';box.hidden=true;txt.replaceChildren();l=programme(i);start1.textContent='Start the show';start1.hidden=!l.length;chips.replaceChildren(...CITY.map((c,j)=>E('button',{type:'button','aria-pressed':String(i===j),onclick:()=>tune(j)},c[0])));const z=chips.children[i];chips.scrollLeft=z.offsetLeft-chips.offsetLeft-60;list()};
  dial.oninput=()=>tune(+dial.value);
  const lines=(o,j)=>txt.replaceChildren(...o.map((t,k)=>E('p',{cls:k===j?'on':'',text:t})));
  async function begin(){
    if(air){if(air.st==='talk'){offAir();start1.textContent='Start the show';return}air.i++;return play1(air)}
    pvStop();const a=air={i:0,st:'talk',l};start1.textContent='Stop';try{a.wake=await navigator.wakeLock?.request('screen')}catch{}
    if(COVERS){box.hidden=false;setTimeout(()=>sub.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'}),60);box.replaceChildren(E('div',{id:'yt'}));ytApi().then(()=>{if(air!==a)return;a.pl=new YT.Player('yt',{width:'100%',height:'100%',...(vid(l[0])?{videoId:vid(l[0])}:{}),playerVars:{playsinline:1,rel:0},events:{onReady:()=>{a.ok=1;a.go?.()},onStateChange:e=>{if(air!==a)return;if(e.data===1){a.on=1;msg('')}if(e.data===0&&a.st==='song'){a.i++;play1(a)}},onError:()=>{if(air===a&&a.st==='song'){msg('YouTube does not let this one play here. On to the next.');a.i++;setTimeout(()=>air===a&&play1(a),1600)}}}})}).catch(()=>{box.hidden=true;a.no=1;a.go?.()})}
    play1(a);
  }
  const m=E('p',{role:'status',style:'font-weight:600'}),msg=t=>m.textContent=t;
  async function play1(a){
    if(a.i>=a.l.length){offAir();lines(['That was the last song. Tune to another city, or ask for other songs.'],0);start1.textContent='Start the show';return}
    const s=a.l[a.i],o=intro(s,a.i,a.l,dialAt),turn=a.turn=(a.turn||0)+1,still1=()=>air===a&&a.turn===turn;a.st='talk';a.on=0;msg('');start1.textContent='Stop';try{a.pl?.pauseVideo?.();speechSynthesis.cancel()}catch{}
    for(let j=0;j<o.length;j++){lines(o,j);await speak1(o[j]);if(!still1())return}
    lines(o,-1);a.st='song';start1.textContent='Next song';txt.append(buttons(s));
    if(!COVERS)return;if(!vid(s)){box.hidden=true;msg('This one cannot play here. Open it with a button below, then tap Next song.');return}box.hidden=false;if(!a.ok&&!a.no){await new Promise(r=>{a.go=r;setTimeout(r,9000)});if(!still1())return}
    if(!a.ok){msg('The player did not load. Use a button below, then tap Next song.');return}
    a.pl.loadVideoById(vid(s));a.t=setTimeout(()=>{if(still1()&&!a.on)msg('Tap the video once to start it. After that the show runs by itself.')},4000);
  }
  const G={c:['#3a1a12','#d9a441','#7a3b1e','#f0cf8a','#24102e']},gf=(x,y)=>{const u=(((x>>3)&1?x+y:x-y)%6+600)%6;return u<3?0:u===3?1:2};
  v.replaceChildren(...ways('radio'),E('div',{cls:'grille'},cloth(cv=>paint(cv,G,2,0,gf))),E('div',{cls:'dialw'},E('div',{cls:'w'},dial,big)),chips,dress(E('div',{cls:'pathbody'},E('div',{cls:'w'},sub,box,m,txt,E('div',{cls:'acts'},start1,less,other))),L('',G.c,'#24102e',W,'#ffc72c','#24102e')),body(now,E('p',{cls:'note',text:'Keep this page open while it plays. For your Echo, say “Alexa, connect to my phone” first. If the host is silent, turn off silent mode.'})));
  lbl();tune(Math.min(dialAt,n-1));
}

/* ---------- the library as an Excel file, always as it stands now ---------- */
const CRCT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(let i=0;i<b.length;i++)c=CRCT[(c^b[i])&255]^(c>>>8);return ~c>>>0};
async function zipUp(files){
  const enc=new TextEncoder(),out1=[],dir=[];let at=0;
  for(const [n,t] of files){
    const nm=enc.encode(n),raw=enc.encode(t);let d=raw,m=0;
    try{d=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());m=8}catch{d=raw;m=0}
    const mk=(c)=>{const b=new DataView(new ArrayBuffer(c?46:30));let p=0;const u2=v=>{b.setUint16(p,v,true);p+=2},u4=v=>{b.setUint32(p,v,true);p+=4};u4(c?0x02014b50:0x04034b50);if(c)u2(20);u2(20);u2(0x800);u2(m);u2(0);u2(0x5A21);u4(crc(raw));u4(d.length);u4(raw.length);u2(nm.length);u2(0);if(c){u2(0);u2(0);u2(0);u4(0);u4(at)}return new Uint8Array(b.buffer)};
    dir.push(mk(1),nm);const h=mk(0);out1.push(h,nm,d);at+=h.length+nm.length+d.length;
  }
  const ds=dir.reduce((a,x)=>a+x.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,ds,true);e.setUint32(16,at,true);
  return new Blob([...out1,...dir,new Uint8Array(e.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const pickTimes=()=>{const o=new Map();for(const d of Object.values(srv.picks||{}))for(const [id,p] of Object.entries(d?.items||{}))if(p?.at)o.set(id,p.at);return o};
const sinceXl=()=>{const t=get('jukebox.xl',0),w=pickTimes();return mine.filter(s=>(w.get(s.id)||0)>t).length};
async function saveXlsx(){
  toast('Making your Excel file…');await new Promise(r=>setTimeout(r,30));
  const X=x=>String(x??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replace(/[\ud800-\udfff]/gu,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const cell=(v,st)=>v===''||v==null?'<c/>':typeof v==='number'?`<c s="${st||0}"><v>${v}</v></c>`:v.u?`<c s="3" t="str"><f>HYPERLINK("${X(v.u)}","Open")</f><v>Open</v></c>`:`<c s="${st||0}" t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`;
  const sheetX=(head,wid,rows)=>{const L=String.fromCharCode(64+head.length)+(rows.length+1);return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${wid.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData><row>${head.map(h=>cell(h,1)).join('')}</row>${rows.map(r=>'<row>'+r.map(c=>c&&c.d?cell(c.d,2):cell(c)).join('')+'</row>').join('')}</sheetData><autoFilter ref="A1:${L}"/></worksheet>`};
  const when=pickTimes(),xd=t=>t?{d:Math.floor((t-new Date(t).getTimezoneOffset()*6e4)/864e5)+25569}:'';
  const line=s=>{const c=cr(s),x=notes.get(s.id),y=+(s.y||c.y)||'';return [short(s.t),s.a,s.f||'',y,c.ly||(c.trad?'Traditional':NOLY.has(s.id)?'Instrumental':''),c.mu.join(', '),fpath(s.fo),MOODS[s.m]||'',x?.s?+x.s:'',x?.n||'',xd(when.get(s.id)),s.sp?{u:'https://open.spotify.com/track/'+s.sp}:'',s.v?{u:'https://www.youtube.com/watch?v='+s.v}:'']};
  const H=['Song','Singer','Album or film','Year','Words by','Music by','Folder','Mood','Stars','Note','Added on','Spotify','YouTube'],Wd=[34,34,28,8,22,26,48,16,8,28,13,10,10];
  const all=[...mine].sort((a,b)=>{const x=fpath(a.fo),y=fpath(b.fo);return x<y?-1:x>y?1:a.t.localeCompare(b.t)}),mineN=mine.filter(s=>when.has(s.id)).sort((a,b)=>when.get(b.id)-when.get(a.id)),cn=new Map();for(const s of mine){const p=fpath(s.fo);cn.set(p,(cn.get(p)||0)+1)}
  const O='http://schemas.openxmlformats.org/',ns=['Library','Added by you','Folders','Lyricists','Well known, added'];
  const blob=await zipUp([
    ['[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${O}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${ns.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${O}package/2006/relationships"><Relationship Id="rId1" Type="${O}officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="${O}spreadsheetml/2006/main" xmlns:r="${O}officeDocument/2006/relationships"><sheets>${ns.map((n,i)=>`<sheet name="${n}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${O}package/2006/relationships">${ns.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${O}officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId9" Type="${O}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="${O}spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="d mmm yyyy"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><u/><sz val="11"/><color rgb="FF0563C1"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF24102E"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>`],
    ['xl/worksheets/sheet1.xml',sheetX(H,Wd,all.map(line))],['xl/worksheets/sheet2.xml',sheetX(H,Wd,mineN.map(line))],['xl/worksheets/sheet3.xml',sheetX(['Folder','Songs'],[70,10],[...cn].sort((a,b)=>a[0]<b[0]?-1:1))],['xl/worksheets/sheet4.xml',sheetX(['Lyricist','Songs'],[34,10],[...ownL].sort((a,b)=>b[1]-a[1]))],['xl/worksheets/sheet5.xml',sheetX(H,Wd,all.filter(s=>s.x).map(line))]]);
  const a=E('a',{href:URL.createObjectURL(blob),download:'My jukebox library.xlsx'});a.click();put('jukebox.xl',Date.now());toast(`Excel file saved, ${fmt(mine.length)} songs`);if(tab==='library')show();
}

/* ---------- who wrote it ---------- */
const noWords=()=>mine.filter(s=>{const c=cr(s);return !c.ly&&!c.trad&&!NOLY.has(s.id)});
function wordsSheet(s){
  const had=cr(s).ly,q=E('input',{type:'text',id:'wq',maxlength:80,list:'wl',autocomplete:'off',required:true}),names1=[...new Set([...POETS.map(p=>p.w),...ownL.keys()])].sort((a,b)=>(ownL.get(b)||0)-(ownL.get(a)||0)).slice(0,700);q.value=had;
  sheet(E('h2',{text:'Who wrote it?'}),E('p',{text:short(s.t)+(s.a?', '+s.a:'')}),AUTO.has(s.id)&&cr(s).ly===AUTO.get(s.id)&&AFROM.get(s.id)&&E('p',{style:'color:var(--soft)',text:'Found on '+AFROM.get(s.id)}),E('p',{style:'margin-top:12px'},E('a',{cls:'btn',style:'width:100%',href:'https://www.google.com/search?q='+encodeURIComponent(short(s.t)+' '+(s.f||lead(s))+' song lyricist'),...out},'Look it up')),
    E('form',{onsubmit:e=>{e.preventDefault();const n=q.value.trim();if(!n)return;write('words','all','items',{[s.id]:poet(n)?.w||n});const was=TEN.map(p=>p.w);dlg.close();changed(1);const nw=TEN.find(p=>!was.includes(p.w));toast(nw?`${nw.n} has ten of your songs now, and joins your lyricists`:'Saved. Words by '+n)}},E('label',{cls:'fld'},'Words by',q),E('datalist',{id:'wl'},names1.map(n=>E('option',{value:n}))),E('button',{cls:'btn fill',type:'submit',style:'width:100%;margin-top:16px'},'Save')),
    WORDS.has(s.id)&&E('button',{cls:'btn',type:'button',style:'width:100%;margin-top:10px',onclick:()=>{write('words','all','items',{[s.id]:0});dlg.close();changed(1);toast('Back to what came with the app')}},'Undo my change'));
}

/* ================= moods, for every song in the world ================= */
const FEEL=[['a','Calm','Nothing hurries here.',[0,'damask']],['b','In love','From the first look to the fiftieth year.',[1,'suzani']],['c','Heartbreak','Someone, somewhere, already sang it for you.',[2,'ikat']],['d','Longing','Far from a person, or far from home.',[8,'jamdani']],['e','Hope','For getting up again.',[3,'suzani']],['f','Light and happy','Windows open.',[4,'kente']],['g','Dance','Every country has its own way of moving.',[5,'swing']],['h','Fire','Loud, fast, or furious.',[6,'phulkari']],['i','Prayer and trance','Sung to somebody who is not in the room.',[7,'bandhani']],['j','Night','For after eleven.',[15,'brocade']],['k','Rain','It falls in every language.',[12,'waves']],['l','The road','Trains, trucks and deserts.',[13,'aguayo']],['m','Home and memory','Childhood, mothers, old streets.',[11,'kantha']],['n','Protest','Songs that got people into trouble.',[7,'bogolan']],['o','Alone','Company for when you want none.',[2,'jaal']],['p','Morning','First light, first tea.',[10,'leheriya']],['q','No words','Strings, breath and drums, for work or for sitting still.',[14,'mashru']],['r','Words that stay','Where the poem comes first.',[9,'jaal']],['s','Deep and strange','Not easy. Worth it.',[15,'hound']],['t','Festival','Weddings, harvests, whole villages.',[3,'serape']]];
const FE=new Map(FEEL.map(f=>[f[0],{k:f[0],n:f[1],line:f[2],l:{...MC[f[3][0]],k:f[3][1]}}]));
const MF=['a','b','c','e','f','g','h','ir','r','i','i','t','m','e','q','r'], TF=['k','j','l','f','m','o','ld','p','b','n','i'];
let FEELS={}, GF=[];
const FILMG=/^(hgold|h70|h90|hnow)$/;
const isFilm=s=>{const g=GEN[gOf(s)];return s.g===0||!!s.film||!!g&&FILMG.test(g.id)};
function feelOf(s){
  const x=FEELS[s.id];if(x)return x;if(s.cc)return GF[s.gi]||'';
  return [...new Set((MF[s.m]||'')+(s.th||[]).map(t=>TF[t]||'').join(''))].join('');
}
/* what each kind of music mostly feels like, counted from its own songs */
function countFeel(){
  GF=GEN.map(g=>{const c={};let n=0;for(const i of g.ids){const x=FEELS[i];if(x){n++;for(const k of x)c[k]=(c[k]||0)+1}}return Object.entries(c).filter(([,v])=>v>=Math.max(1,n*.3)).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]).join('')});
}
/* the taste, as moods: how much of the library sits in each, against an even spread */
let TASTE={}, tasteAt=-1;
function taste(){
  if(tasteAt===mine.length)return TASTE;const c={};for(const s of mine){const k=notes.get(s.id)?.s>=4?3:1;if(s.x&&k<3)continue;for(const f of feelOf(s))c[f]=(c[f]||0)+k}
  const m=Math.max(1,...Object.values(c));TASTE=Object.fromEntries(FEEL.map(f=>[f[0],Math.sqrt((c[f[0]]||0)/m)]));tasteAt=mine.length;return TASTE;
}
const likes=s=>{const f=feelOf(s),t=taste();return f?[...f].reduce((a,k)=>a+(t[k]||0),0)/f.length:.3};
/* kinds of music where the words lead, for somebody who follows lyricists */
const WORDY=/^(chanson|fado|bards|nueva|tarab|leban|turk|italy|bolero|tango|mpb|samba|morna|folkrev|indiefolk|engfolk|celtic|country|greece|ranchera|pclass|ppop|afghan|rai|mali|kabir|baul|tagore|bangla|bhavgeet|spoken|ghazal|kalam|nordic|acoustic|triphop|hiphop|reggae|soul|klezmer|kashmir|rajasthan|thumri|swahili|mbira|lanka|khmer)$/;
const homeG=g=>/^(IN|PK|BD|LK|NP)$/.test(g.cc);
const known=s=>Math.max(0,...names(s.a).map(n=>own.get(akey(n))||0));
const HOMESHARE={1:.65,2:.4,3:.2,4:.08,5:0}, FILMSHARE={1:.12,2:.07,3:.03,4:0,5:0};
const gWeight=g=>{const f=GF[g.i]||'',t=taste(),m=f?[...f].reduce((a,k)=>a+(t[k]||0),0)/f.length:.3,near1=Math.min(1,g.adj.reduce((a,x)=>a+ln(gl[GID.get(x)]||0),0)/14);return .25+1.7*m*m+.6*near1+(WORDY.test(g.id)?.8:0)-(gl[g.i]>60?.5:0)};
const hourFeel=h=>h<4?'jods':h<8?'pia':h<12?'pefq':h<16?'aqlr':h<19?'gftl':h<22?'brmj':'jocr';
/* one song by somebody hardly known here, from anywhere; kind: world, home or film */
function stray(kind,done,o={}){
  const ok=s=>s&&free(s)&&!done.has(s.id)&&!s.k2&&(!o.feel||feelOf(s).includes(o.feel))&&!done.has('@'+akey(lead(s)));
  const hf=hourFeel(new Date().getHours()),val=s=>likes(s)*1.4+(hf.includes(feelOf(s)[0])?.5:0)+Math.random()*1.3-((Date.now()-(seen[s.id]||0))/36e5<72?3:0);
  const best=l=>{let b=null,bs=-9;for(const s of l){const v=val(s);if(v>bs){bs=v;b=s}}return b};
  if(kind==='film'){const l=[...OLD,...POOL].filter(s=>ok(s)&&isFilm(s)&&known(s)<=8);return l.length?best(shuffle(l).slice(0,40)):null}
  const lastF=deck.fam||[],c=GEN.filter(g=>!FILMG.test(g.id)&&homeG(g)===(kind==='home')&&!deck.last.includes(g.id)&&(kind==='home'||g.lv<=set.str+1||set.str>=4)&&!(kind==='world'&&lastF.includes(g.fam))).map(g=>[g,gWeight(g)*(set.str===5?g.lv/2:1)]);
  while(c.length){let t=Math.random()*c.reduce((a,x)=>a+x[1],0),i=0;while(i<c.length-1&&(t-=c[i][1])>0)i++;const [g]=c.splice(i,1)[0],l=genSongs(g).filter(s=>ok(s)&&!isFilm(s)&&known(s)<=2);
    if(l.length){const s=best(l.slice(0,14));VIA.set(s.id,kind==='world'?'far':'');if(!o.quiet){deck.last=[...deck.last,g.id].slice(-14);deck.fam=[...lastF,g.fam].slice(-2)}return s}}
  return null;
}
const heard=()=>{const d=new Set();for(const s of deck.hist.slice(-30)){d.add(s.id);d.add('@'+akey(lead(s)))}return d};
function wander(){
  const d=heard(),r=Math.random(),f=FILMSHARE[set.str],h=HOMESHARE[set.str],k=r<f?'film':r<f+h?'home':'world';
  return stray(k,d)||stray('world',d)||stray('home',d)||stray('film',new Set());
}
const BORN={'nat king cole':'US'};
const whereFrom=s=>{const b=BORN[fold1(lead(s))];if(b)return CC[b]||'';const g=GEN[gOf(s)];return CC[s.cc||g?.cc]||''};
const metaW=s=>[s.a,whereFrom(s),s.y||cr(s).y||''].filter(Boolean).join(', ');

/* ---------- Explore by mood ---------- */
let feelW='world';
const feelTile=(f,sub)=>pvOver(feelTile0(f,sub),f.n,()=>feelSongs(f.k,'world').slice(0,10));
const feelTile0=(f,sub)=>dress(E('a',{cls:'fold',href:'#explore/moods/'+f.k},cloth(cv=>paint(cv,f.l,3)),E('span',{cls:'lb'},E('b',{text:f.n}),sub&&E('span',{text:sub}))),f.l);
const feelSongs=(k,w)=>{
  if(w==='mine')return mixed(mine.filter(s=>feelOf(s).includes(k)),day());
  const l=[...by.values()].filter(s=>!s.k2&&free(s)&&feelOf(s).includes(k)&&(w==='film'?isFilm(s):!isFilm(s)&&(w==='home')===(!!GEN[gOf(s)]&&homeG(GEN[gOf(s)]))));
  /* one from each kind of music in turn, the ones closest to the taste first, and nobody more than twice */
  const by2=new Map(),cap=new Map();for(const s of l){const g=gOf(s);if(!by2.has(g))by2.set(g,[]);by2.get(g).push(s)}
  const G=[...by2].map(([g,x])=>[GEN[g]?gWeight(GEN[g])+hs(g,day()%97)*.7:0,x.sort((a,b)=>(feelOf(a).indexOf(k)-feelOf(b).indexOf(k))||known(a)-known(b))]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),o=[];
  for(let i=0,more=1;more;i++){more=0;for(const x of G)if(x[i]){more=1;const a=akey(lead(x[i])),c=cap.get(a)||0;if(c<2||w==='film'){cap.set(a,c+1);o.push(x[i])}}}return o};
function drawMoods(v,k){
  const f=FE.get(k);
  if(!f){const now=hourFeel(new Date().getHours()),t=taste(),n=x=>feelSongs(x,'world').length,ord=[...now].map(x=>FE.get(x)),rest=[...FE.values()].filter(x=>!now.includes(x.k)).sort((a,b)=>t[b.k]-t[a.k]);
    v.replaceChildren(...ways('moods','Moods','Pick how you feel. The songs come from everywhere, and from people you have hardly heard.'),E('div',{cls:'w dk',style:'padding-bottom:26px'},E('h2',{style:'margin-top:4px',text:'Good for this hour'}),E('div',{cls:'doors4',style:'margin-top:10px'},ord.map(x=>feelTile(x,n(x.k)+' songs'))),E('h2',{text:'All the others'}),E('p',{text:'The ones you lean towards come first.'}),E('div',{cls:'doors4'},rest.map(x=>feelTile(x,n(x.k)+' songs')))));return}
  const res=E('div',{}),seg=E('div',{cls:'sg3 four',role:'group','aria-label':'From where'}),W2=[['world','World'],['home','India and near'],['film','Films'],['mine','Mine']];
  const run=()=>{seg.replaceChildren(...W2.map(([i,n])=>E('button',{type:'button','aria-pressed':String(feelW===i),onclick:()=>{feelW=i;run()}},n)));const l=feelSongs(k,feelW),C=new Set(l.map(whereFrom).filter(Boolean)).size;
    res.replaceChildren(E('p',{style:'font-weight:600;font-size:18px;margin:16px 0 0',text:l.length?`${fmt(l.length)} ${l.length===1?'song':'songs'}`+(feelW==='world'&&C>1?` from ${C} countries`:''):'Nothing here yet.'}),...(l.length?[E('div',{cls:'acts'},E('button',{cls:'btn fill',type:'button',onclick:()=>playList(f.n,feelW==='mine'?l:l.slice(0,60),feelW!=='mine')},'Play one by one'),l.filter(vid).length>4&&rowButton(l,'btn'),E('button',{cls:'btn',type:'button',onclick:()=>playlistSheet(f.n,l.slice(0,60))},'Send to Spotify')),...tickList([{l,n:30,meta:metaW}])]:[]))};run();
  const kin=[...FE.values()].filter(x=>x!==f);
  v.replaceChildren(...headOf(f.l,3,backBtn(),E('h1',{text:f.n}),E('p',{cls:'line',text:f.line})),body(seg,res,E('h2',{text:'Another mood'}),E('div',{cls:'chips',style:'margin-top:6px'},kin.map(x=>E('a',{href:'#explore/moods/'+x.k},x.n)))));
}

/* ================= Listen: the way in ================= */
let gate=null;
function newGate(n=0){
  const d=new Set([...heard()]),keep1=s=>{if(s){d.add(s.id);d.add('@'+akey(lead(s)))}return s},hold=[deck.last,deck.fam];deck.last=[];deck.fam=[];
  const g={d:day(),str:set.str,n,hero:keep1(stray('world',d)||stray('home',d)),art:[],near:[],word:[]};
  for(let i=0;i<8;i++){const s=keep1(stray(i<(set.str<=1?4:set.str<=2?3:2)&&set.str<5?'home':'world',d));if(s)g.art.push(s)}shuffle(g.art);
  for(let i=0;i<4;i++){const s=keep1(stray('world',d,{feel:'r'}));if(s)g.word.push(s)}
  deck.last=[];deck.fam=[];for(let i=0;i<4;i++){const s=keep1(stray('home',d));if(s)g.near.push(s)}
  const cs=[...new Set(GEN.filter(x=>!homeG(x)&&!/^(US|GB)$/.test(x.cc)&&(ownC.get(x.cc)||0)<3).map(x=>x.cc))];g.cc=mixed(cs,day()+n*7)[0]||'BR';
  [deck.last,deck.fam]=hold;return g;
}
const countrySongs=cc=>{const c=new Map();return [...by.values()].filter(s=>s.cc===cc&&!s.k2&&free(s)).filter(s=>{const a=akey(lead(s)),n=c.get(a)||0;c.set(a,n+1);return n<1})};
const startAt=(s,l)=>{const a=[s,...l.filter(x=>x!==s)];deck=fresh();deck.name='';deck.hist.push(s);deck.pos=deck.hist.length-1;$('v-play').replaceChildren();location.hash='play';put1(s,0)};
function because(s){
  const g=GEN[gOf(s)],f=[...feelOf(s)].filter(k=>taste()[k]>=.5).map(k=>FE.get(k).n.toLowerCase()),w=whereFrom(s);if(!g)return '';
  const d=g.adj.map(x=>GEN[GID.get(x)]).filter(x=>gl[x.i]>=15&&!FILMG.test(x.id)).sort((a,b)=>gl[b.i]-gl[a.i])[0];
  if(d)return `You love ${low(d.name)}. This lives next door.`;
  if(WORDY.test(g.id)&&/r/.test(feelOf(s)))return 'Because you follow the words. Here the poem comes first.';
  if(f.length)return `You keep going back to ${f[0]==='in love'?'love songs':f[0]==='words that stay'?'good words':f[0]==='heartbreak'||f[0]==='longing'||f[0]==='hope'||f[0]==='rain'?f[0]:f[0]+' music'}. ${w==='United States'||w==='Britain'?'This is how they do it in '+(w==='Britain'?w:'America'):'This is how '+w+' does it'}.`;
  return g.line;
}
function drawGate(){
  const v=$('v-listen');
  if(!ready.all){v.replaceChildren(E('header',{cls:'top w'},E('h1',{text:'Listen'}),E('p',{text:ready.fail?'This part did not load. Check your connection and open the page again.':'Opening the door…'})));return}
  if(!gate||gate.d!==day()||gate.str!==set.str||!gate.hero||!free(gate.hero)&&!kept(gate.hero.id))gate=newGate(0);
  const g=gate,s=g.hero,l=look(s),gg=GEN[gOf(s)],again=()=>{gate=newGate(g.n+1);drawGate();v.scrollTop=0;save()},redo=()=>{const y=v.scrollTop;drawGate();v.scrollTop=y};
  const top=E('div',{cls:'pathtop'},cloth(cv=>paint(cv,l,num(s.id)%9+1))),t=short(s.t),onday=onDay(dkey(new Date()))[0],pday=poetToday();
  const hero=[top,dress(E('div',{cls:'pathbody hero'},E('div',{cls:'w'},E('p',{style:'font-weight:600'},gg&&E('a',{href:'#explore/g/'+gg.id,text:gg.name}),whereFrom(s)&&whereFrom(s)!==gg?.name?', '+whereFrom(s):''),E('h1',{text:t}),E('p',{cls:'by2'},joined(names(s.a),nameLink),s.y?', '+s.y:''),E('p',{cls:'line',text:because(s)}),pvText(s,()=>[s,...g.art],'btn'),buttons(s),
    E('div',{cls:'acts'},E('button',{cls:'go',type:'button',onclick:()=>startAt(s,[])},'Keep going from here'),E('button',{cls:'btn',type:'button',onclick:e=>{const b=e.currentTarget;if(kept(s.id)){toast('Already in your library');return}if(add([s.id])){b.textContent='Added';roll()}}},kept(s.id)?'Added':'Add to library'),E('button',{cls:'btn',type:'button',onclick:again},'Take me elsewhere')))),l)];
  const mood=[...new Set([...hourFeel(new Date().getHours()),...[...FE.values()].sort((a,b)=>taste()[b.k]-taste()[a.k]).map(x=>x.k)])].slice(0,6).map(k=>FE.get(k));
  const artist=x=>{const n=lead(x),q=look(x),k=known(x),gx=GEN[gOf(x)];return dress(E('a',{cls:'who',href:'#listen',onclick:e=>{e.preventDefault();songSheet(x)}},E('span',{cls:'c'},cloth(cv=>paint(cv,q,num(n)%9+1,0,0,3,2)),portrait(n,'fill',1)),E('b',{text:n}),E('span',{text:[whereFrom(x),k?`you keep ${k}`:''].filter(Boolean).join(', ')}),E('span',{cls:'st1',text:'Start with '+short(x.t)})),q)}, artist1=x=>pvOver(artist(x),short(x.t)+' by '+lead(x),()=>g.art,x.id);
  const cs=countrySongs(g.cc),cg=GEN.find(x=>x.cc===g.cc),cl=cg?glook(cg):CL.world;
  const alb=mixed(WCL.map((a,i)=>[a,i]).filter(([a])=>!keptOf(a[6])),day()+g.n*31).sort((a,b)=>gWeight(GEN[GID.get(b[0][3])])-gWeight(GEN[GID.get(a[0][3])])+(hs(num(b[0][0]),day()%97+g.n)-hs(num(a[0][0]),day()%97+g.n))*2.4).slice(0,4);
  sleeveOn(top,s,l);
  v.replaceChildren(E('header',{cls:'top w gatehead'},E('div',{},E('h1',{text:'Listen'}),E('p',{text:'The whole world, chosen by someone who knows your taste.'})),E('a',{cls:'cnt',href:'#library','aria-label':fmt(total())+' songs in your library'},odo(total()),E('span',{text:'songs'}))),seek('listen'),...hero,
    ...[onday&&E('a',{cls:'dayline w',href:'#explore/today'},E('b',{text:onday.p.n}),E('span',{text:dayLine(onday)})),pday&&E('a',{cls:'dayline w',href:'#lyricists/poets'},E('b',{text:pday.n}),E('span',{text:pday.line}))].filter(Boolean),
    E('div',{cls:'w dk'},E('h2',{text:'How do you feel?'}),E('div',{cls:'doors4',style:'margin-top:10px'},mood.map(f=>feelTile(f))),E('a',{cls:'back',style:'margin-top:4px;text-decoration:underline',href:'#explore/moods'},'All twenty moods'),
      ...genreBand(),
      E('h2',{text:'People you have hardly heard'}),E('p',{text:'New voices, picked by what you already love. Tap one to begin.'}),pvAll(()=>g.art),E('div',{cls:'whos'},g.art.map(artist1)),
      E('button',{cls:'btn',type:'button',style:'width:100%;margin:16px 0 26px;border-color:#8d739f',onclick:()=>{const y=v.scrollTop,o=gate;gate={...newGate(g.n+1),hero:o.hero,cc:o.cc,word:o.word,near:o.near};drawGate();v.scrollTop=y;save()}},'Eight more')),
    body(newBand()),
    ...headOf(cl,4,E('p',{style:'font-weight:600',text:'Today’s journey'}),E('h1',{text:CC[g.cc]}),cg&&E('p',{cls:'line',text:cg.line}),E('div',{cls:'acts'},E('button',{cls:'go',type:'button',onclick:()=>playList(CC[g.cc],cs,1)},'Go there'),E('a',{cls:'btn',href:'#explore/world/'+g.cc},'See it on the map'),E('button',{cls:'btn',type:'button',onclick:()=>{const c=mixed([...new Set(GEN.filter(x=>!homeG(x)&&x.cc!==g.cc).map(x=>x.cc))],Math.random()*9999|0)[0];gate.cc=c;redo();save()}},'Another country'))),
    body(...tickList([{h:'Songs from there',l:cs,n:5,meta:x=>[x.a,x.y||''].filter(Boolean).join(', ')},{h:'For the words',p:'You follow lyricists. These are songs other countries know by heart.',l:g.word,n:4,meta:metaW},{h:'Closer to home, off the film road',p:'From India and its neighbours, by people you hardly keep.',l:g.near,n:4,meta:metaW}])),
    E('div',{cls:'w dk',style:'padding-bottom:28px'},E('h2',{text:'An album, start to end'}),E('div',{cls:'sleeves'},alb.map(([a,i])=>sleeve('#explore/album/w'+i,a[0],a[1]+', '+a[2],glook(GEN[GID.get(a[3])]),'',COVERS&&asSong('w'+i,a[0],a[1],a[2])))),
      E('h2',{style:'margin-top:28px',text:'How far should I take you?'}),E('p',{text:LEVEL[set.str-1][0]+'. '+LEVEL[set.str-1][1]}),E('button',{cls:'btn',type:'button',style:'width:100%;border-color:#8d739f',onclick:stretchSheet},'Change the distance')));
  function save(){put('jukebox.gate',{d:g.d})}
}

/* ================= one search box, in every section ================= */
let whoL=null, whoAt=-1;
/* everybody named anywhere here: singers, composers, lyricists */
function people(){
  if(whoL&&whoAt===mine.length)return whoL;const m=new Map(),put2=(n,r)=>{const k=akey(n);if(k.length<2)return;let x=m.get(k);if(!x)m.set(k,x={n,k,f:fold1(n),c:0,w:0});x.c++;if(r)x.w++};
  for(const s of by.values()){for(const n of names(s.a))put2(n);const c=cr(s);if(c.ly)put2(c.ly,1);for(const n of c.mu)put2(n)}
  whoAt=mine.length;return whoL=[...m.values()];
}
function findSongs(t,n=60){
  const w=fold1(t).split(/\s+/).filter(Boolean),k=akey(t),o=[],sv=new Set(),see=s=>{const T=fold1(s.t),h=T+' '+fold1(s.a+' '+(s.f||'')+' '+cr(s).ly);const a=w.every(x=>h.includes(x)),b=!a&&k.length>3&&akey(short(s.t)).includes(k);if(!a&&!b)return;
    o.push([(T===w.join(' ')?5:0)+(T.startsWith(w[0])?2:0)+(w.every(x=>T.includes(x))?3:0)+(b?2:0)+(kept(s.id)?1:0)+(s.r||30)/50,s])};
  for(const s of mine){see(s);sv.add(s.id)}for(const s of by.values())if(!sv.has(s.id)&&!s.k2)see(s);const dup=new Set();
  return o.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).filter(s=>{const q=akey(short(s.t))+akey(lead(s));return !dup.has(q)&&dup.add(q)}).slice(0,n);
}
/* where: listen, explore or lyricists; in Lyricists the names come first and more of them show */
function seek(where='explore'){
  const q=E('input',{cls:'find',type:'search',placeholder:where==='lyricists'?'Find a lyricist or a song':where==='listen'?'Search all music':'Search songs, people, moods, places','aria-label':where==='lyricists'?'Find a lyricist':'Search all music',autocomplete:'off',enterkeyhint:'search'}),res=E('div',{cls:'found','aria-live':'polite'}),box=E('div',{cls:'seek w',role:'search'},q,res);
  let run=0,t1=0;
  const go=async()=>{
    const t=q.value.trim(),r=++run,host=box.parentElement;host?.classList.toggle('seeking',t.length>1);if(t.length<2){res.replaceChildren();return}
    if(!ready.all){res.replaceChildren(E('p',{text:'One moment, still opening the shelves…'}));setTimeout(()=>r===run&&box.isConnected&&go(),900);return}
    const w=fold1(t),k=akey(t),hit=x=>{const f=fold1(x);return f.includes(w)||k.length>3&&akey(x).includes(k)},first=x=>fold1(x).startsWith(w)?0:1;
    const ppl=people().filter(x=>x.f.includes(w)||k.length>3&&x.k.includes(k)).sort((a,b)=>(where==='lyricists'?(b.w>0)-(a.w>0):0)||first(a.n)-first(b.n)||b.c-a.c).slice(0,where==='lyricists'?14:6);
    const things=[...FEEL.filter(f=>hit(f[1])).map(f=>[f[1],'#explore/moods/'+f[0],'mood']),...GEN.filter(g=>hit(g.name)||hit(g.city||'')).map(g=>[g.name,'#explore/g/'+g.id,'genre']),...SUBS.filter(g=>hit(g.name)).map(g=>[g.name,'#explore/genre/'+g.id,'genre']),...Object.entries(CC).filter(([c,n])=>hit(n)&&GEN.some(g=>g.cc===c)).map(([c,n])=>[n,'#explore/world/'+c,'country'])].slice(0,6);
    const l=findSongs(t),wait2=E('p',{role:'status',text:COVERS?'Looking everywhere else…':''});
    const LY=new Map();for(const [n,c] of ownL)LY.set(akey(n),(LY.get(akey(n))||0)+c);const kp=x=>Math.max(own.get(x.k)||0,LY.get(x.k)||0);
    const link1=(n,sub,href)=>E('li',{},E('a',{cls:'row',href},E('span',{},E('b',{text:n}),E('span',{text:sub}))));
    res.replaceChildren(...(ppl.length?[E('h2',{text:'People'}),E('ul',{cls:'rows'},ppl.map(x=>link1(x.n,[x.w&&'lyricist',kp(x)?`you keep ${fmt(kp(x))}`:'new to you'].filter(Boolean).join(', '),whoHref(x.n))))]:[]),
      ...(things.length?[E('h2',{text:'Places to go'}),E('ul',{cls:'rows'},things.map(([n,h,s])=>link1(n,s,h)))]:[]),...tickList([{h:l.length?'Songs':'',l,n:12}]),wait2);
    if(!COVERS)return;await new Promise(z=>setTimeout(z,600));if(r!==run)return;const has=new Set(l.map(s=>akey(short(s.t))+akey(lead(s)))),o=await online(t);if(r!==run)return;
    if(!o){wait2.textContent='Could not search everywhere just now. Try again in a minute.';return}
    const nw=o.filter(s=>{const z=akey(short(s.t))+akey(lead(s));return !has.has(z)&&has.add(z)}).map(reg);wait2.textContent=nw.length||l.length?'':'Nothing found. Try fewer words.';if(nw.length)wait2.replaceWith(...tickList([{h:'From everywhere else',l:nw,n:20}]));
  };
  q.oninput=()=>{clearTimeout(t1);t1=setTimeout(go,220)};q.onkeydown=e=>{if(e.key==='Enter')q.blur()};
  return box;
}

/* ================= new from the people you love =================
   only the living, each from the year of the latest song kept, lyricists first */
const GONE=new Set(('Lata Mangeshkar,Asha Bhosle,Kishore Kumar,Mohammed Rafi,KK,Jagjit Singh,Mukesh,Manna Dey,Hemant Kumar,Hemanta Mukherjee,Mahendra Kapoor,Geeta Dutt,Talat Mahmood,Shamshad Begum,Noor Jehan,Suraiya,K.L. Saigal,Bhupinder Singh,Nusrat Fateh Ali Khan,Mehdi Hassan,Iqbal Bano,Farida Khanum,Nayyara Noor,Malika Pukhraj,Begum Akhtar,Rashid Khan,Ustad Rashid Khan,Wajid,Wajid Khan,Sajid-Wajid,S. P. Balasubrahmanyam,S.P. Balasubrahmanyam,Zubeen Garg,Pankaj Udhas,Bappi Lahiri,Aadesh Shrivastava,R.D. Burman,S.D. Burman,Rahul Dev Burman,Bhupen Hazarika,Sharda Sinha,Prabha Atre,Bhimsen Joshi,Pandit Jasraj,Kumar Gandharva,Kishori Amonkar,Zakir Hussain,Ustad Zakir Hussain,Shivkumar Sharma,Shiv Kumar Sharma,Hridaynath,Sulakshana Pandit,Vani Jairam,P. Jayachandran,Sandhya Mukherjee,Shyamal Mitra,Ravindra Jain,Khayyam,Naushad,Madan Mohan,Anand Bakshi,Majrooh Sultanpuri,Sahir Ludhianvi,Shakeel Badayuni,Kaifi Azmi,Shailendra,Hasrat Jaipuri,Rajendra Krishan,Raja Mehdi Ali Khan,Indeevar,Yogesh Gaud,Yogesh,Neeraj,Anjaan,Qamar Jalalabadi,Gulshan Bawra,Jan Nisar Akhtar,Nida Fazli,Naqsh Lyallpuri,Pradeep,Bharat Vyas,Prem Dhawan,S.H. Bihari,Shahryar,Kabir,Mirza Ghalib,Mir Taqi Mir,Faiz Ahmed Faiz,Ahmed Faraz,Nasir Kazmi,Parveen Shakir,Sudarshan Faakir,Qateel Shifai,Ibn-e-Insha,Hasrat Mohani,Fayyaz Hashmi,Bahadur Shah Zafar,Habib Jalib,Bashir Badr,Rahat Indori,Purnam Allahabadi,Meera Bai,Amir Khusrau,Bulleh Shah,Khwaja Ghulam Farid,Shah Abdul Latif,Shah Hussain,Shiv Kumar Batalvi,Suresh Bhat,G. D. Madgulkar,Mangesh Padgaonkar,Shanta Shelke,Kusumagraj,Sant Tukaram,Sant Dnyaneshwar,Rabindranath Tagore,Kazi Nazrul Islam,P.K. Mishra,Dev Kohli,Nusrat Badr,Leonard Cohen,Jacques Brel,Hafez,Rumi,Amjad Sabri,Sabri Brothers,Reshma,Surinder Kaur,Sidhu Moose Wala,Pran,Vinod Rathod Sr,Laxmikant,Shravan,Vaali,Kannadasan,Na. Muthukumar,Gireesh Puthenchery,Sirivennela Seetharama Sastry,Kabir Das,Suman Kalyanpur Sr,Usha Khanna Sr,Alam Lohar,Asa Singh Mastana,Surjit Bindrakhia,Prashant Tamang').split(',').map(akey));
const NOTNEW=/remix|lo-?fi|slowed|reverb|\blive\b|karaoke|instrumental|cover\b|tribute|best of|greatest|hits\b|collection|jukebox|mash-?up|unplugged|medley|sped up|8d|ringtone|dialogue|commentary|anniversary|remaster|reprise|dj |edition|\bmix\b|trending|top \d|nonstop|non-stop|evergreen|golden|classics|essential/i;
let newIn=get('jukebox.new',{}), newRun=null;
/* what the weekly workflow found; the newer of the two lists is shown */
let newWeek=new Map(), weekAt=0;
const newFor=k=>{const a=newIn[k],b=newWeek.get(k);return a&&b?(a.at>b.at?a:b):a||b};
/* who to look for: stars and songs kept, and a lyricist counts for more */
function loved(){
  const o=new Map(),dead=n=>{const k=akey(n);return GONE.has(k)||PEOPLE.some(p=>p.dy&&p.keys.includes(k))||/^\d{3,4}-\d{4}$/.test(TENB[n]?.[0]||'')||/-\d{4}$|to \d{4}/.test(poet(n)?.yr||'')};
  const take=(n,role,s,y,k)=>{if(!n||n==='Traditional'||n.length<3)return;const q=role+akey(n);let x=o.get(q);if(!x)o.set(q,x={n,role,c:0,w:0,y:0});x.c++;x.w+=k;if(y>x.y&&y<=new Date().getFullYear())x.y=y};
  for(const s of mine){if(s.x)continue;const c=cr(s),y=+(s.y||c.y)||0,st=notes.get(s.id)?.s||0,k=st>=4?4:1;if(c.ly)take(c.ly,'l',s,y,k);for(const n of names(s.a).slice(0,3))take(n,'s',s,y,k);for(const m of c.mu.slice(0,2))take(m,'m',s,y,k)}
  const l=[...o.values()].filter(x=>x.y&&x.c>=(x.role==='l'?10:14)&&!dead(x.n)&&!/[-&].* |^Shankar - |^Sachin - /.test(x.role==='s'?'':'')),best=new Map();
  for(const x of l){x.v=Math.sqrt(x.w)*(x.role==='l'?2.2:x.role==='m'?.8:1)*(x.y>=2015?1.25:1);const k=akey(x.n),b=best.get(k);if(!b||b.v<x.v)best.set(k,{...x,y:Math.max(x.y,b?.y||0)});else b.y=Math.max(b.y,x.y)}
  return [...best.values()].sort((a,b)=>b.v-a.v).slice(0,60);
}
const knownSong=()=>{const m=new Map();for(const s of by.values()){const k=akey(short(s.t)),y=+(s.y||cr(s).y)||0;if(!m.has(k)||y<m.get(k)[0]&&y)m.set(k,[y,names(s.a).map(akey)]);}return m};
/* what this app already holds from after that year, for the first look and for when there is no net */
function newHere(x){
  const k=akey(x.n),mk=new Set(mine.map(s=>akey(short(s.t))+(s.f?akey(s.f).slice(0,6):'')));
  return [...by.values()].filter(s=>{const c=cr(s),y=+(s.y||c.y)||0;return y>=x.y&&y>=2024&&free(s)&&!NOTNEW.test(s.t)&&!mk.has(akey(short(s.t))+(s.f?akey(s.f).slice(0,6):''))&&(x.role==='l'?akey(c.ly||'')===k:x.role==='m'?c.mu.some(n=>akey(n)===k):names(s.a).some(n=>akey(n)===k))}).map(s=>({s,d:String(s.y||cr(s).y)}));
}
const newOf=x=>{
  const have=new Set(mine.map(s=>akey(short(s.t))+'|'+akey(lead(s)))),mt=new Set(mine.filter(s=>names(s.a).some(n=>akey(n)===akey(x.n))||akey(cr(s).ly||'')===akey(x.n)).map(s=>akey(short(s.t)))),seen2=new Set(),o=[];
  const live1=(newFor(x.role+akey(x.n))?.l||[]).map(r=>{const s=reg({id:hid(r[0]+'|'+r[1]),t:r[0],a:r[1],f:r[2],y:+r[3].slice(0,4),m:-1,th:[],g:13,v:'',sp:''});s.fp??=autoPath(s,r[4]);if(x.role==='l'&&!s.c)s.c={...NONE,ly:x.n,y:s.y};return {s,d:r[3]}});
  for(const e of [...live1,...newHere(x)].sort((a,b)=>b.d.localeCompare(a.d))){const s=e.s,k=akey(short(s.t));if(+e.d.slice(0,4)<x.y||seen2.has(k)||mt.has(k)&&!kept(s.id)||have.has(k+'|'+akey(lead(s)))&&!kept(s.id)||skips.has(s.id))continue;seen2.add(k);o.push(e)}
  return o;
};
/* a few people each day, slowly, so the free search never says no */
async function lookNew(say,max=10){
  if(!COVERS||newRun)return newRun;
  return newRun=(async()=>{let n=0,bad=0;const now=Date.now(),K=knownSong();
    for(const x of loved()){const k=x.role+akey(x.n);const had=newFor(k);if(had&&now-had.at<(had===newWeek.get(k)?9:had.l.length?4:2)*864e5)continue;if(n>=max||bad>1)break;n++;
      try{const attr=x.role==='s'?'artistTerm':'composerTerm',j=await itunes(`https://itunes.apple.com/search?term=${encodeURIComponent(x.n.replace(/ - /g,' '))}&country=IN&entity=song&attribute=${attr}&limit=200`),r1=new Set(),l=[];
        for(const r of j.results||[]){const d=String(r.releaseDate||'').slice(0,10),t=String(r.trackName||''),a=String(r.artistName||'').replace(/ & /g,', '),f=bare(String(r.collectionName||'')),q=akey(short(t));
          if(!t||!a||+d.slice(0,4)<x.y||new Date(d)>now||NOTNEW.test(t+' '+(r.collectionName||''))||r1.has(q))continue;if(x.role==='s'&&!names(a).some(z=>akey(z)===akey(x.n)))continue;
          const e=K.get(q);if(e&&e[0]&&e[0]<+d.slice(0,4)-1&&(e[1].some(z=>names(a).some(u=>akey(u)===z))||q.length>12))continue;
          r1.add(q);l.push([t.slice(0,110),a.slice(0,140),f===bare(t)?'':f.slice(0,80),d,r.primaryGenreName||''])}
        newIn[k]={at:now,l:l.sort((p,q)=>q[3].localeCompare(p[3])).slice(0,14)};put('jukebox.new',newIn);say?.(x);bad=0}catch{bad++}
      await new Promise(r=>setTimeout(r,3200))}
    return n||!!weekAt})().finally(()=>{newRun=null});
}
const MONS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const when1=d=>d.length>=7?MONS[+d.slice(5,7)-1]+' '+d.slice(0,4):d;
const says=x=>x.role==='l'?'words by '+x.n:x.role==='m'?'music by '+x.n:'';
/* the newest one from each person in turn */
function freshList(n){const L=loved().map(x=>[x,newOf(x).filter(e=>!kept(e.s.id))]).filter(([,l])=>l.length),o=[],sv=new Set(),M=new Map();for(let i=0;o.length<n&&i<6;i++)for(const [x,l] of L){const e=l[i];if(e&&!sv.has(e.s.id)&&o.length<n){sv.add(e.s.id);M.set(e.s.id,[x,e.d]);o.push(e.s)}}return [o,M]}
const metaN=M=>s=>{const [x,d]=M.get(s.id);return [s.a,says(x),when1(d)].filter(Boolean).join(', ')};
function newBand(){
  const box=E('div',{}),fill=()=>{const [l,M]=freshList(5);box.replaceChildren(...(l.length?tickList([{h:'New from people you love',href:'#explore/new',p:'Out since the latest song of theirs that you keep. Lyricists first.',l,n:5,meta:metaN(M)}]):[]),...(l.length?[E('a',{cls:'btn',href:'#explore/new',style:'width:100%;margin-top:12px'},'See everyone’s new songs')]:[]))};
  fill();let touched=0;box.addEventListener('change',()=>{touched=1});box.addEventListener('click',()=>{touched=1});setTimeout(()=>lookNew(()=>{if(box.isConnected&&!touched)fill()}).catch(()=>{}),2500);return box;
}
function drawNew(v){
  const res=E('div',{}),st=E('p',{role:'status',style:'color:var(--soft);margin:4px 0 0'}),L=loved();let touched=0;
  const fill=()=>{const g=L.map(x=>{const l=newOf(x);return {x,l:l.map(e=>e.s),D:new Map(l.map(e=>[e.s.id,e.d]))}}).filter(g=>g.l.length);
    res.replaceChildren(...(g.length?tickList(g.map(({x,l,D})=>({h:x.n,href:whoHref(x.n),p:`${x.role==='l'?'Lyricist. ':x.role==='m'?'Composer. ':''}You keep ${fmt(x.c)}, the latest from ${x.y}.`,l,n:x.role==='l'?6:4,meta:s=>[s.a,s.f&&s.f!==short(s.t)?s.f:'',when1(D.get(s.id))].filter(Boolean).join(', ')}))):[E('p',{text:'Nothing new yet. I look up a few people each time you open this page.'})]));};
  res.addEventListener('click',()=>{touched=1});fill();
  const go=()=>{st.textContent=COVERS?'Looking for newer songs…':'';lookNew(x=>{if(!res.isConnected)return;st.textContent='Looked up '+x.n;if(!touched)fill()},14).then(n=>{if(res.isConnected){st.textContent=weekAt?'Collected for you on '+dname(dkey(new Date(weekAt)))+'.':n?'Up to date for today. More people tomorrow.':'';if(!touched)fill()}}).catch(()=>{st.textContent=''})};
  v.replaceChildren(...ways('new','New songs','From the living artists you keep most, out since the latest song of theirs in your library. Lyricists come first.'),body(st,res,E('p',{cls:'note',text:'Dates and lyricist credits come from Apple Music, so an old song on a new album can slip in now and then.'})));go();
}

/* ================= the songs added for you ================= */
const forYou=()=>mine.filter(s=>s.x);
function takeOut(ids,what){
  sheet(E('h2',{text:'Take them out?'}),E('p',{text:`${fmt(ids.length)} ${ids.length===1?'song':'songs'} ${what}. Songs you gave stars stay. You can bring any of them back from Set aside.`}),E('button',{cls:'btn fill',type:'button',style:'width:100%;margin-top:16px',onclick:()=>{for(let i=0;i<ids.length;i+=400)write('skips',slot('skips'),'items',Object.fromEntries(ids.slice(i,i+400).map(x=>[x,1])));dlg.close();changed(1);roll();toast(`Taken out. You now have ${fmt(total())} songs.`,'Undo',()=>{backAll('skips',ids);changed(1);roll();toast('They are back')})}},'Take them out'));
}

/* ================= sorting, the way a folder window does it ================= */
const SORTS=[['new','Last added'],['old','First added'],['az','Name, A to Z'],['za','Name, Z to A'],['singer','Singer'],['album','Film or album'],['ly','Lyricist'],['ynew','Newest year'],['yold','Oldest year'],['stars','Your stars'],['plays','Most played']];
const FSORTS=[['az','Name, A to Z'],['many','Most songs'],['few','Fewest songs'],['new','Last added'],['ynew','Newest year'],['yold','Oldest year']];
/* when a song came in: yours by the minute, the well-known ones after them, the first list last, in its own order */
const cameIn=s=>+picks.get(s.id)?.at||(ST.has(s.id)?1:0), yr1=s=>+(s.y||cr(s).y)||0;
const words1=(a,b)=>!a-!b||a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'});
function sorted(l,k){
  const f={new:(a,b)=>cameIn(b)-cameIn(a),old:(a,b)=>cameIn(a)-cameIn(b),az:(a,b)=>words1(short(a.t),short(b.t)),za:(a,b)=>-words1(short(a.t),short(b.t)),singer:(a,b)=>words1(lead(a),lead(b))||words1(short(a.t),short(b.t)),album:(a,b)=>words1(a.f||'',b.f||'')||words1(short(a.t),short(b.t)),ly:(a,b)=>words1(cr(a).ly,cr(b).ly)||words1(short(a.t),short(b.t)),
    ynew:(a,b)=>yr1(b)-yr1(a),yold:(a,b)=>!yr1(a)-!yr1(b)||yr1(a)-yr1(b),stars:(a,b)=>(notes.get(b.id)?.s||0)-(notes.get(a.id)?.s||0)||cameIn(b)-cameIn(a),plays:(a,b)=>playsOf(b)-playsOf(a)||cameIn(b)-cameIn(a)}[k];return f?[...l].sort(f):[...l];
}
function sortedFolders(l,k){
  let at=null;if(k==='new'){at=new Map();for(const s of mine){const t=cameIn(s);if(t)for(let i=s.fo;i>=0;i=fold[i][1])if((at.get(i)||0)<t)at.set(i,t)}}
  const y=i=>+(fold[i][0].match(/\((\d{4})\)$/)||fold[i][0].match(/^(\d{4})/)||[])[1]||0,n=(a,b)=>words1(fold[a][0],fold[b][0]);
  return [...l].sort({az:n,many:(a,b)=>cnt.get(b)-cnt.get(a)||n(a,b),few:(a,b)=>cnt.get(a)-cnt.get(b)||n(a,b),new:(a,b)=>(at?.get(b)||0)-(at?.get(a)||0)||n(a,b),ynew:(a,b)=>y(b)-y(a)||n(a,b),yold:(a,b)=>!y(a)-!y(b)||y(a)-y(b)||n(a,b)}[k]||n);
}
/* the choice is kept for songs and for folders, each on its own */
const sortNow=(kind,d)=>{const v=get('jukebox.sort',{})[kind];return (kind==='folders'?FSORTS:SORTS).some(x=>x[0]===v)?v:d};
function sortBar(kind,d,on){
  const S=kind==='folders'?FSORTS:SORTS,now=sortNow(kind,d),s=E('select',{'aria-label':kind==='folders'?'Sort folders by':'Sort songs by',onchange:()=>{put('jukebox.sort',{...get('jukebox.sort',{}),[kind]:s.value});on(s.value)}},S.map(([k,n])=>E('option',{value:k,text:n,selected:k===now})));
  return E('label',{cls:'sorter'},E('span',{text:kind==='folders'?'Sort folders':'Sort songs'}),s);
}

/* ================= genres, each with a small guide ================= */
let EARS={}, SUBS=[], SUBI=new Map();
const readGuide=async()=>{const g=await load('guide').catch(()=>null);if(!g)return;EARS=g.e;SUBS=g.s.map(x=>({id:x[0],name:x[1],up:x[2],line:x[3],ear:x[4],ex:x[5].split(';').map(e=>{const i=e.lastIndexOf('/');return [e.slice(0,i),e.slice(i+1)]})}));SUBI=new Map(SUBS.map(x=>[x.id,x]))};
const subLook=x=>{const g=GEN[GID.get(x.up)];return {...PALS[(num(x.id)*5+g.i)%PALS.length],k:GK[g.id]||'quilt'}};
let songIx=null;
/* the three to begin with, joined to songs already known here where they are */
function subSongs(x){
  if(!songIx){songIx=new Map();for(const s of [...by.values(),...mine]){const k=akey(short(s.t));if(!songIx.has(k))songIx.set(k,[]);songIx.get(k).push(s)}}
  const g=GEN[GID.get(x.up)];return x.ex.map(([t,a])=>{const w=names(a).map(akey),h=(songIx.get(akey(short(t)))||[]).find(s=>names(s.a).some(n=>w.includes(akey(n))));if(h)return by.get(h.id)||h;
    return reg({id:hid(t+'|'+a),t,a:a==='Traditional'?'':a,f:'',y:0,cc:/^(IN|PK|BD|LK|NP)$/.test(g.cc)?'':g.cc,m:g.mood,th:[],g:13,v:'',sp:'',gi:g.i,fp:/^(IN|PK|BD|LK|NP)$/.test(g.cc)&&a!=='Traditional'?under('Artists',names(a)[0])||'Artists > '+clean(names(a)[0]):'World Music > '+clean(x.name)})});
}
let gfam='All', gsort=get('jukebox.gsort','fam');
const GSORT=[['fam','By family'],['az','Name, A to Z'],['kept','Most kept'],['easy','Easiest first']];
function drawGenres(v){
  const all=[...GEN.map(g=>({n:g.name,line:g.line,href:'#explore/g/'+g.id,fam:g.fam,c:gn[g.i],lv:g.lv,i:g.i*1000})),...SUBS.map((x,j)=>{const g=GEN[GID.get(x.up)];return {n:x.name,line:x.line,href:'#explore/genre/'+x.id,fam:g.fam,c:0,lv:g.lv,i:g.i*1000+j+1,sub:g.name}})];
  const res=E('div',{}),q=E('input',{cls:'find',type:'search',placeholder:'Find a genre','aria-label':'Find a genre',autocomplete:'off'});
  const row=g=>E('li',{},E('a',{cls:'row',href:g.href},E('span',{},E('b',{text:g.n}),E('span',{text:g.line})),g.c>0&&E('i',{text:fmt(g.c)+' kept'})));
  const fill=()=>{const w=fold1(q.value.trim());
    const l=all.filter(g=>(w||gfam==='All'||g.fam===gfam)&&(!w||fold1(g.n+' '+g.line+' '+(g.sub||'')).includes(w)));
    if(gsort==='fam'){res.replaceChildren(...FAM.map(([k,n])=>[n,l.filter(g=>g.fam===k).sort((a,b)=>a.i-b.i)]).filter(x=>x[1].length).flatMap(([n,x])=>[E('h2',{text:n}),E('ul',{cls:'rows'},x.map(row))]))}
    else res.replaceChildren(E('ul',{cls:'rows'},l.sort({az:(a,b)=>words1(a.n,b.n),kept:(a,b)=>b.c-a.c||words1(a.n,b.n),easy:(a,b)=>a.lv-b.lv||words1(a.n,b.n)}[gsort]).map(row)));
    if(!l.length)res.replaceChildren(E('p',{cls:'note',text:'No genre by that name here.'}))};
  q.oninput=fill;const s=E('select',{'aria-label':'Sort genres by',onchange:()=>{gsort=s.value;put('jukebox.gsort',gsort);fill()}},GSORT.map(([k,n])=>E('option',{value:k,text:n,selected:k===gsort})));
  fill();v.replaceChildren(...ways('genres','Genres',`${all.length} kinds of music. Each has a small guide: what it is, what to listen for, and where to begin.`),body(E('label',{cls:'sorter'},E('span',{text:'Show'}),E('select',{'aria-label':'Show which family',onchange:e=>{gfam=e.target.value;fill()}},[['All','Everything'],...FAM].map(([k,n])=>E('option',{value:k,text:n,selected:k===gfam})))),E('label',{cls:'sorter'},E('span',{text:'Sort genres'}),s),res));
  v.querySelector('.seek')?.replaceWith(E('div',{cls:'seek w',role:'search'},q));
}
const mixHref=n=>{const q=encodeURIComponent(n);return set.on==='ytmusic'||set.on==='youtube'?'https://music.youtube.com/search?q='+q+'%20playlist':set.on==='apple'?'https://music.apple.com/in/search?term='+q+'%20playlist':'https://open.spotify.com/search/'+q+'/playlists'};
function drawSub(v,id){
  const x=SUBI.get(id);if(!x){location.hash='explore/genres';return}
  const g=GEN[GID.get(x.up)],l=subLook(x),S=subSongs(x),kin=SUBS.filter(y=>y.up===x.up&&y!==x);
  v.replaceChildren(...headOf(l,num(id)%9+1,backBtn(),E('h1',{text:x.name}),E('p',{cls:'line',text:x.line}),E('p',{style:'margin-top:10px;max-width:54ch'},E('b',{text:'What to listen for. '}),x.ear),E('p',{cls:'facts2'},E('span',{text:g.city}),E('span',{text:PATIENCE[g.lv]})),
      E('div',{cls:'acts'},E('button',{cls:'go',type:'button',onclick:()=>playList(x.name,S,1)},'Begin here'),E('a',{cls:'btn',href:mixHref(x.name),...out},'Ready-made mixes'),E('button',{cls:'btn',type:'button',onclick:()=>addSheet({q:x.name})},'Find more songs'))),
    body(...tickList([{h:S.length===1?'Start with this':`Start with these ${S.length===2?'two':'three'}`,l:S,n:6}]),E('h2',{text:'Part of a bigger family'}),E('div',{cls:'chips',style:'margin-top:6px'},E('a',{href:'#explore/g/'+g.id},g.name),kin.map(y=>E('a',{href:'#explore/genre/'+y.id},y.name)),g.adj.slice(0,2).map(z=>E('a',{href:'#explore/g/'+z},GEN[GID.get(z)].name))),
      E('p',{cls:'note',text:'The guide is my own. If a title is spelt differently on your app, the singer’s name will find it.'})));
}
/* the guide on the pages of the bigger genres */
const earOf=g=>EARS[g.id]&&E('p',{style:'margin-top:10px;max-width:54ch'},E('b',{text:'What to listen for. '}),EARS[g.id]);
const branches=g=>{const k=SUBS.filter(x=>x.up===g.id);return k.length?[E('h2',{text:'Its branches'}),E('ul',{cls:'rows'},k.map(x=>E('li',{},E('a',{cls:'row',href:'#explore/genre/'+x.id},E('span',{},E('b',{text:x.name}),E('span',{text:x.line}))))))]:[]};
function genreBand(){
  const l=mixed(GEN.filter(g=>!homeG(g)||gn[g.i]<20),day()+3).sort((a,b)=>gWeight(b)-gWeight(a)).slice(0,18),p=mixed(l,day()).slice(0,3),q=mixed(SUBS,day()+9).slice(0,3);
  return [E('h2',{text:'Pick a genre'}),E('p',{text:`${GEN.length+SUBS.length} of them, each with a small guide.`}),E('div',{cls:'doors4',style:'margin-top:10px'},p.map(g=>{const k=glook(g);return dress(E('a',{cls:'fold',href:'#explore/g/'+g.id},cloth(cv=>paint(cv,k,3)),E('span',{cls:'lb'},E('b',{text:g.name}))),k)}).map((t,i)=>pvOver(t,p[i].name,()=>genTaste(p[i]))),q.map(x=>{const k=subLook(x);return dress(E('a',{cls:'fold',href:'#explore/genre/'+x.id},cloth(cv=>paint(cv,k,4)),E('span',{cls:'lb'},E('b',{text:x.name}))),k)})),E('a',{cls:'back',style:'margin-top:4px;text-decoration:underline',href:'#explore/genres'},'All genres')];
}

/* ================= a whole album, when its track list did not come with the app ================= */
let FULL=null;const albIn=new Map();
const albKey=t=>akey(bare(t));
/* everything here that says it is from that album, whoever keeps it */
function albumHere(t,y){const k=albKey(t),m=new Map();for(const s of [...mine,...by.values()])if(s.f&&albKey(s.f)===k&&(!y||!yr1(s)||Math.abs(yr1(s)-y)<=1)){const q=akey(short(s.t)),o=m.get(q);if(!o||kept(s.id)&&!kept(o.id))m.set(q,s)}return [...m.values()]}
async function albumAway(t,who,y){
  const k=albKey(t),row=(n,a,no,d)=>({n:String(n||''),a:String(a||'').replace(/ & /g,', '),no:+no||0,y:+String(d||'').slice(0,4)||y||0});
  const SKIPC=/karaoke|lo-?fi|remix|slowed|instrumental|jukebox|mash-?up|cover version/i,am=await ask('am',async()=>{for(const term of [t+(who?' '+who:''),t]){
      const j=await itunes(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=IN&entity=song&limit=200`),g=new Map();
      for(const r of j.results||[]){if(albKey(String(r.collectionName||''))!==k||!r.trackName||SKIPC.test(r.collectionName))continue;const d=+String(r.releaseDate||'').slice(0,4);if(y&&d&&Math.abs(d-y)>1&&!shares([who],r.artistName||''))continue;const c=r.collectionId;if(!g.has(c))g.set(c,[]);g.get(c).push(row(r.trackName,r.artistName,(+r.discNumber||1)*100+(+r.trackNumber||0),r.releaseDate))}
      const G=[...g].sort((a,b)=>b[1].length-a[1].length).slice(0,6),b=G[0]&&[G.map(x=>x[0]).join(','),G.flatMap(x=>x[1])];if(!b)continue;
      try{const z=await itunes(`https://itunes.apple.com/lookup?id=${b[0]}&entity=song&country=IN&limit=200`),l=(z.results||[]).filter(r=>r.wrapperType==='track'&&r.trackName).map(r=>row(r.trackName,r.artistName,(+r.discNumber||1)*100+(+r.trackNumber||0),r.releaseDate));if(l.length>=b[1].length)return l}catch{}
      if(b[1].length>1)return b[1]}
    return []});
  if(am?.length)return am;
  const dz=await ask('dz',async()=>{for(const term of [t+(who?' '+who:''),t]){const j=await jsonp('https://api.deezer.com/search/album?q='+encodeURIComponent(term)+'&limit=15'),R=(j.data||[]).filter(r=>albKey(r.title||'')===k&&!SKIPC.test(r.title)).sort((a,b)=>(b.nb_tracks||0)-(a.nb_tracks||0)).slice(0,3);if(!R.length)continue;const z=[];for(const r of R)z.push(...((await jsonp('https://api.deezer.com/album/'+(+r.id)+'/tracks?limit=100')).data||[]));return z.map((q,i)=>row(q.title,q.artist?.name,i+1,''))}return []});
  return dz||null;
}
const wholeButton=(l,ly)=>{const nw=l.filter(s=>!kept(s.id));if(nw.length<2)return '';const b=E('button',{cls:'go',type:'button',onclick:()=>{const n=add(nw.filter(s=>!kept(s.id)).map(s=>s.id));if(n){roll();b.textContent='Added';b.disabled=true}}},`Add all ${nw.length===l.length?nw.length:nw.length+' you do not have'}`);return b};
async function drawLoose(v,s){
  if(!s){location.hash='explore/albums';return}
  const here=location.hash,leaf=s.fo>=0&&fold[s.fo]?fold[s.fo][0]:'',t=s.f||leaf.replace(/\s*\(\d{4}\)$/,''),y=yr1(s)||+(leaf.match(/\((\d{4})\)$/)||[])[1]||0,l=look(s),q=encodeURIComponent(t+' '+lead(s)),K=s.id+t;
  if(!SINCE)await since().catch(()=>{});FULL??=await load('full').catch(()=>[]);if(location.hash!==here)return;
  const f=FULL.find(x=>albKey(x[0])===albKey(t)),fromAway=x=>{const p=place(s),in1=/\(\d{4}\)$/.test(p)?p:s.f&&s.y?filmPath(clean(bare(s.f)),s.y):p;return x.map(r=>{const o=albumHere(t,y).find(z=>akey(short(z.t))===akey(short(r.n)));const wr=z=>{if(r.ly&&!kept(z.id)&&!cr(z).ly)z.c={...NONE,...(z.c||{}),ly:r.ly,mu:r.mu?[r.mu]:cr(z).mu,y:r.y||y};return z};if(o)return wr(by.get(o.id)||o);return wr(reg({id:r.id||hid(r.n+'|'+r.a),t:r.n.slice(0,120),a:r.a.slice(0,160),f:t,y:r.y||y,m:r.m??-1,th:[],g:s.g??13,v:'',sp:r.sp||'',fp:in1,...(r.ly?{c:{...NONE,ly:r.ly,mu:r.mu?[r.mu]:[],y:r.y||y}}:{})}))})};
  const draw=(songs,st)=>{const n=songs.filter(x=>kept(x.id)).length;
    v.replaceChildren(seek(),...headOf(l,3,backBtn(),E('h1',{text:t}),E('p',{cls:'line'},f?nameLink(f[2]):joined(names(s.a).slice(0,3),nameLink),y?', '+y:''),
      E('p',{cls:'facts2'},E('span',{text:songs.length===1?'1 song':songs.length+' songs'}),E('span',{text:n?`You keep ${n}`:'None kept yet'})),st&&E('p',{role:'status',text:st}),
      E('div',{cls:'acts'},wholeButton(songs),songs.length>1&&E('button',{cls:'btn',type:'button',onclick:()=>playList(t,songs,1)},'One by one'),E('a',{cls:'btn',href:'https://open.spotify.com/search/'+encodeURIComponent(t)+'/albums',...out},'Album on Spotify'),E('a',{cls:'btn',href:'https://music.apple.com/in/search?term='+encodeURIComponent(t),...out},'Apple Music'))),
      body(...tickList([{l:songs,n:80,meta:x=>[x.a,cr(x).ly&&'words '+cr(x).ly].filter(Boolean).join(', ')}],{num:1})));
    sleeveOn(v.querySelector('.pathtop'),s,l)};
  if(f){draw(fromAway(f[3].map(r=>({n:r[0],a:r[1],ly:r[2],id:r[3],sp:r[4],m:r[5],mu:f[2],y:f[1]}))));return}
  const got=albIn.get(K);if(got){draw(got);return}
  const bi=await builtIn(t,y).catch(()=>-1);if(location.hash!==here)return;if(bi>=0){location.replace('#explore/album/h'+bi);return}
  const near2=()=>{const a=albumHere(t,y);return a.length?a:mine.filter(x=>x.fo===s.fo&&s.fo>=0)};
  if(!COVERS){draw(near2(),'I do not have the full track list of this one. Your apps do.');return}
  draw(near2(),'Fetching the whole album…');
  const w=await albumAway(t,cr(s).mu[0]||'',y);if(location.hash!==here)return;
  if(w?.length){const sv=new Set(),L1=fromAway(w.sort((a,b)=>a.no-b.no).filter(r=>{const k=akey(short(r.n));return !sv.has(k)&&sv.add(k)})),ids=new Set(L1.map(x=>x.id)),more=near2().filter(x=>!ids.has(x.id)&&!L1.some(z=>akey(short(z.t))===akey(short(x.t)))),all=[...L1,...more];albIn.set(K,all);draw(all)}
  else draw(near2(),w?'No app gave me the full track list. These are the ones I know.':'Could not fetch the full list just now. These are the ones I know. Open the page again in a minute.');
}

/* two spellings of one title: the longer may carry a whole line of the song */
const wds=t=>' '+fold1(short(t)).split(/[^a-z0-9]+/).map(wkey).filter(Boolean).join(' ')+' ';
const twin=(a,b,w1,w2)=>{if(same1(short(a),short(b))>=.86)return true;let x=wds(a),y=wds(b);if(x.length<y.length)[x,y]=[y,x];
  return y.trim().length>=5&&x.trim().split(' ').length>=3&&x.includes(y)&&(!w1||!w2||shares(names(w1),w2))};
/* the full list may already be in the app under the album's own name */
async function builtIn(t,y){let hit=-1,n=0;const k=albKey(t);if(!k)return -1;
  for(let f=0;f<60;f++){if(!ALB.has(f))ALB.set(f,load('al-'+String(f).padStart(2,'0')).catch(e=>{ALB.delete(f);throw e}));let L;try{L=await ALB.get(f)}catch{break}
    L.forEach((z,i)=>{if(z&&albKey(z[0])===k&&(!y||!z[1]||Math.abs(z[1]-y)<=1)&&z[4].length>n){n=z[4].length;hit=f*1000+i}})}return hit}
/* songs of this album that you keep and the list does not have */
const ownRest=A=>mine.filter(m=>m.f&&albKey(m.f)===albKey(A.t)&&(!A.y||!m.y||Math.abs(m.y-A.y)<=1)&&!A.songs.some(s=>s.id===m.id||twin(s.t,m.t,s.a,m.a)));
/* an album that came with the app may be short of songs: ask what else is on it, and add those */
const albMore=new Map();
async function restOf(key,A){
  if(albMore.has(key))return albMore.get(key);const w=await albumAway(A.t,A.by||A.mu[0]||'',A.y);if(!w)return null;
  const L=w.sort((a,b)=>a.no-b.no),hit=L.filter(r=>A.songs.some(s=>twin(s.t,r.n,s.a,r.a))).length;
  /* another album of the same name shares no songs with this one */
  if(A.songs.length&&!hit){albMore.set(key,[]);return []}
  const o=[],have=A.songs.map(s=>[s.t,s.a]),fp0=A.songs.map(s=>kept(s.id)?(mine.find(m=>m.id===s.id)||{}).fo:-1).find(f=>f>=0);
  for(const r of L){if(have.some(h=>twin(h[0],r.n,h[1],r.a)))continue;have.push([r.n,r.a]);const o1=mine.find(m=>albKey(m.f||'')===albKey(A.t)&&twin(m.t,r.n));
    o.push(o1||reg({id:hid(r.n+'|'+r.a),t:r.n.slice(0,120),a:r.a.slice(0,160),f:A.t,y:r.y||A.y||0,m:-1,th:[],g:A.songs[0]?.g??13,v:'',sp:'',fp:fp0>=0?fpath(fp0):A.songs[0]?place(A.songs[0]):undefined}))}
  albMore.set(key,o);return o;
}
/* ---------- just added: the proof that a song went in ---------- */
const ago=t=>{const m=Math.floor((Date.now()-t)/6e4);if(m<1)return 'just now';if(m<60)return m===1?'a minute ago':m+' minutes ago';const h=Math.floor(m/60);if(h<24)return h===1?'an hour ago':h+' hours ago';const d=Math.floor(h/24);return d===1?'yesterday':d<30?d+' days ago':new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})};
function justAdded(){
  const own1=new Set(Object.keys(SROW).filter(i=>SROW[i].st!=='Removed'&&SROW[i].at));for(const [k,d] of Object.entries(srv.picks||{}))if(!/spotify/.test(k))for(const [i,x] of Object.entries(d.items||{}))if(x)own1.add(i);for(const o of ops)if(o.c==='picks'&&o.f==='items')for(const [i,x] of Object.entries(o.p))if(x)own1.add(i);
  const l=mine.filter(s=>own1.has(s.id)&&s.mine).sort((a,b)=>cameIn(b)-cameIn(a));
  return E('div',{cls:'w just'},E('h2',{cls:'sub',text:'Just added'}),noSave?E('p',{text:'This browser is not saving. Leave private browsing, or free some space.'}):'',
    l.length?E('ul',{cls:'rows'},l.slice(0,3).map(s=>E('li',{},E('button',{cls:COVERS?'row pic':'row',type:'button',onclick:()=>songSheet(s)},thumb(s),E('span',{},E('b',{text:short(s.t)}),E('span',{text:[s.a,ago(cameIn(s))].filter(Boolean).join(', ')}),E('span',{text:'In '+(s.fo>=0?fpath(s.fo).split(' > ').slice(-2).join(' > '):'your library')})))))):E('p',{text:'A song you add shows here at once.'}),
    E('a',{cls:'back',href:'#library/added'},'All the songs you added'),COVERS&&E('div',{id:'gsline',cls:'gsl'},sheetLine()));
}

/* ================= who wrote it, found by itself =================
   1. lyricists.json, which the GitHub workflow keeps filling
   2. a look at Wikipedia or MusicBrainz from this phone when a song is added
   a name typed in by hand always wins */
let AKEYS={}, autoL=get('jukebox.autoly',{}), aRun=null;
const AFROM=new Map();
const known1=n=>poet(n)?.w||CANON.get(akey(n))||n;
const CANON=new Map();
const albOf=s=>s.f?bare(s.f):(fold[s.fo]&&/\(\d{4}\)$/.test(fold[s.fo][0])?fold[s.fo][0].replace(/\s*\(\d{4}\)$/,''):'');
/* the same key the workflow writes */
const wkey=s=>{let k=fold1(bare(String(s||'')).replace(/\s*[\(\[].*?[\)\]]/g,' ')).replace(/[^a-z0-9]/g,'');for(const [a,b] of [['ee','i'],['oo','u'],['aa','a'],['th','t'],['dh','d'],['sh','s'],['bh','b'],['kh','k'],['gh','g'],['ph','f'],['w','v'],['y','i'],['z','j'],['q','k']])k=k.split(a).join(b);return k.replace(/(.)\1+/g,'$1')};
const lacks=s=>{const c=cr(s);return !c.ly&&!c.trad&&!NOLY.has(s.id)};
function readCanon(){CANON.clear();const m=new Map();for(const s of LIB){const c=cr0(s);if(c.ly)m.set(c.ly,(m.get(c.ly)||0)+1)}for(const [n] of [...m].sort((a,b)=>a[1]-b[1]))CANON.set(akey(n),n)}
function setAuto(id,n,src){if(typeof n==='string'&&n&&n.length<60){AUTO.set(id,known1(n));AFROM.set(id,src||'')}}
/* a song added here is not in the file by its number, but its film may be */
function byFilm(){for(const s of mine)if(!AUTO.has(s.id)&&!cr0(s).ly){const f=albOf(s),n=f&&AKEYS[wkey(s.t)+'|'+wkey(f)];if(n)setAuto(s.id,n,'Wikipedia: '+f)}}
/* a file the workflows write: straight from the repository, so it shows without waiting for the site to be rebuilt */
async function repoFile(name,ok){
  const h=location.hostname,p=location.pathname.split('/').filter(x=>x&&!/\.html?$/.test(x)),u=[];
  if(/\.github\.io$/i.test(h))u.push(`https://raw.githubusercontent.com/${h.split('.')[0]}/${p.length?p[0]:h}/HEAD/${p.slice(1).map(x=>x+'/').join('')}${name}`);u.push(name);
  for(const x of u){try{const j=await quick(x,15000);if(ok(j))return j}catch{}}return null;
}
async function readAuto(){
  readCanon();for(const [i,x] of Object.entries(autoL))if(x&&x[0])setAuto(i,x[0],x[1]);
  if(!COVERS)return;const isO=x=>x&&typeof x==='object',[j,l,w,ap,spj,ytj,hkj]=await Promise.all([repoFile('lyricists.json',j=>isO(j?.by)),repoFile('links.json',j=>isO(j?.dead)),repoFile('new.json',j=>Array.isArray(j?.by)),repoFile('apple.json',j=>isO(j?.by)),repoFile('spotify.json',j=>isO(j?.by)),repoFile('youtube.json',j=>isO(j?.by)),repoFile('hooks.json',j=>isO(j?.by))]);if(hkj)HOOK=hkj.by;if(ap)APPLE=ap.by;if(spj){for(const i in spj.by){const t=spj.by[i]?.[0];if(/^[A-Za-z0-9]{22}$/.test(t||''))SPX[i]??=t}YTX=isO(spj.yt)?{...spj.yt}:{}}if(ytj)for(const i in ytj.by)if(/^[\w-]{11}$/.test(ytj.by[i]||''))YTX[i]=ytj.by[i];for(const i in YTX){const s=by.get(i);if(s&&!s.v&&!s.w)s.v=YTX[i]}
  if(j){AKEYS=isO(j.keys)?j.keys:{};for(const [i,x] of Object.entries(j.by))if(Array.isArray(x))setAuto(i,x[0],x[1]);AFILE={n:Object.keys(j.by).length,at:j.at}}
  if(l){for(const [v,n] of Object.entries(l.dead))if(n===''||/^[\w-]{11}$/.test(n))LINK.set(v,n);if(LINK.size)for(const s of new Set([...by.values(),...LIB,...OLD]))mend(s)}
  if(w){for(const e of w.by)if(isO(e)&&Array.isArray(e.l)&&/^[slm]$/.test(e.r))newWeek.set(e.r+akey(String(e.n||'')),{at:+e.at||0,l:e.l.filter(r=>Array.isArray(r)&&r[0]&&r[1]&&/^\d{4}/.test(r[3]||'')).map(r=>r.map(x=>String(x??'')))});weekAt=Date.parse(w.at)||0}
  if(!AUTO.size&&!l&&!w&&!spj&&!ytj)return;byFilm();changed(1);if(/^(lyricists|explore\/(who|new))/.test(cur)||w&&(cur===''||cur==='listen'))show();
}
let AFILE=null;

/* ---------- asking Wikipedia and MusicBrainz from here ---------- */
const wapi=p=>quick('https://en.wikipedia.org/w/api.php?origin=*&format=json&formatversion=2&'+new URLSearchParams(p),20000);
const cellText=c=>{const d=c.cloneNode(true);d.querySelectorAll('sup,style,script').forEach(x=>x.remove());d.querySelectorAll('br,li').forEach(x=>x.before('\n'));return d.textContent.replace(/[ \t\u00a0]+/g,' ').trim()};
const person=x=>{let s=String(x||'').replace(/\[[^\]]*\]|\([^)]*\)/g,' ').trim().split(/\n|,|;|\/|&|\+|\band\b|\bwith\b|\bfeat/)[0].replace(/\s+/g,' ').trim().replace(/^["“”']+|["“”':]+$/g,'');return s.length<2||s.length>45||/^(n\/?a|none|various.*|tba|unknown|instrumental|theme|[—–-]|[\d:]+|yes|no)$/i.test(s)?'':/^(trad(itional)?|folk|traditional folk)$/i.test(s)?'Traditional':known1(s)};
/* rows with merged cells filled in */
function gridOf(t){const o=[],hang=[];for(const r of t.rows){const row=[];let c=0,i=0;const cells=[...r.cells];while(i<cells.length||hang.some((h,k)=>k>=c&&h)){if(hang[c]){row.push(hang[c].x);if(--hang[c].n<1)hang[c]=null;c++;continue}const e=cells[i++];if(!e){row.push('');c++;continue}const x=cellText(e),rs=Math.min(200,e.rowSpan||1),cs=Math.min(20,e.colSpan||1);for(let k=0;k<cs;k++){row.push(x);if(rs>1)hang[c]={x,n:rs-1};c++}}o.push(row)}return o}
const WCOL=/^(lyrics?|lyrics by|lyricists?\s*(\(s\))?|lyric writer|writers?(\(s\))?|written by|songwriters?(\(s\))?|words)$/i, TCOL=[/^(title|song title|track title|song name)$/i,/^(songs?|track name)$/i,/^(tracks?|name)$/i];
function pageCredits(html){
  const d=new DOMParser().parseFromString(html,'text/html'),o=[];
  for(const t of d.querySelectorAll('table')){if(t.querySelector('table'))continue;const g=gridOf(t);
    for(let h=0;h<Math.min(4,g.length);h++){const H=g[h].map(x=>x.replace(/\[.*?\]/g,'').replace(/\n/g,' ').trim());let ti=-1;for(const r of TCOL)if(ti<0)ti=H.findIndex(x=>r.test(x));if(ti<0)continue;const wi=H.findIndex((x,i)=>i!==ti&&WCOL.test(x));let all='';
      if(wi<0){let e=t.previousElementSibling||t.parentElement?.previousElementSibling,b='';for(let k=0;e&&k<3&&e.tagName!=='TABLE';k++,e=e.previousElementSibling)b=cellText(e)+'\n'+b;const m=[...b.matchAll(/(?:lyrics?|words)\b[^.\n]{0,90}?\b(?:written|penned|authored|provided)\s+(?:entirely\s+)?by\s+([^.;\n]{2,70})/ig)].pop();if(m&&!/,|&|\band\b|\bwhile\b/.test(m[1]))all=person(m[1].replace(/\s+(for|in|with|who|which|except)\b.*/,''));if(!all)break}
      for(const r of g.slice(h+1)){if(r.length<=Math.max(ti,wi))continue;const q=r[ti].match(/["“”]([^"“”]{2,90})["“”]/),n=(q?q[1]:r[ti].split('\n')[0]).trim(),w=all||person(r[wi]);if(n&&w&&!/^total/i.test(n))o.push([n,w])}break}}
  return o;
}
const pageOf=async t=>{const j=await wapi({action:'parse',page:t,prop:'text',redirects:1,disableeditsection:1,disabletoc:1});return [j.parse?.title||t,j.parse?.text||'']};
const same1=(a,b)=>{a=wkey(a);b=wkey(b);if(!a||!b)return 0;if(a===b)return 1;if(Math.min(a.length,b.length)>=6&&(a.startsWith(b)||b.startsWith(a)))return .95;const m=new Map();for(let i=0;i<a.length-1;i++)bump(m,a.slice(i,i+2));let h=0;for(let i=0;i<b.length-1;i++){const k=b.slice(i,i+2);if(m.get(k)>0){m.set(k,m.get(k)-1);h++}}return 2*h/(a.length+b.length-2)};
async function askFilm(f,y,songs){
  const T=[f+' (soundtrack)',y&&`${f} (${y} film)`,f+' (film)',f].filter(Boolean),j=await wapi({action:'query',titles:T.join('|'),redirects:1}),q=j.query||{},mv=new Map([...(q.normalized||[]),...(q.redirects||[])].map(x=>[x.from,x.to])),ok=new Set((q.pages||[]).filter(p=>!p.missing&&!p.invalid).map(p=>p.title)),pages=[];
  for(let t of T){for(let k=0;k<3;k++)t=mv.get(t)||t;if(ok.delete(t))pages.push(t)}
  const more=async()=>{const s=await wapi({action:'query',list:'search',srsearch:`${f} ${y||''} film songs lyrics`,srlimit:4,srprop:''});return (s.query?.search||[]).map(x=>x.title).filter(t=>same1(t.replace(/\s*\(.*/,''),f)>=.82&&!pages.includes(t))};
  const got=new Map(),go=async L=>{for(const t of L){if(got.size===songs.length)return;const z=t.match(/\(.*?\b((?:19|20)\d\d)\b/);if(z&&y&&Math.abs(z[1]-y)>2)continue;const [n,html]=await pageOf(t),c=pageCredits(html);for(const s of songs)if(!got.has(s.id)){const b=c.map(([a,w])=>[same1(short(s.t),a),w]).sort((p,q)=>q[0]-p[0])[0];if(b&&b[0]>=.8)got.set(s.id,[b[1],'Wikipedia: '+n])}}};
  await go(pages);if(got.size<songs.length)await go(await more());return got;
}
/* one stumble is not a no */
const again=async f=>{try{return await f()}catch{await slow(2500);return f()}};
const slow=ms=>new Promise(r=>setTimeout(r,ms));let mbAt=0;
const mb=async(p,q)=>{await slow(Math.max(0,mbAt+1150-Date.now()));mbAt=Date.now();return quick('https://musicbrainz.org/ws/2/'+p+'?fmt=json&'+new URLSearchParams(q),15000)};
async function askSong(s){
  const a=lead(s);if(!a)return null;const esc=x=>x.replace(/["\\]/g,' '),j=await mb('recording',{query:`recording:"${esc(short(s.t))}" AND artist:"${esc(a)}"`,limit:5}),eng=/^English/.test(place(s));let n=0;
  for(const r of j.recordings||[]){if(same1(r.title,short(s.t))<.86||!shares([a],(r['artist-credit']||[]).map(c=>c.name||'').join(' ')))continue;if(++n>2)break;
    const d=await mb('recording/'+r.id,{inc:'work-rels+work-level-rels+artist-rels'}),L=[...(d.relations||[]).flatMap(w=>w.work?.relations||[]),...(d.relations||[])];for(const k of ['lyricist',...(eng?['writer']:[])]){const x=L.find(x=>x.type===k&&x.artist),w=x&&person(x.artist.name);if(w)return [w,'MusicBrainz']}}
  return null;
}
/* looks up a list of songs, whole films first; say(how many found, how many looked at) */
async function findWords(list,say){
  if(!COVERS)return 0;while(aRun)await aRun.catch(()=>{});let done1;aRun=new Promise(r=>done1=r);
  const was=new Set(TEN.map(p=>p.w));let hit=0,seen1=0,bad=0;const now=Date.now(),mark1=(s,x)=>{autoL[s.id]=x||[0,now];if(x){setAuto(s.id,x[0],x[1]);hit++}seen1++;say?.(hit,seen1)};
  try{
    const G=new Map(),rest=[];for(const s of list){if(!lacks(s))continue;const f=albOf(s);if(f&&!/season|coke studio|unplugged|basement/i.test(place(s))){const k=wkey(f)+(yr1(s)||'');if(!G.has(k))G.set(k,[f,+(yr1(s)||(fold[s.fo]?.[0].match(/\((\d{4})\)$/)||[])[1]||0),[]]);G.get(k)[2].push(s)}else rest.push(s)}
    for(const [f,y,l] of G.values()){if(bad>2)break;try{const m=await again(()=>askFilm(f,y,l));for(const s of l){const x=m.get(s.id);if(x)mark1(s,x);else rest.push(s)}bad=0}catch{bad++}await slow(250)}
    bad=0;for(const s of rest){if(bad>2)break;try{mark1(s,await again(()=>askSong(s)));bad=0}catch{bad++}}
  }finally{put('jukebox.autoly',autoL);aRun=null;done1()}
  if(hit){changed(1);const n=TEN.find(p=>!was.has(p.w));if(n)toast(`${n.n} has ten of your songs now, and joins your lyricists`)}
  return bad>2?-1:hit;
}
/* every song that has just been added */
const wantWords=ids=>{if(!COVERS||!ready.all)return;const l=ids.map(i=>mine.find(s=>s.id===i)).filter(s=>s&&lacks(s)).slice(0,60);if(l.length)setTimeout(()=>findWords(l).catch(()=>{}),1500)};
const triedAt=s=>autoL[s.id]&&!autoL[s.id][0]?autoL[s.id][1]:0;
function lookButton(){
  if(!COVERS)return '';const st=E('p',{role:'status',cls:'note',style:'padding-top:0',text:AFILE?`${fmt(AFILE.n)} names came from your GitHub workflow.`:''}),b=E('button',{cls:'btn fill',type:'button',style:'width:100%;margin:2px 0 8px'},'Look up the next 30');
  b.onclick=async()=>{const l=noWords().sort((a,b)=>triedAt(a)-triedAt(b)).slice(0,30);b.disabled=true;let h=0;const r=await findWords(l,(n,k)=>{h=n;st.textContent=`Looked at ${k} of ${l.length}. Found ${n}.`}).catch(()=>-1);
    const t=r<0?'Wikipedia or MusicBrainz is not answering just now. Try again in a minute.':h?`Found ${h} of ${l.length}. Tap again for more.`:`None of these ${l.length} are listed there. Tap for the next ones.`;if(b.isConnected){st.textContent=t;b.disabled=false}else toast(t)};
  return E('div',{},b,st);
}

/* ================= shuffle: the whole library, or exactly the part you feel like ================= */
const LANG1=[[/^Tamil/,'Tamil'],[/^Telugu/,'Telugu'],[/^Kannada/,'Kannada'],[/^Malayalam/,'Malayalam'],[/^Bengali/,'Bangla'],[/^Punjabi/,'Punjabi'],[/^(English|Latin|Hip-Hop|Phonk|World)|> English Albums/,'English and world'],[/^Poets > World/,'English and world'],[/^Poets > (Hindi|Urdu)/,'Hindi and Urdu'],[/^Poets > Tamil/,'Tamil'],[/^Poets > Telugu/,'Telugu'],[/^Poets > Kannada/,'Kannada'],[/^Poets > Malayalam/,'Malayalam'],[/^Poets > Bangla/,'Bangla'],[/^Poets > Punjabi/,'Punjabi'],[/^Poets > Gujarati/,'Other Indian'],[/Marathi/,'Marathi'],[/^(Haryanvi|Balochi|Bhojpuri)/,'Other Indian']];
function langOf(s){const p=s.fo>=0?fpath(s.fo):s.fp||'';for(const [r,n] of LANG1)if(r.test(p))return n;const g=GEN[gOf(s)];if(!g)return 'Hindi and Urdu';
  if(/^Marathi|Natya|Abhang|Lavani/.test(g.name))return 'Marathi';if(/^Tamil|^Carnatic/.test(g.name))return 'Tamil';if(/Malayalam/.test(g.name))return 'Malayalam';if(/Bangla|Tagore|Baul/.test(g.name))return 'Bangla';if(/^Punjab/.test(g.name))return 'Punjabi';if(/^(Telugu)/.test(g.name))return 'Telugu';
  return /^(IN|PK)$/.test(g.cc)?'Hindi and Urdu':g.cc==='BD'?'Bangla':'English and world'}
const ERAN=e=>e===0?'Year not known':e<195?'Before 1950':e*10+'s';
const FAC=[['m','Mood'],['g','Genre'],['w','Words by'],['s','Singer'],['c','Music by'],['e','Years'],['l','Language'],['t','Theme'],['f','Folder'],['o','From'],['p','Plays']];
const FROM={mine:'My own songs',known:'Well-known, added for me',new30:'Added in the last month',star:'Four and five stars',album:'Studio sessions',poet:'Words by poets, not film writers'}, PLAYS={often:'Played five times or more',some:'Played one to four times',never:'Never played on Spotify',forgot:'Loved once, not played since 2024'};
let POETSUNG=[], FL={}, META=[], metaAt=null, LABEL={s:new Map(),c:new Map(),w:new Map()}, HOWS=get('jukebox.how','random');
function metas(){
  if(metaAt===mine)return META;metaAt=mine;const poetK=new Set(POETSUNG.map(akey));LABEL={s:new Map(),c:new Map(),w:new Map()};const month1=Date.now()-30*864e5,PACKED1=new Set(Object.entries(srv.picks||{}).filter(([k])=>/-spotify/.test(k)).flatMap(([,d])=>Object.keys(d.items||{}))),lab=(k,n)=>{const a=akey(n);if(!LABEL[k].has(a))LABEL[k].set(a,n);return a};
  return META=mine.map(s=>{const c=cr(s),y=+(s.y||c.y)||0,n=playsOf(s),st=notes.get(s.id)?.s||0,f=[];for(let i=s.fo;i>=0;i=fold[i][1])f.push(String(i));
    return {s,m:[String(s.m)],g:[String(gOf(s))],w:[c.ly?lab('w',c.ly):c.trad?'trad':'none'],s_:names(s.a).map(x=>lab('s',x)),c:(c.mu||[]).map(x=>lab('c',x)),e:[String(y?Math.max(194,Math.min(202,y/10|0)):0)],l:[langOf(s)],t:(s.th||[]).map(String),f,
      o:[s.x?'known':'mine',s.at>month1&&!PACKED1.has(s.id)&&'new30',st>=4&&'star',/^Musical Shows/.test(s.fo>=0?fpath(s.fo):'')&&'album',c.ly&&poetK.has(akey(c.ly))&&'poet'].filter(Boolean),p:[n>=5?'often':n?'some':'never',n>=3&&(HEARD[s.id]?.[2]||0)<202501&&'forgot'].filter(Boolean)}});
}
const mget=(x,k)=>k==='s'?x.s_:x[k];
const okF=(x,skip)=>{for(const k in FL){if(k===skip||k==='x'||!FL[k]?.length)continue;const v=mget(x,k);if(!FL[k].some(a=>v.includes(a)))return false}return !FL.x||FL.x.set.has(x.s.id)};
const poolOf=skip=>metas().filter(x=>okF(x,skip));
const facName=(k,v)=>k==='m'?MOODS[v]||'Mood not set yet':k==='g'?GEN[v]?.name||'Kind not known':k==='w'?v==='trad'?'Traditional':v==='none'?'Lyricist not known yet':LABEL.w.get(v)||v:k==='s'||k==='c'?LABEL[k].get(v)||v:k==='e'?ERAN(+v):k==='t'?THEMES[v]:k==='f'?fold[v]?.[0]||'':k==='o'?FROM[v]:k==='p'?PLAYS[v]:v;
const facOn=()=>FAC.some(([k])=>FL[k]?.length)||!!FL.x;
const setF=(k,v,on1)=>{const a=(FL[k]||[]).filter(x=>x!==v);if(on1??!(FL[k]||[]).includes(v))a.push(v);if(a.length)FL[k]=a;else delete FL[k]};

/* ---------- the order ---------- */
let heardS=null;const heardSet=()=>heardS??=new Set(get('jukebox.shufheard',[]));
const markHeard=ids=>{const h=heardSet();ids.forEach(i=>h.add(i));put('jukebox.shufheard',[...h])};
/* two songs by one singer, or from one film, are kept apart */
function apart(a,n=600){
  const out=[],q=[...a],near4=[];const key=s=>[akey(lead(s)),s.f?'@'+akey(bare(s.f)):''].filter(Boolean);
  while(q.length&&out.length<n){let j=0;for(;j<Math.min(40,q.length);j++)if(!key(q[j]).some(k=>near4.includes(k)))break;if(j>=Math.min(40,q.length))j=0;const [s]=q.splice(j,1);out.push(s);near4.push(...key(s));while(near4.length>8)near4.shift()}
  return out;
}
function arrange(l,how=HOWS){
  const h=heardSet();let a=l.filter(s=>!h.has(s.id));if(a.length<Math.min(30,l.length)){l.forEach(s=>h.delete(s.id));put('jukebox.shufheard',[...h]);a=[...l]}
  if(how==='loved'){const w=s=>1+playsOf(s)*1.5+(notes.get(s.id)?.s||0)*3,k=new Map(a.map(s=>[s,-Math.log(Math.random()||1e-9)/w(s)]));a.sort((x,y)=>k.get(x)-k.get(y));return apart(a)}
  shuffle(a);if(how!=='flow')return apart(a);
  /* flow: each song leads to one that feels close to it */
  const sim=(x,y)=>(x.m===y.m?2:0)+(gOf(x)===gOf(y)?1.4:0)+(cr(x).ly&&cr(x).ly===cr(y).ly?.8:0)-Math.min(2,Math.abs((x.y||cr(x).y||2000)-(y.y||cr(y).y||2000))/12)-(akey(lead(x))===akey(lead(y))?3:0)-(x.f&&x.f===y.f?3:0)+Math.random();
  const out=[a.pop()];while(a.length&&out.length<400){const c=out[out.length-1];let b=-1,bs=-1e9;for(let i=Math.max(0,a.length-50);i<a.length;i++){const v=sim(c,a[i]);if(v>bs){bs=v;b=i}}out.push(a.splice(b,1)[0])}return out;
}

/* ---------- say it in words ---------- */
const SAYM=[[/^(sad|heartbreak|heartbroken|broken|dard|gham|judaai)$/,2],[/^(love|romantic|romance|pyaa?r|ishq|mohabbat)$/,1],[/^(calm|peace|peaceful|soft|slow|sukoo?n|relax|sleep|quiet)$/,0],[/^(happy|fun|light|masti|cheerful)$/,4],[/^(dance|party|naach|club|wedding)$/,5],[/^(energy|energetic|gym|workout|power|fast)$/,6],[/^(sufi|kabir)$/,7],[/^(ghazals?)$/,8],[/^(classical|raa?ga?)$/,9],[/^(bhajans?|devotional|bhakti|aarti|prayer)$/,10],[/^(folk|lok|festival)$/,11],[/^(childhood|home|maa|mother|lullaby)$/,12],[/^(patriotic|desh|nation)$/,13],[/^(instrumentals?|focus|study)$/,14],[/^(poetry|poems?|spoken)$/,15],[/^(hope|hopeful|life|motivation|motivational)$/,3]];
const SAYT=[[/^(rain|rainy|monsoon|baa?rish|barsaat|saawan)$/,0],[/^(moon|night|chaa?nd|raa?t)$/,1],[/^(road|travel|drive|driving|safar|trip)$/,2],[/^(friends?|friendship|dosti|yaa?ri)$/,3],[/^(memory|memories|yaa?dein|nostalgia)$/,4],[/^(alone|lonely|tanhaa?i)$/,5],[/^(river|sea|ocean)$/,6],[/^(morning|subah)$/,7],[/^(eyes|aa?nkhei?n)$/,8],[/^(protest|revolution|inquilab)$/,9],[/^(krishna|radha|meera)$/,10]];
const SAYL=[[/^(hindi|urdu)$/,'Hindi and Urdu'],[/^marathi$/,'Marathi'],[/^tamil$/,'Tamil'],[/^telugu$/,'Telugu'],[/^kannada$/,'Kannada'],[/^malayalam$/,'Malayalam'],[/^(bangla|bengali)$/,'Bangla'],[/^punjabi$/,'Punjabi'],[/^(english|world)$/,'English and world']];
function sayIt(t){
  metas();const o={},add1=(k,v)=>{(o[k]??=[]).includes(v)||o[k].push(v)},miss=[];let q=' '+fold1(t).replace(/[^a-z0-9 .'-]/g,' ').replace(/\s+/g,' ')+' ';
  const eat=(r,f)=>{q=q.replace(r,(...a)=>{f(a);return ' '})};
  eat(/ poets? /,()=>add1('o','poet'));eat(/ never (played|heard)/,()=>add1('p','never'));eat(/ (most played|played most|favou?rites?|often)/,()=>add1('p','often'));eat(/ forgotten/,()=>add1('p','forgot'));eat(/ (my own|only mine|mine|my) /,()=>add1('o','mine'));eat(/ (just added|new songs|recent|recently added) /,()=>add1('o','new30'));
  eat(/ (coke studio|unplugged|studio sessions?)/,()=>add1('o','album'));eat(/ (nineties) /,()=>add1('e','199'));eat(/ (eighties) /,()=>add1('e','198'));eat(/ (seventies) /,()=>add1('e','197'));eat(/ (sixties) /,()=>add1('e','196'));
  q=q.replace(/ (?:(19|20)(\d)\d|(\d)0)'?s? /g,(a,c,d,e)=>{const n=c?+(c+d):+(+e<3?'20'+e:'19'+e);if(n<195||n>202){add1('e','194');return ' '}add1('e',String(n));return ' '});
  eat(/ (old|classics?|golden) /,()=>['194','195','196'].forEach(x=>add1('e',x)));eat(/ (latest|newest|new) /,()=>add1('e','202'));
  let w=q.trim().split(' ').filter(x=>x&&!/^(songs?|by|the|and|with|from|for|of|in|a|an|some|me|play|shuffle|music|film|films|movie|era|vibes?|type|like|on|to|written|sung|only|all|lyrics|words|day|about)$/.test(x));
  /* names first, the longest run of words that fits */
  const poetK1=new Set(POETSUNG.map(akey)),N=[];for(const k of ['w','s','c'])for(const [a,n] of LABEL[k])N.push([k,a,' '+fold1(n).replace(/[.]/g,' ').replace(/\s+/g,' ').trim()+' ']);const cntN={};for(const x of META){for(const k of ['w','s','c'])for(const a of mget(x,k))cntN[k+a]=(cntN[k+a]||0)+1}
  const used=new Array(w.length).fill(0),plain=x=>SAYM.some(([r])=>r.test(x))||SAYT.some(([r])=>r.test(x))||SAYL.some(([r])=>r.test(x));
  for(let n=Math.min(4,w.length);n>0;n--)for(let i=0;i+n<=w.length;i++){if(used.slice(i,i+n).some(Boolean))continue;const g=w.slice(i,i+n),str=' '+g.join(' ').replace(/[.]/g,' ').replace(/\s+/g,' ')+' ';if(n===1&&(g[0].length<3||plain(g[0])))continue;
    const hit=N.filter(x=>x[2].includes(str)).sort((a,b)=>(cntN[b[0]+b[1]]||0)-(cntN[a[0]+a[1]]||0))[0];if(hit&&(cntN[hit[0]+hit[1]]||0)>=(n>1||g[0].length>4&&hit[0]==='w'&&poetK1.has(hit[1])?1:3)){add1(hit[0],hit[1]);used.fill(1,i,i+n)}}
  w.forEach((x,i)=>{if(used[i])return;let h=0;for(const [r,v] of SAYM)if(r.test(x)){add1('m',String(v));h=1}if(!h)for(const [r,v] of SAYT)if(r.test(x)){add1('t',String(v));h=1}if(!h)for(const [r,v] of SAYL)if(r.test(x)){add1('l',v);h=1}
    if(!h&&x.length>3){const g=GEN.filter(g=>gn[g.i]&&fold1(g.name).split(/[^a-z]+/).some(z=>z===x||z===x.replace(/s$/,'')));g.forEach(z=>{add1('g',String(z.i));h=1})}if(!h)miss.push(x)});
  return [o,miss];
}

/* ---------- ready-made mixes ---------- */
const MIX=[['Right now','Fits this hour',()=>{const h=new Date().getHours();return h<5?{m:['0','8','2']}:h<9?{m:['0','9','10']}:h<12?{m:['3','4']}:h<17?{m:['1','4','3']}:h<21?{m:['1','6','5']}:{m:['8','7','0']}}],
  ['Most played','Five plays or more',()=>({p:['often']})],['Poets','Batalvi, Faiz, Lorca, Neruda',()=>({o:['poet']})],['Loved, then forgotten','Not played since 2024',()=>({p:['forgot']})],['Never played','Yours, but not once on Spotify',()=>({p:['never'],o:['mine']})],
  ['Film poets','Gulzar, Sahir, Javed, Kaifi, Irshad',()=>({w:['Gulzar','Sahir Ludhianvi','Javed Akhtar','Kaifi Azmi','Irshad Kamil','Shailendra'].map(akey)})],['Ghazal night','',()=>({m:['8']})],['Sufi and Kabir','',()=>({m:['7']})],['Long drive','Roads and open windows',()=>({t:['2']})],['Rain','',()=>({t:['0']})],
  ['The nineties','Cassettes and Rahman',()=>({e:['199'],l:['Hindi and Urdu']})],['Heartbreak','',()=>({m:['2']})],['Dance floor','',()=>({m:['5']})],['Marathi evening','',()=>({l:['Marathi']})],['Studio sessions','Coke Studio, Unplugged',()=>({o:['album']})],['No words','Instrumental',()=>({m:['14']})],['The South','Four languages',()=>({l:['Tamil','Telugu','Kannada','Malayalam']})],['Just added','The last month',()=>({o:['new30']})]];

/* ---------- the page ---------- */
let QU=null;/* {l:[songs in order], at, uris:[], ids:[], sent, t:[label]} */
const howMany=n=>n===1?'1 song':fmt(n)+' songs';
function fromHash(val){
  /* a link from the Google Sheet: m=Romance|Calm;w=Gulzar;e=1990s */
  metas();FL={};for(const part of val.split(';')){const i=part.indexOf('=');if(i<1)continue;const k=part.slice(0,i);let raw=part.slice(i+1);try{raw=decodeURIComponent(raw)}catch{}raw=raw.trim();if(!raw)continue;let v=raw.split('|').map(x=>x.trim()).filter(Boolean);
    /* the sheet joins its choices with commas, and some names have a comma of their own */
    if(!raw.includes('|')&&/^[mgte]$/.test(k)){const all=k==='m'?MOODS:k==='g'?GEN.map(g=>g.name):k==='t'?THEMES:[...'56789'].map(d=>'19'+d+'0s').concat('2000s','2010s','2020s','Before 1950','Not known'),z=', '+fold1(raw)+', ';v=all.filter(n=>z.includes(', '+fold1(n)+', '))}
    if(/^[wl]$/.test(k)&&!raw.includes('|'))v=raw.split(', ');
    if(k==='al'){const q=fold1(raw),set=new Set(mine.filter(s=>fold1(s.f||albOf(s)).includes(q)).map(s=>s.id));FL.x={n:raw,set};continue}
    if(k==='s'){const q=fold1(raw),exact=META.filter(x=>x.s_.includes(akey(raw))).length>2;if(!exact){[...LABEL.s].filter(([,n])=>fold1(n).includes(q)).slice(0,40).forEach(([a])=>setF('s',a,true));if(!FL.s)FL.x={n:raw,set:new Set()};continue}}
    for(const x of v){const y=fold1(x);let r=null;if(k==='m')r=MOODS.findIndex(n=>fold1(n)===y);else if(k==='g')r=GEN.findIndex(n=>fold1(n.name)===y);else if(k==='t')r=THEMES.findIndex(n=>fold1(n)===y);else if(k==='e'){const z=x.match(/^(\d{3})\ds$/);r=z?+z[1]:/^before/i.test(x)?194:/^not/i.test(x)?0:-1}else if(/^[wsc]$/.test(k))r=akey(x);else if(k==='l')r=x;else if(k==='o'||k==='p')r=k==='o'&&y==='yours'?'mine':k==='o'&&y==='well known'?'known':Object.entries(k==='o'?FROM:PLAYS).find(z=>fold1(z[1])===y)?.[0];if(r!=null&&r!==-1)setF(k,String(r),true)}}
}
function drawShuffle(val){
  const v=$('shufb');if(!ready.all){v.replaceChildren(E('header',{cls:'top w'},E('h1',{text:'Shuffle'}),E('p',{text:ready.fail?'This part did not load. Check your connection and open the page again.':'Loading your songs…'})));return}
  if(val){fromHash(val);history.replaceState(null,'','#shuffle');cur='shuffle';trail[trail.length-1]='shuffle'}
  const head=E('p',{}),chips=E('div',{cls:'chips on1'}),said=E('p',{cls:'note',role:'status',style:'padding:0 0 8px;color:#e2d3ec'}),big=E('div',{}),has=E('p',{cls:'note',style:'padding:8px 0 0;color:#e2d3ec'}),two=E('div',{cls:'tri3 shuf2'}),np=E('div',{id:'np'}),up=E('div',{id:'upn'}),mixes=E('div',{cls:'mixes'}),facs=E('ul',{cls:'rows facs'}),how=E('div',{cls:'sg3',role:'group','aria-label':'Order'}),stat=E('div',{id:'spst'});
  const inp=E('input',{cls:'find',type:'search',placeholder:'Say it: sad Gulzar 90s','aria-label':'Say what you want to hear',autocomplete:'off',enterkeyhint:'go'});
  const say=()=>{const t=inp.value.trim();if(!t)return;const [o,m]=sayIt(t);if(Object.keys(o).length){FL=o;inp.value='';inp.blur()}said.textContent=m.length?(Object.keys(o).length?'I left out: ':'I did not find ')+m.join(', ')+'.':'';draw()};
  inp.onkeydown=e=>{if(e.key==='Enter')say()};inp.onchange=say;
  const draw=()=>{const l=poolOf().map(x=>x.s),n=l.length;
    head.textContent=facOn()?`${howMany(n)} fit.`:`All ${fmt(n)} songs. Pick a mix, say it in words, or just press shuffle.`;
    chips.replaceChildren(...[...FAC.flatMap(([k])=>(FL[k]||[]).map(x=>E('button',{type:'button','aria-label':'Remove '+facName(k,x),onclick:()=>{setF(k,x,false);draw()}},facName(k,x),E('i',{text:'×'})))),FL.x&&E('button',{type:'button','aria-label':'Remove '+FL.x.n,onclick:()=>{delete FL.x;draw()}},FL.x.n,E('i',{text:'×'})),facOn()&&E('button',{type:'button',cls:'clr',onclick:()=>{FL={};said.textContent='';draw()}},'Clear all')].filter(Boolean));chips.hidden=!facOn();
    const pv=l.filter(vid);bigFor(big,l);two.replaceChildren(rowFor(pv),E('button',{cls:'btn',type:'button',disabled:!pv.length,onclick:()=>hereFrom(pv)},'Play here'),E('button',{cls:'btn',type:'button',disabled:!n,onclick:()=>{const a=arrange(l);playList(FL.x?.n||'your shuffle',a)}},'One by one'));
    has.textContent=!n||pv.length===n?'':`${fmt(pv.length)} of these ${pv.length===1?'has':'have'} a YouTube link so far. The rest are being looked up.`;has.hidden=!has.textContent;
    facs.replaceChildren(...FAC.map(([k,n1])=>E('li',{},E('button',{cls:'row',type:'button',onclick:()=>facSheet(k,n1,draw)},E('span',{},E('b',{text:n1}),E('span',{text:(FL[k]||[]).map(x=>facName(k,x)).join(', ')||'Any'})),E('i',{text:FL[k]?.length?'Change':'Choose'})))));
    how.replaceChildren(...[['random','Random'],['flow','Flowing'],['loved','Loved first']].map(([k,t])=>E('button',{type:'button','aria-pressed':String(HOWS===k),onclick:()=>{HOWS=k;put('jukebox.how',k);draw()}},t)));
    stat.replaceChildren(...linkStatus());drawNow()};
  const mk=()=>{const keep1=FL;mixes.replaceChildren(...MIX.map(([t,sub,f],i)=>{FL=f();const c=poolOf().length;FL=keep1;if(c<8)return '';const l=MC[(i*5+1)%16];return dress(E('button',{type:'button',onclick:()=>{FL=f();mixNow=[t,f()];said.textContent='';draw();$('v-shuffle').scrollTo({top:0,behavior:calm?'auto':'smooth'})}},E('span',{cls:'c'},cloth(cv=>paint(cv,l,i+2,0,0,3,2))),E('b',{text:t}),E('i',{text:sub||howMany(c)})),l)}))};
  v.replaceChildren(E('header',{cls:'top w'},E('h1',{text:'Shuffle'}),head),E('div',{cls:'w seek'},inp),E('div',{cls:'w'},said,chips,big,two,has,np),E('div',{cls:'w dk'},E('h2',{text:'Mixes'}),mixes,E('button',{cls:'btn',type:'button',style:'width:100%;margin:0 0 24px;border-color:#8d739f;color:#fff',onclick:everySheet},'All the mixes to Spotify at once')),E('div',{cls:'sheetbody'},E('div',{cls:'w'},up,E('h2',{text:'Filters'}),E('p',{text:'Tick as many as you like. The numbers follow what you have already chosen.'}),facs,E('h2',{text:'Order'}),how,E('p',{cls:'note',text:'Flowing moves gently from one mood to the next. Loved first brings the songs you play and star most to the front. No song comes back until the rest have had their turn.'}),stat)));
  mk();draw();nowSoon(300);
}
function facSheet(k,n1,done){
  const pool=poolOf(k),c=new Map();for(const x of pool)for(const v of mget(x,k))c.set(v,(c.get(v)||0)+1);for(const v of FL[k]||[])if(!c.has(v))c.set(v,0);
  let all=[...c].filter(([v])=>k!=='f'||fold[v][1]<0||c.get(v)>2);all.sort((a,b)=>k==='e'?a[0]-b[0]:b[1]-a[1]);
  const ul=E('ul',{cls:'rows'}),q=E('input',{cls:'find',type:'search',placeholder:'Find','aria-label':'Find in '+n1,autocomplete:'off'}),b=E('button',{cls:'btn fill',type:'button',style:'width:100%',onclick:()=>dlg.close()});let n=60;
  const say=()=>{const t=poolOf().length;b.textContent=t?`Show ${howMany(t)}`:'Nothing fits both';done()};
  const fill=()=>{const w=fold1(q.value.trim()),l=all.filter(([v])=>!w||fold1(k==='f'?fpath(+v):facName(k,v)).includes(w)),on1=l.filter(([v])=>(FL[k]||[]).includes(v)),off=l.filter(([v])=>!(FL[k]||[]).includes(v));
    ul.replaceChildren(...[...on1,...off].slice(0,n).map(([v,m])=>{const i=E('input',{type:'checkbox'});i.checked=(FL[k]||[]).includes(v);i.onchange=()=>{setF(k,v,i.checked);say()};return E('li',{},E('label',{cls:'tick fac'},i,E('span',{},E('b',{text:facName(k,v)}),k==='f'&&fold[v][1]>=0&&E('span',{text:fpath(fold[v][1])})),E('span',{cls:'mt',text:fmt(m)})))}),l.length>n?E('li',{},E('button',{cls:'btn',type:'button',style:'width:100%;margin:12px 0',onclick:()=>{n+=100;fill()}},'Show more')):'')};
  q.oninput=()=>{n=60;fill()};fill();say();sheet(E('h2',{text:n1}),all.length>14&&q,ul,E('div',{cls:'stick'},b));
}
/* from any list: send it to shuffle */
const shufBtn=(name,list,cls='btn')=>list.length>1&&E('button',{cls,type:'button',onclick:()=>{FL={x:{n:name,set:new Set(list.map(s=>s.id))}};location.hash='shuffle'}},'Shuffle these');

/* ================= Spotify, playing straight through =================
   Spotify is handed the songs in the shuffled order and plays one after another by itself. No playlist is made.
   It needs the person's own (free) Spotify developer id and Spotify Premium. */
let SP=get('jukebox.sp',{}), spBusy='', spNow=null, spWait=null, nowT=0, spDev=get('jukebox.spdev','');
const saveSp=()=>put('jukebox.sp',SP), RED=()=>location.origin+location.pathname.replace(/index\.html$/,''), b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const spOn=()=>!!(SP.id&&SP.r);
async function spLogin(id){
  if(id)SP={id};const v=b64u(crypto.getRandomValues(new Uint8Array(48))),st=b64u(crypto.getRandomValues(new Uint8Array(12)));SP.v=v;SP.st=st;saveSp();
  const ch=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
  location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:SP.id,response_type:'code',redirect_uri:RED(),code_challenge_method:'S256',code_challenge:ch,state:st,scope:'user-modify-playback-state user-read-playback-state user-read-currently-playing'});
}
async function spAsk(p){const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:SP.id,...p})}),j=await r.json().catch(()=>({}));if(!r.ok)throw {s:r.status,why:j.error_description||j.error||''};SP.a=j.access_token;SP.x=Date.now()+(j.expires_in||3600)*1000;if(j.refresh_token)SP.r=j.refresh_token;saveSp()}
/* coming back from Spotify's own page */
async function spBack(){
  const q=new URLSearchParams(location.search);if(!q.has('state')||!q.has('code')&&!q.has('error'))return;const ok=q.get('state')===SP.st,code=q.get('code');history.replaceState(null,'',location.pathname+'#shuffle');
  if(!ok||!code){setTimeout(()=>toast(q.get('error')==='access_denied'?'Spotify was not connected.':'That did not work. Try to connect again.'),900);return}
  try{await spAsk({grant_type:'authorization_code',code,redirect_uri:RED(),code_verifier:SP.v});delete SP.v;delete SP.st;saveSp();setTimeout(()=>{toast('Spotify is connected. Press shuffle.');if(tab==='shuffle')drawShuffle()},900)}catch(e){setTimeout(()=>toast('Spotify said no: '+(e.why||'try again')),900)}
}
let tokP=null;const spTok=async()=>{if(SP.a&&SP.x>Date.now()+6e4)return SP.a;await(tokP??=spAsk({grant_type:'refresh_token',refresh_token:SP.r}).catch(e=>{if(e.s===400||e.s===401){delete SP.r;delete SP.a;saveSp()}throw e}).finally(()=>tokP=null));return SP.a};
async function spApi(m,p,b,again){
  const t=await spTok(),r=await fetch('https://api.spotify.com/v1'+p,{method:m,headers:{Authorization:'Bearer '+t,...(b?{'Content-Type':'application/json'}:{})},body:b?JSON.stringify(b):undefined});
  if(r.status===401&&!again){SP.x=0;return spApi(m,p,b,1)}if(r.status===204||r.status===202)return null;const x=await r.text();let j=null;try{j=JSON.parse(x)}catch{}
  if(!r.ok)throw {s:r.status,why:j?.error?.reason||j?.error?.message||'',w:+r.headers.get('Retry-After')||0};return j;
}

/* ---------- the exact song on Spotify ---------- */
const SPAWN=/karaoke|lo-?fi|slowed|reverb|remix|cover|tribute|instrumental|8d|mash-?up|sped up|jukebox|recreat/i;
let SPNO=get('jukebox.spno',{});
async function findSp(s){
  if(s.sp)return s.sp;if(SPNO[s.id]>Date.now()-30*864e5)return '';
  const t=short(s.t).replace(/\s+-\s+.*$/,''),c=cr(s),who=[...names(s.a),...(c.mu||[])],f=albOf(s);let best='',bs=0;
  for(const q of [...new Set([t+' '+lead(s),f&&t+' '+f].filter(Boolean))]){const j=await spApi('GET','/search?type=track&limit=10&market=IN&q='+encodeURIComponent(q.slice(0,120)));
    for(const r of j?.tracks?.items||[]){if(!r)continue;const nm=r.name.replace(/\s*[-(\[]*\s*from ["“'].*$/i,'').replace(/\s+-\s+.*$/,''),al=r.album?.name||'',w=shares(who,r.artists.map(a=>a.name).join(', '));if(!alike(nm,t)&&!twin(t,nm,s.a,r.artists.map(a=>a.name).join(', ')))continue;
      const fl=!!f&&(alike(al,f)||akey(r.name+' '+al).includes(akey(f))&&akey(f).length>3);let v=(w?3:0)+(fl?2:0)+(akey(bare(nm))===akey(bare(t))?1:0);if(SPAWN.test(r.name+' '+al)&&!SPAWN.test(s.t))v-=2.5;if((w||fl)&&v>bs){bs=v;best=r.id}}
    if(bs>=4)break}
  if(best){setSp(s,best);return best}SPNO[s.id]=Date.now();clearTimeout(findSp.t);findSp.t=setTimeout(()=>put('jukebox.spno',SPNO),1500);return '';
}
function setSp(s,id){SPX[s.id]=id;s.sp=id;const o=by.get(s.id);if(o)o.sp=id;clearTimeout(setSp.t);setSp.t=setTimeout(()=>put('jukebox.spx',SPX),1200);if(kept(s.id))toSheet([s.id])}
/* finds the links still missing while the page is open */
let finding=null;
async function findAll(l,say){
  if(finding){finding.stop=1;finding=null;say();return}const me=finding={n:0,hit:0,all:l.length};say();
  for(const s of l){if(me.stop)return;try{if(await findSp(s))me.hit++}catch(e){if(e.s===429){me.wait=1;say();await slow(Math.min(120,(e.w||30))*1000);me.wait=0;continue}if(e.s===401||e.s===400||e.s===403){me.stop=1;finding=null;toast('Spotify stopped answering. Connect it again.');say();return}await slow(3000)}me.n++;if(me.n%5===0)say();await slow(330)}
  finding=null;toast(`${fmt(me.hit)} links found`);say();
}
function linkStatus(){
  const n=mine.filter(vid).length,k=[E('h2',{text:'Where it plays'}),E('p',{text:'Spotify plays on when the phone is locked, on the Echo too, and counts for Wrapped. YouTube and the player on this page stop when you leave them. The iPhone does not let a web page go on with YouTube.'}),
    E('p',{style:'margin-top:8px',text:`${fmt(n)} of your ${fmt(mine.length)} songs have a YouTube link. A job on your GitHub looks for the others, your own songs first.`})];
  if(spOn()){k.push(E('h2',{text:'Spotify Premium'}),E('button',{cls:'btn fill',type:'button',style:'width:100%;margin:6px 0',onclick:()=>shuffleNow(poolOf().map(x=>x.s))},'Shuffle on Spotify'),E('button',{cls:'btn',type:'button',style:'margin-bottom:20px',onclick:pickDevice},'Play on another speaker'))}
  return k;
}
/* the yellow button: the playlist itself once its link is known, the way to make it until then */
function bigFor(box,l){
  const n=l.length,nm=poolName(),u=n?spLink(nm):'',b=u?E('a',{cls:'go bigs',href:u,...out}):E('button',{cls:'go bigs',type:'button',disabled:!n,onclick:()=>toSpotify(nm,l)});
  b.append(E('b',{text:n?'Play in Spotify':'Nothing to play'}),E('span',{text:!n?'Remove a filter':u?spName(nm):`Bring ${howMany(Math.min(9900,n))} in once, free`}));
  box.replaceChildren(...[b,u&&E('button',{cls:'btn',type:'button',style:'width:100%;margin-top:8px;border-color:#8d739f;color:#fff',onclick:()=>toSpotify(nm,l)},'Change or refresh this playlist')].filter(Boolean));
}
/* fifty in shuffled order, as a link that is ready before it is tapped */
function rowFor(pv){
  const n=Math.min(50,pv.length),b=E(n?'a':'button',{cls:'btn',...(n?out:{type:'button',disabled:true})});if(!n){b.textContent='On YouTube';return b}
  const load1=()=>{const sv=new Set(),l=arrange(pv).filter(s=>!sv.has(vid(s))&&sv.add(vid(s))).slice(0,50);b.href=rowUrl(l);b.textContent=`${l.length} on YouTube`;
    b.onclick=()=>{QU={l,at:0,ids:[],t:'',yt:1};markHeard(l.map(s=>s.id));setTimeout(()=>{drawNow();if(b.isConnected)load1()},900)}};load1();return b;
}

/* ================= playing here: one YouTube player that never runs out =================
   The same player is kept from song to song, because an iPhone lets sound go on only where a tap once started it. */
let PL=null;/* {l,at,pl,on,bad,skip} */
function hereFrom(list){
  pvStop();
  const l=arrange(list,HOWS);if(!l.length)return;PL={...(PL||{}),l,at:0,bad:0,skip:0,src:list};QU=null;drawHere();
  if(PL.pl?.loadVideoById){PL.pl.loadVideoById(vid(l[0]));markHeard([l[0].id]);return}
  const a=PL;ytApi().then(()=>{if(PL!==a&&PL?.pl)return;PL.pl=new YT.Player('ytsh',{width:'100%',height:'100%',videoId:vid(PL.l[PL.at]),playerVars:{playsinline:1,rel:0,autoplay:1},events:{onReady:e=>{e.target.playVideo?.()},
    onStateChange:e=>{if(!PL)return;if(e.data===1){PL.on=PL.ever=1;PL.bad=0;markHeard([PL.l[PL.at].id]);drawHere()}else if(e.data===2){PL.on=0;drawHere()}else if(e.data===0)hereGo(1)},
    onError:()=>{if(!PL)return;PL.skip++;if(++PL.bad>7){drawHere();toast('Many of these do not play here. Use the YouTube button.');return}hereGo(1)}}})}).catch(()=>{hereStop();toast('YouTube did not load. Check your connection.')});
  $('v-shuffle').scrollTo({top:0,behavior:calm?'auto':'smooth'});
}
function hereGo(d){
  if(!PL)return;PL.at=Math.max(0,PL.at+d);
  /* near the end, the next stretch is shuffled and joined on */
  if(PL.at>=PL.l.length-2){const have=new Set(PL.l.slice(-60).map(s=>s.id)),m=arrange(PL.src,HOWS).filter(s=>!have.has(s.id));PL.l.push(...(m.length?m:arrange(PL.src,HOWS)))}
  const s=PL.l[PL.at];if(!s){hereStop();return}PL.pl?.loadVideoById?.(vid(s));drawHere();
}
function hereStop(){try{PL?.pl?.destroy?.()}catch{}PL=null;const b=$('pbox');b.hidden=true;b.replaceChildren();drawMini();drawNow()}
function drawHere(){
  const b=$('pbox');if(!PL)return;const s=PL.l[PL.at];
  if(!$('ytsh')){b.replaceChildren(E('div',{cls:'ytb'},E('div',{id:'ytsh'})),E('div',{id:'pinfo'}))}
  b.hidden=false;const l=look(s);
  $('pinfo').replaceChildren(dress(E('div',{cls:'npc one'},E('div',{},E('b',{text:short(s.t)}),E('span',{text:[s.a,cr(s).ly&&'words '+cr(s).ly].filter(Boolean).join(', ')}),!PL.ever&&E('span',{text:'If it does not start, tap the picture once. After that it goes on by itself.'}),PL.skip>0&&E('span',{text:`${PL.skip} skipped, they play only in YouTube itself.`})),
    E('div',{cls:'npb four'},E('button',{type:'button',onclick:()=>hereGo(-1)},'Back'),E('button',{type:'button',cls:'m',onclick:()=>{PL.on?PL.pl?.pauseVideo?.():PL.pl?.playVideo?.()}},PL.on?'Pause':'Play'),E('button',{type:'button',onclick:()=>hereGo(1)},'Next'),E('button',{type:'button',onclick:hereStop},'Close'))),l));
  drawNow();drawMini();
}
/* on the other pages, a thin line says what is playing */
function drawMini(){const m=$('mini');if(!m)return;m.hidden=!PL||tab==='shuffle'||!!PV;if(!PL||m.hidden)return;const s=PL.l[PL.at];m.replaceChildren(E('a',{href:'#shuffle'},E('b',{text:short(s.t)}),E('span',{text:s.a})),E('button',{type:'button',onclick:()=>{PL.on?PL.pl?.pauseVideo?.():PL.pl?.playVideo?.()}},PL.on?'Pause':'Play'),E('button',{type:'button',onclick:()=>hereGo(1)},'Next'))}

/* ---------- press shuffle ---------- */
const slow1=(p,ms)=>Promise.race([p,slow(ms)]);
async function shuffleNow(l){
  const q=arrange(l);QU={l:q,at:0,ids:[],t:FL.x?.n||''};
  if(!spOn()){drawNow();$('upn')?.scrollIntoView({behavior:calm?'auto':'smooth'});toast('Spotify is not connected yet','Connect',()=>{location.hash='library/setup'});return}
  spBusy='Getting your songs ready…';drawNow();
  /* songs without a link yet are looked up while you wait a moment; what is not found in time is kept for the next shuffle */
  const need=q.slice(0,60).filter(s=>!s.sp),end=Date.now()+5000;let i=0;
  const work=async()=>{while(i<need.length&&Date.now()<end){const s=need[i++];try{await findSp(s)}catch(e){if(e.s===429||e.s===401||e.s===403)return}}};
  await slow1(Promise.all([work(),work(),work(),work()]),5500).catch(()=>{});
  QU.ids=q.filter(s=>s.sp).slice(0,200);if(!QU.ids.length){spBusy='';drawNow();toast('None of these are on Spotify. Try YouTube.');return}
  await startOn(0);
}
async function startOn(at){
  QU.at=at;spBusy='Starting Spotify…';drawNow();
  try{const d=await findDevice();if(!d){spWait=at;spBusy='';drawNow();openSheet();return}await playHere(d,at)}catch(e){spBusy='';spFail(e)}
}
async function findDevice(){const l=(await spApi('GET','/me/player/devices'))?.devices||[];const ok=l.filter(d=>!d.is_restricted&&d.id);return ok.find(d=>d.id===spDev)||ok.find(d=>d.is_active)||ok.find(d=>/smartphone/i.test(d.type))||ok[0]}
async function playHere(d,at){
  const u=QU.ids.slice(at,at+200).map(s=>'spotify:track:'+s.sp),D='device_id='+encodeURIComponent(d.id);QU.dev=d.name;QU.end=at+u.length;
  /* Spotify's own shuffle would mix the order again */
  await spApi('PUT','/me/player/shuffle?state=false&'+D).catch(()=>{});await slow(250);
  try{await spApi('PUT','/me/player/play?'+D,{uris:u})}catch(e){if(e.s===413||e.s===400){QU.end=at+50;await spApi('PUT','/me/player/play?'+D,{uris:u.slice(0,50)})}else throw e}
  spApi('PUT','/me/player/repeat?state=off&'+D).catch(()=>{});spWait=null;spBusy='';markHeard([QU.ids[at].id]);drawNow();toast(`Playing on ${d.name}. The next songs follow by themselves.`);
  setTimeout(async()=>{const s=await spApi('GET','/me/player').catch(()=>null);if(s?.shuffle_state)spApi('PUT','/me/player/shuffle?state=false&'+D).catch(()=>{})},1600);nowSoon(1500);
}
/* a phone only shows up for Spotify once the Spotify app is open */
function openSheet(){const s=QU.ids[spWait||0];sheet(E('h2',{text:'Open Spotify once'}),E('p',{style:'font-size:17px',text:'Spotify is asleep on this phone. Tap the button, then come back here. Your shuffle starts by itself.'}),E('a',{cls:'btn fill',href:'spotify:track:'+s.sp,style:'margin:14px 0 8px',onclick:()=>waitFor()},'Open Spotify'),E('button',{cls:'btn',type:'button',style:'width:100%',onclick:()=>waitFor()},'It is open already'))}
let waiting=0;
async function waitFor(){if(waiting||spWait==null)return;waiting=1;for(let i=0;i<12&&spWait!=null;i++){try{const d=await findDevice();if(d){if(dlg.open)dlg.close();await playHere(d,spWait);break}}catch(e){if(e.s){spWait=null;spFail(e);break}}await slow(1100)}waiting=0}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(spWait!=null)waitFor();nowSoon(400)}});
function spFail(e){drawNow();const w=String(e?.why||'');
  toast(/PREMIUM/i.test(w)||e?.s===403&&/premium/i.test(w)?'Spotify only lets Premium accounts be played this way. Use One by one or YouTube.':e?.s===404?'Spotify went to sleep. Open it and try again.':e?.s===403?'Spotify refused: '+(w||'check that your account is added in the developer page'):e?.s===429?'Spotify asks for a short pause. Try again in a minute.':e?.s===400||e?.s===401?'Connect Spotify again.':'No answer from Spotify. Check your connection.')}
async function pickDevice(){try{const l=(await spApi('GET','/me/player/devices'))?.devices||[];sheet(E('h2',{text:'Play on'}),l.length?E('div',{cls:'opts'},l.map(d=>E('button',{type:'button',disabled:d.is_restricted,onclick:async()=>{spDev=d.id;put('jukebox.spdev',spDev);dlg.close();try{if(QU?.ids?.length&&spNow)await spApi('PUT','/me/player',{device_ids:[d.id],play:true});toast('Now on '+d.name)}catch(e){spFail(e)}}},d.name+(d.is_active?', playing':'')+(d.is_restricted?', cannot be steered from here':'')))):E('p',{text:'Nothing is awake. Open Spotify on the phone, or start any song on your Echo, then look here again.'}))}catch(e){spFail(e)}}

/* ---------- what is playing ---------- */
const nowSoon=ms=>{clearTimeout(nowT);nowT=setTimeout(pollNow,ms)};
async function pollNow(){
  if(tab!=='shuffle'||document.visibilityState!=='visible'||!spOn()||!QU?.ids?.length)return;
  try{const p=await spApi('GET','/me/player');if(p?.item){const id=p.item.id,l1=p.item.linked_from?.id;let i=QU.ids.findIndex((s,n)=>n>=QU.at-1&&(s.sp===id||s.sp===l1));if(i<0)i=QU.ids.findIndex(s=>s.sp===id||s.sp===l1||alike(s.t,p.item.name)&&shares(names(s.a),p.item.artists.map(a=>a.name).join(', ')));
      if(i>=0){if(i>QU.at)markHeard(QU.ids.slice(QU.at,i+1).map(s=>s.id));QU.at=i}spNow={on:p.is_playing,mine:i>=0,t:p.item.name,a:p.item.artists.map(a=>a.name).join(', '),dev:p.device?.name};drawNow();topUp()}}catch{}
  nowSoon(7000);
}
/* keeps the line of songs long while the page is open */
let topping=0;async function topUp(){if(topping||QU.at<QU.end-12||QU.end>=QU.ids.length&&!more600())return;topping=1;try{for(const s of QU.ids.slice(QU.end,QU.end+20)){await spApi('POST','/me/player/queue?uri='+encodeURIComponent('spotify:track:'+s.sp));QU.end++;await slow(200)}}catch{}topping=0}
const more600=()=>{const h=new Set(QU.ids.map(s=>s.id)),m=QU.l.filter(s=>s.sp&&!h.has(s.id)).slice(0,200);QU.ids.push(...m);return m.length>0};
const spDo=async(m,p,after)=>{try{await spApi(m,p);after?.();nowSoon(700)}catch(e){spFail(e)}};
function drawNow(){
  const np=$('np'),up=$('upn');if(!np)return;
  if(PL&&!QU){np.replaceChildren();nextList(up,PL.l.slice(PL.at+1,PL.at+13),i=>{PL.at+=i;hereGo(1)});return}
  if(!QU){np.replaceChildren();up.replaceChildren();return}
  const ids=QU.ids.length?QU.ids:QU.l,s=ids[QU.at],l=s&&look(s);
  np.replaceChildren(...(spBusy?[E('p',{cls:'spb',role:'status',text:spBusy})]:spNow&&QU.ids.length&&s?[dress(E('div',{cls:'npc'},thumb(s),E('div',{},E('b',{text:spNow.mine?short(s.t):spNow.t}),E('span',{text:spNow.mine?[s.a,cr(s).ly&&'words '+cr(s).ly].filter(Boolean).join(', '):spNow.a+'. Not from your shuffle.'}),E('span',{text:(spNow.on?'Playing on ':'Paused on ')+(spNow.dev||QU.dev||'Spotify')})),
    E('div',{cls:'npb'},E('button',{type:'button',onclick:()=>spDo('POST','/me/player/previous')},'Back'),E('button',{type:'button',cls:'m',onclick:()=>spDo('PUT','/me/player/'+(spNow.on?'pause':'play'),()=>{spNow.on=!spNow.on;drawNow()})},spNow.on?'Pause':'Play'),E('button',{type:'button',onclick:()=>spDo('POST','/me/player/next',()=>{QU.at=Math.min(QU.at+1,QU.ids.length-1);drawNow()})},'Next'))),l)]:[]));
  if(QU.yt){np.replaceChildren();nextList(up,QU.l,null,'The fifty you opened');return}
  const nx=ids.slice(QU.at+(spNow||spBusy?1:0),QU.at+13);
  up.replaceChildren(...(nx.length?[E('h2',{text:'Coming up'}),E('ul',{cls:'rows'},nx.map((x,i)=>E('li',{},E('div',{cls:'tick pic upr'},E('em',{text:String(i+1)}),pvBtn(x,()=>l),E('button',{type:'button',cls:'nm',onclick:()=>songSheet(x)},E('b',{text:short(x.t)}),E('span',{text:[x.a,x.f].filter(Boolean).join(', ')})),
    spOn()&&x.sp?E('button',{cls:'back',type:'button','aria-label':'Play '+x.t+' now',onclick:()=>startOn(QU.ids.indexOf(x))},'Play'):E('a',{cls:'back',href:link(x,x.sp?'spotify':x.v?'youtube':'spotify'),...out},x.sp||!x.v?'Spotify':'YouTube')))))]:[]));
}
function nextList(up,l,go,h='Coming up'){up.replaceChildren(...(l.length?[E('h2',{text:h}),E('ul',{cls:'rows'},l.map((x,i)=>E('li',{},E('div',{cls:'tick pic upr'},E('em',{text:String(i+1)}),pvBtn(x,()=>l),E('button',{type:'button',cls:'nm',onclick:()=>songSheet(x)},E('b',{text:short(x.t)}),E('span',{text:[x.a,x.f].filter(Boolean).join(', ')})),go?E('button',{cls:'back',type:'button','aria-label':'Play '+x.t+' now',onclick:()=>go(i)},'Play'):E('a',{cls:'back',href:link(x,'ytmusic'),...out},'Play')))))]:[]))}

/* ================= the Google Sheet: the one list every browser shares =================
   Reading needs nothing: the sheet is open to anyone with its link, to look at.
   Writing goes through a small script the person puts in their own Google account.
   A song waits here until the sheet has said yes, so none is lost on the way. */
const SHEETURL='https://docs.google.com/spreadsheets/d/'+SHEET+'/edit';
let GS=get('jukebox.sheet',{}), sending=0, gsNote='', readAt=0;
const saveGs=()=>put('jukebox.sheet',GS);
const execOk=u=>/^https:\/\/script\.google\.com\/(a\/[^/]+\/)?macros\/(a\/[^/]+\/)?s\/[\w-]{20,}\/exec$/.test(u);
function toSheet(ids){for(const i of ids)TOSEND.add(i);put('jukebox.tosend',[...TOSEND]);clearTimeout(toSheet.t);toSheet.t=setTimeout(()=>pushSheet(),700)}
/* one song, the way the sheet keeps it */
function sheetRow(id,M){
  const s=M.get(id);if(!s)return {id,st:'Removed'};const c=cr(s),n=notes.get(id)||{};
  return {id,t:s.t,a:s.a,f:s.f||(/^Musical Shows/.test(s.fo>=0?fpath(s.fo):'')?'':albOf(s)),y:s.y||c.y||'',ly:c.ly||(c.trad?'Traditional':''),mu:(c.mu||[]).join(', '),m:MOODS[s.m]||'',g:GEN[gOf(s)]?.name||'',l:langOf(s),p:s.fo>=0?fpath(s.fo):'',th:(s.th||[]).map(t=>THEMES[t]).filter(Boolean).join(', '),n:playsOf(s)||'',s:n.s||'',nt:n.n||'',at:s.at||'',sp:s.sp||'',v:s.v||'',src:s.x?'Well known':'Yours',st:''};
}
async function gs(q){const r=await fetch(GS.u,{method:'POST',body:JSON.stringify(q),credentials:'omit',redirect:'follow'});if(!r.ok)throw r.status;const j=await r.json();if(!j||!j.ok)throw j?.why||'no';return j}
async function pushSheet(loud){
  if(!GS.u||sending||!ready.all){sheetSay();return}if(!TOSEND.size){sheetSay();return}
  sending=1;gsNote='';sheetSay();let n=0;const M=new Map(mine.map(s=>[s.id,s]));
  try{while(TOSEND.size){const ids=[...TOSEND].slice(0,250),rows=ids.map(i=>sheetRow(i,M)),j=await gs({op:'put',rows});ids.forEach(i=>TOSEND.delete(i));for(const r of rows){const o=SROW[r.id];if(o)Object.assign(o,r.st?{st:r.st}:{t:r.t,a:r.a,f:r.f,y:+r.y||0,ly:r.ly,m:MOODS.indexOf(r.m),p:r.p,s:+r.s||0,n:r.nt,v:r.v,sp:r.sp,st:''})}put('jukebox.sheetrows',SROW);put('jukebox.tosend',[...TOSEND]);n+=j.added||0;GS.at=Date.now();GS.n=j.total;saveGs();sheetSay()}
    const te=$('toast');if(n&&!loud&&!te.hidden&&te.lastElementChild.textContent==='Undo')te.firstElementChild.textContent=n===1?`In your library and in your sheet. ${fmt(GS.n)} songs.`:`${n} songs in your library and in your sheet. ${fmt(GS.n)} now.`;
    else if(loud||n)toast(n?`${howMany(n)} written to your sheet. It has ${fmt(GS.n)}.`:`Your sheet is up to date, with ${fmt(GS.n)} songs.`)}
  catch(e){gsNote=typeof e==='string'?e:'The sheet did not answer. The songs wait here and go in on the next try.';if(loud)toast(gsNote);clearTimeout(pushSheet.t);pushSheet.t=setTimeout(()=>pushSheet(),60000)}
  sending=0;sheetSay();
}
/* the button: whatever is here and not in the sheet goes in now, and whatever is in the sheet and not here comes in */
async function syncAll(){
  if(!GS.u){location.hash='library/setup';return}if(sending)return;sending=1;gsNote='';sheetSay();
  try{const j=await gs({op:'missing',ids:mine.map(s=>s.id)});for(const i of j.missing)TOSEND.add(i);put('jukebox.tosend',[...TOSEND]);GS.n=j.total;GS.at=Date.now();saveGs();sending=0;if(TOSEND.size)await pushSheet(1);else toast(`Your sheet is up to date, with ${fmt(GS.n)} songs.`);await readSheet(1)}
  catch(e){sending=0;gsNote=typeof e==='string'?e:'The sheet did not answer. Check your connection and try again.';toast(gsNote)}
  sheetSay();
}
/* ---------- reading what changed in the sheet since these files were made ---------- */
const gviz=q=>new Promise((ok,no)=>{const f='gv'+Math.random().toString(36).slice(2),sc=document.createElement('script'),end=g=>{clearTimeout(t);delete window[f];sc.remove();g()},t=setTimeout(()=>end(()=>no('slow')),20000);window[f]=j=>end(()=>j?.status==='error'?no(j.errors?.[0]?.detailed_message||'no'):ok(j.table));sc.onerror=()=>end(()=>no('blocked'));sc.referrerPolicy='no-referrer';sc.src=`https://docs.google.com/spreadsheets/d/${SHEET}/gviz/tq?sheet=Library&headers=1&tqx=${encodeURIComponent('out:json;responseHandler:'+f)}&tq=${encodeURIComponent(q)}`;document.head.append(sc)});
const HEAD={Song:'t',Singer:'a','Film or album':'f',Year:'y','Words by':'ly','Music by':'mu',Mood:'m',Folder:'p',Themes:'th',Stars:'s',Note:'nt','Added on':'at','Spotify ID':'sp','YouTube ID':'v',ID:'id',From:'src',State:'st',Changed:'ch'};
const colName=i=>i<26?String.fromCharCode(65+i):colName((i/26|0)-1)+String.fromCharCode(65+i%26);
async function readSheet(now1){
  if(!COVERS||!SHEET0||!now1&&Date.now()-readAt<45000)return;readAt=Date.now();
  try{
    let t=await gviz(`select * where V > datetime '${SHEET0}'`).catch(e=>{if(e==='slow'||e==='blocked')throw e;return null});
    /* somebody moved a column: look where it went */
    if(!t||t.cols[21]?.label!=='Changed'){const h=await gviz('select * limit 1'),i=h.cols.findIndex(c=>c.label==='Changed');if(i<0)return;t=await gviz(`select * where ${colName(i)} > datetime '${SHEET0}'`)}
    const col={};t.cols.forEach((c,i)=>{const k=HEAD[c.label];if(k)col[k]=i});if(col.id==null)return;const o={};
    for(const r of t.rows){const g=k=>r.c[col[k]]?.v,id=g('id');if(!id)continue;const d=/^Date\((\d+),(\d+),(\d+)(?:,(\d+),(\d+),(\d+))?/.exec(String(g('at')||''));
      o[id]={t:String(g('t')??''),a:String(g('a')??''),f:String(g('f')??''),y:+g('y')||0,ly:String(g('ly')??''),m:MOODS.indexOf(String(g('m')??'')),p:String(g('p')??''),h:String(g('th')??'').split(',').map(x=>THEMES.indexOf(x.trim())).filter(x=>x>=0),s:+g('s')||0,n:String(g('nt')??''),v:String(g('v')??''),sp:String(g('sp')??''),x:g('src')==='Well known'?1:0,st:String(g('st')??''),at:d?+new Date(+d[1],+d[2],+d[3],+d[4]||0,+d[5]||0,+d[6]||0):0}}
    const was=JSON.stringify(SROW);SROW=o;GS.r=Date.now();saveGs();if(JSON.stringify(o)!==was){put('jukebox.sheetrows',o);rebuild();changed(1);if(tab==='shuffle'&&!dlg.open&&!QU)drawShuffle()}sheetSay();
  }catch{}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ready.all){readSheet();if(TOSEND.size)pushSheet()}});
addEventListener('online',()=>{if(ready.all)pushSheet()});

/* ---------- how it stands, on the Library page ---------- */
function sheetSay(){const e=$('gsline');if(e)e.replaceChildren(...sheetLine())}
function sheetLine(){
  const n=TOSEND.size,ok=GS.u;
  return [E('b',{text:'Google Sheet'}),E('span',{role:'status',text:!ok?'Not joined yet. Join it once, and every song you add is written there at once.':sending?`Writing${n>1?' '+fmt(n)+' songs':''}…`:gsNote||(n?`${howMany(n)} waiting to go in.`:`Up to date${GS.n?', '+fmt(GS.n)+' songs':''}${GS.at?', '+ago(GS.at):''}.`)}),
    E('div',{cls:'two'},ok?E('button',{cls:'btn fill',type:'button',disabled:!!sending,onclick:syncAll},'Update the sheet'):E('a',{cls:'btn fill',href:'#library/setup'},'Join the sheet'),E('a',{cls:'btn',href:SHEETURL,...out},'Open the sheet'))];
}

/* ---------- set-up, once ---------- */
let helper='';
function drawSetup(v){
  if(!helper)load('helper').then(t=>{if(/function doPost/.test(t))helper=t}).catch(()=>{});
  const copy=(t,b)=>{const was=b.textContent,done=()=>{b.textContent='Copied';setTimeout(()=>b.textContent=was,2500)};if(!t){toast('The script has not loaded yet. Try again in a moment.');return}navigator.clipboard?.writeText(t).then(done).catch(()=>{const a=E('textarea',{style:'position:fixed;opacity:0'});a.value=t;document.body.append(a);a.select();try{document.execCommand('copy');done()}catch{toast('Copying is not allowed here')}a.remove()})};
  const cp=(label,f)=>{const b=E('button',{cls:'btn',type:'button',style:'width:100%;margin:8px 0'},label);b.onclick=()=>copy(f(),b);return b},li=(...k)=>E('li',{},...k),a=(t,h)=>E('a',{href:h,...out,style:'font-weight:600'},t);
  const u=E('input',{type:'url',placeholder:'https://script.google.com/macros/s/…/exec',autocomplete:'off',autocapitalize:'off',spellcheck:'false'}),id=E('input',{type:'text',placeholder:'32 letters and numbers',autocomplete:'off',autocapitalize:'off',spellcheck:'false'});u.value=GS.u||'';id.value=SP.id||'';
  const join=()=>{const x=u.value.trim();if(!execOk(x)){toast('That address should start with script.google.com and end with /exec');return}GS.u=x;saveGs();syncAll().then(()=>drawSetup(v))},conn=()=>{const x=id.value.trim();if(!/^[0-9a-f]{32}$/i.test(x)){toast('The Client ID is 32 letters and numbers');return}spLogin(x)};
  v.replaceChildren(E('div',{cls:'w setup'},E('a',{cls:'back',href:'#library',style:'margin-top:8px'},'Library'),E('h1',{style:'font-size:clamp(34px,10vw,52px)',text:'Set-up'}),E('p',{style:'font-size:17px;margin-top:8px',text:'Join the sheet once. After that everything happens by itself.'}),
    E('h2',{cls:'sub',text:'Your Google Sheet'}),E('p',{cls:'okl',text:GS.u?`Joined. ${GS.n?fmt(GS.n)+' songs in the sheet.':''}`:'Not joined yet.'}),
    E('details',{open:!GS.u},E('summary',{text:'Show the steps'}),E('ol',{cls:'steps3'},li('Tap this button. It copies a small script that writes to your sheet and nothing else.',cp('Copy the script',()=>helper)),li('Open ',a('script.google.com/create','https://script.google.com/create'),'. Remove what is there, paste, and tap the save icon.'),li('Tap Deploy, then New deployment. Tap the gear and choose Web app. Execute as: Me. Who has access: Anyone. Tap Deploy.'),li('Google asks you to allow it. It is your own script, so choose Advanced, then Go to the project, then Allow.'),li('Tap the Web app address that appears. A page says your sheet is ready. Tap Connect my jukebox.')),E('label',{cls:'fld'},'Or paste the Web app address here',u),E('button',{cls:'btn fill',type:'button',style:'width:100%;margin-top:10px',onclick:join},'Join the sheet')),
    E('h2',{cls:'sub',text:'If you ever have Spotify Premium'}),E('p',{cls:'okl',text:spOn()?'Connected.':'Not needed. Your shuffle plays in YouTube Music, or here in the app. With Premium, Spotify could play it too.'}),
    E('details',{},E('summary',{text:'Show the steps'}),E('ol',{cls:'steps3'},li('Open ',a('Spotify’s developer page','https://developer.spotify.com/dashboard'),', log in, and tap Create app.'),li('Name and description: My jukebox. Paste this as the Redirect URI, and tap Add.',cp('Copy the Redirect URI',RED)),li('Tick Web API, agree to the terms, and save.'),li('Copy the Client ID it shows you, paste it below, and connect.')),E('label',{cls:'fld'},'Client ID',id),E('button',{cls:'btn fill',type:'button',style:'width:100%;margin-top:10px',onclick:conn},'Connect Spotify')),
    (GS.u||SP.id)&&E('div',{},E('h2',{cls:'sub',text:'On another browser'}),E('p',{cls:'note',style:'padding:0 0 6px',text:'Open this link there and it is joined too. Keep it to yourself: whoever has it can add songs to your sheet.'}),cp('Copy my link',()=>RED()+'#connect/'+encodeURIComponent(GS.u||'')+(SP.id?';'+SP.id:''))),E('p',{cls:'note'},'')));
}
function takeLink(k){
  const [u,id]=k.split(';'),x=decodeURIComponent(u||'');if(execOk(x)){GS.u=x;saveGs();}if(/^[0-9a-f]{32}$/i.test(id||'')&&!SP.id){SP={id};saveSp()}
  location.replace('#library/setup');if(GS.u){const go1=()=>ready.all?syncAll().then(()=>{if(/setup/.test(location.hash))drawSetup($('v-library'))}):setTimeout(go1,600);go1()}
}
/* ================= to Spotify, for free =================
   Spotify's own app brings in a list of songs (Your Library, Import your music). A playlist made this way plays
   on with the phone locked, plays on the Echo, and counts for Wrapped. Nothing here needs Premium or a developer id. */
let SPL=get('jukebox.splists',{});/* {name: {at: last saved, n: songs, u: the playlist's own link}} */
const spClean=n=>String(n||'').replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim(), spName=n=>/^jukebox/i.test(n)?spClean(n):'Jukebox '+spClean(n), spKey=n=>akey(spName(n));
const spLink=n=>{const u=SPL[spKey(n)]?.u;return /^https:\/\/(open\.spotify\.com\/|spotify\.link\/)/.test(u||'')?u:''};
/* each song once, the person's own first, and never more than one playlist can hold */
function spList(l){const k=new Set(),o=[];for(const s of [...l.filter(s=>!s.x),...l.filter(s=>s.x)]){const q=akey(short(s.t))+'|'+akey(lead(s));if(!k.has(q)){k.add(q);o.push(s)}if(o.length>=9900)break}return o}
const spQ=x=>'"'+String(x??'').replace(/[\r\n]+/g,' ').replace(/"/g,'""')+'"';
const spCsv=L=>'\ufeff'+['Track name,Artist name,Album,Playlist name,Type,ISRC,Spotify - id',...L.flatMap(([n,l])=>l.map(s=>[short(s.t),lead(s)||(cr(s).mu||[])[0]||'',bare(s.f||''),n,'Playlist','',s.sp||''].map(spQ).join(',')))].join('\r\n');
const spText=l=>l.map(s=>(lead(s)?lead(s)+' - ':'')+short(s.t)).join('\n');
/* on a phone the share sheet offers Save to Files; elsewhere it is a download */
async function giveFile(name,text){
  const f=new File([text],name,{type:'text/csv'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return true}catch(e){if(e?.name==='AbortError')return false}}
  const u=URL.createObjectURL(f),a=E('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return true;
}
function toSpotify(name,songs){
  const nm=spName(name),key=spKey(name),all=spList(songs),was=SPL[key],fresh=was?.at?all.filter(s=>s.at>was.at):[];let only=0;
  const mark=()=>{SPL[key]={...(SPL[key]||{}),at:Date.now(),n:all.length};put('jukebox.splists',SPL)};
  const f=E('button',{cls:'btn fill',type:'button'}),c=E('button',{cls:'btn',type:'button'}),pick=fresh.length>0&&fresh.length<all.length&&E('div',{cls:'sg3 sg2',role:'group','aria-label':'Which songs'}),say=E('div',{cls:'say'});
  const draw=()=>{const l=only?fresh:all;f.textContent='Save the file';c.textContent=l.length===1?'Copy 1 name':`Copy ${fmt(l.length)} names`;
    f.onclick=async()=>{if(await giveFile(nm+(only?' new':'')+'.csv',spCsv([[nm+(only?' new':''),l]]))){mark();toast('Saved. Now open Spotify')}};c.onclick=()=>{mark();copy(spText(l),c,'Copied')};
    if(pick)pick.replaceChildren(...[[0,`All ${fmt(all.length)}`],[1,`Only the ${fmt(fresh.length)} new`]].map(([v,t])=>E('button',{type:'button','aria-pressed':String(only===v),onclick:()=>{only=v;draw()}},t)))};draw();
  say.textContent=`“Alexa, shuffle my ${nm} playlist on Spotify”`;
  const link=E('input',{type:'url',placeholder:'https://open.spotify.com/playlist/…','aria-label':'Link of the playlist in Spotify',autocomplete:'off',autocapitalize:'off',spellcheck:'false',value:was?.u||''});
  const keep=()=>{const u=(link.value.match(/https:\/\/(?:open\.spotify\.com\/[^\s?]*playlist\/[A-Za-z0-9]+|spotify\.link\/[A-Za-z0-9]+)/)||[])[0]||'';if(link.value.trim()&&!u){toast('That is not a Spotify playlist link');return}SPL[key]={...(SPL[key]||{}),u};put('jukebox.splists',SPL);toast(u?'Kept. This mix now opens in one tap':'Link taken out');dlg.close();if(tab==='shuffle')drawShuffle()};
  const sp=[...new Set(all.map(s=>s.sp).filter(Boolean))];
  sheet(E('h2',{text:nm}),E('p',{text:`${howMany(all.length)}, as a playlist in your own Spotify. The free Spotify is enough. It shuffles them, plays on when the phone is locked, and counts them for Wrapped.`}),
    was?.u&&E('a',{cls:'btn fill',href:was.u,...out,style:'width:100%;margin-top:10px'},'Open it in Spotify'),
    E('ol',{cls:'st'},E('li',{},'Take the list with you.',pick,E('div',{cls:'two',style:'margin-top:8px'},f,c)),
      E('li',{},'Open ',E('a',{href:'https://open.spotify.com/collection/playlists',...out,style:'font-weight:600'},'Spotify'),'. Tap Your Library, go to the very bottom, and tap Import your music.'),
      E('li',{},'Choose to upload a file, or to paste text. Name it ',E('b',{text:nm}),'.'),
      E('li',{},'Press play there, or say:',say)),
    E('h3',{text:'One tap from then on'}),E('p',{text:'In Spotify, open the playlist, tap Share, Copy link, and paste it here.'}),E('div',{cls:'fld1'},link,E('button',{cls:'btn',type:'button',onclick:keep},'Keep')),
    sp.length>1&&E('h3',{text:'On a computer'}),sp.length>1&&E('p',{text:`${fmt(sp.length)} of these have an exact Spotify link. Copy them, open a new playlist in Spotify’s computer app and press Ctrl+V.`}),sp.length>1&&E('button',{cls:'btn',type:'button',style:'margin-top:10px',onclick:e=>copy(sp.map(x=>'https://open.spotify.com/track/'+x).join('\n'),e.currentTarget)},`Copy ${fmt(sp.length)} links`));
}
/* every mix at once: one file, with the playlist's name next to each song */
function everyMix(){
  const keep1=FL,L=[],take1=(n,f)=>{FL=f;const l=spList(poolOf().map(x=>x.s));if(l.length>=12)L.push([spName(n),l.slice(0,500)])};
  try{for(const [t,,f] of MIX)if(!/^(Right now|Just added)$/.test(t))take1(t,f());
    for(const m of [1,0,3,4,6,9,10,11])take1(MOODS[m],{m:[String(m)]});
    metas();const c=new Map();for(const x of META)if(!x.s.x)for(const w of x.w)if(!/^(none|trad|instrumental)$/.test(w))c.set(w,(c.get(w)||0)+1);
    for(const [w] of [...c].sort((a,b)=>b[1]-a[1]).slice(0,12))take1(LABEL.w.get(w),{w:[w]})}finally{FL=keep1}
  return L;
}
function everySheet(){
  const L=everyMix(),n=L.reduce((a,[,l])=>a+l.length,0),b=E('button',{cls:'btn fill',type:'button',style:'width:100%',onclick:async()=>{if(await giveFile('My jukebox for Spotify.csv',spCsv(L))){const at=Date.now();for(const [m,l] of L)SPL[spKey(m)]={...(SPL[spKey(m)]||{}),at,n:l.length};put('jukebox.splists',SPL);toast('Saved. Now open Spotify')}}},'Save the file');
  sheet(E('h2',{text:'All the mixes, once'}),E('p',{text:`${L.length} playlists in one file, up to 500 songs in each. In Spotify, tap Your Library, go to the very bottom, tap Import your music, and upload it.`}),E('p',{text:'Try one mix by itself first. If Spotify puts this file into one long playlist, delete that one and bring the mixes in one at a time.'}),b,
    E('ul',{cls:'rows',style:'margin-top:14px'},L.map(([m,l])=>E('li',{},E('div',{cls:'row'},E('span',{},E('b',{text:m})),E('i',{text:fmt(l.length)}))))));
}
/* what a shuffle is called, from what was chosen */
let mixNow=null;
function poolName(){
  if(FL.x)return FL.x.n;if(mixNow&&JSON.stringify(mixNow[1])===JSON.stringify(FL))return mixNow[0];
  const a=FAC.flatMap(([k])=>(FL[k]||[]).slice(0,3).map(v=>facName(k,v)));return a.length?a.slice(0,3).join(' '):'everything';
}

/* ================= poets: people whose poems became songs ================= */
let PINFO=new Map();/* key: {n, yr, g, line} */
const poetYears=p=>!p.yr?'':p.yr.endsWith('-')?'born '+p.yr.slice(0,-1):p.yr.replace('-',' to ');
const poetToday=()=>{const m=new Map();for(const s of mine){const p=PINFO.get(akey(cr(s).ly||''));if(p)m.set(p,(m.get(p)||0)+1)}const l=[...m.keys()].sort((a,b)=>a.n<b.n?-1:1);return l.length?l[(day()*37)%l.length]:null};
const duo=k=>E('nav',{cls:'duo w','aria-label':'Lyricists or poets'},[['lyricists','Lyricists'],['lyricists/poets','Poets']].map(([h,t])=>E('a',{href:'#'+h,'aria-current':k===t?'page':null},t)));
function drawPoets(v){
  const by1=new Map();for(const s of mine){const p=PINFO.get(akey(cr(s).ly||''));if(p)(by1.get(p)||by1.set(p,[]).get(p)).push(s)}
  const all=[...PINFO.values()].filter(p=>by1.has(p)),songs=all.flatMap(p=>by1.get(p)),G=[...new Set(all.map(p=>p.g))],t=poetToday(),ti=t?num(akey(t.n))%8:0;
  const to=n=>{const p=poet(n)||TEN.find(p=>p.w===n);return p?'#lyricists/'+(p.k||'w/'+encodeURIComponent(n)):whoHref(n)};
  const jump=E('div',{cls:'chips w'},G.map((g,i)=>E('button',{type:'button',onclick:()=>$('pg'+i)?.scrollIntoView({behavior:calm?'auto':'smooth'})},g)));
  v.replaceChildren(E('header',{cls:'top w'},E('h1',{text:'Poets'}),E('p',{text:`${all.length} poets whose poems became songs. You keep ${fmt(songs.length)} of those songs.`})),duo('Poets'),
    E('div',{cls:'w'},E('div',{cls:'two shuf2'},E('button',{cls:'go',type:'button',onclick:()=>toSpotify('Poets',songs)},'Send to Spotify'),E('button',{cls:'btn',type:'button',onclick:()=>{FL={o:['poet']};mixNow=['Poets',{o:['poet']}];location.hash='shuffle'}},'Shuffle them'))),
    t&&E('a',{cls:'poetday',href:to(t.n)},E('div',{cls:'bigplate'},cloth(cv=>paint(cv,{c:LPAL[ti]},2,0,plateFn('po'+akey(t.n),t.n,ti),2,2))),dress(E('div',{cls:'pathbody'},E('div',{cls:'w'},E('p',{style:'font-weight:600',text:'Poet of the day'}),E('h2',{text:t.n}),E('p',{text:poetYears(t)+'. '+t.line}),E('p',{cls:'st1',text:'Hear '+howMany(by1.get(t).length)}))),LDR[ti])),
    jump,E('div',{cls:'sheetbody'},E('div',{cls:'w'},G.map((g,i)=>[E('h2',{id:'pg'+i,text:g}),E('ul',{cls:'rows'},all.filter(p=>p.g===g).map(p=>{const n=by1.get(p).length,k=num(akey(p.n))%8;
      return E('li',{},E('a',{cls:'poet',href:to(p.n)},dress(E('span',{cls:'pf'},E('em',{text:p.n.replace(/^(Sant|Shah|Mian|Mir|Lord) /,'')[0]}),portrait(p.n,'fill')),LDR[k]),E('span',{},E('b',{text:p.n}),E('i',{text:poetYears(p)}),E('span',{text:p.line})),E('u',{text:fmt(n)})))}))]).flat())));
}
/* ================= previews: the part of a song people come back to =================
   Two sources, both played live and never kept.
   1. The moment most people replay on YouTube, once hooks.json (from the GitHub job) knows it. It plays in YouTube's own player.
   2. The half minute that Apple Music or Deezer gives away for each song, chosen by the people who released it. */
let HOOK={};/* youtube id: second */
let PV=null, PVN=0, PVK=get('jukebox.pvk','hot'), AU=null, PVY=null, pvClock=0;
const clips=new Map();
/* an iPhone lets sound start later only from a player that a tap has already started once */
const hush='data:audio/wav;base64,'+btoa('RIFF\xb4\x01\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0\x40\x1f\0\0\x40\x1f\0\0\x01\0\x08\0data\x90\x01\0\0'+'\x80'.repeat(400));
function wakeAudio(){
  if(!AU){const u=AU=new Audio(),mine1=()=>u===AU&&u.real&&PV?.kind==='clip';u.preload='auto';
    u.addEventListener('ended',()=>{if(mine1())pvEnd()});u.addEventListener('playing',()=>{if(mine1()){PV.st='on';PV.stuck=0;drawPv()}});
    u.addEventListener('pause',()=>{if(mine1()&&PV.st==='on'&&!u.ended){PV.st='off';drawPv()}});u.addEventListener('error',()=>{if(mine1()){clips.delete(PV.s.id);pvMiss()}})}
  if(!AU.woke){AU.woke=1;AU.real=0;AU.src=hush;AU.play()?.catch?.(()=>{AU.woke=0})}
}
const okClip=u=>{try{const h=new URL(String(u||'').replace(/^http:/,'https:'));return h.protocol==='https:'&&/(^|\.)(apple\.com|mzstatic\.com|dzcdn\.net|deezer\.com)$/.test(h.hostname)?h.href:''}catch{return ''}};
/* the clip that goes with this very song: the title must match, and a singer, composer or film with it */
function clipOf(s){
  const h=clips.get(s.id);if(h&&h.x>Date.now())return h.p;
  const t=short(s.t),who=[...names(s.a),...cr(s).mu],f=bare(s.f||''),am=/^\d+\.(\d+)$/.exec(APPLE[s.id]||'');
  const best=l=>{let b=null,bs=0;for(const r of l){if(!r.u||!alike(r.t,t))continue;const w=shares(who,r.a),al=f&&(alike(r.f,f)||akey(r.t).includes(akey(f))&&akey(f).length>3),v=(w?3:0)+(al?2:0)+(akey(bare(r.t))===akey(bare(t))?1:0)-(/karaoke|lo-?fi|slowed|remix|cover|tribute|8d|instrumental/i.test(r.t+' '+r.f)&&!/karaoke|lo-?fi|slowed|remix|cover|tribute|8d|instrumental/i.test(s.t)?2.5:0);if((w||al)&&v>bs){bs=v;b=r}}return b};
  const apple=r=>({t:r.trackName||'',a:r.artistName||'',f:r.collectionName||'',u:okClip(r.previewUrl),page:okPage(r.trackViewUrl||'').replace(/&uo=\d+/,''),from:'Apple Music'});
  const viaApple=async()=>{
    if(am){const r=((await itunes(`https://itunes.apple.com/lookup?id=${am[1]}&country=IN`)).results||[]).map(apple).find(r=>r.u);if(r)return r}
    const go=async q=>best(((await itunes(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&country=IN&entity=song&limit=25`)).results||[]).map(apple));
    return await go(t+' '+(lead(s)||who[0]||''))||(f&&akey(f)!==akey(t)?await go(t+' '+f):null)};
  const viaDeezer=async()=>best(((await jsonp(`https://api.deezer.com/search/track?q=${encodeURIComponent(t+' '+(lead(s)||f))}&limit=20`)).data||[]).map(r=>({t:r.title||'',a:r.artist?.name||'',f:r.album?.title||'',u:okClip(r.preview),page:okPage(r.link||''),from:'Deezer'})));
  const p=(async()=>await ask('pa',viaApple)||await ask('pd',viaDeezer))();
  /* Deezer's addresses run out after a while, so nothing is trusted for long */
  clips.set(s.id,{p,x:Date.now()+9e5});p.then(r=>{if(!r)clips.set(s.id,{p,x:Date.now()+12e4})});if(clips.size>300)clips.delete(clips.keys().next().value);return p;
}
/* everything else that makes a sound stops */
function quiet1(){try{PL?.pl?.pauseVideo?.()}catch{}if(air){offAir();if(/^explore\/radio/.test(cur))show()}}
async function pvFrom(s,list,o={}){
  if(PV&&s&&PV.s?.id===s.id&&!o.auto){pvToggle();return}
  wakeAudio();quiet1();const a=PV={l:s?[s]:[],at:0,s,auto:!!o.auto,inl:!!o.inl,miss:0,st:'load'};
  let l=[];try{l=(await (typeof list==='function'?list():list)||[]).filter(Boolean)}catch{}if(PV!==a)return;
  if(l.length){a.l=l;a.at=s?Math.max(0,l.findIndex(x=>x.id===s.id)):0}if(!a.l.length){PV=null;drawPv();toast('No songs to preview here');return}
  pvSong();
}
async function pvSong(force){
  const a=PV,n=++PVN;if(!a)return;const s=a.s=a.l[a.at],v=vid(s),hot=v?HOOK[v]||0:0;if(!AU)wakeAudio();try{AU.real=0;AU.pause()}catch{}try{PVY?.pauseVideo?.()}catch{}
  Object.assign(a,{st:'load',t:0,d:30,kind:'',page:'',from:'',hot:hot>0,done:0});drawPv();
  const first=force||(hot&&!a.inl&&PVK==='hot'?'tube':'clip');
  if(first==='tube'&&v)return pvTube(v,hot,n);
  const c=await clipOf(s);if(PV!==a||n!==PVN)return;
  if(c){a.kind='clip';a.page=c.page;a.from=c.from;a.u=c.u;drawPv();AU.src=c.u;AU.real=1;pvWatch(a,n);AU.play().catch(e=>{if(PV===a&&n===PVN&&e?.name!=='AbortError'){if(e?.name==='NotAllowedError'){a.st='off';drawPv()}}});pvNextReady(a);return}
  if(v&&!a.inl&&!a.noTube)return pvTube(v,hot,n);
  pvMiss();
}
/* on some iPhones the sound stays stuck after the app was away; a fresh player and one more tap bring it back */
const pvWatch=(a,n)=>setTimeout(()=>{if(PV===a&&n===PVN&&a.kind==='clip'&&a.st!=='on'&&a.st!=='end'&&!(AU.currentTime>0)){AU.real=0;try{AU.pause()}catch{}AU=null;a.st='off';a.stuck=1;drawPv()}},7000);
/* the next clip is looked up while this one plays */
const pvNextReady=a=>setTimeout(()=>{const x=PV===a&&a.l[a.at+1];if(x&&!(HOOK[vid(x)]&&PVK==='hot'))clipOf(x)},1500);
function pvTube(v,hot,n){
  const a=PV,at=hot||45;a.kind='tube';a.hot0=at;a.from='YouTube';a.page='https://www.youtube.com/watch?v='+v+'&t='+at;drawPv();
  const go=()=>{if(PV===a&&n===PVN)PVY.loadVideoById({videoId:v,startSeconds:at,endSeconds:at+30})};
  if(PVY?.loadVideoById){go();return}
  ytApi().then(()=>{if(PV!==a)return;if(PVY){PVY.go=go;if(PVY.loadVideoById)go();return}
    PVY=new YT.Player('pvy',{width:'100%',height:'100%',videoId:v,playerVars:{playsinline:1,rel:0,autoplay:1,start:at,end:at+30},events:{onReady:e=>{(e.target.go||go)()},
      onStateChange:e=>{const p=PV;if(!p||p.kind!=='tube')return;if(e.data===1){p.st='on';p.ever=1;drawPv()}else if(e.data===2&&!p.done){p.st='off';drawPv()}else if(e.data===0&&p.t>3)pvEnd()},
      onError:()=>{const p=PV;if(!p||p.kind!=='tube')return;p.noTube=1;pvSong('clip')}}})}).catch(()=>{if(PV===a){a.noTube=1;pvSong('clip')}});
}
function pvEnd(){const a=PV;if(!a||a.done)return;a.done=1;a.st='end';if(a.kind==='tube')try{PVY.pauseVideo()}catch{}if(a.auto)pvNext(1);else drawPv()}
function pvMiss(){const a=PV;if(!a)return;a.miss++;a.kind='';if(a.auto&&a.miss<6&&a.at<a.l.length-1){pvNext(1);return}a.auto=false;a.st='none';drawPv()}
function pvNext(d){const a=PV;if(!a)return;if(a.at+d>=a.l.length){const n=a.l.length;pvStop();toast(n>1?'That was the last one':'That was it');return}a.at=Math.max(0,a.at+d);pvSong()}
function pvToggle(){
  const a=PV;if(!a)return;wakeAudio();
  if(a.st==='end'||a.st==='none'){pvSong(a.kind||undefined);return}
  if(a.kind==='clip'){if(a.st==='on')AU.pause();else{if(!AU.real){AU.src=a.u;AU.real=1}AU.play().catch(()=>{});pvWatch(a,PVN)}}else if(a.kind==='tube'){a.st==='on'?PVY?.pauseVideo?.():PVY?.playVideo?.()}
}
function pvStop(){if(!PV)return;PV=null;PVN++;try{AU.real=0;AU.pause()}catch{}try{PVY?.stopVideo?.()}catch{}drawPv()}
/* the panel at the foot of the page */
function drawPv(){
  const p=$('pv');if(!p)return;const a=PV;document.body.classList.toggle('pving',!!a);p.hidden=!a?.s;pvMark();clearInterval(pvClock);drawMini();if(!a||!a.s)return;
  const s=a.s,tube=a.kind==='tube',k=kept(s.id),row=$('pvm');p.classList.toggle('vid',tube);$('pvv').hidden=!tube;dress(p,look(s));
  const note=a.st==='load'?'Finding the best part…':a.st==='none'?'No preview of this one.':a.stuck&&a.st==='off'?'Tap Play once more.':tube?(a.hot?'The part people replay most':'From the middle')+(a.ever?'':'. If it does not start, tap the picture.'):`Half a minute from ${a.from}`;
  row.replaceChildren(!tube&&(a.th?.id===s.id?a.th.e:(a.th={id:s.id,e:thumb(s)}).e)||'',E('button',{type:'button',cls:'nm',onclick:()=>songSheet(s)},E('b',{text:short(s.t)}),E('span',{text:[s.a,!tube&&cr(s).ly&&'words '+cr(s).ly].filter(Boolean).join(', ')}),E('i',{role:'status',text:note})),
    E('button',{type:'button',cls:'px','aria-label':'Close the preview',onclick:pvStop},'×'),
    E('div',{cls:'pb'},E('button',{type:'button',cls:'m',onclick:pvToggle,disabled:a.st==='load'},a.st==='on'?'Pause':a.st==='end'||a.st==='none'?'Again':a.st==='load'?'…':'Play'),
      E('button',{type:'button',onclick:()=>{wakeAudio();pvNext(1)}},'Next'),
      E('button',{type:'button',disabled:k,onclick:e=>{if(add([s.id])){roll();drawPv()}}},k?'Kept':'Add'),
      a.page?E('a',{href:a.page,...out,'aria-label':'Whole song on '+a.from},tube?'YouTube':a.from==='Deezer'?'Deezer':'Apple'):'',
      a.hot&&vid(s)?E('button',{type:'button',cls:'sw',onclick:()=>{PVK=tube?'clip':'hot';put('jukebox.pvk',PVK);wakeAudio();pvSong()}},tube?'Short clip':'Play the most replayed part'):''));
  if(a.st==='on')pvClock=setInterval(pvTick,250);pvTick();
}
function pvTick(){
  const a=PV;if(!a)return;if(a.kind==='clip'){a.t=AU?.currentTime||0;a.d=isFinite(AU?.duration)&&AU.duration>1?AU.duration:30}else if(a.kind==='tube'&&a.st==='on'){const t=PVY?.getCurrentTime?.();if(t>=a.hot0-2)a.t=Math.max(0,t-a.hot0);if(a.t>=30.5){pvEnd();return}}
  $('pvp').style.transform=`scaleX(${a.st==='load'?0:Math.min(1,a.t/a.d)})`;
  const left=Math.max(0,Math.ceil(a.d-a.t));document.querySelectorAll('.pvx').forEach(b=>{if(b.dataset.p===a.s.id)b.lastChild.textContent=a.st==='on'?`Pause, ${left} s left`:a.st==='load'?'Finding the best part…':a.st==='none'?'No preview of this one':b.dataset.l});
}
const pvMark=()=>{const a=PV,id=a?.s?.id;document.querySelectorAll('.pvb,.pvx').forEach(b=>{const me=!!id&&b.dataset.p===id,on=me&&(a.st==='on'||a.st==='load');b.classList.toggle('on',on);if(b.classList.contains('pvb'))b.setAttribute('aria-label',(on?'Pause the preview of ':'Preview ')+b.dataset.l);else if(!me)b.lastChild.textContent=b.dataset.l})};
const PVI='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="M8 5v14l11-7z"/><path class="pa" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
/* a cover (or a track number) that plays */
function pvBtn(s,list,num1){
  if(!COVERS)return num1!=null?E('em',{text:String(num1)}):thumb(s);
  const b=E('button',{cls:'pvb'+(num1!=null?' n':''),type:'button','data-p':s.id,'data-l':short(s.t),'aria-label':'Preview '+short(s.t),onclick:e=>{e.preventDefault();e.stopPropagation();pvFrom(s,list)}},num1!=null?E('em',{text:String(num1)}):thumb(s));
  b.insertAdjacentHTML('beforeend',PVI);if(PV?.s?.id===s.id&&PV.st==='on')b.classList.add('on');return b;
}
/* the same, laid over a tile that leads somewhere else: a person, an album, a genre */
function pvOver(tile,name,list,one){
  if(!COVERS)return tile;const b=E('button',{cls:'pvb ov',type:'button','data-p':one||'','data-l':name,'aria-label':'Preview '+name,onclick:e=>{e.preventDefault();e.stopPropagation();const s=one&&by.get(one);s?pvFrom(s,list):pvFrom(null,list,{auto:1})}});
  b.insertAdjacentHTML('beforeend',PVI);return E('div',{cls:'pvw'},tile,b);
}
/* a button in words */
function pvText(s,list,cls='btn',label='Hear the best part',inl){
  if(!COVERS)return null;const b=E('button',{cls:cls+' pvx',type:'button','data-p':s.id,'data-l':label,onclick:e=>{e.stopPropagation();pvFrom(s,list,{inl})}});b.insertAdjacentHTML('beforeend',PVI);b.append(E('span',{text:label}));return b;
}
/* all of a list, half a minute each */
const pvAll=list=>COVERS&&E('button',{cls:'pvall',type:'button',onclick:()=>pvFrom(null,list,{auto:1})},'Play the previews');
/* ---------- Library ---------- */
let seg='moods', lq='', shown=60;
const rowOf=s=>{const x=notes.get(s.id);return E('li',{},E('button',{cls:COVERS?'row pic':'row',type:'button',onclick:()=>songSheet(s)},thumb(s),E('span',{},E('b',{text:s.t}),E('span',{text:[s.a,s.f].filter(Boolean).join(', ')}),x?.n&&E('span',{style:'color:var(--text)',text:x.n})),x?.s?E('i',{text:x.s+(x.s===1?' star':' stars')}):s.mine&&E('i',{text:'Added'})))};
const linkRow=(t,sub,n,href,f)=>E('li',{},E(href?'a':'button',{cls:'row',href,type:href?null:'button',onclick:f},E('span',{},E('b',{text:t}),sub&&E('span',{text:sub})),n!=null&&E('i',{text:typeof n==='number'?fmt(n):n})));
function drawLibrary(k,val){
  const v=$('v-library');
  if(k==='catch')return drawCatch(+val||0);
  if(k==='history')return drawHistory(v);
  if(k==='setup')return drawSetup(v);
  if(k)return drawList(k,val);
  const c=Array(16).fill(0),th=Array(11).fill(0);for(const s of mine){if(s.m>=0)c[s.m]++;for(const t of s.th)th[t]!==undefined&&th[t]++}
  const left=9000-total(), bd=E('div',{});
  const q=E('input',{cls:'find',type:'search',id:'lq',placeholder:'Find a song, artist or folder','aria-label':'Find a song, artist or folder',autocomplete:'off'});q.value=lq;
  let t=0;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{lq=q.value;shown=60;fill()},160)};
  const jb=E('div',{});
  const fill=()=>{
    jb.replaceChildren(...(ready.lib&&!lq.trim()?[justAdded()]:[]));
    if(!ready.lib){bd.replaceChildren(E('p',{cls:'note w',text:'Loading your songs…'}));return}
    if(lq.trim()){const w=fold1(lq.trim()).split(/\s+/),r=mine.filter(s=>{const h=fold1(s.t+' '+s.a+' '+(s.f||'')+' '+cr(s).ly+' '+fpath(s.fo));return w.every(x=>h.includes(x))});
      bd.replaceChildren(E('div',{cls:'w'},E('p',{cls:'note',style:'padding:0 0 6px',text:r.length?`${fmt(r.length)} found`:'You do not have it yet.'}),E('button',{cls:'btn',type:'button',style:'width:100%;margin-bottom:8px',onclick:()=>addSheet({q:lq.trim()})},'Find it and add it'),E('ul',{cls:'rows'},r.slice(0,shown).map(rowOf)),r.length>shown&&E('button',{cls:'btn',type:'button',style:'width:100%;margin:12px 0 24px',onclick:()=>{shown+=60;fill()}},'Show more')));return}
    const sg=E('div',{cls:'seg w',role:'group','aria-label':'Browse by'},[['moods','Moods'],['genres','Genres'],['folders','Folders']].map(([i,n])=>E('button',{type:'button','aria-pressed':String(seg===i),onclick:()=>{seg=i;fill()}},n)));
    if(seg==='genres'){if(!GEN.length){bd.replaceChildren(sg,E('p',{cls:'note w',text:'One moment…'}));setTimeout(()=>bd.isConnected&&seg==='genres'&&fill(),900);return}
      bd.replaceChildren(sg,E('div',{cls:'w'},E('ul',{cls:'rows'},GEN.filter(g=>gn[g.i]).sort((a,b)=>gn[b.i]-gn[a.i]).map(g=>linkRow(g.name,g.line,gn[g.i],'#library/g/'+g.id))),E('a',{cls:'btn',href:'#explore/genres',style:'width:100%;margin:14px 0'},'All genres, with guides'),tools()));return}
    if(seg==='folders'){bd.replaceChildren(sg,E('div',{cls:'w'},sortBar('folders','many',fill),E('div',{cls:'two',style:'margin-bottom:8px'},E('button',{cls:'btn',type:'button',onclick:()=>addSheet()},'Add songs'),E('button',{cls:'btn',type:'button',onclick:()=>newFolder()},'New folder')),E('ul',{cls:'rows'},sortedFolders((kids.get(-1)||[]).filter(i=>cnt.get(i)),sortNow('folders','many')).map(i=>linkRow(fold[i][0],'',cnt.get(i),'#library/f/'+i))),tools()));return}
    const max=Math.max(...c),ord=c.map((n,i)=>i).filter(i=>c[i]).sort((a,b)=>c[b]-c[a]);
    const bl=E('ul',{cls:'blanket'},ord.map(i=>{const h=Math.round(50+96*Math.sqrt(c[i]/max)*(c[i]/max>.2?1:.55));return E('li',{},E('button',{type:'button',style:`height:${h}px;color:${DYE[i][1]};--s:${Math.round(22+22*Math.sqrt(c[i]/max))}px;background:${DYE[i][0]}`,onclick:()=>{location.hash='library/m/'+i}},cloth(cv=>paint(cv,{c:[DYE[i][0],DYE[i][1]]},2,0,(x,y)=>y===0?1:0)),E('span',{cls:'t'},E('b',{text:MOODS[i]}),E('i',{text:fmt(c[i])}))))}));
    bd.replaceChildren(sg,bl,E('div',{cls:'w'},E('h2',{cls:'sub',text:'Or a theme'}),E('div',{cls:'chips'},THEMES.map((t,i)=>th[i]&&E('a',{href:'#library/t/'+i},t))),tools()));
  };
  v.replaceChildren(E('div',{cls:'w'},E('div',{cls:'count'},odo(total()),E('p',{text:left>0?`songs. ${fmt(left)} more and you are back to the 9,000 you once had.`:'songs.'+(forYou().length?` ${fmt(total()-forYou().length)} you collected, ${fmt(forYou().length)} well-known ones I added.`:' More than you ever had.')})),q),jb,bd);fill();
}
function tools(){
  const st=[...notes].filter(([i,x])=>(x.s||x.n)&&kept(i)).length;
  return E('div',{},E('h2',{cls:'sub',text:'More'}),E('ul',{cls:'rows'},
    forYou().length>0&&linkRow('Well-known songs, added for you','English, the South, Bengal, Punjab',forYou().length,'#library/known'),picks.size&&linkRow('Added by you','',picks.size,'#library/added'),st&&linkRow('Stars and notes','Your best first',st,'#library/stars'),later.size&&linkRow('Coming back later','Songs you gave time to',later.size,'#library/later'),skips.size&&linkRow('Set aside','Songs you marked Not for me',skips.size,'#library/skipped'),
    linkRow(hist?'Your Spotify history':'Bring in your Spotify history',hist?`${fmt(hist.plays)} plays, and ${fmt(hist.miss.filter(x=>!kept(x[5]||hid(x[0]+'|'+x[1]))).length)} songs you do not have yet`:'Finds what you played often and lost',null,'#library/history'),!set.caught&&linkRow('Catch up on songs since 2021','Once, year by year. Then this line goes away.',null,'#library/catch'),
    linkRow('Add songs','Search here, then everywhere',null,null,()=>addSheet()),COVERS&&linkRow('Save a backup','Your additions, stars and notes in one file',null,null,saveBackup),COVERS&&linkRow('Bring back a backup','',null,null,openBackup),COVERS&&linkRow('Songs without a lyricist','Look one up, type the name',fmt(noWords().length),'#library/nowords'),COVERS&&linkRow('Save as Excel',(n=>n?`${fmt(n)} ${n===1?'song':'songs'} added since the last file`:'Up to date with your library')(sinceXl()),null,null,saveXlsx),linkRow('Download a plain list','To move to another music app',null,null,saveCsv),COVERS&&linkRow('Set-up','Your Google Sheet',null,'#library/setup'),linkRow('Set up Alexa','',null,null,()=>alexaSheet(null))),E('p',{cls:'note',text:saved()+(COVERS?' Covers come live from Spotify, Apple Music, Deezer and YouTube. Tap a big one to open it there.':'')}));
}
const days=t=>{const d=Math.ceil((t-Date.now())/864e5);return d<=0?'now':d===1?'tomorrow':'in '+d+' days'};
const NOTHING_YET={added:'Nothing here yet. Every song you add from Listen, Explore or Lyricists shows up here.',stars:'No stars yet. Open any song you keep and tap a star. Four and five stars pull Listen towards songs like these.',
  later:'Nothing is waiting. Tap Later on a song you are not sure of, and it comes back after 3 days, then 10, then 30.',skipped:'Nothing here. Songs you mark Not for me wait here, in case you change your mind.'};
function drawList(k,val){
  const v=$('v-library');if(!ready.lib){v.replaceChildren(E('p',{cls:'note w',text:'Loading your songs…'}));return}
  let name='',list=[],sub=[],up='#library',l=MC[1],back='Library',lead1='';
  if(k==='m'){name=MOODS[val];l=MC[val]||l;list=mine.filter(s=>s.m===+val)}
  else if(k==='t'){name=THEMES[val];l=MC[(+val*5+3)%16];list=mine.filter(s=>s.th.includes(+val))}
  else if(k==='g'&&GID.has(val)){const g=GEN[GID.get(val)];name=g.name;l=glook(g);list=mine.filter(s=>gOf(s)===g.i);lead1=g.line}
  else if(k==='added'){name='Added by you';l=CL.kabir;list=mine.filter(s=>s.mine).sort((a,b)=>b.at-a.at)}
  else if(k==='known'){name='Well-known songs, added for you';l=CL.world;list=forYou();lead1='They count for your lyricists, but your taste is still read from your own songs.'}
  else if(k==='stars'){name='Stars and notes';l=CL.world;const w=s=>{const x=notes.get(s.id);return x?x.s*2+(x.n?1:0):0};list=mine.filter(w).sort((a,b)=>w(b)-w(a));lead1='Four and five stars pull Listen towards songs like these.'}
  else if(k==='later'){name='Coming back later';l=CL.thumri;list=[...later].sort((a,b)=>a[1].due-b[1].due).map(([i])=>by.get(i)).filter(s=>s&&!kept(s.id));lead1='First after 3 days, then 10, then 30. Some songs open on the third listen.'}
  else if(k==='skipped'){name='Set aside';l=CL.west;list=[...skips].map(i=>by.get(i)).filter(Boolean)}
  else if(k==='f'&&fold[val]){name=fold[val][0];l=MC[num(name)%16];sub=(kids.get(+val)||[]).filter(i=>cnt.get(i));list=mine.filter(inFold(+val));const p=fold[val][1];if(p>=0){up='#library/f/'+p;back=fold[p][0]}}
  else if(k==='nowords'){name='Songs without a lyricist';l=CL.kabir;list=noWords();lead1='New songs are looked up by themselves when you add them. For the rest, tap the button, or open a song and type the name.'}
  if(!name){location.hash='library';return}
  const here=k==='f'?mine.filter(s=>s.fo===+val):list, ul=E('ul',{cls:'rows'}), more=E('button',{cls:'btn',type:'button',style:'width:100%;margin:12px 0 4px'},'Show more songs'),own1=!/^(skipped|later)$/.test(k);
  const find1=E('input',{cls:'find',type:'search',id:'ff',placeholder:'Find in '+name,'aria-label':'Find in '+name,autocomplete:'off'});find1.oninput=()=>{const w=fold1(find1.value.trim()).split(/\s+/).filter(Boolean);n=60;const z=w.length?list.filter(s=>{const h=fold1(s.t+' '+s.a+' '+(s.f||'')+' '+cr(s).ly);return w.every(x=>h.includes(x))}):here;order=own2?sorted(z,sk):[...z];fill()};
  const own2=!/^(later|skipped)$/.test(k);let sk=sortNow('songs','new'),order=own2?sorted(here,sk):here,n=60;const rw=s=>k==='later'?E('li',{},E('button',{cls:COVERS?'row pic':'row',type:'button',onclick:()=>songSheet(s)},thumb(s),E('span',{},E('b',{text:s.t}),E('span',{text:s.a})),E('i',{text:days(later.get(s.id).due)}))):rowOf(s),fill=()=>{ul.replaceChildren(...order.slice(0,n).map(rw));more.hidden=order.length<=n};more.onclick=()=>{n+=60;fill()};
  const fl=E('ul',{cls:'rows'}),fdraw=()=>fl.replaceChildren(...sortedFolders(sub,sortNow('folders',sub.some(i=>/\(\d{4}\)$/.test(fold[i][0]))?'ynew':'many')).map(i=>linkRow(fold[i][0],'',cnt.get(i),'#library/f/'+i))),subs1=E('div',{},sub.length>2&&sortBar('folders',sub.some(i=>/\(\d{4}\)$/.test(fold[i][0]))?'ynew':'many',fdraw),fl);fdraw();
  v.replaceChildren(E('div',{cls:'listtop'},cloth(cv=>paint(cv,l,2,3))),E('div',{cls:'w lh'},E('a',{cls:'back',href:up},back),E('h1',{text:name}),E('p',{text:!list.length&&NOTHING_YET[k]||(list.length===1?'1 song':fmt(list.length)+' songs')+(lead1?'. '+lead1:'')}),
    k==='nowords'&&list.length>0&&lookButton(),own1&&list.length>0&&E('div',{cls:'three'},(list.length<20||list.filter(vid).length>9)&&rowButton(list),shufBtn(name,list),E('button',{cls:'btn',type:'button',onclick:()=>playList(name,list)},'One by one'),E('button',{cls:'btn',type:'button',onclick:()=>playlistSheet(name,list)},'Send to Spotify')),
    k==='f'&&E('div',{cls:'two',style:'margin:2px 0 10px'},E('button',{cls:'btn',type:'button',onclick:()=>addSheet({path:fpath(+val)})},'Add songs here'),E('button',{cls:'btn',type:'button',onclick:()=>newFolder(fpath(+val))},'New folder')),list.length>12&&k!=='later'&&find1,(xs=>xs.length>0&&(k==='known'||k==='f'&&fold[val][1]<0)&&E('button',{cls:'back',type:'button',style:'text-decoration:underline',onclick:()=>takeOut(xs.map(s=>s.id),k==='known'?'leave your library':'I added leave '+name)},`Take out the ${fmt(xs.length)} songs I added`))(list.filter(s=>s.x&&!notes.get(s.id)?.s)),
    sub.length>0&&subs1,own2&&here.length>1&&sortBar('songs','new',v2=>{sk=v2;find1.isConnected&&find1.value.trim()?find1.oninput():(order=sorted(here,sk),n=60,fill())}),ul,more,E('p',{cls:'note',text:k==='m'||k==='t'?'I sorted the moods and themes myself, from titles, films and singers, so a few songs may sit in the wrong place.':''})));
  fill();
}

/* ---------- the one-time catch-up ---------- */
const ticksY=new Map();let sinceP=null;
const since=()=>sinceP??=load('since').then(j=>{SINCE=j.map(x=>({id:x[0],t:x[1],a:x[2],f:x[3],y:x[4],m:x[5],th:x[6],g:x[7],v:x[8],sp:x[9],fo:x[10],p:x[11]/100,hit:x[12]}));SINCE.forEach(reg);return SINCE}).catch(e=>{sinceP=null;throw e});
async function drawCatch(y){
  const v=$('v-library');
  if(!SINCE){v.replaceChildren(E('p',{cls:'note w',text:'Loading songs since 2021…'}));try{await since()}catch{v.replaceChildren(E('p',{cls:'note w',text:'The songs did not load. Check your connection and try again.'}));return}
    if(tab!=='library'||!location.hash.includes('catch'))return}
  const Y=[...new Set(SINCE.map(s=>s.y))].sort();if(!Y.includes(y))y=Y.find(z=>!set.years[z])||Y[Y.length-1];
  const l=SINCE.filter(s=>s.y===y&&(s.hit||s.p>=.5)&&!picks.has(s.id)).sort((a,b)=>b.p+(b.hit?.12:0)-a.p-(a.hit?.12:0));
  if(!ticksY.has(y))ticksY.set(y,new Set(l.filter(s=>s.p>=.6||(s.hit&&s.p>=.5)).map(s=>s.id)));const on=ticksY.get(y);
  const b=E('button',{cls:'btn fill',type:'button',style:'width:100%'}),say=()=>{const n=l.filter(s=>on.has(s.id)).length;b.textContent=n?`Add ${n} ${n===1?'song':'songs'} from ${y}`:`Nothing from ${y}`};
  b.onclick=()=>{const ids=l.filter(s=>on.has(s.id)).map(s=>s.id);if(ids.length){add(ids);roll()}const years={...set.years,[y]:1},nx=Y.find(z=>!years[z]);setting({years,...(nx?{}:{caught:1})});if(nx)location.hash='library/catch/'+nx;else{location.hash='library';toast(`All caught up. You now have ${fmt(total())} songs.`)}};
  v.replaceChildren(E('div',{cls:'w'},E('a',{cls:'back',href:'#library',style:'margin-top:8px'},'Library'),E('h1',{style:'font-size:clamp(34px,10vw,52px)',text:'Catch up, once'}),E('p',{style:'margin:8px 0 12px;font-size:17px;max-width:50ch',text:'The songs India played most, plus new ones by the artists you keep. The likeliest are ticked already. Untick what you do not want.'}),
    E('div',{cls:'chips',style:'padding-bottom:8px'},Y.map(z=>E('a',{href:'#library/catch/'+z,'aria-pressed':String(z===y)},z+(set.years[z]?' done':'')))),
    E('button',{cls:'back',type:'button',style:'text-decoration:underline',onclick:()=>{l.some(s=>on.has(s.id))?l.forEach(s=>on.delete(s.id)):l.forEach(s=>on.add(s.id));drawCatch(y)}},l.some(s=>on.has(s.id))?'Untick all':'Tick all'),
    E('ul',{cls:'rows'},l.map(s=>{const i=E('input',{type:'checkbox',id:'c-'+s.id});i.checked=on.has(s.id);i.onchange=()=>{i.checked?on.add(s.id):on.delete(s.id);say()};return E('li',{},E('label',{cls:COVERS?'tick pic':'tick',for:'c-'+s.id},i,thumb(s),E('span',{},E('b',{text:s.t}),E('span',{text:[s.a,s.f].filter(Boolean).join(', ')})),hear(s)))})),
    E('button',{cls:'back',type:'button',style:'text-decoration:underline;margin:10px 0',onclick:()=>{setting({caught:1});location.hash='library';toast('Hidden. Your library stays as it is.')}},'I have done this elsewhere, hide it')),
    E('div',{cls:'stick'},E('div',{cls:'w'},b)));say();
}

/* ---------- Spotify history: read on this phone, only a summary is kept ---------- */
async function unzip(buf){
  const d=new DataView(buf),u=new Uint8Array(buf),dec=new TextDecoder(),o=[];let e=buf.byteLength-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw 0;
  let p=d.getUint32(e+16,true),n=d.getUint16(e+10,true);
  while(n--&&d.getUint32(p,true)===0x02014b50){const m=d.getUint16(p+10,true),sz=d.getUint32(p+20,true),a=d.getUint16(p+28,true),b=d.getUint16(p+30,true),c=d.getUint16(p+32,true),at=d.getUint32(p+42,true),name=dec.decode(u.subarray(p+46,p+46+a));
    if(/\.json$/i.test(name)&&/stream|endsong/i.test(name)&&!/video/i.test(name)){const s=at+30+d.getUint16(at+26,true)+d.getUint16(at+28,true),raw=u.subarray(s,s+sz);o.push(m===0?dec.decode(raw):await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text())}
    p+=46+a+b+c}
  return o;
}
async function readHistory(files,say){
  const txt=[];for(const f of files){say('Reading '+f.name+'…');if(/\.zip$/i.test(f.name))txt.push(...await unzip(await f.arrayBuffer()));else txt.push(await f.text())}
  const M=new Map(),A=new Map(),clock=Array(24).fill(0);let plays=0,ms=0,from='9',to='';
  for(const t of txt){let j;try{j=JSON.parse(t)}catch{continue}if(!Array.isArray(j))continue;
    for(const r of j){const T=r.master_metadata_track_name||r.trackName,a=r.master_metadata_album_artist_name||r.artistName,p=r.ms_played??r.msPlayed??0,w=r.ts||r.endTime||'';if(!T||!a||p<30000)continue;
      plays++;ms+=p;const day1=w.slice(0,10);if(day1&&day1<from)from=day1;if(day1>to)to=day1;const dt=new Date(r.ts||w.replace(' ','T')+'Z');if(!isNaN(dt))clock[dt.getHours()]++;
      const k=akey(short(T.replace(/ - .*/,'')))+'|'+akey(a);let x=M.get(k);if(!x)M.set(k,x={t:T,a,f:r.master_metadata_album_album_name||'',n:0,sp:(r.spotify_track_uri||'').split(':')[2]||''});x.n++;const y=A.get(a)||0;A.set(a,y+p)}}
  if(!plays)return null;
  const have=new Map();for(const s of mine){const k=akey(short(s.t.replace(/ - .*/,'')));if(!have.has(k))have.set(k,new Set());for(const n of names(s.a))have.get(k).add(akey(n));have.get(k).add(akey(s.f||''))}
  const miss=[];let owned=0;for(const [k,x] of M){const [t,a]=k.split('|'),h=have.get(t),long=t.length>=11;if(h&&(h.has(a)||long)){owned++;continue}if(x.n>=2)miss.push(x)}
  miss.sort((a,b)=>b.n-a.n);
  return {plays,hours:Math.round(ms/36e5),songs:M.size,owned,from,to,clock,artists:[...A].sort((a,b)=>b[1]-a[1]).slice(0,12).map(([n,m])=>[n,Math.max(1,Math.round(m/36e5))]),miss:miss.slice(0,300).map(x=>[x.t,x.a,x.f,x.n,x.sp]),at:Date.now()};
}
const hid=s=>{let h=0xcbf29ce484222325n;for(const c of s)h=((h^BigInt(c.codePointAt(0)))*0x100000001b3n)&0xffffffffffffffffn;return 'h'+h.toString(36).slice(-8).padStart(8,'0')};
const most=()=>{const l=mine.filter(playsOf).sort((a,b)=>playsOf(b)-playsOf(a)).slice(0,50);return l.length<5?[]:tickList([{h:'Your most played',l,n:10,meta:s=>`${s.a}, ${playsOf(s)} plays`}])};
function drawHistory(v){
  const msg=E('p',{role:'status',style:'font-weight:600;margin-top:10px'}),f=E('input',{type:'file',id:'hf',multiple:true,accept:'.zip,.json,application/zip,application/json',hidden:true});
  const pick=E('button',{cls:'btn fill',type:'button',style:'width:100%;margin-top:14px',onclick:()=>f.click()},hist?'Read a newer file':'Choose the file');
  f.onchange=async()=>{if(!f.files.length)return;pick.disabled=true;try{const r=await readHistory([...f.files],t=>msg.textContent=t);if(!r)msg.textContent='I found no plays in that file. Pick the zip from Spotify, or the files named Streaming History.';else{write('history','all','',r);drawHistory(v);return}}catch{msg.textContent='That file could not be read. Pick the zip exactly as Spotify sent it.'}pick.disabled=false;f.value=''};
  const how=E('ol',{cls:'steps3'},E('li',{},'On ',E('a',{href:'https://www.spotify.com/account/privacy/',...out},'Spotify’s privacy page'),' ask for Extended streaming history.'),E('li',{text:'Spotify emails you a zip when it is ready. That can take some days.'}),E('li',{text:'Save the zip on this phone and choose it here.'}));
  const kids2=[E('a',{cls:'back',href:'#library',style:'margin-top:8px'},'Library'),E('h1',{style:'font-size:clamp(34px,10vw,52px)',text:'Your Spotify history'})];
  if(!hist)kids2.push(E('p',{style:'margin:8px 0 0;font-size:17px;max-width:50ch',text:'You played your songs on Spotify before you downloaded them. That history can name the ones still missing.'}),how,pick,f,msg,E('p',{cls:'note',text:'The file is read on this phone. Only a short summary is saved: totals, your top artists and up to 300 songs you do not have here.'}));
  else{const yr=x=>x.slice(0,4),l=hist.miss.map(x=>x[5]?reg({id:x[5],t:x[0],a:x[1],f:x[2],y:x[6]||0,m:x[7]??-1,th:[],g:13,v:x[10]||'',sp:x[4],fp:x[8],...(x[9]?{c:{...NONE,ly:x[9],y:x[6]||0}}:{})}):reg({id:hid(x[0]+'|'+x[1]),t:x[0],a:x[1],f:x[2],m:1,th:[],g:13,v:'',sp:/^[A-Za-z0-9]{22}$/.test(x[4])?x[4]:'',n1:x[3],fp:'Artists > '+x[1].replace(/ > /g,' ')})).map((s,i)=>(s.n1=hist.miss[i][3],s)).filter(s=>!skips.has(s.id));
    kids2.push(E('p',{style:'margin:8px 0 0;font-size:18px;max-width:50ch',text:`${fmt(hist.plays)} plays and ${fmt(hist.hours)} ${hist.hours===1?'hour':'hours'}, from ${yr(hist.from)} to ${yr(hist.to)}. ${fmt(hist.songs)} different songs, and ${fmt(hist.owned)} of them are in your library.`}),
      E('h2',{cls:'sub',text:'Hours with'}),bars(hist.artists.slice(0,8),'#c2185b'),...(hist.years?[E('h2',{cls:'sub',text:'Year by year'}),E('ul',{cls:'rows'},[...hist.years].reverse().map(y=>E('li',{cls:'yrs'},E('b',{text:y[0]}),E('span',{text:`${fmt(y[1])} plays, ${fmt(y[2])} hours. Most played song: ${y[3]}. Artist: ${y[4]}.`}))))]:[]),...most(),...tickList([{h:'Played often, not in your library',l,n:40,meta:s=>`${s.a}, played ${s.n1} times`}]).map((x,i)=>{if(i===0){x.style.marginTop='18px';const b=wholeButton(l);if(b){b.className='btn fill';b.style.cssText='width:100%;margin:4px 0 10px';x.querySelector('h2')?.after(b)}}return x}),pick,f,msg,E('p',{cls:'note',text:'Listening does not always mean liking, so nothing is ticked for you.'}))}
  v.replaceChildren(E('div',{cls:'w sheetbody',style:'background:none;padding-top:0'},...kids2));
}

/* ---------- sheets ---------- */
const dlg=$('dlg');
function sheet(...k){$('sh').replaceChildren(E('button',{cls:'x',type:'button','aria-label':'Close',onclick:()=>dlg.close()},'×'),E('div',{cls:'sheet'},...k));if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onclose=()=>{document.body.append($('toast'));stopNotes()};
function songSheet(s){const c=card(s,{sheet:1});$('sh').replaceChildren(E('button',{cls:'x',type:'button','aria-label':'Close',onclick:()=>dlg.close()},'×'),c);
  if(skips.has(s.id))c.querySelector('.act').replaceChildren(E('button',{cls:'add',type:'button',onclick:()=>{backAll('skips',[s.id]);dlg.close();changed(1);toast('Back in your paths')}},'Bring it back'));
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;c.paint()}
function noteSheet(s){
  const x=notes.get(s.id)||{s:0,n:''},t=E('textarea',{id:'nt',rows:4,maxlength:400,style:'display:block;width:100%;margin-top:4px;border:2px solid var(--text);background:var(--paper);color:var(--text);padding:10px 12px;font:16px/1.4 Mukta,sans-serif;border-radius:0'});t.value=x.n;
  sheet(E('h2',{text:short(s.t)}),E('label',{cls:'fld'},'Your note',t),E('button',{cls:'btn fill',type:'button',style:'width:100%;margin-top:14px',onclick:()=>{const n=t.value.trim();write('notes','all','items',{[s.id]:n||x.s?{s:x.s,n}:0});dlg.close();changed(1);if(tab==='play')redraw();toast(n?'Note saved':'Note cleared')}},'Save note'));t.focus();
}
/* the notes of a raag, plucked over a drone */
let AC=null,stopAt=[];
const stopNotes=()=>{stopAt.forEach(f=>f());stopAt=[]};
async function playRaag(r,boxes,b){
  stopNotes();const X=window.AudioContext||window.webkitAudioContext;if(!X){toast('This phone cannot play the notes');return}AC??=new X();await AC.resume();
  const sa=207.65,t0=AC.currentTime+.08,m=AC.createGain();m.gain.value=.5;m.connect(AC.destination);
  const pl=(st,t,len,g,ty='triangle')=>{for(const [k,a] of [[1,1],[2,.42],[3,.2],[4,.09]]){const o=AC.createOscillator(),e=AC.createGain();o.type=k===1?ty:'sine';o.frequency.value=sa*2**(st/12)*k;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*a,t+.012);e.gain.exponentialRampToValueAtTime(.0004,t+len/Math.sqrt(k));o.connect(e).connect(m);o.start(t);o.stop(t+len)}};
  const seq=[...r[2],...r[3]],st=.62,end=1.6+seq.length*st+(r[2].length?.35:0);
  for(let t=0,i=0;t<end+1;t+=.55,i++)pl([-5,0,0,-12][i%4],t0+t,2.6,.12,'sine');
  const T=[];let t=1.6;seq.forEach((n,i)=>{if(i===r[2].length)t+=.35;pl(n,t0+t,1.5,.34);const a=t;T.push(setTimeout(()=>boxes.forEach((x,j)=>x.classList.toggle('now',j===((n%12)+12)%12)),(a+.08)*1000));t+=st});
  T.push(setTimeout(()=>{boxes.forEach(x=>x.classList.remove('now'));b.textContent='Play the notes'},(end+1)*1000));b.textContent='Playing';
  stopAt.push(()=>{T.forEach(clearTimeout);boxes.forEach(x=>x.classList.remove('now'));b.textContent='Play the notes';m.gain.setTargetAtTime(0,AC.currentTime,.04)});
}
const SW=['Sa','re','Re','ga','Ga','Ma','ma','Pa','dha','Dha','ni','Ni'];
function guideSheet(s){
  const g=GUIDE.get(s.id),r=g[2],k=[E('h2',{text:short(s.t)}),E('p',{style:'font-weight:600',text:s.a}),E('h3',{text:g[1]}),E('ol',{cls:'steps3'},g[3].map(t=>E('li',{text:t})))];
  if(r){const on=new Set([...r[2],...r[3]].map(n=>((n%12)+12)%12)),bx=SW.map((_,i)=>E('i',{cls:on.has(i)?'on':''})),b=E('button',{cls:'btn',type:'button',style:'width:100%'},'Play the notes');b.onclick=()=>b.textContent==='Playing'?stopNotes():playRaag(r,bx,b);
    k.push(E('h3',{text:'The notes of '+r[0]}),E('p',{style:'color:var(--soft)',text:`Sung in the ${r[1]}. Small letters are the lowered notes, and ma is the raised one.`.replace('in the midnight','at midnight').replace('in the after midnight','after midnight').replace('in the sunset','at sunset').replace('in the dawn','at dawn').replace('in the night.','at night.').replace('in the early night','early in the night')}),E('div',{cls:'keys','aria-label':[...on].sort((a,b)=>a-b).map(i=>SW[i]).join(', '),role:'img'},bx,SW.map(x=>E('span',{text:x}))),b)}
  k.push(E('div',{style:'margin-top:18px'},E('div',{cls:'strip'},buttons(s))));sheet(...k);
}
const copy=async(t,b,done)=>{const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent=done||'Copied';setTimeout(()=>b.textContent=o,2200)}catch{b.after(E('textarea',{rows:5,style:'width:100%;margin-top:8px',readonly:true,text:t}));toast('Copy the text from the box')}};
let ttsP=null;
async function say(t){
  const ss=window.speechSynthesis,vs=ss?.getVoices?.()||[],v=vs.find(v=>/en[-_]IN/i.test(v.lang))||vs.find(v=>/hi[-_]IN/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang));
  if(v){const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.9;ss.cancel();ss.speak(u);return}
  const s=await(ttsP??=use('tts'));if(s)try{await s.speak(t,{language:'en',rate:.9});return}catch{}
  toast('This phone cannot say it. Read the line out to Alexa.');
}
const phrase=s=>`Alexa, play ${short(s.t)}${lead(s)?' by '+lead(s):''} on ${set.svc}`;
function alexaSheet(s){
  const line=s&&E('div',{cls:'say',text:'“'+phrase(s)+'”'}),pick=E('select',{id:'svc',onchange:e=>{set.svc=e.target.value;setting({svc:set.svc});if(s)line.textContent='“'+phrase(s)+'”'}},SVC.map(x=>E('option',{text:x,selected:x===set.svc})));
  sheet(E('h2',{text:s?'Ask Alexa':'Set up Alexa'}),line,s&&E('div',{cls:'two'},E('button',{cls:'btn fill',type:'button',onclick:()=>say(phrase(s))},'Say it for me'),E('button',{cls:'btn',type:'button',onclick:e=>copy(phrase(s),e.currentTarget)},'Copy')),
    s&&E('p',{style:'color:var(--soft)',text:'Say it for me speaks the line from this phone. Hold it near your Echo.'}),E('label',{cls:'fld'},'Music service linked in your Alexa app',pick),
    E('h3',{text:'Or play from the phone'}),E('p',{text:'Say “Alexa, connect to my phone”, then use any of the other buttons. The sound comes out of your Echo. The first time, say “Alexa, pair” and pick the Echo in your phone’s Bluetooth settings.'}),
    E('h3',{text:'Link a service'}),E('p',{text:'In the Alexa app: More, Settings, Music and Podcasts, Link New Service. A free Spotify account is enough.'}));
}
function folderPick(on){
  const box=E('input',{type:'text',id:'fpick',placeholder:'Type part of a folder name',autocomplete:'off'}),res=E('div',{cls:'opts'});
  box.oninput=()=>{const q=fold1(box.value.trim()),r=[];if(q)for(const i of cnt.keys()){if(fold1(fold[i][0]).includes(q))r.push(i);if(r.length>=40)break}
    r.sort((a,b)=>fold[a][0].length-fold[b][0].length);const nm=box.value.trim().replace(/>/g,'').slice(0,60);res.replaceChildren(...r.slice(0,8).map(i=>E('button',{type:'button',onclick:()=>on(fpath(i))},fpath(i))),...(q&&!r.some(i=>fold1(fold[i][0])===q)?[E('button',{type:'button',onclick:()=>on('Artists > '+nm)},'New folder: Artists > '+nm)]:[]))};
  return [E('label',{cls:'fld'},'Move to',box),res];
}
function editSheet(s){
  const id=s.id,p=picks.get(id),cur=p?p.p:moves.get(id)||place(s);
  sheet(E('h2',{text:s.t}),E('p',{text:'In '+cur}),folderPick(x=>{if(p){for(const d of [Object.keys(srv.picks).find(d=>srv.picks[d]?.items?.[id])||month()])write('picks',d,'items',{[id]:{...p,p:x}})}else write('moves','all','items',{[id]:x});dlg.close();changed(1);toast('Moved to '+x.split(' > ').pop())}),
    COVERS&&E('button',{cls:'btn',type:'button',style:'width:100%;margin-top:18px',onclick:()=>wordsSheet(s)},cr(s).ly?'Change the lyricist':'Add the lyricist'),
    s.x&&!p&&E('button',{cls:'btn',type:'button',style:'width:100%;margin-top:18px',onclick:()=>{dlg.close();skip([id]);changed(1);roll()}},'Remove from library'),
    p&&E('button',{cls:'btn',type:'button',style:'width:100%;margin-top:18px',onclick:()=>{backAll('picks',[id]);dlg.close();changed(1);roll();toast(`Removed. You now have ${fmt(total())} songs.`)}},'Remove from library'));
}
const playlistSheet=(name,songs)=>toSpotify(name,songs);
async function saveCsv(){
  const q=x=>'"'+String(x??'').replace(/"/g,'""')+'"', rows=['Track name,Artist name,Album,Year,Words,Music,Playlist name,Mood,Stars,Note,Spotify link,YouTube link'];
  for(const s of mine){const c=cr(s),x=notes.get(s.id);rows.push([s.t,s.a,s.f,s.y||c.y||'',c.ly,c.mu.join('; '),fpath(s.fo),MOODS[s.m]||'',x?.s||'',x?.n||'',s.sp?'https://open.spotify.com/track/'+s.sp:'',s.v?'https://www.youtube.com/watch?v='+s.v:''].map(q).join(','))}
  const d=await use('downloads');if(!d&&COVERS){const a=E('a',{href:URL.createObjectURL(new Blob(['\ufeff'+rows.join('\r\n')],{type:'text/csv'})),download:'My music list.csv'});a.click();toast(fmt(mine.length)+' songs saved');return}
  if(!d){toast('Downloads are not available in this view');return}
  try{await d.save({filename:'My music list.csv',data:'\ufeff'+rows.join('\r\n')});toast(fmt(mine.length)+' songs saved')}catch(e){if(e?.code!=='declined')toast(e?.code==='host_unavailable'?'Open this page on a computer to save the file':'The file could not be saved. Try again.')}
}

/* ---------- tabs ---------- */
let tab='', cur='';
const TABS=['listen','play','explore','shuffle','lyricists','library'];
function show(e){
  let h=location.hash.slice(1);if(air&&h!=='explore/radio')offAir();if(/^paths/.test(h)){location.replace('#explore/'+h);return}
  if(/^connect\//.test(h)){takeLink(h.slice(8));return}
  const [a,k,...rest]=h.split('/'),val=rest.join('/'),was=tab,back=e&&trail.length>1&&trail[trail.length-2]===h;
  if(e&&cur!==h){const o=$('v-'+tab);if(o)scrolls.set(cur,o.scrollTop)}
  if(back)trail.pop();else if(trail[trail.length-1]!==h)trail.push(h);cur=h;tab=TABS.includes(a)?a:'listen';
  for(const t of TABS){const x=$('v-'+t);x.hidden=t!==tab;/* a search left open must not hide the page it led to */x.classList.remove('seeking')}
  document.querySelectorAll('.tabs a').forEach(x=>x.getAttribute('href')==='#'+(tab==='play'?'listen':tab)?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  if(tab==='explore')drawExplore(k,val);else if(tab==='lyricists')drawLyricists(k,val);else if(tab==='library')drawLibrary(k,val);else if(tab==='listen')drawGate();else if(tab==='shuffle')drawShuffle(h.slice(8));if(typeof PL!=='undefined')drawMini();else if(ready.all&&!deck.cur)advance(1);else if(was!=='play'&&deck.cur)redraw()
  /* pages that open on a band of cloth get the search box too */
  if(tab==='explore'||tab==='lyricists'){const v=$('v-'+tab);if(ready.all&&!v.querySelector('.seek'))v.prepend(seek(tab))}
  if(e&&tab!=='play'){const y=back?scrolls.get(h)||0:0,v=$('v-'+tab);v.scrollTop=y}
}
/* saved things changed: refresh what is on screen, but never the song being listened to */
function changed(all){
  if(ready.lib)buildMine();roll();mark();
  document.querySelectorAll('.tl').forEach(t=>t.sync?.());
  if(tab==='library'&&(all||!dlg.open)&&!/catch|history|setup/.test(location.hash)){const v=$('v-library'),y=v.scrollTop,a=document.activeElement?.id;show();v.scrollTop=y;if(a==='lq')$('lq')?.focus()}
}
addEventListener('hashchange',show);
let rt=0,rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth===rw&&Math.abs(innerHeight-rh)<90)return;const w=innerWidth!==rw;rw=innerWidth;rh=innerHeight;if(tab==='play')$('v-play').querySelector('.card:last-of-type')?.paint?.();else if(w&&document.activeElement?.id!=='lq'){const v=$('v-'+tab),y=v.scrollTop;show();v.scrollTop=y}},180)});

/* ---------- start ---------- */
const packs={},pack=n=>packs[n]??=fetch(n+'.json').then(r=>{if(!r.ok)throw n;return r.json()}).catch(e=>{delete packs[n];throw e});
const load=async f=>{if(window.PACKED){const x=(await pack(f.startsWith('al-')?'albums':'data'))[f];if(!x)throw f;return x}const r=await fetch(f+'.json');if(!r.ok)throw f;return r.json()};
/* the wide world comes in after the library, so the first song never waits for it */
async function widen(){
  const [c,a,h,p,nm,cl,vo,sh2,dy,sn]=await Promise.all(['credits','atlas','hindi','poets','names','classic','voices','shelf','days','sense'].map(load));if(window.PACKED){NOLY=new Set(await load('nolyr').catch(()=>[]));TENB=await load('ten').catch(()=>({}))}sn.forEach(x=>SENSE.set(x[0],x));
  N=c.n;for(const r of c.s)CRED.set(r[0],r);
  FAM=a.fam;CC=a.cc;GEN=a.g.map((x,i)=>({i,id:x[0],name:x[1],fam:x[2],cc:x[3],city:x[4],lv:x[5],line:x[6],near:x[7],adj:x[8],ex:x[9],ids:x[10],mood:x[11]}));GEN.forEach(g=>GID.set(g.id,g.i));
  LIB.forEach((s,i)=>{if(s.x){LG.set(s.id,s.gi);s.c={...NONE,ly:N[s.n9]||'',y:s.y}}else LG.set(s.id,a.lib[i])});OLD.forEach((s,i)=>{const o=by.get(s.id);if(a.old[i]>=0)o.gi=s.gi=a.old[i]});
  const gx={india:9,words:6,sfolk:11,spop:2,rock:7,roots:7,elec:7},gs={ghazal:4,spoken:5,bhajan:12,gurbani:12,abhang:3,bhavgeet:3,mghazal:3,natya:3,marfilm:3,lavani:3,tamil:11,malayalam:11,telkan:11,bangla:11,tagore:11,baul:11,fusion:10,pakrock:1,pakfilm:1,coke:1};
  for(const x of a.s){const g=GEN[x[8]],o=by.get(x[0]);if(o?.x){o.cc=x[4];o.w=x[7];o.y||=x[3];o.v||=x[5];o.sp||=x[6];continue}reg({id:x[0],t:x[1],a:x[2],f:'',y:x[3],cc:x[4],v:x[5],sp:x[6],w:x[7],gi:x[8],m:g?g.mood:1,th:[],g:g?gs[g.id]??gx[g.fam]??10:10})}
  POOL=h.map(x=>{const film=x[12],y=x[4],g=film?era4(y):'ghazal';return reg({id:x[0],t:x[1],a:x[2],f:x[3],y,v:x[5],r:x[6],m:x[10],th:x[11],g:film?0:4,sp:'',film,gi:GID.get(g),c:{al:x[9],ly:N[x[7]]||'',mu:x[8].map(i=>N[i]).filter(Boolean),y}})});
  POETS=p.p.map(x=>({k:x[0],n:x[1],lang:x[2],yr:x[3],where:x[4],line:x[5],tr:x[6],words:x[7],wth:x[8],ids:x[9],tot:x[10],co:x[11],si:x[12],w:N[x[13]]}));
  MORE=p.more.map((x,i)=>({k:'n/'+i,n:x[0],yr:'',where:'',line:'',tr:[],words:[],wth:[],ids:[],tot:x[3],co:x[5],si:x[6],w:N[x[4]]}));
  for(const x of [...MORE,...POETS]){PK.set(akey(x.w),x);PK.set(akey(x.n),x)}
  PEOPLE=dy.map(x=>{const q=x[1]?null:PK.get(akey(p.p.find(z=>z[0]===x[0])[1]));return {k:x[0],n:x[1]||q.n,b:x[2],by:x[3],d:x[4],dy:x[5],keys:[x[1]||q.n,...(q?[q.w]:[]),...x[6]].map(akey),line:x[7]}});
  NAMES=nm;SHELF=sh2;WCL=cl;cl.forEach((c,i)=>c[6].forEach(id=>WOF.has(id)||WOF.set(id,i)));
  VOX=vo.v;vo.v.forEach((x,i)=>x[3].forEach(([id])=>VOF.has(id)||VOF.set(id,i)));vo.g.forEach(g=>GUIDE.set(g[0],g));
  FEELS=await load('feel').catch(()=>({}));await readGuide();CHK=new Set(await load('check').catch(()=>[]));try{/* poets who were sung, from India and everywhere */for(const r of await load('poetry')){const o=reg({id:r[0],t:r[1],a:r[2],f:r[3],y:r[4],m:r[5],gi:GID.get(r[6]),th:[],g:13,v:r[7],sp:r[8],fp:r[9]});if(!cr(o).ly)o.c={...NONE,...(o.c||{}),ly:r[10],y:r[4]}}POETSUNG=await load('poetsung');for(const [n,yr,g,line] of await load('poetlines'))PINFO.set(akey(n),{n,yr,g,line})}catch{}
  countFeel();if(COVERS){HIST0=await load('hist').catch(()=>null);HEARD=await load('heard').catch(()=>({}));FIX=await load('fix').catch(()=>({}));SHEET0=await load('sheetAt').catch(()=>'')}ready.all=true;rebuild();buildMine();learnCovers();readAuto().catch(()=>{});readSheet(1).then(()=>pushSheet()).catch(()=>{});if(tab==='shuffle')show();
}
async function start(){
  /* the copy with its own address starts with the songs added so far */
  if(COVERS&&!get('jukebox.saved',null))try{Object.assign(srv,await load('mine'));put('jukebox.saved',srv)}catch{}
  /* songs that came with newer files join a list already saved here, once, and never twice */
  if(COVERS&&window.PACKED)try{
    const got=get('jukebox.packs',[]),m=await load('mine'),P=srv.picks??={};
    for(const [d,x] of Object.entries(m.picks||{})){if(got.includes(d))continue;got.push(d);if(P[d]||!/-spotify/.test(d))continue;
      const k=p=>akey(String(p.t||''))+'|'+akey(lead({a:String(p.a||'')})),have=new Set(Object.values(P).flatMap(y=>Object.values(y.items||{})).filter(Boolean).map(k));P[d]={items:Object.fromEntries(Object.entries(x.items).filter(([,p])=>!have.has(k(p))))}}
    put('jukebox.packs',got);put('jukebox.saved',srv);
  }catch{}
  spBack().catch(()=>{});SROW=COVERS?get('jukebox.sheetrows',{}):{};TOSEND=new Set(get('jukebox.tosend',[]));if(COVERS&&!get('jukebox.fixed2',0))try{for(const i of await load('resend'))TOSEND.add(i);put('jukebox.tosend',[...TOSEND]);put('jukebox.fixed2',1)}catch{}rebuild();BASE=window.NB||6520;show();window.speechSynthesis?.getVoices?.();
  try{
    for(const [id,name,line,steps] of await load('paths')){const p={id,name,line,steps:[]};PATHS.push(p);
      steps.forEach((x,n)=>{const e=x[14]||[],s={id:x[0],t:x[4],a:x[5],f:x[6],y:x[7],m:x[8],g:x[9],v:x[10],sp:x[11],fp:x[12],th:x[13]};if(e.length)s.c={al:e[0],ly:e[1],mu:e[2],y:e[3]};if(e[4]>=0)VOF.set(s.id,e[4]);if(e[5])GUIDE.set(s.id,e[5]);if(e[6]>=0)WOF.set(s.id,e[6]);by.set(s.id,s);const q={id:s.id,why:x[1],fact:x[2],h:x[3],p,n};p.steps.push(q);STEP.set(s.id,q)})}
  }catch{$('v-listen').replaceChildren(E('p',{style:'color:#fff;padding:40px 18px',text:'The songs did not load. Check your connection and open the page again.'}));return}
  ready.paths=true;
  try{
    const [f,l,o,x]=await Promise.all(['folders','library','older','facts'].map(load));
    f.forEach((x,i)=>{fold.push(x);nodeOf.set(x[1]+'|'+x[0],i);if(!kids.has(x[1]))kids.set(x[1],[]);kids.get(x[1]).push(i)});
    FACT=x;LIB=l.map(x=>({id:x[0],t:x[1],a:x[2],f:x[3],fo:x[4],m:x[5],th:x[6],g:x[7],v:x[8],sp:x[9],lib:1}));
    /* well-known songs from English, the South, Bengal and Punjab, kept apart from the ones he collected */
    if(window.PACKED)try{const S=await load('starter'),fo=S.p.map(nodeFor);for(const r of S.s){if(by.has(r[0])&&!STEP.has(r[0]))continue;LIB.push({id:r[0],t:r[1],a:r[2],f:r[3],y:r[4],fo:fo[r[5]],m:r[6],th:[],g:13,v:r[7],sp:r[8],n9:r[9],gi:r[10],lib:1,x:1});ST.add(r[0])}}catch{}
    BASE=LIB.length;LIB.forEach(s=>{by.set(s.id,s);LG.set(s.id,-1)});
    OLD=o.map(x=>({id:x[0],t:x[1],a:x[2],f:x[3],y:x[4],m:x[5],th:x[6],g:x[7],v:x[8],sp:x[9],fo:x[10]}));OLD.forEach(s=>by.has(s.id)||by.set(s.id,s));
    ready.lib=true;buildMine();learnCovers();roll();if(tab==='library')show();
  }catch{ready.fail=true;if(tab==='library')$('v-library').replaceChildren(E('p',{cls:'note w',text:'Your library did not load. Check your connection and open the page again.'}));show();return connect()}
  connect();
  try{await widen()}catch{ready.fail=true}
  show();
}
start();
}
