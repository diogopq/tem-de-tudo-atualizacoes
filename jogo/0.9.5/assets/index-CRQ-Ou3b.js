var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=!0;try{localStorage.setItem(`mercadinho-teste`,`1`),localStorage.removeItem(`mercadinho-teste`)}catch{n=!1}var r=n,i=e=>{try{return localStorage.getItem(e)}catch{return null}},a=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},o=e=>{try{localStorage.removeItem(e)}catch{}},s=(e,t)=>{try{if(t)sessionStorage.setItem(e,t);else{let t=sessionStorage.getItem(e);return sessionStorage.removeItem(e),t}}catch{}return null},c=`mercadinho-tamanho`,l={},u=()=>innerWidth<=640||innerHeight<=460;try{let e=JSON.parse(i(c)??`{}`);for(let t of[`ui`,`loja`])Number.isFinite(e?.[t])&&(l[t]=Math.min(120,Math.max(60,Math.round(e[t]/10)*10)))}catch{}function d(e){if(e===`loja`)return[70,120];let t=innerWidth,n=innerHeight,r=u();return[r?80:60,r?100:Math.max(100,Math.min(120,Math.floor(Math.min(t/900,n/600)*10)*10))]}var f=e=>{let[t,n]=d(e);return Math.min(n,Math.max(t,l[e]??(u()?90:100)))},p=(e,t)=>{let n=f(e)+t,[r,i]=d(e);return n>=r&&n<=i};function m(e,t){p(e,t)&&(l[e]=f(e)+t,a(c,JSON.stringify(l)),_())}var h=()=>f(`ui`)/100,g=()=>100/f(`loja`);function _(){document.documentElement.style.setProperty(`--z`,String(h()))}var v=[`HOTEL`,`RESTAURANTE`,`PADARIA`,`MERCADINHO`,`BARZINHO`],y=[`#8fbfe0`,`#f0a07c`,`#f5c96b`,`#8ecfa8`,`#b79bd6`];function b(e){let t=t=>t===4?e>=5:3-t<e,n=e>=5,r=e=>{let n=e===4?250:34+e*52,r=t(e),i=r?y[e]:`#cdbfae`,a=e===4?34:52;return`<rect x="96" y="${n}" width="208" height="${a}" fill="${i}"/>${e===3?``:[112,181,250].map((t,i)=>`<rect x="${t}" y="${n+13}" width="38" height="${a-21}" rx="8" fill="${r?`#ffe9a8`:`#7d7168`}" stroke="${r?`#fffcf5`:`#a99a8a`}" stroke-width="4"/>${!r&&(e+i)%2?`<path d="M${t-4} ${n+17}l46 ${a-30}M${t-4} ${n+a-15}l46 -${a-32}" stroke="#b98a5c" stroke-width="7"/>`:r?``:`<path d="M${t+10} ${n+15}l8 9-5 6 9 7" stroke="#cfc6ba" stroke-width="2" fill="none"/>`}`).join(``)}
      ${e===3?`<rect x="180" y="${n+14}" width="40" height="38" rx="16" fill="${r?`#2f8a5c`:`#7d7168`}"/><rect x="110" y="${n+20}" width="56" height="24" rx="8" fill="${r?`#ffe9a8`:`#7d7168`}"/><rect x="234" y="${n+20}" width="56" height="24" rx="8" fill="${r?`#ffe9a8`:`#7d7168`}"/>${r?Array.from({length:13},(e,t)=>`<path d="M${96+t*16} ${n-2}h16v13a8 8 0 0 1-16 0z" fill="${t%2?`#fff6e2`:`#e2574a`}"/>`).join(``):``}`:``}
      ${r&&e!==3?`<rect x="${200-v[e].length*4.6-8}" y="${n-6}" width="${v[e].length*9.2+16}" height="17" rx="8.5" fill="#fffcf5"/><text x="200" y="${n+7}" text-anchor="middle" font-size="12" font-weight="800" fill="#d94f3d">${v[e]}</text>`:``}`},i=[`M110 60l14 16-7 12 15 14`,`M296 96l-12 18 8 12-14 20`,`M232 38l-8 18 12 12`].map(e=>`<path d="${e}" stroke="#8d7d6e" stroke-width="3" fill="none"/>`).join(``),a=[[100,128],[272,48],[150,100]].map(([e,t])=>`<g fill="#c9775a"><rect x="${e}" y="${t}" width="13" height="6" rx="2"/><rect x="${e+15}" y="${t}" width="11" height="6" rx="2"/><rect x="${e+6}" y="${t+8}" width="14" height="6" rx="2"/></g>`).join(``),o=`<path d="M92 34Q200 62 308 34" stroke="#5b4640" stroke-width="2" fill="none"/>${Array.from({length:9},(e,t)=>{let n=(t+.5)/9;return`<circle cx="${92+216*n}" cy="${34+56*n*(1-n)+4}" r="5" fill="${y[t%5]}"/>`}).join(``)}`;return`<svg viewBox="0 0 400 300" role="img" aria-label="${n?`O prédio inteiro reformado, com um negócio em cada andar`:e?`O prédio velho, com o mercadinho aceso`:`Um prédio velho, com janelas pregadas e reboco caindo`}">
    <rect width="400" height="300" rx="26" fill="${n?`#a9def2`:e?`#f6d9a8`:`#c9d3d6`}"/><circle cx="342" cy="52" r="${n?26:20}" fill="${n?`#ffd766`:`#fff3cf`}"/>
    <rect x="14" y="150" width="70" height="92" rx="8" fill="#e9b7a0"/><rect x="316" y="130" width="70" height="112" rx="8" fill="#b9cfae"/>
    <rect y="242" width="400" height="8" fill="#d8c9b4"/><path d="M0 250h400v24a26 26 0 0 1-26 26H26a26 26 0 0 1-26-26z" fill="#a98467"/>
    <g ${e?``:`transform="rotate(-1.6 200 242)"`}><rect x="86" y="24" width="228" height="13" rx="6" fill="${n?`#e2574a`:`#a08c7a`}"/>${[0,1,2,3,4].map(r).join(``)}${n?o:`<path d="M100 34q-6-14-14-16M106 34q0-14 6-20M286 34q4-16 14-18" stroke="#7fa35c" stroke-width="5" fill="none" stroke-linecap="round"/>`+i+a}</g>
    <g transform="translate(60 222)"><ellipse cx="0" cy="8" rx="15" ry="9" fill="#d98f45"/><circle cx="14" cy="-2" r="9" fill="#d98f45"/><path d="M9-9l-3 10 6-2zM-14 4q-9-4-8-13" fill="#a8662c" stroke="#d98f45" stroke-width="4"/><circle cx="17" cy="-3" r="1.8" fill="#3a2a22"/><circle cx="22.5" cy="0" r="2.4" fill="#3a2a22"/><path d="M-8 14v7M8 14v7" stroke="#d98f45" stroke-width="5"/></g></svg>`}var x=[{art:`<svg viewBox="0 0 400 300" role="img" aria-label="Uma carta com uma chave antiga"><rect width="400" height="300" rx="26" fill="#f6d9a8"/><g transform="rotate(-4 200 150)"><rect x="92" y="34" width="216" height="180" rx="10" fill="#fffcf5"/><g stroke="#d9c8ae" stroke-width="7" stroke-linecap="round"><path d="M118 70h120M118 94h164M118 118h150"/></g><text x="120" y="156" font-size="24" font-weight="800" fill="#d94f3d">Vó Filó</text><rect x="70" y="128" width="260" height="140" rx="14" fill="#f1b48a"/><path d="M70 142l130 74 130-74" fill="none" stroke="#d58f63" stroke-width="7"/><path d="M200 246c-34-22-30-46-14-46 9 0 14 9 14 9s5-9 14-9c16 0 20 24-14 46z" fill="#d94f3d"/></g><g transform="translate(300 214) rotate(28)" fill="none" stroke="#c08a2b" stroke-width="11" stroke-linecap="round"><circle cx="0" cy="0" r="21"/><path d="M21 0h62M66 0v17M83 0v14"/></g></svg>`,text:`Chegou uma carta da vó Filó: “Deixo para você a chave do que eu tenho de mais precioso.”`},{art:b(0),text:`Era um prédio! Quatro andares, um porão… e tudo caindo aos pedaços.`},{art:b(1),text:`Só o mercadinho do 1º andar ainda abre as portas. O caramelo, que mora lá, também ficou de herança.`},{art:b(5),text:`“Comece por baixo, um freguês de cada vez. Um dia, nesse prédio vai ter de tudo.”`}],S=e=>Object.values(e.bakery.ready).some(e=>e>0),C=e=>e.bakery.ovens.some(e=>e),w={mercado:[{text:`Que bom que você veio! Chegou mercadoria: toque nas caixas para abrir.`,done:e=>!e.s.boxes.length||e.open},{text:`Prateleira vazia não vende. Toque numa que esteja com falta: um toque só e ela enche toda.`,done:e=>e.low<=1||e.open},{text:`Ficou uma beleza. Agora é só abrir a loja!`,mark:`day`,done:e=>e.open},{text:`O pessoal escolhe e vai para a fila. Quando chegar alguém, toque no Caixa.`,mark:`till`,done:e=>e.till||e.served>0||e.s.day>1},{text:`Toque nos produtos da esteira. No dinheiro, dê o troco. Pesado antes e frágil por último rende gorjeta.`,when:e=>e.till,done:e=>e.served>0||e.s.day>1},{text:`Primeira venda! Aqui ninguém tem pressa: atenda, volte para a loja e reponha o que acabar.`,done:e=>e.served>=3||!e.open},{text:`O que vendeu precisa voltar para a prateleira. Peça mais caixas no Atacado.`,mark:`atacado`,when:e=>e.s.day>1&&!e.open,done:e=>e.sheet===`atacado`||e.s.boxes.length>0},{text:`Os vizinhos deixam pedidos e missões no mural. Vale a pena olhar todo dia.`,mark:`mural`,when:e=>e.s.day>1,done:e=>e.sheet===`mural`},{text:`Em Melhorias você libera produtos e móveis. Toque na estrela para ver o que cada nível traz.`,mark:`trilha`,when:e=>e.s.day>1,done:e=>e.sheet===`melhorias`||e.sheet===`trilha`},{text:`No nível 3 dá para reabrir o 2º andar. Era lá que eu fazia o melhor pão do bairro!`,mark:`andares`,when:e=>e.s.day>1,done:e=>e.sheet===`andares`||e.s.bakery.owned}],padaria:[{text:`O 2º andar voltou! Toque na masseira e escolha uma massa.`,mark:`massa`,done:e=>e.s.bakery.dough.some(e=>e)||C(e.s)||S(e.s)},{text:`A massa cresce sozinha na estante. Quando crescer, toque nela para enfornar.`,done:e=>C(e.s)||S(e.s)},{text:`Assou? Toque no forno e o pão vai para o balcão. Aí já dá para abrir a loja.`,done:e=>e.open},{text:`Quem senta faz o pedido sozinho. Toque na mesa e monte a bandeja.`,mark:`cafe`,when:e=>e.open,done:e=>e.trays>0},{text:`Saiu fornada? Toque o sino, que o cheiro chama a rua inteira.`,mark:`ring`,when:e=>e.open,done:e=>e.bells>0}]},T=globalThis.casca,E=`https://docs.google.com/forms/d/e/1FAIpQLScJVWHhuFtGBDCpXWgPT5wVSiYxFIPkB8qJ8IFLOoMTdk8ojg/formResponse`,D={tipo:`entry.456392207`,mensagem:`entry.1657242077`,contato:`entry.1151599709`,dados:`entry.171239112`},O=`mercadinho-opinioes`,k=[`Ideia`,`Problema`,`Elogio`],A=e=>new URLSearchParams(Object.entries(D).map(([t,n])=>[n,e[t].trim()]).filter(([,e])=>e)),j=e=>fetch(E,{method:`POST`,mode:`no-cors`,body:A(e)}),ee=()=>{try{let e=JSON.parse(i(O)??`[]`);return Array.isArray(e)?e:[]}catch{return[]}};async function M(e){try{return await j(e),!0}catch{return a(O,JSON.stringify([...ee(),e].slice(-10))),!1}}var te=1e3,ne=1001,re=1002,ie=1003,ae=1004,oe=1005,se=1006,ce=1007,le=1008,ue=1009,de=1010,fe=1011,pe=1012,me=1013,he=1014,ge=1015,_e=1016,ve=1017,ye=1018,be=1020,xe=35902,Se=35899,Ce=1021,we=1022,Te=1023,Ee=1026,et=1027,tt=1028,nt=1029,rt=1030,it=1031,at=1033,ot=33776,st=33777,ct=33778,lt=33779,N=35840,ut=35841,dt=35842,ft=35843,P=36196,pt=37492,F=37496,mt=37488,ht=37489,gt=37490,_t=37491,vt=37808,yt=37809,bt=37810,xt=37811,St=37812,Ct=37813,wt=37814,Tt=37815,Et=37816,en=37817,tn=37818,nn=37819,rn=37820,an=37821,on=36492,sn=36494,cn=36495,ln=36283,un=36284,dn=36285,fn=36286,pn=2300,mn=2301,hn=2302,gn=2303,_n=2400,vn=2401,yn=2402,bn=3200,xn=`srgb`,Sn=`srgb-linear`,Cn=`linear`,wn=`srgb`,Tn=7680,En=35044,er=2e3;function tr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ir(){let e=rr(`canvas`);return e.style.display=`block`,e}var ar={};function or(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function sr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=sr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=sr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cr(...e){let t=e.join(` `);t in ar||(ar[t]=!0,I(...e))}function lr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ur={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pr=1234567,mr=Math.PI/180,hr=180/Math.PI;function gr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fr[e&255]+fr[e>>8&255]+fr[e>>16&255]+fr[e>>24&255]+`-`+fr[t&255]+fr[t>>8&255]+`-`+fr[t>>16&15|64]+fr[t>>24&255]+`-`+fr[n&63|128]+fr[n>>8&255]+`-`+fr[n>>16&255]+fr[n>>24&255]+fr[r&255]+fr[r>>8&255]+fr[r>>16&255]+fr[r>>24&255]).toLowerCase()}function _r(e,t,n){return Math.max(t,Math.min(n,e))}function vr(e,t){return(e%t+t)%t}function yr(e,t,n){return(1-n)*e+n*t}function br(e){return 2**Math.floor(Math.log2(e))}function xr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Sr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Cr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var wr={DEG2RAD:mr,RAD2DEG:hr,generateUUID:gr,clamp:_r,euclideanModulo:vr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:yr,damp:function(e,t,n,r){return yr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(vr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pr=e);let t=pr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*mr},radToDeg:function(e){return e*hr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:br,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Cr,denormalize:Sr},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_r(this.x,e.x,t.x),this.y=_r(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_r(this.x,e,t),this.y=_r(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_r(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_r(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_r(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ei.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ei.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_r(this.x,e.x,t.x),this.y=_r(this.y,e.y,t.y),this.z=_r(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_r(this.x,e,t),this.y=_r(this.y,e,t),this.z=_r(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_r(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Er.copy(this).projectOnVector(e),this.sub(Er)}reflect(e){return this.sub(Er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_r(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Er=new z,ei=new Tr,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ti.makeScale(e,t)),this}rotate(e){return cr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ti.makeRotation(-e)),this}translate(e,t){return cr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ti.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ti=new B,ni=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ri=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ii=function(){let e={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ai(e.r),e.g=ai(e.g),e.b=ai(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=oi(e.r),e.g=oi(e.g),e.b=oi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Cn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Sn]:{primaries:t,whitePoint:r,transfer:Cn,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:r,transfer:wn,toXYZ:ni,fromXYZ:ri,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),e}();function ai(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function oi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var si,ci=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{si===void 0&&(si=rr(`canvas`)),si.width=e.width,si.height=e.height;let t=si.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ai(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ai(t[e]/255)*255):t[e]=ai(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},li=0,ui=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(di(r[t].image)):e.push(di(r[t]))}else e=di(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function di(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ci.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var fi=0,pi=new z,mi=class e extends dr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ne,i=ne,a=se,o=le,s=Te,c=ue,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=gr(),this.name=``,this.source=new ui(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pi).x}get height(){return this.source.getSize(pi).y}get depth(){return this.source.getSize(pi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case te:e.x-=Math.floor(e.x);break;case ne:e.x=e.x<0?0:1;break;case re:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case te:e.y-=Math.floor(e.y);break;case ne:e.y=e.y<0?0:1;break;case re:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null,mi.DEFAULT_MAPPING=300,mi.DEFAULT_ANISOTROPY=1;var hi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_r(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_r(this.x,e.x,t.x),this.y=_r(this.y,e.y,t.y),this.z=_r(this.z,e.z,t.z),this.w=_r(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_r(this.x,e,t),this.y=_r(this.y,e,t),this.z=_r(this.z,e,t),this.w=_r(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_r(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gi=class extends dr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new hi(0,0,e,t),this.scissorTest=!1,this.viewport=new hi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new mi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:se,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ui(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},_i=class extends gi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vi=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yi=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},bi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xi.setFromMatrixColumn(e,0).length(),i=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ci,e,wi)}lookAt(e,t,n){let r=this.elements;return ea.subVectors(e,t),ea.lengthSq()===0&&(ea.z=1),ea.normalize(),Ti.crossVectors(n,ea),Ti.lengthSq()===0&&(Math.abs(n.z)===1?ea.x+=1e-4:ea.z+=1e-4,ea.normalize(),Ti.crossVectors(n,ea)),Ti.normalize(),Ei.crossVectors(ea,Ti),r[0]=Ti.x,r[4]=Ei.x,r[8]=ea.x,r[1]=Ti.y,r[5]=Ei.y,r[9]=ea.y,r[2]=Ti.z,r[6]=Ei.z,r[10]=ea.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xi.set(r[0],r[1],r[2]).length(),o=xi.set(r[4],r[5],r[6]).length(),s=xi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Si.copy(this);let c=1/a,l=1/o,u=1/s;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=l,Si.elements[5]*=l,Si.elements[6]*=l,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=er,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=er,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xi=new z,Si=new bi,Ci=new z(0,0,0),wi=new z(1,1,1),Ti=new z,Ei=new z,ea=new z,ta=new bi,na=new Tr,ra=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_r(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_r(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_r(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_r(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_r(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_r(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ta.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ta,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return na.setFromEuler(this),this.setFromQuaternion(na,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ra.DEFAULT_ORDER=`XYZ`;var ia=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},aa=0,oa=new z,sa=new Tr,ca=new bi,la=new z,ua=new z,da=new z,fa=new Tr,pa=new z(1,0,0),ma=new z(0,1,0),ha=new z(0,0,1),ga={type:`added`},_a={type:`removed`},va={type:`childadded`,child:null},ya={type:`childremoved`,child:null},ba=!0,xa=!0,Sa=class e extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aa++}),this.uuid=gr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new ra,r=new Tr,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bi},normalMatrix:{value:new B}}),this.matrix=new bi,this.matrixWorld=new bi,this.matrixAutoUpdate=ba,this.matrixWorldAutoUpdate=xa,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(pa,e)}rotateY(e){return this.rotateOnAxis(ma,e)}rotateZ(e){return this.rotateOnAxis(ha,e)}translateOnAxis(e,t){return oa.copy(e).applyQuaternion(this.quaternion),this.position.add(oa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pa,e)}translateY(e){return this.translateOnAxis(ma,e)}translateZ(e){return this.translateOnAxis(ha,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ca.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ca.lookAt(ua,la,this.up):ca.lookAt(la,ua,this.up),this.quaternion.setFromRotationMatrix(ca),r&&(ca.extractRotation(r.matrixWorld),sa.setFromRotationMatrix(ca),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ga),va.child=e,this.dispatchEvent(va),va.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_a),ya.child=e,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ga),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,da),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,fa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ba}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ba=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),xa=e}};Sa.DEFAULT_UP=new z(0,1,0);var Ca=class extends Sa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},wa={type:`move`},Ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ca,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ca,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ca,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ca;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ea={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},eo={h:0,s:0,l:0},to={h:0,s:0,l:0};function no(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ii.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ii.workingColorSpace){return this.r=e,this.g=t,this.b=n,ii.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ii.workingColorSpace){if(e=vr(e,1),t=_r(t,0,1),n=_r(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=no(i,r,e+1/3),this.g=no(i,r,e),this.b=no(i,r,e-1/3)}return ii.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=Ea[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return ii.workingToColorSpace(ro.copy(this),e),Math.round(_r(ro.r*255,0,255))*65536+Math.round(_r(ro.g*255,0,255))*256+Math.round(_r(ro.b*255,0,255))}getHexString(e=xn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ii.workingColorSpace){ii.workingToColorSpace(ro.copy(this),t);let n=ro.r,r=ro.g,i=ro.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ii.workingColorSpace){return ii.workingToColorSpace(ro.copy(this),t),e.r=ro.r,e.g=ro.g,e.b=ro.b,e}getStyle(e=xn){ii.workingToColorSpace(ro.copy(this),e);let t=ro.r,n=ro.g,r=ro.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(eo),this.setHSL(eo.h+e,eo.s+t,eo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(eo),e.getHSL(to),eo.s===0&&(eo.h=to.h),to.s===0&&(to.h=eo.h);let n=yr(eo.h,to.h,t),r=yr(eo.s,to.s,t),i=yr(eo.l,to.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ro=new V;V.NAMES=Ea;var io=class extends Sa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ra,this.environmentIntensity=1,this.environmentRotation=new ra,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ao=new z,oo=new z,so=new z,co=new z,lo=new z,uo=new z,fo=new z,po=new z,mo=new z,ho=new z,go=new hi,_o=new hi,vo=new hi,yo=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ao.subVectors(e,t),r.cross(ao);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ao.subVectors(r,t),oo.subVectors(n,t),so.subVectors(e,t);let a=ao.dot(ao),o=ao.dot(oo),s=ao.dot(so),c=oo.dot(oo),l=oo.dot(so),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,co)!==null&&co.x>=0&&co.y>=0&&co.x+co.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,co)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,co.x),s.addScaledVector(a,co.y),s.addScaledVector(o,co.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return go.setScalar(0),_o.setScalar(0),vo.setScalar(0),go.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,n),vo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(go,i.x),a.addScaledVector(_o,i.y),a.addScaledVector(vo,i.z),a}static isFrontFacing(e,t,n,r){return ao.subVectors(n,t),oo.subVectors(e,t),ao.cross(oo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ao.subVectors(this.c,this.b),oo.subVectors(this.a,this.b),ao.cross(oo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;lo.subVectors(r,n),uo.subVectors(i,n),po.subVectors(e,n);let s=lo.dot(po),c=uo.dot(po);if(s<=0&&c<=0)return t.copy(n);mo.subVectors(e,r);let l=lo.dot(mo),u=uo.dot(mo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(lo,a);ho.subVectors(e,i);let f=lo.dot(ho),p=uo.dot(ho);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(uo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(lo,a).addScaledVector(uo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bo=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(So.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(So.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=So.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,So):So.fromBufferAttribute(r,t),So.applyMatrix4(e.matrixWorld),this.expandByPoint(So);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,So),So.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rs),is.subVectors(this.max,rs),wo.subVectors(e.a,rs),To.subVectors(e.b,rs),Eo.subVectors(e.c,rs),!cs(ss,wo,To,Eo,is)))return!1;es.subVectors(To,wo),ts.subVectors(Eo,To),ns.subVectors(wo,Eo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ns.z,ns.y,es.z,0,-es.x,ts.z,0,-ts.x,ns.z,0,-ns.x,-es.y,es.x,0,-ts.y,ts.x,0,-ns.y,ns.x,0];return cs(t,wo,To,Eo,is)?(as.crossVectors(es,ts),t=[as.x,as.y,as.z],cs(t,wo,To,Eo,is)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,So).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(So).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xo=[new z,new z,new z,new z,new z,new z,new z,new z],So=new z,Co=new bo,wo=new z,To=new z,Eo=new z,es=new z,ts=new z,ns=new z,rs=new z,is=new z,as=new z,os=new z,ss=[1,0,0,0,1,0,0,0,1];function cs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){os.fromArray(e,a);let o=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),s=t.dot(os),c=n.dot(os),l=r.dot(os);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ls=new z,us=new R,ds=0,fs=class extends dr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ds++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=En,this.updateRanges=[],this.gpuType=ge,this.version=0,this._normalizationScale=e===void 0?void 0:xr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix4(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyNormalMatrix(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.transformDirection(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cr(e,this.array):Math.round(e*t)}},ps=class extends fs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ms=class extends fs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hs=class extends fs{constructor(e,t,n){super(new Float32Array(e),t,n)}},gs=new bo,_s=new z,vs=new z,ys=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_s,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(vs)),this.expandByPoint(_s.copy(e.center).sub(vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bs=0,xs=new bi,Ss=new Sa,Cs=new z,ws=new bo,Ts=new bo,Es=new z,ec=new z,tc=new z,nc=class e extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bs++}),this.uuid=gr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tr(e)?ms:ps)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xs.makeRotationFromQuaternion(e),this.applyMatrix4(xs),this}rotateX(e){return xs.makeRotationX(e),this.applyMatrix4(xs),this}rotateY(e){return xs.makeRotationY(e),this.applyMatrix4(xs),this}rotateZ(e){return xs.makeRotationZ(e),this.applyMatrix4(xs),this}translate(e,t,n){return xs.makeTranslation(e,t,n),this.applyMatrix4(xs),this}scale(e,t,n){return xs.makeScale(e,t,n),this.applyMatrix4(xs),this}lookAt(e){return Ss.lookAt(e),Ss.updateMatrix(),this.applyMatrix4(Ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ws.setFromBufferAttribute(n),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,ws.min),tc.addVectors(this.boundingBox.max,ws.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(tc)):(this.boundingBox.expandByPoint(ws.min),this.boundingBox.expandByPoint(ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(ws.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ts.setFromBufferAttribute(n),this.morphTargetsRelative?(ec.addVectors(ws.min,Ts.min),tc.addVectors(ws.max,Ts.max),ws.expandByPoint(ec),ws.expandByPoint(tc)):(ws.expandByPoint(Ts.min),ws.expandByPoint(Ts.max))}ws.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Es.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Es));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Es.fromBufferAttribute(a,t),o&&(Cs.fromBufferAttribute(e,t),Es.add(Cs)),r=Math.max(r,n.distanceToSquared(Es))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Es.fromBufferAttribute(e,t),Es.normalize(),e.setXYZ(t,Es.x,Es.y,Es.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fs(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=En,this.updateRanges=[],this.version=0,this.uuid=gr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ic(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ac=new z,oc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:xr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix4(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyNormalMatrix(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.transformDirection(e),this.setXYZ(t,ac.x,ac.y,ac.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){or(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){or(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cr(e,this.data.array):Math.round(e*t)}},sc=new z,cc=new z,lc=new B,uc=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sc.subVectors(n,t).cross(cc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(sc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lc.getNormalMatrix(e),r=this.coplanarPoint(sc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dc=0,fc=class extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=gr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tn,this.stencilZFail=Tn,this.stencilZPass=Tn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new uc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pc=class extends fc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mc,hc=new z,gc=new z,_c=new z,vc=new R,yc=new R,bc=new bi,xc=new z,Sc=new z,Cc=new z,wc=new R,Tc=new R,Ec=new R,el=class extends Sa{constructor(e=new pc){if(super(),this.isSprite=!0,this.type=`Sprite`,mc===void 0){mc=new nc;let e=new rc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);mc.setIndex([0,1,2,0,2,3]),mc.setAttribute(`position`,new oc(e,3,0,!1)),mc.setAttribute(`uv`,new oc(e,2,3,!1))}this.geometry=mc,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),gc.setFromMatrixScale(this.matrixWorld),bc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_c.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gc.multiplyScalar(-_c.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;tl(xc.set(-.5,-.5,0),_c,a,gc,r,i),tl(Sc.set(.5,-.5,0),_c,a,gc,r,i),tl(Cc.set(.5,.5,0),_c,a,gc,r,i),wc.set(0,0),Tc.set(1,0),Ec.set(1,1);let o=e.ray.intersectTriangle(xc,Sc,Cc,!1,hc);if(o===null&&(tl(Sc.set(-.5,.5,0),_c,a,gc,r,i),Tc.set(0,1),(o=e.ray.intersectTriangle(xc,Cc,Sc,!1,hc))===null))return;let s=e.ray.origin.distanceTo(hc);s<e.near||s>e.far||t.push({distance:s,point:hc.clone(),uv:yo.getInterpolation(hc,xc,Sc,Cc,wc,Tc,Ec,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function tl(e,t,n,r,i,a){vc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?yc.copy(vc):(yc.x=a*vc.x-i*vc.y,yc.y=i*vc.x+a*vc.y),e.copy(t),e.x+=yc.x,e.y+=yc.y,e.applyMatrix4(bc)}var nl=new z,rl=new z,il=new z,al=new z,ol=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nl.copy(this.origin).addScaledVector(this.direction,t),nl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rl.copy(e).add(t).multiplyScalar(.5),il.copy(t).sub(e).normalize(),al.copy(this.origin).sub(rl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(il),o=al.dot(this.direction),s=-al.dot(il),c=al.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rl).addScaledVector(il,d),f}intersectSphere(e,t){if(e.radius<0)return null;nl.subVectors(e.center,this.origin);let n=nl.dot(this.direction),r=nl.dot(nl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sl=class extends fc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ra,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cl=new bi,ll=new ol,ul=new ys,dl=new z,fl=new z,pl=new z,ml=new z,hl=new z,gl=new z,_l=new z,vl=new R,yl=new R,bl=new R,xl=new hi,Sl=new hi,Cl=new z,wl=new z,H=class extends Sa{constructor(e=new nc,t=new sl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Sl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xl.fromBufferAttribute(a[e],t),o?Sl.addScaledVector(xl,r):Sl.addScaledVector(xl.sub(n),r))}n.add(Sl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ll.copy(e.ray).recast(e.near),ul.containsPoint(ll.origin)===!1&&(ll.intersectSphere(ul,dl)===null||ll.origin.distanceToSquared(dl)>(e.far-e.near)**2)||(cl.copy(i).invert(),ll.copy(e.ray).applyMatrix4(cl),(n.boundingBox===null||ll.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ll)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=El(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=El(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=El(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=El(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Tl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wl.copy(s),wl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wl);return c<n.near||c>n.far?null:{distance:c,point:wl.clone(),object:e}}function El(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fl),e.getVertexAttribute(`position`,c,pl),e.getVertexAttribute(`position`,l,ml);let u=Tl(e,t,n,r,fl,pl,ml,Cl);if(u){let t=new z;yo.getBarycoord(Cl,fl,pl,ml,t),i&&(e.getVertexAttribute(`uv`,s,vl),e.getVertexAttribute(`uv`,c,yl),e.getVertexAttribute(`uv`,l,bl),u.uv=new R().addScaledVector(vl,t.x).addScaledVector(yl,t.y).addScaledVector(bl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vl),e.getVertexAttribute(`uv1`,c,yl),e.getVertexAttribute(`uv1`,l,bl),u.uv1=new R().addScaledVector(vl,t.x).addScaledVector(yl,t.y).addScaledVector(bl,t.z)),o&&(e.getVertexAttribute(`normal`,s,hl),e.getVertexAttribute(`normal`,c,gl),e.getVertexAttribute(`normal`,l,_l),u.normal=new z().addScaledVector(hl,t.x).addScaledVector(gl,t.y).addScaledVector(_l,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};yo.getNormal(fl,pl,ml,n.normal),u.face=n,u.barycoord=t}return u}var eu=class extends mi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ie,l=ie,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tu=class extends fs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nu=new bi,ru=new bi,iu=[],au=new bo,ou=new bi,su=new H,cu=new ys,lu=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ou)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nu),au.copy(e.boundingBox).applyMatrix4(nu),this.boundingBox.union(au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nu),cu.copy(e.boundingSphere).applyMatrix4(nu),this.boundingSphere.union(cu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(su.geometry=this.geometry,su.material=this.material,su.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(n),e.ray.intersectsSphere(cu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nu),ru.multiplyMatrices(n,nu),su.matrixWorld=ru,su.raycast(e,iu);for(let e=0,n=iu.length;e<n;e++){let n=iu[e];n.instanceId=i,n.object=this,t.push(n)}iu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new eu(new Float32Array(r*this.count),r,this.count,tt,ge));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},uu=new ys,du=new R(.5,.5),fu=new z,pu=class{constructor(e=new uc,t=new uc,n=new uc,r=new uc,i=new uc,a=new uc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=er,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uu)}intersectsSprite(e){return uu.center.set(0,0,0),uu.radius=.7071067811865476+du.distanceTo(e.center),uu.applyMatrix4(e.matrixWorld),this.intersectsSphere(uu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fu.x=r.normal.x>0?e.max.x:e.min.x,fu.y=r.normal.y>0?e.max.y:e.min.y,fu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new bi,hu=class e{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pu),n[e].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gu=class extends mi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_u=class extends mi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vu=class extends mi{constructor(e,t,n=he,r,i,a,o=ie,s=ie,c,l=Ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ui(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yu=class extends vu{constructor(e,t=he,n=301,r,i,a=ie,o=ie,s,c=Ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bu=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xu=class e extends nc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hs(c,3)),this.setAttribute(`normal`,new hs(l,3)),this.setAttribute(`uv`,new hs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Su=class e extends nc{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new hs(o,3)),this.setAttribute(`normal`,new hs(s,3)),this.setAttribute(`uv`,new hs(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cu=class e extends nc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new hs(a,3)),this.setAttribute(`normal`,new hs(o,3)),this.setAttribute(`uv`,new hs(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wu=class e extends nc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new hs(u,3)),this.setAttribute(`normal`,new hs(d,3)),this.setAttribute(`uv`,new hs(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tu=class e extends wu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new bi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(_r(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(_r(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ed=class extends Eu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},td=class extends ed{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function nd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var rd=new z,id=new z,ad=new nd,od=new nd,sd=new nd,cd=class extends Eu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(id.subVectors(r[0],r[1]).add(r[0]),c=id);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(rd.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=rd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ad.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),od.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),sd.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ad.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),od.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),sd.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ad.calc(s),od.calc(s),sd.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ld(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ud(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function dd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var fd=class extends Eu{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dd(e,r.x,i.x,a.x,o.x),dd(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pd=class extends Eu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dd(e,r.x,i.x,a.x,o.x),dd(e,r.y,i.y,a.y,o.y),dd(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},md=class extends Eu{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hd=class extends Eu{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gd=class extends Eu{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ud(e,r.x,i.x,a.x),ud(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_d=class extends Eu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ud(e,r.x,i.x,a.x),ud(e,r.y,i.y,a.y),ud(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vd=class extends Eu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ld(o,s.x,c.x,l.x,u.x),ld(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},yd=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:cd,CubicBezierCurve:fd,CubicBezierCurve3:pd,EllipseCurve:ed,LineCurve:md,LineCurve3:hd,QuadraticBezierCurve:gd,QuadraticBezierCurve3:_d,SplineCurve:vd}),bd=class extends Eu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xd=class extends bd{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new md(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gd(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fd(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ed(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sd=class extends xd{constructor(e){super(e),this.uuid=gr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xd().fromJSON(n))}return this}};function Cd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=af(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ed(a,o,n,s,c,l,0),o}function wd(e,t,n,r,i){let a;if(i===np(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ef(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ef(i/r|0,e[i],e[i+1],a);return a&&vf(a,a.next)&&(ep(a),a=a.next),a}function Td(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vf(n,n.next)||_f(n.prev,n,n.next)===0)){if(ep(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ed(e,t,n,r,i,a,o){if(!e)return;!o&&a&&uf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?tf(e,r,i,a):ef(e))t.push(c.i,e.i,l.i),ep(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nf(Td(e),t),Ed(e,t,n,r,i,a,2)):o===2&&rf(e,t,n,r,i,a):Ed(Td(e),t,n,r,i,a,1);break}}}function ef(e){let t=e.prev,n=e,r=e.next;if(_f(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&hf(i,s,a,c,o,l,m.x,m.y)&&_f(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tf(e,t,n,r){let i=e.prev,a=e,o=e.next;if(_f(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ff(p,m,t,n,r),v=ff(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hf(s,u,c,d,l,f,y.x,y.y)&&_f(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hf(s,u,c,d,l,f,b.x,b.y)&&_f(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hf(s,u,c,d,l,f,y.x,y.y)&&_f(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hf(s,u,c,d,l,f,b.x,b.y)&&_f(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function nf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vf(r,i)&&yf(r,n,n.next,i)&&Cf(r,i)&&Cf(i,r)&&(t.push(r.i,n.i,i.i),ep(n),ep(n.next),n=e=i),n=n.next}while(n!==e);return Td(n)}function rf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gf(o,e)){let s=Tf(o,e);o=Td(o,o.next),s=Td(s,s.next),Ed(o,t,n,r,i,a,0),Ed(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function af(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(pf(o))}i.sort(of);for(let e=0;e<i.length;e++)n=sf(i[e],n);return n}function of(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function sf(e,t){let n=cf(e,t);if(!n)return t;let r=Tf(n,e);return Td(r,r.next),Td(n,n.next)}function cf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vf(e,n))return n;do{if(vf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Cf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&lf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function lf(e,t){return _f(e.prev,e,t.prev)<0&&_f(t.next,e,e.next)<0}function uf(e,t,n,r){let i=e;do i.z===0&&(i.z=ff(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,df(i)}function df(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ff(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function pf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&mf(e,t,n,r,i,a,o,s)}function gf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Sf(e,t)&&(Cf(e,t)&&Cf(t,e)&&wf(e,t)&&(_f(e.prev,e,t.prev)||_f(e,t.prev,t))||vf(e,t)&&_f(e.prev,e,e.next)>0&&_f(t.prev,t,t.next)>0)}function _f(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vf(e,t){return e.x===t.x&&e.y===t.y}function yf(e,t,n,r){let i=xf(_f(e,t,n)),a=xf(_f(e,t,r)),o=xf(_f(n,r,e)),s=xf(_f(n,r,t));return!!(i!==a&&o!==s||i===0&&bf(e,n,t)||a===0&&bf(e,r,t)||o===0&&bf(n,e,r)||s===0&&bf(n,t,r))}function bf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xf(e){return e>0?1:e<0?-1:0}function Sf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Cf(e,t){return _f(e.prev,e,e.next)<0?_f(e,t,e.next)>=0&&_f(e,e.prev,t)>=0:_f(e,t,e.prev)<0||_f(e,e.next,t)<0}function wf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Tf(e,t){let n=tp(e.i,e.x,e.y),r=tp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ef(e,t,n,r){let i=tp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ep(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var rp=class{static triangulate(e,t,n=2){return Cd(e,t,n)}},ip=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ap(e),op(n,e);let a=e.length;t.forEach(ap);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,op(n,t[e]);let o=rp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ap(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function op(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sp=class e extends nc{constructor(e=new Sd([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new hs(r,3)),this.setAttribute(`uv`,new hs(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;ip.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];ip.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=ip.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=ip.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return lp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yd[i.type]().fromJSON(i)),new e(r,t.options)}},cp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function lp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var up=class e extends nc{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=_r(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new hs(a,3)),this.setAttribute(`uv`,new hs(o,2)),this.setAttribute(`normal`,new hs(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},dp=class e extends nc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hs(p,3)),this.setAttribute(`normal`,new hs(m,3)),this.setAttribute(`uv`,new hs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fp=class e extends nc{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new hs(s,3)),this.setAttribute(`normal`,new hs(c,3)),this.setAttribute(`uv`,new hs(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pp=class e extends nc{constructor(e=new Sd([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new hs(r,3)),this.setAttribute(`normal`,new hs(i,3)),this.setAttribute(`uv`,new hs(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ip.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ip.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ip.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return mp(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function mp(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var hp=class e extends nc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hs(p,3)),this.setAttribute(`normal`,new hs(m,3)),this.setAttribute(`uv`,new hs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gp=class e extends nc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new hs(c,3)),this.setAttribute(`normal`,new hs(l,3)),this.setAttribute(`uv`,new hs(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _p(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yp(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vp(e){let t={};for(let n=0;n<e.length;n++){let r=_p(e[n]);for(let e in r)t[e]=r[e]}return t}function yp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function xp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ii.workingColorSpace}var Sp={clone:_p,merge:vp},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tp=class extends fc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_p(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new hi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new bi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ep=class extends Tp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},em=class extends fc{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new V(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tm=class extends fc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ra,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nm=class extends fc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=bn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rm=class extends fc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function im(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function am(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var om=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sm=class extends om{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_n,endingEnd:_n}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vn:i=e,o=2*t-n;break;case yn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case vn:a=e,s=2*n-t;break;case yn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},um=class extends om{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pm(n,t,g,y,r);i[p]=dm(x,o,_,b,m)}return i}};function dm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=im(t,this.TimeBufferType),this.values=im(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:im(e.times,Array),values:im(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),am(e.settings)&&(n.settings={inTangents:im(e.settings.inTangents,Array),outTangents:im(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new um(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pn:t=this.InterpolantFactoryMethodDiscrete;break;case mn:t=this.InterpolantFactoryMethodLinear;break;case hn:t=this.InterpolantFactoryMethodSmooth;break;case gn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pn;case this.InterpolantFactoryMethodLinear:return mn;case this.InterpolantFactoryMethodSmooth:return hn;case this.InterpolantFactoryMethodBezier:return gn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;am(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;am(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===hn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,am(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function gm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mm.prototype.ValueTypeName=``,mm.prototype.TimeBufferType=Float32Array,mm.prototype.ValueBufferType=Float32Array,mm.prototype.DefaultInterpolation=mn;var _m=class extends mm{constructor(e,t,n){super(e,t,n)}};_m.prototype.ValueTypeName=`bool`,_m.prototype.ValueBufferType=Array,_m.prototype.DefaultInterpolation=pn,_m.prototype.InterpolantFactoryMethodLinear=void 0,_m.prototype.InterpolantFactoryMethodSmooth=void 0;var vm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}};vm.prototype.ValueTypeName=`color`;var ym=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}};ym.prototype.ValueTypeName=`number`;var bm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tr.slerpFlat(i,0,a,c-o,a,c,s);return i}},xm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bm(this.times,this.values,this.getValueSize(),e)}};xm.prototype.ValueTypeName=`quaternion`,xm.prototype.InterpolantFactoryMethodSmooth=void 0;var Sm=class extends mm{constructor(e,t,n){super(e,t,n)}};Sm.prototype.ValueTypeName=`string`,Sm.prototype.ValueBufferType=Array,Sm.prototype.DefaultInterpolation=pn,Sm.prototype.InterpolantFactoryMethodLinear=void 0,Sm.prototype.InterpolantFactoryMethodSmooth=void 0;var Cm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}};Cm.prototype.ValueTypeName=`vector`;var wm=class extends Sa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tm=class extends wm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Sa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Em=new bi,eh=new z,th=new z,nh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=ue,this.map=null,this.mapPass=null,this.matrix=new bi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pu,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new hi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Em,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=new z,ih=new Tr,ah=new z,oh=class extends Sa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new bi,this.projectionMatrix=new bi,this.projectionMatrixInverse=new bi,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rh,ih,ah),ah.x===1&&ah.y===1&&ah.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,ih,ah.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rh,ih,ah),ah.x===1&&ah.y===1&&ah.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,ih,ah.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sh=new z,ch=new R,lh=new R,uh=class extends oh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sh.x,sh.y).multiplyScalar(-e/sh.z),sh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sh.x,sh.y).multiplyScalar(-e/sh.z)}getViewSize(e,t){return this.getViewBounds(e,ch,lh),t.subVectors(lh,ch)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends nh{constructor(){super(new uh(90,1,.5,500)),this.isPointLightShadow=!0}},fh=class extends wm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ph=class extends oh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends nh{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hh=class extends wm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Sa.DEFAULT_UP),this.updateMatrix(),this.target=new Sa,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gh=-90,_h=1,vh=class extends Sa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uh(gh,_h,e,t);r.layers=this.layers,this.add(r);let i=new uh(gh,_h,e,t);i.layers=this.layers,this.add(i);let a=new uh(gh,_h,e,t);a.layers=this.layers,this.add(a);let o=new uh(gh,_h,e,t);o.layers=this.layers,this.add(o);let s=new uh(gh,_h,e,t);s.layers=this.layers,this.add(s);let c=new uh(gh,_h,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yh=class extends uh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function xh(){this._document.hidden===!1&&this.reset()}var Sh=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ch=`[^\\[\\]\\.:\\/]`,wh=`((?:WC+[\\/:])*)`.replace(`WC`,Ch),Th=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ch),Eh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ch),eg=RegExp(`^`+wh+`([^\\[\\]:\\/]+)?`+Th+Eh+`$`),tg=[`material`,`materials`,`bones`,`map`],ng=[`__proto__`,`constructor`,`prototype`],rg=class{constructor(e,t,n){let r=n||ig.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ig=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sh,``)}static parseTrackName(e){let t=eg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ng.includes(r)||ng.includes(n.objectIndex)||ng.includes(i)||ng.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ig.Composite=rg,ig.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ig.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ig.prototype.GetterByBindingType=[ig.prototype._getValue_direct,ig.prototype._getValue_array,ig.prototype._getValue_arrayElement,ig.prototype._getValue_toArray],ig.prototype.SetterByBindingTypeAndVersioning=[[ig.prototype._setValue_direct,ig.prototype._setValue_direct_setNeedsUpdate,ig.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ig.prototype._setValue_array,ig.prototype._setValue_array_setNeedsUpdate,ig.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ig.prototype._setValue_arrayElement,ig.prototype._setValue_arrayElement_setNeedsUpdate,ig.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ig.prototype._setValue_fromArray,ig.prototype._setValue_fromArray_setNeedsUpdate,ig.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new bi,og=class{constructor(e,t,n=0,r=1/0){this.ray=new ol(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ag.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ag),this}intersectObject(e,t=!0,n=[]){return cg(e,this,n,t),n.sort(sg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)cg(e[r],this,n,t);return n.sort(sg),n}};function sg(e,t){return e.distance-t.distance}function cg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)cg(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function lg(e,t,n,r){let i=ug(r);switch(n){case Ce:return e*t;case tt:case nt:return e*t/i.components*i.byteLength;case rt:case it:return e*t*2/i.components*i.byteLength;case we:return e*t*3/i.components*i.byteLength;case Te:case at:return e*t*4/i.components*i.byteLength;case ot:case st:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ut:case ft:return Math.max(e,16)*Math.max(t,8)/4;case N:case dt:return Math.max(e,8)*Math.max(t,8)/2;case P:case pt:case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case gt:case _t:case vt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case St:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ct:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case en:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case an:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case on:case sn:case cn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ln:case un:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dn:case fn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ug(e){switch(e){case ue:case de:return{byteLength:1,components:1};case pe:case fe:case _e:return{byteLength:2,components:1};case ve:case ye:return{byteLength:2,components:4};case he:case me:case ge:return{byteLength:4,components:1};case xe:case Se:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var pg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},mg=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xu(5,5,5),i=new Tp({name:`CubemapFromEquirect`,uniforms:_p(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=se),new vh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vh(1,10,null),this._boxMesh=new H(new xu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gg(e,t,n){return new mg(e,{minFilter:le,generateMipmaps:t,type:_e,colorSpace:Sn,depthBuffer:n})}function _g(e,t,n){return new Tp({name:e,uniforms:t,vertexShader:pg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vg(e){return _g(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yg(e){return _g(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,xg=256,Sg=512,Cg=class{constructor(e){this._cubeMapGenerator=new hg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(br(6/i),16),bg),o=Math.min(2*a,xg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gg(a,!1,!1),n.texture.minFilter=se);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(br(n),xg),Sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wg(){return _g(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},Tg={basic:{uniforms:vp([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:pg.meshbasic_vert,fragmentShader:pg.meshbasic_frag},lambert:{uniforms:vp([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:pg.meshlambert_vert,fragmentShader:pg.meshlambert_frag},phong:{uniforms:vp([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pg.meshphong_vert,fragmentShader:pg.meshphong_frag},standard:{uniforms:vp([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pg.meshphysical_vert,fragmentShader:pg.meshphysical_frag},toon:{uniforms:vp([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:pg.meshtoon_vert,fragmentShader:pg.meshtoon_frag},matcap:{uniforms:vp([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:pg.meshmatcap_vert,fragmentShader:pg.meshmatcap_frag},points:{uniforms:vp([U.points,U.fog]),vertexShader:pg.points_vert,fragmentShader:pg.points_frag},dashed:{uniforms:vp([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pg.linedashed_vert,fragmentShader:pg.linedashed_frag},depth:{uniforms:vp([U.common,U.displacementmap]),vertexShader:pg.depth_vert,fragmentShader:pg.depth_frag},normal:{uniforms:vp([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:pg.meshnormal_vert,fragmentShader:pg.meshnormal_frag},sprite:{uniforms:vp([U.sprite,U.fog]),vertexShader:pg.sprite_vert,fragmentShader:pg.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pg.background_vert,fragmentShader:pg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:pg.backgroundCube_vert,fragmentShader:pg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pg.cube_vert,fragmentShader:pg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pg.equirect_vert,fragmentShader:pg.equirect_frag},distance:{uniforms:vp([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pg.distance_vert,fragmentShader:pg.distance_frag},shadow:{uniforms:vp([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:pg.shadow_vert,fragmentShader:pg.shadow_frag}};Tg.physical={uniforms:vp([Tg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:pg.meshphysical_vert,fragmentShader:pg.meshphysical_frag};var Eg={r:0,b:0,g:0},e_=new bi,t_=new B;t_.set(-1,0,0,0,1,0,0,0,1);function n_(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Cg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Eg,xp(e)),n.buffers.color.setClear(Eg.r,Eg.g,Eg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new xu(1,1,1),new Tp({name:`BackgroundCubeMaterial`,uniforms:_p(Tg.backgroundCube.uniforms),vertexShader:Tg.backgroundCube.vertexShader,fragmentShader:Tg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(t_),l.material.toneMapped=ii.getTransfer(i.colorSpace)!==wn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new dp(2,2),new Tp({name:`BackgroundMaterial`,uniforms:_p(Tg.background.uniforms),vertexShader:Tg.background.vertexShader,fragmentShader:Tg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ii.getTransfer(i.colorSpace)!==wn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function r_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function i_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function a_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function o_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new uc,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var s_=256,c_=3,l_=20,u_=256,d_=16,f_=3,p_=new z,m_=new V,h_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=p_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(m_));let h=new vh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(s_,br(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?s_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gg(e,!1,!1),n=Math.log2(e)-c_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=__());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/d_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-f_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(u_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function g_(){return _g(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function __(){return _g(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v_(){return _g(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function y_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new mg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function b_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function x_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ms:ps)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function S_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function C_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function w_(e,t,n){let r=new WeakMap,i=new hi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new vi(h,p,m,u);g.type=ge,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new R(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function T_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var E_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e1(e,t,n,r,i,a){let o=new _i(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new nc;u.setAttribute(`position`,new hs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new hs([0,2,0,0,2,0],2));let d=new Ep({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new ph(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new _i(t,n,{type:_e,depthBuffer:!1,stencilBuffer:!1}),c=new _i(t,n,{type:_e,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vu(t,n),a===!0&&(l.format=et,l.type=be)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ii.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=E_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var t1=new mi,n1=new vu(1,1),r1=new yu(1),i1=new vi,a1=new yi,o1=new gu,s1=[],c1=[],l1=new Float32Array(16),u1=new Float32Array(9),d1=new Float32Array(4);function f1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=s1[i];if(a===void 0&&(a=new Float32Array(i),s1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function p1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function m1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function h1(e,t){let n=c1[t];n===void 0&&(n=new Int32Array(t),c1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function g1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p1(n,t))return;e.uniform2fv(this.addr,t),m1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(p1(n,t))return;e.uniform3fv(this.addr,t),m1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p1(n,t))return;e.uniform4fv(this.addr,t),m1(n,t)}}function b1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),m1(n,t)}else{if(p1(n,r))return;d1.set(r),e.uniformMatrix2fv(this.addr,!1,d1),m1(n,r)}}function x1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),m1(n,t)}else{if(p1(n,r))return;u1.set(r),e.uniformMatrix3fv(this.addr,!1,u1),m1(n,r)}}function S1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),m1(n,t)}else{if(p1(n,r))return;l1.set(r),e.uniformMatrix4fv(this.addr,!1,l1),m1(n,r)}}function C1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p1(n,t))return;e.uniform2iv(this.addr,t),m1(n,t)}}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p1(n,t))return;e.uniform3iv(this.addr,t),m1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p1(n,t))return;e.uniform4iv(this.addr,t),m1(n,t)}}function e0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p1(n,t))return;e.uniform2uiv(this.addr,t),m1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p1(n,t))return;e.uniform3uiv(this.addr,t),m1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p1(n,t))return;e.uniform4uiv(this.addr,t),m1(n,t)}}function i0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i0(n1):t1,n.setTexture2D(t||a,i)}function o0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a1,i)}function s0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i0(r1):o1,n.setTextureCube(t||a,i)}function c0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i1,i)}function l0(e){switch(e){case 5126:return g1;case 35664:return _1;case 35665:return v1;case 35666:return y1;case 35674:return b1;case 35675:return x1;case 35676:return S1;case 5124:case 35670:return C1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return e0;case 36294:return t0;case 36295:return n0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(e,t){e.uniform1fv(this.addr,t)}function d0(e,t){let n=f1(t,this.size,2);e.uniform2fv(this.addr,n)}function f0(e,t){let n=f1(t,this.size,3);e.uniform3fv(this.addr,n)}function p0(e,t){let n=f1(t,this.size,4);e.uniform4fv(this.addr,n)}function m0(e,t){let n=f1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function h0(e,t){let n=f1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function g0(e,t){let n=f1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _0(e,t){e.uniform1iv(this.addr,t)}function v0(e,t){e.uniform2iv(this.addr,t)}function y0(e,t){e.uniform3iv(this.addr,t)}function b0(e,t){e.uniform4iv(this.addr,t)}function x0(e,t){e.uniform1uiv(this.addr,t)}function S0(e,t){e.uniform2uiv(this.addr,t)}function C0(e,t){e.uniform3uiv(this.addr,t)}function w0(e,t){e.uniform4uiv(this.addr,t)}function T0(e,t,n){let r=this.cache,i=t.length,a=h1(n,i),o;p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i0(n1):t1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function E0(e,t,n){let r=this.cache,i=t.length,a=h1(n,i);p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||a1,a[e])}function ev(e,t,n){let r=this.cache,i=t.length,a=h1(n,i),o;p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i0(r1):o1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tv(e,t,n){let r=this.cache,i=t.length,a=h1(n,i);p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||i1,a[e])}function nv(e){switch(e){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return h0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return y0;case 35669:case 35673:return b0;case 5125:return x0;case 36294:return S0;case 36295:return C0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}var rv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l0(t.type)}},iv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nv(t.type)}},av=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ov=/(\w+)(\])?(\[|\.)?/g;function sv(e,t){e.seq.push(t),e.map[t.id]=t}function cv(e,t,n){let r=e.name,i=r.length;for(ov.lastIndex=0;;){let a=ov.exec(r),o=ov.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sv(n,l===void 0?new rv(s,e,t):new iv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new av(s),sv(n,e)),n=e}}}var lv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function uv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dv=37297,fv=0;function pv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var mv=new B;function hv(e){ii._getMatrix(mv,ii.workingColorSpace,e);let t=`mat3( ${mv.elements.map(e=>e.toFixed(4))} )`;switch(ii.getTransfer(e)){case Cn:return[t,`LinearTransferOETF`];case wn:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function gv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pv(e.getShaderSource(t),r)}return i}var _v={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},vv=new z;function yv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function bv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xv(e){return e!==``}function Sv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tv(e){return e.replace(wv,Ev)}function Ev(e,t){let n=pg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Tv(n)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ty(e){return e.replace(ey,ny)}function ny(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ry(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var iy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ay={302:`ENVMAP_MODE_REFRACTION`},oy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return iy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ay[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:oy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xv).join(`
`),p=yv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xv).join(`
`)).length>0&&(g+=`
`)):(h=[ry(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xv).join(`
`),g=[ry(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:pg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_v[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,pg.colorspace_pars_fragment,function(e,t){let n=hv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ii.getLuminanceCoefficients(vv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vv.x.toFixed(4)}, ${vv.y.toFixed(4)}, ${vv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xv).join(`
`)),o=Tv(o),o=Sv(o,n),o=Cv(o,n),s=Tv(s),s=Sv(s,n),s=Cv(s,n),o=ty(o),s=ty(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=uv(i,i.VERTEX_SHADER,v),x=uv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gv(i,b,`vertex`),n=gv(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new lv(i,m),w=bv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,dv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cy=0,ly=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uy(e),t.set(e,n)),n}},uy=class{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}};function dy(e,t,n,r,i,a){let o=new ia,s=new ly,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Tg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,N=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,P=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(P=e.toneMapping);let pt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ii.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?pt.length-1:null,envMapSize:ae?pt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:N,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:N&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||N),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:P,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ii.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&ii.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Tg[t];n=Sp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new sy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function py(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function my(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||py),r.length>1&&r.sort(t||my),i.length>1&&i.sort(t||my)}}}function gy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hy,e.set(t,[i])):n>=r.length?(i=new hy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _y(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function vy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yy=0;function by(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xy(e){let t=new _y,n=vy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new bi,o=new bi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(by);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=yy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Sy(e){let t=new xy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Cy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sy(e),t.set(n,[a])):r>=i.length?(a=new Sy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ey=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],e2=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],t2=new bi,n2=new z,r2=new z;function i2(e,t,n){let r=new pu,i=new R,a=new R,o=new hi,s=new nm,c=new rm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Tp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:wy,fragmentShader:Ty}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new nc;m.setAttribute(`position`,new fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new H(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new _i(i.x,i.y,{format:rt,type:_e,minFilter:se,magFilter:se,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vu(i.x,i.y,ge),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie}else l.isPointLight?(d.map=new mg(i.x),d.map.depthTexture=new yu(i.x,he)):(d.map=new _i(i.x,i.y),d.map.depthTexture=new vu(i.x,i.y,he)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ee,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=se,d.map.depthTexture.magFilter=se):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),n2.setFromMatrixPosition(l.matrixWorld),e.position.copy(n2),r2.copy(e.position),r2.add(Ey[t]),e.up.copy(e2[t]),e.lookAt(r2),e.updateMatrixWorld(),n.makeTranslation(-n2.x,-n2.y,-n2.z),t2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(t2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new _i(i.x,i.y,{format:rt,type:_e}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function a2(e,t){let n=new function(){let t=!1,n=new hi,r=null,i=new hi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ur[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new hi().fromArray(ne),ae=new hi().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function o2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):rr(`canvas`)}function v(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Cn:ii.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[te]:e.REPEAT,[ne]:e.CLAMP_TO_EDGE,[re]:e.MIRRORED_REPEAT},he={[ie]:e.NEAREST,[ae]:e.NEAREST_MIPMAP_NEAREST,[oe]:e.NEAREST_MIPMAP_LINEAR,[se]:e.LINEAR,[ce]:e.LINEAR_MIPMAP_NEAREST,[le]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&cr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ie,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ae:ie),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ii.getPrimaries(ii.workingColorSpace),r=o.colorSpace===``?null:ii.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=it(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===et,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&be(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=lg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=lg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=at(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=at(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ii.getPrimaries(ii.workingColorSpace),r=o.colorSpace===``?null:ii.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=it(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(_e(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===et,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=at(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,nt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=nt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(i.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ii.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ue;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&rt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function s2(e,t){return{convert:function(n,r=``){let i,a=ii.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,u2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tp({vertexShader:c2,fragmentShader:l2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new dp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},d2=class extends dr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new u2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new R,C=null,w=null,T=new uh;T.viewport=new hi;let E=new uh;E.viewport=new hi;let D=[T,E],O=new yh,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ta,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ta,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ta,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?et:Ee,a=_.stencil?be:he);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _i(d.textureWidth,d.textureHeight,{format:Te,type:ue,depthTexture:new vu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _i(f.framebufferWidth,f.framebufferHeight,{format:Te,type:ue,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new dg;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new uh,o.layers.enable(n),o.viewport=new hi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},f2=new bi,p2=new B;p2.set(-1,0,0,0,1,0,0,0,1);function m2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(p2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function h2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var g2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_2=null;function v2(){return _2===null&&(_2=new eu(g2,16,16,rt,_e),_2.name=`DFG_LUT`,_2.minFilter=se,_2.magFilter=se,_2.wrapS=ne,_2.wrapT=ne,_2.generateMipmaps=!1,_2.needsUpdate=!0),_2}var y2=class{constructor(e={}){let{canvas:t=ir(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ue}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([at,it,nt]),g=new Set([ue,he,pe,be,ve,ye]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=xn;let j=0,ee=0,M=null,te=-1,ne=null,re=new hi,ie=new hi,ae=null,oe=new V(0),se=0,ce=t.width,de=t.height,fe=1,me=null,ge=null,xe=new hi(0,0,ce,de),Se=new hi(0,0,ce,de),Ce=!1,we=new pu,Te=new hu,Ee=!1,et=!1,tt=new bi,rt=new z,ot=new hi,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return M===null?fe:1}let N=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,P,pt,F,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),N===null){let t=`webgl2`;if((N=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),L(`WebGLRenderer: `+e.message),e}function on(){dt=new b_(N),dt.init(),nn=new s2(N,dt),ft=new a_(N,dt,e,nn),P=new a2(N,dt),ft.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),pt=new C_(N),F=new fy,mt=new o2(N,dt,P,F,ft,nn,pt),ht=new y_(T),gt=new fg(N),rn=new r_(N,gt),_t=new x_(N,gt,pt,rn),vt=new T_(N,_t,gt,rn,pt),Et=new w_(N,ft,mt),Ct=new o_(F),yt=new dy(T,ht,dt,ft,rn,Ct),bt=new m2(T,F),xt=new gy,St=new Cy(dt),Tt=new n_(T,ht,P,vt,p,s),wt=new i2(T,vt,ft),an=new h2(N,pt,ft,P),en=new i_(N,dt,pt),tn=new S_(N,dt,pt),pt.programs=yt.programs,T.capabilities=ft,T.extensions=dt,T.properties=F,T.renderLists=xt,T.shadowMap=wt,T.state=P,T.info=pt}m!==1009&&(w=new e1(m,t.width,t.height,o,r,i));let sn=new d2(T,N);this.xr=sn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ce,de,!1))},this.getSize=function(e){return e.set(ce,de)},this.setSize=function(e,n,r=!0){sn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),P.viewport(re.copy(xe).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),P.scissor(ie.copy(Se).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){P.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),F.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()};function cn(e){e.preventDefault(),or(`WebGLRenderer: Context Lost.`),E=!0}function ln(){or(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),pt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*lt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Ee===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),et=this.localClippingEnabled,(Ee=Ct.init(this.clippingPlanes,et))===!0&&Ct.setGlobalState(this.clippingPlanes,t),D!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new dg;gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=St.get(e,C.length),x.init(t),x.state.textureUnits=mt.getTextureUnits(),C.push(x),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,er,t.reversedDepth),et=this.localClippingEnabled,Ee=Ct.init(this.clippingPlanes,et),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(me,ge),(ct=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),Ee===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);ct&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),ct&&Tt.render(e),vn(b,e,t)}M!==null&&ee===0&&(mt.updateMultisampleRenderTarget(M),mt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],mt.setTextureUnits(x.state.textureUnits),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ot.z,s,t)}}else a.visible&&b.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new _i(1,1,{generateMipmaps:!0,type:e?_e:ue,minFilter:le,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ii.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ct&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Ee===!0&&Ct.setGlobalState(T.clippingPlanes,r),bn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=st);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=yt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=lv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=st),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ii.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(Ee===!0&&(et===!0||e!==ne)){let t=e===ne&&r.id===te;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Tn(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,rt.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,mt),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,mt),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,mt),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,mt)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,mt),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,mt),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,mt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=v2()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&rr(j,k),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,fe,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}lv.upload(N,En(v),j,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(lv.upload(N,En(v),j,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(xe).multiplyScalar(fe).round(),ie.copy(Se).multiplyScalar(fe).round(),ae=Ce;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function ar(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await lr(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ii._getDrawingBufferColorSpace(e),t.unpackColorSpace=ii._getUnpackColorSpace()}},b2=(e,t,n,r,i,a,o,s=!1)=>({id:e,name:t,kind:n,cost:r,price:i,level:a,licence:o,fragile:s}),x2=[b2(`pao`,`Pão francês`,`banca`,50,100,1,0,!0),b2(`banana`,`Banana`,`banca`,150,300,1,0,!0),b2(`arroz`,`Arroz`,`shelf`,500,900,1,0),b2(`cafe`,`Café`,`shelf`,700,1200,1,0),b2(`feijao`,`Feijão`,`shelf`,400,750,1,3e3),b2(`leite`,`Leite`,`fridge`,300,550,1,3e3),b2(`tomate`,`Tomate`,`banca`,200,400,2,4e3,!0),b2(`guarana`,`Guaraná`,`fridge`,250,450,2,5e3),b2(`pacoca`,`Paçoca`,`shelf`,100,250,2,4e3),b2(`laranja`,`Laranja`,`banca`,150,300,3,6e3),b2(`queijo`,`Queijo minas`,`fridge`,900,1600,3,12e3),b2(`farofa`,`Farofa`,`shelf`,300,550,3,8e3),b2(`coxinha`,`Coxinha`,`banca`,300,600,4,14e3,!0),b2(`picole`,`Picolé`,`fridge`,250,500,4,14e3,!0),b2(`sabao`,`Sabão em pó`,`shelf`,600,1050,5,18e3),b2(`milho`,`Milho verde`,`banca`,250,450,5,18e3),b2(`brigadeiro`,`Brigadeiro`,`banca`,150,350,6,22e3,!0),b2(`goiabada`,`Goiabada`,`shelf`,350,650,8,26e3),b2(`acai`,`Açaí`,`fridge`,500,900,11,32e3),b2(`pipoca`,`Pipoca`,`shelf`,150,350,16,38e3,!0),b2(`pamonha`,`Pamonha`,`banca`,300,600,18,42e3)],S2=e=>x2.find(t=>t.id===e),C2=(e,t,n,r,i,a=1,o=0,s=0)=>({id:e,name:t,kind:n,cost:r,price:i,level:a,licence:o,...s&&{old:s}}),w2=[C2(`b_pao`,`Pão francês`,`forno`,300,200),C2(`b_queijo`,`Pão de queijo`,`forno`,600,350),C2(`b_bolo`,`Bolo de fubá`,`forno`,900,450,3,6e3),C2(`b_sonho`,`Sonho`,`forno`,1100,550,4,1e4),C2(`b_coxinha`,`Coxinha`,`forno`,1300,650,5,15e3),C2(`b_pudim`,`Pudim de pão`,`forno`,1400,800,6,2e4,4),C2(`b_torrada`,`Torrada`,`forno`,100,250,1,0,4),C2(`d_cafe`,`Cafezinho`,`copo`,60,300),C2(`d_espresso`,`Espresso`,`copo`,80,350),C2(`d_pingado`,`Pingado`,`copo`,100,400,3,5e3),C2(`d_suco`,`Suco de laranja`,`copo`,180,600,4,12e3),C2(`d_capu`,`Cappuccino`,`copo`,200,700,3,8e3),C2(`d_gelado`,`Café gelado`,`copo`,220,750,4,11e3),C2(`d_choco`,`Chocolate quente`,`copo`,240,800,9,24e3),C2(`d_vitamina`,`Vitamina de banana`,`copo`,250,850,14,34e3)],T2=e=>w2.find(t=>t.id===e),E2=[{id:`hotel`,floor:`4`,name:`Hotel`,text:`Quartos para arrumar e hóspedes que vêm de longe.`},{id:`restaurante`,floor:`3`,name:`Restaurante`,text:`Pratos montados conforme o pedido e um salão para cuidar.`},{id:`padaria`,floor:`2`,name:`Padaria e cafeteria`,text:`De madrugada você faz o pão. De dia, toca o sino e recebe quem quer sentar e tomar um café.`},{id:`mercado`,floor:`1`,name:`Mercadinho`,text:`Onde tudo começou.`},{id:`bar`,floor:`-1`,name:`Barzinho`,text:`Petiscos, bebida gelada e música ao vivo à noite, no subsolo.`}],e4={shelf:{name:`Prateleira`,desc:`8 espaços para mercearia seca`,cost:6e3,sections:8},fridge:{name:`Geladeira`,desc:`8 espaços para gelados`,cost:9e3,sections:8},banca:{name:`Banca`,desc:`4 espaços para feira e padaria`,cost:5e3,sections:4}},t4=e=>4.1+e*2.12,n4=e=>({x:t4(e),z:-4.5,standZ:-3.45,wall:!0}),r4=e=>({x:t4(e),z:-.75,standZ:-1.85,wall:!1}),i4=[n4(0),n4(1),n4(2),r4(0),r4(1),r4(2),r4(3),r4(4),r4(5),n4(3),n4(4),n4(5)],a4={cashier:{name:`Dona Neide`,desc:`Atende o caixa quando você não está lá`,cost:25e3,level:3},stocker:{name:`Seu Zé`,desc:`Repõe as prateleiras com o que há no estoque`,cost:35e3,level:4}},o4=[{id:`creme`,group:`wall`,name:`Parede creme`,cost:0,color:`#f9e6bd`},{id:`rosa`,group:`wall`,name:`Parede rosa`,cost:4e3,color:`#f5bdb4`},{id:`agua`,group:`wall`,name:`Parede verde-água`,cost:4e3,color:`#a9d6c2`},{id:`ceu`,group:`wall`,name:`Parede azul-céu`,cost:4e3,color:`#a8d0ec`},{id:`caquinho`,group:`floor`,name:`Piso caquinho`,cost:8e3,color:`#c4513d`},{id:`ladrilho`,group:`floor`,name:`Ladrilho hidráulico`,cost:8e3,color:`#5c86b0`},{id:`taco`,group:`floor`,name:`Taco de madeira`,cost:0,color:`#d79c6c`},{id:`junina`,group:`flags`,name:`Bandeirinhas de festa junina`,cost:6e3,color:`#f2b632`},{id:`xadrez`,group:`floor`,name:`Piso xadrez`,cost:2e4,color:`#7fb5a3`,level:13},{id:`luzes`,group:`lights`,name:`Varal de luzinhas`,cost:3e4,color:`#ffe08a`,level:17}],s4=[{licence:`feijao`},{fixture:`fridge`,n:1},{licence:`leite`},{licence:`guarana`},{licence:`tomate`},{fixture:`banca`,n:2},{licence:`pacoca`},{licence:`laranja`},{staff:`cashier`},{place:`padaria`},{fixture:`shelf`,n:2},{licence:`queijo`},{licence:`farofa`},{staff:`stocker`},{licence:`coxinha`},{fixture:`banca`,n:3},{licence:`picole`},{licence:`sabao`},{licence:`milho`},{fixture:`fridge`,n:2},{licence:`brigadeiro`},{fixture:`banca`,n:4},{fixture:`shelf`,n:3},{fixture:`banca`,n:6},{fixture:`fridge`,n:3},{licence:`goiabada`},{licence:`acai`},{licence:`pipoca`},{licence:`pamonha`}],c4=2500,l4=(e,t)=>i4.findIndex((n,r)=>n.wall===(t!==`banca`)&&!e.fixtures.some(e=>e.slot===r)),u4=l4;function d4(e,t,n,r,i,a){let o=wb(e);return o<a?{step:t,text:`Chegar ao nível ${o+1}`,icon:`i_estrela`,have:e.xp-Cb(o),need:Cb(o+1)-Cb(o),unit:`xp`,ready:!1}:{step:t,text:n,icon:r,have:Math.min(e.money,i),need:i,unit:`money`,ready:e.money>=i+c4,tight:e.money>=i&&e.money<i+2500}}function f4(e){let t=p6(e);return t&&d4(e,null,t.text,t.icon,t.cost,t.level)}function p4(e){for(let t of s4){let n,r,i,a=1;if(`licence`in t){if(e.licences.includes(t.licence))continue;let o=S2(t.licence);n=`Liberar ${o.name.toLowerCase()}`,r=o.id,i=o.licence,a=o.level}else if(`place`in t){if(e.bakery.owned)continue;n=`Abrir a padaria no 2º andar`,r=`i_rua`,i=c3.cost,a=c3.level}else if(`staff`in t){if(e.staff.includes(t.staff))continue;let o=a4[t.staff];n=`Contratar ${o.name}`,r=`i_equipe`,i=o.cost,a=o.level}else{if(e.fixtures.filter(e=>e.kind===t.fixture).length>=t.n||l4(e,t.fixture)<0)continue;n=`Montar ${{shelf:`uma prateleira`,fridge:`uma geladeira`,banca:`uma banca`}[t.fixture]}`,r=`i_melhorias`,i=i8(e,t.fixture)}return d4(e,t,n,r,i,a)}return null}var m4={assar:{goal:3,reward:1200},mesa:{goal:4,reward:1300},sino:{goal:3,reward:1400},salao:{goal:4,reward:1500},repor:{goal:30,reward:1200},clientes:{goal:10,reward:1500},caixa:{goal:4,reward:1500},gorjeta:{goal:2,reward:1800},abrir:{goal:3,reward:1e3},vender:{goal:8,reward:0},pedido:{goal:1,reward:1e3},carinho:{goal:3,reward:600}};function h4(e){switch(e.id){case`assar`:return`Tirar ${e.goal} fornadas na padaria`;case`mesa`:return`Atender ${e.goal} clientes nas mesas`;case`sino`:return`Tocar o sino do pão quentinho ${e.goal} vezes`;case`salao`:return`Servir ${e.goal} bandejas sem faltar nada`;case`repor`:return`Repor ${e.goal} produtos nas prateleiras`;case`clientes`:return`Atender ${e.goal} clientes`;case`caixa`:return`Passar ${e.goal} clientes no caixa com as suas mãos`;case`gorjeta`:return`Ganhar ${e.goal} gorjetas com sacola caprichada`;case`abrir`:return`Abrir ${e.goal} caixas do atacado`;case`vender`:return`Vender ${e.goal} unidades de ${S2(e.product).name.toLowerCase()}`;case`pedido`:return`Entregar um pedido da vizinhança`;case`carinho`:return`Fazer carinho no caramelo ${e.goal} vezes`}}var g4=e=>e.product??{assar:`i_forno`,mesa:`d_cafe`,salao:`d_capu`,sino:`i_sino`,repor:`arroz`,clientes:`i_equipe`,caixa:`i_caixa`,gorjeta:`i_moeda`,abrir:`i_atacado`,vender:`pao`,pedido:`v_cida`,carinho:`i_dog`}[e.id];function _4(e,t=Math.random){for(;e.missions.length<3;){let n=Object.keys(m4).filter(t=>!e.missions.some(e=>e.id===t)&&!e.lastMissions.includes(t)&&(e.bakery.owned||![`assar`,`mesa`,`sino`,`salao`].includes(t))),r=n[Math.floor(t()*n.length)],{goal:i,reward:a}=m4[r],o={id:r,goal:i,reward:a,done:0};if(r===`vender`){let n=t8(e),r=n.length?n:e.licences;o.product=r[Math.floor(t()*r.length)],o.reward=Math.max(400,Math.round(S2(o.product).price*i*.35/50)*50)}e.missions.push(o)}e.lastMissions=[]}function v4(e,t,n=1,r){for(let i of e.missions)i.id!==t||i.product&&i.product!==r||(i.done=Math.min(i.goal,i.done+n))}var y4=e=>e.done>=e.goal;function b4(e,t){let n=e.missions[t];return!n||!y4(n)?0:(e.missions.splice(t,1),e.lastMissions.push(n.id),e.money+=n.reward,e.xp+=8,e.today.extra+=n.reward,n.reward)}var x4=e=>{let t=Math.floor(e*6)*10;return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},S4=e=>e>=16.5&&e<18.8,C4={cida:{name:`Dona Cida`,thanks:`Deus te pague, meu bem!`,look:{skin:`#e5ad82`,hair:`#8d8d95`,style:2,shirt:`#7d5fd0`,pants:`#5a4a6b`}},osvaldo:{name:`Seu Osvaldo`,thanks:`Coisa boa! O dominó agradece.`,look:{skin:`#6e4229`,hair:`#d9d4cc`,style:0,shirt:`#3aa57e`,pants:`#b98a5c`,cap:`#fff0c9`,hat:`straw`}},juninho:{name:`Juninho`,thanks:`Valeu demais!`,look:{skin:`#c98a5c`,hair:`#2a1c18`,style:3,shirt:`#f5bd3c`,pants:`#3f69a8`}},ivone:{name:`Nonna Ivone`,thanks:`Que beleza! Vou guardar um prato.`,look:{skin:`#f6cfae`,hair:`#efe6d6`,style:2,shirt:`#ee6a50`,pants:`#35303f`}},marli:{name:`Professora Marli`,thanks:`A turma vai adorar!`,look:{skin:`#9b623e`,hair:`#2a1c18`,style:1,shirt:`#3f9bd4`,pants:`#efe6d6`}},lu:{name:`Tia Lu`,thanks:`Você salvou a quermesse!`,look:{skin:`#ffdcc2`,hair:`#b5452c`,style:4,shirt:`#f07fa5`,pants:`#5a6b3c`}},jorge:{name:`Seu Jorge`,level:7,thanks:`Essa eu ponho na manchete!`,look:{skin:`#8a5636`,hair:`#5b5560`,style:0,shirt:`#e8dcc0`,pants:`#4a5a78`,cap:`#3f69a8`,hat:`cap`}},zuleica:{name:`Dona Zuleica`,level:15,thanks:`Ficou um doce, igual a você!`,look:{skin:`#b97a50`,hair:`#3a2420`,style:4,shirt:`#ffc53d`,pants:`#8c4a6b`,apron:!0}}},w4=(e,t,n,r)=>({id:e,who:t,text:n,items:r}),T4=[w4(`visita`,`cida`,`Vem visita hoje e não posso ficar sem café.`,{cafe:3}),w4(`domino`,`osvaldo`,`É o lanche da turma do dominó.`,{pao:6,cafe:1}),w4(`vitamina`,`juninho`,`A mãe vai bater vitamina pra rua toda.`,{banana:5}),w4(`forno`,`ivone`,`Arroz de forno pra família inteira!`,{arroz:4}),w4(`excursao`,`marli`,`Amanhã tem excursão da escola.`,{banana:5,pao:6}),w4(`feijoada`,`cida`,`Sábado é dia de feijoada lá em casa.`,{feijao:4,arroz:2}),w4(`molho`,`ivone`,`Molho de domingo se faz com tomate de verdade.`,{tomate:8}),w4(`pingado`,`osvaldo`,`Pingado bom começa no leite.`,{leite:3,cafe:2}),w4(`festinha`,`juninho`,`Vai ter festinha lá na garagem!`,{guarana:6}),w4(`pudim`,`cida`,`Prometi um pudim pros netos.`,{leite:4}),w4(`quermesse`,`lu`,`É pra barraca de doces da quermesse.`,{pacoca:8}),w4(`suco`,`marli`,`Suco fresquinho pra turma.`,{laranja:8}),w4(`mineiro`,`osvaldo`,`Queijo com goiabada, conhece coisa melhor?`,{queijo:2}),w4(`churrasco`,`juninho`,`Churrasco sem farofa não dá.`,{farofa:3,guarana:3}),w4(`time`,`juninho`,`O time ganhou, picolé pra todo mundo!`,{picole:7}),w4(`lanche`,`lu`,`Lanche da tarde com as amigas.`,{coxinha:6,guarana:2}),w4(`faxina`,`ivone`,`Hoje é dia de faxina geral.`,{sabao:3}),w4(`bolo`,`lu`,`Bolo de milho pra vender na praça.`,{milho:5,leite:2}),w4(`aniversario`,`marli`,`Aniversário surpresa na sala dos professores!`,{brigadeiro:10,guarana:2}),w4(`jornal`,`jorge`,`A banca de jornal abre antes do sol.`,{cafe:2,pao:4}),w4(`pescaria`,`jorge`,`Domingo tem pescaria na represa.`,{goiabada:3,pao:6}),w4(`cruzadinha`,`jorge`,`Tarde de palavras cruzadas pede um lanchinho.`,{banana:4,leite:2}),w4(`acaizada`,`juninho`,`Depois do futebol, açaí na calçada!`,{acai:5}),w4(`docinhos`,`zuleica`,`Encomenda de docinhos pra semana toda.`,{leite:5,pacoca:5}),w4(`romeu`,`zuleica`,`Vou fazer torta de Romeu e Julieta.`,{goiabada:4,queijo:2}),w4(`casamento`,`zuleica`,`Tem casamento na paróquia, e o doce é comigo!`,{brigadeiro:12}),w4(`cinema`,`marli`,`Vai ter cinema no pátio da escola.`,{pipoca:6,guarana:2}),w4(`pamonhada`,`lu`,`Tarde de pamonha na varanda, vem também!`,{pamonha:6})],E4=e=>T4.find(t=>t.id===e),e3=[{id:`feira`,name:`Dia de feira`,banner:`HOJE É DIA DE FEIRA`,text:`O bairro acorda cedo atrás de fruta e pão fresquinho.`,wants:[`banana`,`pao`,`tomate`,`laranja`,`milho`],bakes:[`b_pao`,`b_queijo`,`d_pingado`],flags:[`#6cb35c`,`#ffc83d`,`#ff8f4a`,`#fff6e6`],sky:`#a5d8f0`,crowd:{hat:`bucket`,hatChance:.45}},{id:`junina`,name:`Festa junina`,banner:`ARRAIÁ DO MERCADINHO`,text:`Tem quadrilha na rua, e ninguém dança de barriga vazia.`,wants:[`arroz`,`milho`,`pacoca`,`guarana`,`coxinha`,`brigadeiro`,`pamonha`],bakes:[`b_bolo`,`b_coxinha`,`b_queijo`],flags:[`#ff6f5c`,`#ffd23f`,`#4fa3dc`,`#5fb878`,`#ff8fb5`],sky:`#f6b18c`,crowd:{shirts:[`#d9483c`,`#3f69a8`,`#e08a2c`,`#3f8f5c`,`#c2508a`],hat:`straw`,hatChance:.8}},{id:`calor`,name:`Dia de calorão`,banner:`CALORÃO: TEM GELADO`,text:`Quarenta graus na sombra. O pessoal quer se refrescar.`,wants:[`banana`,`guarana`,`picole`,`laranja`,`leite`,`acai`],bakes:[`d_suco`,`d_gelado`,`b_queijo`,`b_sonho`],flags:[`#5db7ea`,`#ffffff`,`#ffd23f`],sky:`#7fd0f7`,crowd:{hat:`bucket`,hatChance:.75}},{id:`jogo`,name:`Dia de jogo`,banner:`HOJE TEM JOGO!`,text:`O bairro vai se juntar pra ver o jogo, e torcida dá fome.`,wants:[`pao`,`guarana`,`coxinha`,`farofa`,`pacoca`,`pipoca`],bakes:[`b_coxinha`,`b_queijo`,`b_pao`],flags:[`#3aa05a`,`#ffd83d`,`#3f7fd0`],sky:`#a5d8f0`,crowd:{shirts:[`#ffd83d`,`#ffd83d`,`#3aa05a`,`#3f7fd0`],hat:`cap`,hatChance:.4}}],t3=3,n3=e=>e%t3?null:e3[(e/t3-1)%e3.length];function r3(e){let t=(t3-e%t3)%t3;return{festa:n3(e+t),days:t}}var i3=[{id:`friagem`,name:`Manhã fria`,clue:`Esfriou de noite. O bairro acordou querendo um café da manhã quentinho e reforçado.`,market:[`cafe`,`pao`,`leite`],bakery:[`b_pao`,`d_cafe`,`d_pingado`,`d_capu`,`d_choco`],move:0},{id:`excursao`,name:`Excursão da escola`,clue:`A criançada vai passear e cada um leva o próprio lanche. Nada que faça sujeira na mochila!`,market:[`banana`,`pacoca`,`guarana`,`laranja`],bakery:[`b_queijo`,`b_sonho`,`d_suco`],move:2},{id:`almoco`,name:`Almoço em família`,clue:`Tem panela grande no fogão em toda casa da rua, e a mesa precisa de acompanhamento e sobremesa.`,market:[`arroz`,`feijao`,`tomate`,`farofa`,`goiabada`],bakery:[`b_pao`,`b_pudim`,`b_bolo`],move:1},{id:`chuva`,name:`Chuva o dia todo`,clue:`Pouca gente vai sair de casa. Quem sair quer encher a despensa, e a tarde pede um lanchinho com café.`,market:[`arroz`,`cafe`,`leite`,`sabao`],bakery:[`b_bolo`,`b_queijo`,`d_cafe`,`d_capu`,`d_choco`],move:-3,big:!0},{id:`saude`,name:`Campanha do postinho`,clue:`O postinho de saúde passou recomendando comida leve e muita fruta. O bairro prometeu obedecer, pelo menos hoje.`,market:[`banana`,`laranja`,`tomate`,`milho`],bakery:[`b_torrada`,`d_suco`,`b_queijo`,`d_vitamina`],move:0},{id:`aniversario`,name:`Aniversário na rua de baixo`,clue:`Todo mundo foi convidado e ninguém quer chegar de mãos vazias. Depois do parabéns, sempre passam um café.`,market:[`guarana`,`brigadeiro`,`coxinha`,`pacoca`,`cafe`],bakery:[`b_coxinha`,`b_bolo`,`b_sonho`,`b_queijo`],move:1},{id:`mutirao`,name:`Mutirão na praça`,clue:`O bairro inteiro vai pintar a praça. É muita gente, e todos querem algo para comer com uma mão só.`,market:[`pao`,`banana`,`guarana`],bakery:[`b_queijo`,`b_coxinha`,`b_pao`,`d_suco`,`d_gelado`],move:3}];function a3(e){let t=n3(e);if(t)return{id:t.id,name:t.name,clue:t.text,market:t.wants,bakery:t.bakes,move:4};let n=i3.length,r=e-1-Math.floor(e/t3),i=Math.floor(r/n);return i3[(r%n*(1+i%3)+i)%n]}var o3=(e=new Date)=>e.getMonth()===11||e.getMonth()===0&&e.getDate()<=6,s3=()=>({owned:!1,menu:[`b_pao`,`b_queijo`,`b_torrada`,`d_cafe`,`d_espresso`],ready:{},dough:[,,,,].fill(null),ovens:[null],hot:{},news:0,old:4,tables:2,helper:!1,best:0,board:[]}),c3={cost:25e3,level:3},l3=4.5,u3=e=>e>=16&&e<19;function d3(e,t){let n=Math.min(e.money,t);e.money-=n,e.today.stock+=n,e.today.baked=(e.today.baked??0)+n}var f3=(e,t)=>e.bakery.ready[t]??0;function p3(e,t,n=[]){let r=n.reduce((e,t)=>e+(T2(t).old??0),T2(t).old??0);return T2(t).old&&e.bakery.old<r?`ontem`:e.bakery.dough.filter(e=>!e).length>n.length?null:`estante`}function m3(e,t){let n=T2(t);if(!e.bakery.menu.includes(t)||n.kind!==`forno`||p3(e,t))return-1;let r=e.bakery.dough.indexOf(null);return d3(e,n.cost),e.bakery.old-=n.old??0,e.bakery.dough[r]={id:t,left:n.old?0:11},r}function h3(e,t){let n=e.bakery,r=n.dough[t],i=n.ovens.indexOf(null);return!r||r.left>0||r.baked||i<0?-1:(n.dough[t]=null,n.ovens[i]={id:r.id,left:8},i)}var g3=(e,t)=>f3(e,t)+6<=12;function _3(e,t){let n=e.bakery.ovens[t];return!n||n.left>0||!g3(e,n.id)?null:(e.bakery.ovens[t]=null,e.bakery.ready[n.id]=f3(e,n.id)+6,v4(e,`assar`),n.id)}function v3(e,t){let n=e.bakery,r=n.ovens[t],i=n.dough.indexOf(null);return!r||r.left>0||i<0?-1:(n.ovens[t]=null,n.dough[i]={id:r.id,left:0,baked:!0},v4(e,`assar`),i)}function y3(e,t){let n=e.bakery.dough[t];return!n?.baked||!g3(e,n.id)?null:(e.bakery.dough[t]=null,e.bakery.ready[n.id]=f3(e,n.id)+6,n.id)}function b3(e,t){let n=e.bakery;n.hot[t]={n:Math.min(f3(e,t),(n.hot[t]?.n??0)+6),left:50},n.news+=6}var x3=e=>Object.values(e.bakery.hot).reduce((e,t)=>e+t.n,0);function S3(e,t,n=1){let r=e.bakery,i=0;for(let e of r.dough)e&&(e.left=Math.max(0,e.left-t*n));for(let e of r.ovens)e&&e.left>0&&(e.left=Math.max(0,e.left-t))===0&&i++;for(let e in r.hot)(r.hot[e].left-=t)<=0&&delete r.hot[e];return r.news=Math.min(r.news,x3(e)),i}function C3(e,t){if(f3(e,t)<=0)return!1;let n=e.bakery.hot[t];return e.bakery.ready[t]--,n?(--n.n<=0&&delete e.bakery.hot[t],`quente`):`frio`}function w3(e,t,n=0){if(!e.bakery.news)return 0;let r=Math.min(14,Math.max(1,Math.round(e.bakery.news*.55*(u3(t)?1.7:1)*.6**n)));return e.bakery.news=0,v4(e,`sino`),r}function T3(e,t){d3(e,T2(t).cost)}var E3=e=>e.reduce((e,t)=>e+T2(t).price,0);function e6(e,t){e.money+=E3(t),e.xp+=Math.min(4,t.length)+2,v4(e,`clientes`)}function t6(e,t=!1,n=Math.random){let r=e.bakery,i=e=>e[Math.floor(n()*e.length)],a=r.menu.filter(e=>T2(e).kind===`copo`),o=Object.keys(r.hot),s=r.menu.filter(e=>T2(e).kind===`forno`),c=s.filter(t=>f3(e,t)>0),l=c.length?c:s,u=a3(e.day).bakery.filter(e=>r.menu.includes(e)),d=(e,t)=>{let r=u.filter(t=>T2(t).kind===e);return i(r.length&&n()<.6?r:t)};if(t)return[i(o.length?o:l),i(o.length&&n()<.7?o:l),...n()<.3?[i(a)]:[]];let f=n()<.85?[d(`forno`,l)]:[];return(!f.length||n()<.65)&&f.push(d(`copo`,a)),n()<.45&&f.push(d(`forno`,l)),f}function n6(e,t,n=!0,r=!1){let i=r?[]:a3(e.day).bakery,a={...e.bakery.ready},o=[],s=[];for(let e of t){if(T2(e).kind===`copo`){o.push(e);continue}let t=a[e]>0?e:n?w2.find(e=>a[e.id]>0)?.id:void 0;t&&(a[t]--,o.push(t)),t===e||t&&!i.includes(e)||s.includes(e)||s.push(e)}return{got:o,missing:s}}var r6=e=>Math.min(17,7+Math.floor(wb(e)/2)+e.bakery.tables-2),i6=(e,t)=>Array(t).fill(e),a6=[{who:`cida`,wants:i6(`b_queijo`,4),text:`Meus quatro pães de queijo, meu bem!`},{who:`juninho`,wants:[...i6(`b_pao`,3),`b_queijo`],text:`A mãe mandou buscar três pãezinhos!`},{who:`marli`,wants:i6(`b_bolo`,3),text:`Bolo de fubá para a sala dos professores!`},{who:`ivone`,wants:[`b_pao`,`b_pao`,`d_cafe`],text:`Dois pãezinhos e um café, tesoro.`},{who:`lu`,wants:i6(`b_sonho`,3),text:`Três sonhos, que hoje eu mereço!`},{who:`jorge`,wants:[`b_queijo`,`b_queijo`,`d_cafe`],text:`O de sempre: dois pães de queijo e um cafezinho.`},{who:`zuleica`,wants:i6(`b_pudim`,2),text:`Dois pudins, para eu comparar com o meu!`}];function o6(e){let t=a6.filter(t=>wb(e)>=(C4[t.who].level??1)&&t.wants.every(t=>e.bakery.menu.includes(t)));return[{who:`osvaldo`,wants:i6(`b_pao`,6),text:`Bom dia! Os meus seis pãezinhos.`},t[e.day%t.length]]}var s6=e=>Object.values(e.bakery.ready).reduce((e,t)=>e+t,0)+(e.bakery.dough.filter(e=>e?.baked).length+e.bakery.ovens.filter(e=>e).length)*6;function c6(e){let t=e.bakery,n=f3(e,`b_pao`);return t.old=Math.min(24,t.old+n),t.ready.b_pao=0,t.hot={},t.news=0,n}function l6(e,t){let n=e.bakery;return t===`forno`?{name:n.ovens.length>=3?`Forno grande`:`Forno maior`,desc:`Mais uma fornada ao mesmo tempo`,cost:n.ovens.length>1?2e4:9e3,level:n.ovens.length>1?5:3,done:n.ovens.length>=3}:t===`mesa`?{name:n.tables>=6?`Mesas do salão`:`Mais uma mesa`,desc:`Mais gente vem tomar café no salão`,cost:6e3+(n.tables-2)*3e3,level:3,done:n.tables>=6}:{name:`Bia`,desc:`Atende o balcão sozinha, enquanto você cuida do forno e das mesas`,cost:22e3,level:5,done:n.helper}}function u6(e,t){let n=l6(e,t);return!e.bakery.owned||n.done||wb(e)<n.level||!Tb(e,n.cost)?!1:(t===`forno`?e.bakery.ovens.push(null):t===`mesa`?e.bakery.tables++:e.bakery.helper=!0,!0)}function d6(e,t){let n=T2(t);return!e.bakery.owned||e.bakery.menu.includes(t)||wb(e)<n.level||!Tb(e,n.licence)?!1:(e.bakery.menu.push(t),!0)}var f6=[{recipe:`d_pingado`},{up:`forno`,n:2},{recipe:`b_bolo`},{recipe:`d_capu`},{up:`mesa`,n:3},{recipe:`b_sonho`},{recipe:`d_suco`},{recipe:`d_gelado`},{up:`bia`},{recipe:`b_coxinha`},{up:`forno`,n:3},{up:`mesa`,n:4},{recipe:`b_pudim`},{up:`mesa`,n:6},{recipe:`d_choco`},{recipe:`d_vitamina`}];function p6(e){for(let t of f6)if(`recipe`in t){if(!e.bakery.menu.includes(t.recipe)){let e=T2(t.recipe);return{step:t,text:`Aprender ${e.name.toLowerCase()}`,icon:e.id,cost:e.licence,level:e.level}}}else{let n=l6(e,t.up),r=t.up===`forno`?e.bakery.ovens.length:e.bakery.tables;if(!n.done&&!(t.n&&r>=t.n))return{step:t,text:t.up===`bia`?`Contratar a Bia`:t.up===`forno`?`Aumentar o forno`:`Pôr mais uma mesa`,icon:t.up===`bia`?`i_equipe`:t.up===`forno`?`i_forno`:`i_melhorias`,cost:n.cost,level:n.level}}return null}var m6=e=>({copo:e>=19?2:1,forno:e>=12?3:2}),h6=()=>({[c3.level]:[{icon:`i_rua`,name:`Padaria e cafeteria`,text:`O segundo andar do prédio está à venda`},{icon:`i_forno`,name:`Forno maior`,text:`Nas melhorias da padaria`},{icon:`d_cafe`,name:`Mais mesas`,text:`Nas melhorias da padaria`}],2:[{color:`#f2d3a4`,name:`Reboco novo`,text:`O pior das paredes já foi consertado`,gift:!0}],4:[{color:`#ffe9b0`,name:`Paredes em ordem`,text:`Nem parece mais um prédio abandonado`,gift:!0}],5:[{icon:`i_equipe`,name:`Bia`,text:`Pode atender o balcão da padaria`}],10:[{icon:`i_gata`,name:`Gata Mimi`,text:`Adotou o mercadinho. Faça um carinho nela`,gift:!0}],12:[{icon:`i_quadro`,name:`Cardápio maior`,text:`Cabe mais um quitute no cardápio do dia`,gift:!0}],19:[{icon:`i_quadro`,name:`Cardápio completo`,text:`Cabe mais uma bebida no cardápio do dia`,gift:!0}],20:[{icon:`i_ipe`,name:`Ipês floridos`,text:`A rua inteira amanheceu amarela`,gift:!0}]});function g6(e){return[...h6()[e]??[],...Object.entries(C4).filter(([,t])=>t.level===e).map(([e,t])=>({icon:`v_`+e,name:t.name,text:`Chegou ao bairro e vai deixar pedidos no mural`,gift:!0})),...x2.filter(t=>t.level===e&&e>1).map(e=>({icon:e.id,name:e.name,text:`Novidade do atacado, em Melhorias`})),...Object.values(a4).filter(t=>t.level===e).map(e=>({icon:`i_equipe`,name:e.name,text:`Quer trabalhar no mercadinho`})),...o4.filter(t=>t.level===e).map(e=>({...e.group===`lights`?{icon:`i_luz`}:{color:e.color},name:e.name,text:`Decoração nova, em Melhorias`})),...w2.filter(t=>t.level===e&&e>1).map(e=>({icon:e.id,name:e.name,text:`Receita nova na padaria`}))]}var _6=(e,t)=>e[Math.floor(t()*e.length)],v6=(e,t)=>e.filter(e=>T2(e).kind===t);function y6(e){let t=m6(wb(e)),n=e.bakery.menu;return[`copo`,`forno`].flatMap(r=>{let i=v6(e.bakery.board.filter(e=>n.includes(e)),r).slice(0,t[r]);return i.length?i:v6(n,r).slice(0,t[r])})}function b6(e,t){if(!e.bakery.menu.includes(t))return!1;let n=y6(e),r=T2(t).kind,i=v6(n,r);return n.includes(t)?i.length<2?!1:(e.bakery.board=n.filter(e=>e!==t),!0):(e.bakery.board=[...i.length>=m6(wb(e))[r]?n.filter(e=>e!==i[0]):n,t],!0)}var x6=e=>y6(e).filter(t=>a3(e.day).bakery.includes(t)),S6=e=>Math.min(3,x6(e).length),C6=(e,t)=>t.filter(t=>a3(e.day).bakery.includes(t)).length*100;function w6(e,t=Math.random){let n=y6(e),r=_6(v6(n,`forno`),t),i=v6(n,`forno`).filter(e=>e!==r);return[_6(v6(n,`copo`),t),r,...i.length&&t()<.3?[_6(i,t)]:[]]}function T6(e,t,n,r=4){return[`copo`,`forno`].flatMap(i=>{let a=w2.filter(t=>t.kind===i&&e.bakery.menu.includes(t.id)).map(e=>e.id),o=a.filter(e=>t.includes(e)),s=a.filter(e=>!t.includes(e)),c=s.map((e,t)=>s[(t+n)%s.length]).slice(0,Math.max(0,r-o.length));return a.filter(e=>o.includes(e)||c.includes(e))})}function E6(e,t){let n=[...t];return e.filter(e=>{let t=n.indexOf(e);return t<0||(n.splice(t,1),!1)})}var eb=e=>e%5%2==1,tb=e=>Array.from({length:Math.max(0,e)},(e,t)=>+eb(t)).reduce((e,t)=>e+t,0),nb=e=>e?300:50,rb=e=>Math.max(5,Math.min(24,6+wb(e)+e.fixtures.length)+a3(e.day).move),ib=e=>Math.max(5,r6(e)+a3(e.day).move),ab=e=>ib(e)+S6(e),ob=e=>a3(e.day).market.filter(t=>e.licences.includes(t)),sb=e=>a3(e.day).bakery.filter(t=>e.bakery.menu.includes(t));function cb(e,t=Math.random){let n=e=>e[Math.floor(t()*e.length)],r=t8(e),i=ob(e),a=[],o=Math.min(new Set([...r,...i]).size,1+Math.floor(t()*3)+ +!!a3(e.day).big);for(let e=0;e<40&&a.length<o;e++){let e=n(i.length&&(!r.length||t()<.5)?i:r);e&&!a.includes(e)&&a.push(e)}return a.length&&t()<.45&&a.push(a[0]),a.sort()}var lb=[`Fácil`,`Média`,`Difícil`],ub={mercado:[[`variedade`,`sacolas`],[`economia`,`sequencia`],[`tudo`,`enxuto`]],padaria:[[`quentes`,`receitas`],[`faltas`,`mesas`,`sobras`],[`sino`,`perfeito`]]},db=(e,t)=>Math.max(t,Math.round(e/t)*t);function fb(e,t,n,r){let i=e.bakery.ovens.length,a=tb(ib(e)-2),o=db(function(e){let t=[...ob(e),...t8(e).length?t8(e):e.licences],n=t.reduce((e,t)=>e+S2(t).price,0)/t.length;return rb(e)*n*(a3(e.day).big?3.2:2.3)}(e)*.75,500),[s,c]={variedade:[Math.max(3,Math.ceil(e.licences.length*.6)),0],sacolas:[4,0],economia:[o,db(o*.5,500)],sequencia:[5,0],tudo:[0,0],enxuto:[1,db(o*.65,500)],quentes:[11+i*3,0],receitas:[Math.max(3,Math.ceil(e.bakery.menu.length*.75)),0],faltas:[2,0],sobras:[ib(e)+3,4],sino:[16+i*6,2],perfeito:[1,10+i*2],mesas:[Math.max(1,Math.ceil(a*.8)),0]}[n];return{id:n,day:e.day,place:t,level:r,goal:s,limit:c,reward:db([800,1800,3500][r]*Math.min(2,1+wb(e)*.05),50)}}var pb=(e,t)=>ub[t].map((n,r)=>fb(e,t,n[(e.day+(e.day*7+r*3>>2))%n.length],r));function mb(e){switch(e.id){case`variedade`:return`Vender ${e.goal} produtos diferentes`;case`sacolas`:return`Arrumar ${e.goal} sacolas sem amassar nada`;case`economia`:return`Vender ${T8(e.goal)} gastando até ${T8(e.limit)} no atacado`;case`sequencia`:return`Arrumar ${e.goal} sacolas seguidas sem amassar nada`;case`tudo`:return`Ninguém sair sem achar o que queria`;case`perfeito`:return`No máximo ${e.goal} cliente sem achar algo e sobrarem até ${e.limit} quitutes`;case`enxuto`:return`No máximo ${e.goal} cliente sem achar algo, gastando até ${T8(e.limit)} no atacado`;case`quentes`:return`Vender ${e.goal} quitutes ainda quentes`;case`receitas`:return`Vender ${e.goal} itens diferentes do cardápio`;case`faltas`:return`No máximo ${e.goal} clientes sem achar o que queriam`;case`sobras`:return`Atender ${e.goal} clientes e sobrarem até ${e.limit} quitutes`;case`mesas`:return`Servir ${e.goal} ${e.goal>1?`mesas`:`mesa`} sem faltar nada na bandeja`;case`sino`:return`Vender ${e.goal} quitutes quentes tocando o sino até ${e.limit} vezes`}}function hb(e,t,n=!1){let r=(t,r,i=!1)=>({text:r,pct:Math.min(1,t/e.goal),state:i?`perdida`:t>=e.goal?`ganha`:n?`perdida`:`valendo`}),i=(i,a,o,s=o)=>{let c=r(i,a,s);return s?c:n?{...c,state:i>=e.goal&&!o&&!t.early?`ganha`:`perdida`}:{...c,state:`valendo`}},a=(e,r,i=!1)=>({text:e,pct:+!r,state:r?`perdida`:n?i||t.early||!t.served?`perdida`:`ganha`:`valendo`}),o=`${t.unhappy} sem achar algo`;switch(e.id){case`variedade`:case`receitas`:return r(t.kinds.length,`${t.kinds.length} de ${e.goal}`);case`sacolas`:return r(t.bags,`${t.bags} de ${e.goal}`);case`sequencia`:return r(t.streak,`${t.streak} de ${e.goal} seguidas`);case`quentes`:return r(t.hot,`${t.hot} de ${e.goal}`);case`mesas`:return r(t.trays,`${t.trays} de ${e.goal}`);case`economia`:return i(t.sales,`${T8(t.sales)} vendidos, ${T8(t.spent)} gastos`,t.spent>e.limit);case`sino`:return i(t.hot,`${t.hot} de ${e.goal}, sino ${t.bells} de ${e.limit}`,t.bells>e.limit);case`sobras`:return i(t.served,`${t.served} de ${e.goal} clientes, ${t.rest} no balcão`,t.rest>e.limit,!1);case`tudo`:return a(o,t.unhappy>0);case`faltas`:return a(o,t.unhappy>e.goal);case`enxuto`:return a(`${o}, ${T8(t.spent)} gastos`,t.unhappy>e.goal||t.spent>e.limit);case`perfeito`:return a(`${o}, ${t.rest} no balcão`,t.unhappy>e.goal,t.rest>e.limit)}}var gb=e=>{let t=pb(e,`mercado`);return e.bakery.owned?pb(e,`padaria`).map((n,r)=>(e.day+r)%2?n:t[r]):t},_b=e=>e.today.stock-(e.today.baked??0),vb=(e,t)=>!([`economia`,`enxuto`].includes(t.id)&&_b(e)>t.limit);function yb(e,t){let n=e.bet;if(!n)return null;let r=hb(n,t,!0).state===`ganha`;return e.bet=null,r&&(e.money+=n.reward,e.today.extra+=n.reward,e.xp+=[4,8,15][n.level],e.betsWon++),{text:mb(n),won:r,reward:n.reward}}var bb=e=>(x2.find(t=>t.id===e)??w2.find(t=>t.id===e)??T2(e)).name,xb=e=>Array.from({length:e4[e].sections},()=>({product:null,qty:0}));function Sb(){let e={slot:0,kind:`shelf`,sections:xb(`shelf`)},t={slot:3,kind:`banca`,sections:xb(`banca`)};return e.sections[2]={product:`arroz`,qty:4},e.sections[3]={product:`cafe`,qty:3},t.sections[0]={product:`pao`,qty:5},t.sections[1]={product:`banana`,qty:0},{v:1,money:12e3,xp:0,day:1,stock:{pao:8,arroz:4},boxes:[`banana`,`cafe`],fixtures:[e,t],licences:x2.filter(e=>e.licence===0).map(e=>e.id),staff:[],owned:[`creme`,`taco`],wall:`creme`,floor:`taco`,flags:!1,lights:!1,muted:!1,music:!0,orders:[`visita`],doneOrders:[],hearts:{},missions:[{id:`carinho`,goal:3,done:0,reward:600},{id:`repor`,goal:30,done:0,reward:1200},{id:`caixa`,goal:4,done:0,reward:1500}],lastMissions:[],today:{stock:0,invest:0,extra:0},best:0,place:`mercado`,bakery:s3(),bet:null,betsWon:0,briefed:``,tuto:{mercado:-1,padaria:0}}}var Cb=e=>15*e*(e-1);function wb(e){let t=1;for(;e.xp>=Cb(t+1);)t++;return t}function Tb(e,t,n=`invest`){return e.money<t?!1:(e.money-=t,e.today[n]+=t,!0)}function Eb(e,t){return!t.product||t.qty>=10||!(e.stock[t.product]>0)?!1:(e.stock[t.product]--,t.qty++,v4(e,`repor`),!0)}function e8(e,t,n,r){if(r&&(S2(r).kind!==t.kind||!e.licences.includes(r)))return!1;let i=t.sections[n];return i.product&&(e.stock[i.product]=(e.stock[i.product]??0)+i.qty),t.sections[n]={product:r,qty:0},!0}var t8=e=>[...new Set(e.fixtures.flatMap(e=>e.sections.map(e=>e.product)).filter(e=>!!e))];function n8(e,t,n=Math.random()){let r=e.fixtures.flatMap(e=>e.sections.flatMap((n,r)=>n.product===t&&n.qty>0?[{f:e,i:r}]:[]));return r[Math.floor(n*r.length)]??null}function r8(e,t){for(let n of e.fixtures){let e=n.sections.findIndex(e=>e.product===t);if(e>=0)return{f:n,i:e}}return null}var i8=(e,t)=>e4[t].cost+Math.max(0,e.fixtures.length-2)*3e3;function a8(e,t,n){return e.fixtures.some(e=>e.slot===t)||i4[t].wall===(n===`banca`)||!Tb(e,i8(e,n))?!1:(e.fixtures.push({slot:t,kind:n,sections:xb(n)}),!0)}function o8(e,t,n,r,i){let a=e.fixtures[t],o=e.fixtures[r];if(a.kind!==o.kind||t===r&&n===i)return!1;let s=a.sections[n];return a.sections[n]=o.sections[i],o.sections[i]=s,!0}function s8(e,t,n){let r=e.fixtures[t];if(!i4[n]||n===r.slot||i4[n].wall!==i4[r.slot].wall)return!1;let i=e.fixtures.find(e=>e.slot===n);return i&&(i.slot=r.slot),r.slot=n,!0}function c8(e){for(let t of Object.keys(e4)){let n=e.fixtures.filter(e=>e.kind===t).sort((e,t)=>i4[e.slot].x-i4[t.slot].x),r=n.flatMap(e=>e.sections),i=x2.filter(e=>e.kind===t).flatMap(e=>{let t=r.filter(t=>t.product===e.id);return t.length?[{id:e.id,spots:t.length,qty:t.reduce((e,t)=>e+t.qty,0)}]:[]});i.sort((e,t)=>t.spots%2==e.spots%2?0:e.spots%2-t.spots%2);let a=i.flatMap(e=>Array.from({length:e.spots},(t,n)=>({product:e.id,qty:Math.floor((e.qty+e.spots-1-n)/e.spots)}))),o=0;for(let e of n)e.sections=e.sections.map(()=>a[o++]??{product:null,qty:0})}}var l8=e=>JSON.stringify(e.fixtures);function u8(e,t){JSON.parse(t).forEach((t,n)=>{e.fixtures[n].slot=t.slot,e.fixtures[n].sections=t.sections})}function d8(e,t){return e.staff.includes(t)||wb(e)<a4[t].level||!Tb(e,a4[t].cost)?!1:(e.staff.push(t),!0)}function f8(e,t){let n=o4.find(e=>e.id===t);if(!e.owned.includes(t)){if(wb(e)<(n.level??1)||!Tb(e,n.cost))return!1;if(e.owned.push(t),n.group===`flags`||n.group===`lights`)return e[n.group]=!0,!0}return n.group===`flags`||n.group===`lights`?e[n.group]=!e[n.group]:e[n.group]=t,!0}var p8=e=>e.reduce((e,t)=>e+S2(t).price,0);function m8(e){let t=e.findIndex(e=>S2(e).fragile);return t>0&&e.slice(t).every(e=>S2(e).fragile)}function h8(e,t=Math.random()){let n=[500,1e3,2e3,5e3,1e4,2e4].filter(t=>t>=e);return n[t<.65?0:Math.min(1,n.length-1)]}function g8(e,t,n=0){let r=function(e,t){let n=n3(e.day);return n?t.filter(e=>n.wants.includes(e)).length*50:0}(e,t);e.money+=p8(t)+n+r,e.xp+=t.length+2,v4(e,`clientes`);for(let n of t)v4(e,`vender`,1,n);return r}function _8(e,t=Math.random){for(;e.orders.length<3;){let n=e.orders.map(e=>E4(e).who),r=T4.filter(t=>wb(e)>=(C4[t.who].level??1)&&!n.includes(t.who)&&!e.doneOrders.includes(t.id)&&Object.keys(t.items).every(t=>e.licences.includes(t)));if(!r.length)break;e.orders.push(r[Math.floor(t()*r.length)].id)}e.doneOrders=[]}var v8=(e,t)=>(e.stock[t]??0)+e.fixtures.reduce((e,n)=>e+n.sections.reduce((e,n)=>e+(n.product===t?n.qty:0),0),0),y8=(e,t)=>Object.entries(t.items).every(([t,n])=>v8(e,t)>=n),b8=e=>e.orders.map(e=>E4(e)).filter(t=>y8(e,t)),x8=e=>Math.ceil(Object.entries(e.items).reduce((e,[t,n])=>e+S2(t).price*n,0)*1.4/50)*50;function S8(e,t,n=Math.random()){let r=e.orders.includes(t)?E4(t):void 0;if(!r||!y8(e,r))return null;for(let[t,n]of Object.entries(r.items)){let r=n,i=Math.min(r,e.stock[t]??0);i&&(e.stock[t]-=i,r-=i);for(let n of e.fixtures)for(let e of n.sections)if(r&&e.product===t){let t=Math.min(r,e.qty);e.qty-=t,r-=t}}e.orders=e.orders.filter(e=>e!==t),e.doneOrders.push(t);let i=x8(r),a=Object.values(r.items).reduce((e,t)=>e+t,0);e.money+=i,e.xp+=a+5,e.today.extra+=i,v4(e,`pedido`),e.hearts[r.who]=(e.hearts[r.who]??0)+1;let o=e.hearts[r.who]%3==0?e.licences[Math.floor(n*e.licences.length)]:null;return o&&e.boxes.push(o),{order:r,who:C4[r.who],reward:i,gift:o}}function C8(e){let t=e.boxes.length+Object.values(e.stock).reduce((e,t)=>e+t,0)+e.fixtures.reduce((e,t)=>e+t.sections.reduce((e,t)=>e+t.qty,0),0);return e.money>=1500||t>4?!1:(e.money+=4e3,!0)}function w8(e,t=[]){let n=structuredClone(e);for(let e of t.flat())n.stock[e]=(n.stock[e]??0)+1;return JSON.stringify(n)}var T8=e=>`R$\xA0`+(e/100).toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2}),E8=new z;function ex(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;E8.copy(t),E8[r]=0,E8.normalize();let l=.5*o/(o+s),u=1-E8.angleTo(e)/c;return Math.sign(E8[n])===1?u*l:s/(o+s)+l+l*(1-u)}var tx=class e extends xu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ex(m,c,`z`,`y`,i,n),f[a+1]=1-ex(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ex(m,c,`z`,`y`,i,n),f[a+1]=1-ex(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ex(m,c,`x`,`z`,i,e),f[a+1]=ex(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ex(m,c,`x`,`z`,i,e),f[a+1]=1-ex(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ex(m,c,`x`,`y`,i,e),f[a+1]=1-ex(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ex(m,c,`x`,`y`,i,e),f[a+1]=1-ex(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function nx(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new nc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=rx(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=rx(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function rx(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ge:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fs(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var ix=256,ax=4,ox={arroz:0,feijao:1,farofa:2,cafe:3,leite:4,sabao:5,guarana:6,pacoca:7,queijo:8,picole:9,goiabada:10,acai:11,pipoca:12,branco:15},sx=document.createElement(`canvas`);sx.width=sx.height=ix*ax;var W=sx.getContext(`2d`);W.fillStyle=`#fff`,W.fillRect(0,0,sx.width,sx.height);var cx=new _u(sx);cx.colorSpace=xn,cx.anisotropy=8;function lx(e,t,n){let r=ox[e],i=.015;return[(r%ax+i+t*(1-2*i))/ax,1-(Math.floor(r/ax)+1-i-n*(1-2*i))/ax]}var ux=(e,t,n,r,i,a=``,o=224)=>{W.font=`800 ${r}px "Baloo 2"`,W.textAlign=`center`,W.textBaseline=`middle`,a&&(W.strokeStyle=a,W.lineWidth=r*.24,W.lineJoin=`round`,W.strokeText(e,t,n,o)),W.fillStyle=i,W.fillText(e,t,n,o)},dx=(e,t,n,r,i,a=0)=>{W.fillStyle=i,W.beginPath(),W.ellipse(e,t,n,r,a,0,7),W.fill()},fx=(e,t,n,r,i,a=0)=>{W.fillStyle=i,W.beginPath(),W.roundRect(e,t,n,r,a),W.fill()},px={arroz(){fx(0,0,256,256,`#fbfaf2`),fx(0,0,256,44,`#2468c4`),fx(0,212,256,44,`#2468c4`),fx(0,44,256,9,`#ffd23f`),fx(0,203,256,9,`#ffd23f`),ux(`ARROZ`,128,92,72,`#d9362b`,`#fff`),ux(`Tio Beto`,128,24,36,`#fff`),dx(128,152,52,26,`#fff`);for(let e=0;e<26;e++)dx(88+e*37%82,134+e*23%24,7,3,e%2?`#e9dfc4`:`#fffdf2`,e);W.fillStyle=`#2468c4`,W.beginPath(),W.moveTo(66,154),W.lineTo(190,154),W.quadraticCurveTo(180,198,128,198),W.quadraticCurveTo(76,198,66,154),W.fill()},feijao(){fx(0,0,256,256,`#b52f27`),fx(0,0,256,60,`#8c1f1b`),dx(128,150,104,82,`#ffe3a3`),ux(`Da Roça`,128,32,42,`#ffd23f`),ux(`FEIJÃO`,128,112,66,`#7a2417`,`#fff3cf`);for(let e=0;e<9;e++){let t=74+e%5*27+(e>4?13:0),n=164+(e>4?30:0);dx(t,n,15,10,e%2?`#7d3d22`:`#96512e`,.5),dx(t-4,n-3,4,2.5,`#d9a071`,.5)}},farofa(){fx(0,0,256,256,`#f2a92e`);for(let e=-2;e<9;e++)W.fillStyle=`#f7bd50`,W.beginPath(),W.moveTo(e*44,256),W.lineTo(e*44+22,256),W.lineTo(e*44+90,0),W.lineTo(e*44+68,0),W.fill();ux(`da Vó`,128,34,44,`#8a2a18`),ux(`FAROFA`,128,88,64,`#fff`,`#c2331f`),fx(150,156,98,17,`#5b3a26`,8),dx(108,170,78,36,`#43332c`),dx(108,162,66,27,`#ffd97a`);for(let e=0;e<16;e++)dx(56+e*41%104,150+e*17%24,5,4,[`#e08c2a`,`#c9402c`,`#6aa345`][e%3])},cafe(){fx(0,0,256,256,`#7d1d1a`),fx(0,168,256,88,`#4a2415`),fx(0,162,256,8,`#e9b44c`),ux(`do Zé`,128,36,44,`#ffd98a`),ux(`CAFÉ`,128,96,88,`#fff3d9`,`#4a1210`),fx(76,172,90,56,`#fff3d9`,18),W.strokeStyle=`#fff3d9`,W.lineWidth=12,W.beginPath(),W.arc(170,194,18,-1.4,1.4),W.stroke(),dx(121,175,40,9,`#5b2f1a`),dx(120,238,66,8,`#e9b44c`),W.strokeStyle=`#fff3d9`,W.lineWidth=6,W.lineCap=`round`;for(let e of[106,134])W.beginPath(),W.moveTo(e,160),W.quadraticCurveTo(e-12,150,e,140),W.stroke()},leite(){fx(0,0,256,256,`#ffffff`),fx(0,166,256,90,`#7cc36a`),dx(60,170,90,24,`#8fd07c`),fx(0,0,256,62,`#2f8fd9`),ux(`Malhada`,128,34,46,`#fff`),ux(`LEITE`,128,100,74,`#1f63a8`),dx(128,184,46,38,`#fff`),dx(94,158,17,10,`#3b3138`,.6),dx(162,158,17,10,`#fff`,-.6),dx(108,172,17,20,`#3b3138`),dx(128,206,35,20,`#ffb3ae`),dx(116,206,5,7,`#a85a5a`),dx(140,206,5,7,`#a85a5a`),dx(110,176,6,8,`#fff`),dx(147,176,6,8,`#3b3138`)},sabao(){fx(0,0,256,256,`#2747b8`),W.fillStyle=`#ff7a2f`,W.beginPath();for(let e=0;e<32;e++){let t=e*Math.PI/16,n=e%2?84:116;W.lineTo(128+Math.cos(t)*n,122+Math.sin(t)*n)}W.fill(),dx(128,122,78,70,`#ffd23f`),ux(`Cheirim`,128,108,58,`#2747b8`,`#fff`,200),ux(`sabão em pó`,128,152,30,`#c2331f`);for(let[e,t,n]of[[36,214,24],[78,232,17],[210,210,28],[176,236,15],[28,34,18],[224,40,22]])dx(e,t,n,n,`#bfe3ff`),dx(e-n*.3,t-n*.3,n*.32,n*.32,`#fff`)},guarana(){fx(0,0,256,256,`#e8402c`),fx(0,0,256,34,`#ffd23f`),fx(0,222,256,34,`#ffd23f`),ux(`GUARANÁ`,128,80,58,`#fff`,`#8c1a14`),ux(`do Boto`,128,126,38,`#ffe48a`);for(let e of[84,128,172])dx(e,182,23,25,`#b51f17`),dx(e,184,14,16,`#fff`),dx(e,187,8,10,`#2b1a1a`)},pacoca(){fx(0,0,256,256,`#ffd76a`),fx(0,196,256,60,`#d9362b`),ux(`PAÇOCA`,128,62,62,`#a62a1c`,`#fff6dd`),ux(`Dona Zefa`,128,228,42,`#fff`);for(let[e,t]of[[92,-.3],[164,.3]])dx(e-14,132,26,24,`#c98a4b`,t),dx(e+15,142,30,27,`#c98a4b`,t),dx(e-14,128,9,6,`#e3b27a`,t),dx(e+14,136,11,7,`#e3b27a`,t)},queijo(){fx(0,0,256,256,`#fdf6df`),fx(0,46,256,164,`#2f8f5b`),fx(0,38,256,9,`#e9b44c`),fx(0,209,256,9,`#e9b44c`),ux(`QUEIJO`,128,98,66,`#fff`),ux(`minas`,128,162,62,`#ffe48a`)},picole(){fx(0,0,256,256,`#ff6f91`),W.fillStyle=`#ffd9e3`;for(let e=0;e<6;e++)W.beginPath(),W.moveTo(e*52-30,256),W.lineTo(e*52-8,256),W.lineTo(e*52+72,0),W.lineTo(e*52+50,0),W.fill();dx(128,120,96,62,`#fff`),ux(`Gelim`,128,112,66,`#e0315c`),ux(`morango`,128,154,32,`#5aa04a`)},goiabada(){fx(0,0,256,256,`#c8283c`),fx(0,0,256,54,`#2f8a4c`),fx(0,54,256,8,`#ffd23f`),ux(`Cascão`,128,30,40,`#fff`),ux(`GOIABADA`,128,98,50,`#fff3cf`,`#7a1220`);for(let e of[86,170]){dx(e,180,44,42,`#7fb84a`),dx(e,180,36,34,`#ff7f8c`),dx(e,180,20,19,`#e8485e`);for(let t=0;t<6;t++)dx(e+Math.cos(t)*11,180+Math.sin(t)*10,3,3,`#ffe6b0`)}},acai(){fx(0,0,256,256,`#5a2a78`),fx(0,188,256,68,`#3f9b52`),ux(`AÇAÍ`,128,74,84,`#fff`,`#35154c`),ux(`da Ilha`,128,224,42,`#fff`);for(let[e,t]of[[80,146],[112,158],[144,142],[176,156],[128,130]])dx(e,t,18,18,`#2c1140`),dx(e-5,t-6,5,4,`#a87fc8`)},pipoca(){fx(0,0,256,256,`#fffaf0`);for(let e=0;e<4;e++)fx(e*64,0,32,256,`#e0453a`);dx(128,104,104,44,`#ffd23f`),ux(`PIPOCA`,128,108,60,`#b52a20`,`#fff`);for(let[e,t]of[[74,200],[108,184],[142,202],[176,186],[128,218]])dx(e,t,19,16,`#fff6d8`),dx(e+9,t-8,11,10,`#fff`),dx(e-2,t+3,5,4,`#f0b84a`)}},mx=t({GEO:()=>i5,MAT:()=>yx,Person:()=>a7,TIER:()=>l5,arch:()=>Sx,ball:()=>q,box:()=>K,canvasTexture:()=>u7,cartonMesh:()=>y5,counterMesh:()=>v5,cyl:()=>J,dogBed:()=>o7,fixtureMesh:()=>_5,floorTexture:()=>d7,itemOffset:()=>f5,itemScale:()=>u5,leafyPlant:()=>x5,makeCat:()=>c7,makeDog:()=>s7,makeLift:()=>l7,mesh:()=>Y,ornament:()=>C5,palletMesh:()=>b5,part:()=>G,pavementTexture:()=>f7,pill:()=>hx,randomLook:()=>T5,sectionCenter:()=>d5,slab:()=>xx,thumbnails:()=>c5,toon:()=>vx,waterFilter:()=>S5});function G(e,t,n=0,r=0,i=0,a={}){let o=e.index?e.toNonIndexed():e,s=o.attributes.uv,c=o.attributes.position.count,l=new Float32Array(c*2);for(let e=0;e<c;e++)l.set(a.label?lx(a.label,s.getX(e),s.getY(e)):lx(`branco`,.5,.5),e*2);o.setAttribute(`uv`,new fs(l,2)),o.applyMatrix4(new bi().compose(new z(n,r,i),new Tr().setFromEuler(new ra(...a.r??[0,0,0])),new z(...a.s??[1,1,1])));let u=new V(t),d=o.attributes.position.count,f=new Float32Array(d*3);for(let e=0;e<d;e++)f.set([u.r,u.g,u.b],e*3);return o.setAttribute(`color`,new fs(f,3)),o}var K=(e,t,n,r=.03)=>new tx(e,t,n,2,Math.min(r,e/2.01,t/2.01,n/2.01)),q=(e,t=14)=>new hp(e,t,Math.ceil(t*.7)),J=(e,t,n,r=14)=>new wu(e,t,n,r),hx=(e,t)=>new Su(e,t,4,12),gx=e=>nx(e),_x=new eu(new Uint8Array([105,135,215,255,255]),5,1,tt);_x.magFilter=_x.minFilter=se,_x.needsUpdate=!0;var vx=(e={})=>new em({gradientMap:_x,...e}),yx=vx({vertexColors:!0,map:cx}),bx=new sl({color:`#33262f`,side:1});bx.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + normal * 0.014;`)};var Y=(e,t=!1)=>{let n=new H(gx(e),yx);return n.castShadow=n.receiveShadow=!0,t&&n.add(new H(n.geometry,bx)),n};function xx(e,t,n,r,i=.03){let a=Math.min(i,n/2.1),o=e/2-a,s=t/2-a,c=Math.max(.01,Math.min(r,o,s)-a/2),l=new Sd;l.moveTo(-o+c,-s),l.lineTo(o-c,-s),l.absarc(o-c,-s+c,c,-Math.PI/2,0,!1),l.lineTo(o,s-c),l.absarc(o-c,s-c,c,0,Math.PI/2,!1),l.lineTo(-o+c,s),l.absarc(-o+c,s-c,c,Math.PI/2,Math.PI,!1),l.lineTo(-o,-s+c),l.absarc(-o+c,-s+c,c,Math.PI,Math.PI*1.5,!1);let u=new sp(l,{depth:n-2*a,bevelSize:a,bevelThickness:a,bevelSegments:3,curveSegments:8});return u.translate(0,0,a),u.rotateX(-Math.PI/2),u}function Sx(e,t,n,r,i){let a=new Sd;return a.moveTo(e,n),a.lineTo(t,n),a.lineTo(t,r-i),a.absarc(t-i,r-i,i,0,Math.PI/2,!1),a.lineTo(e+i,r),a.absarc(e+i,r-i,i,Math.PI/2,Math.PI,!1),a.lineTo(e,n),a}function Cx(e,t,n,r,i,a,o=.12){let s=e/t;return Array.from({length:t},(t,c)=>{let l=-e/2+s*(c+.5),u=c%2?i:a;return[G(K(s,o,.05,.012),u,l,n,r),G(J(s/2,s/2,.05,18),u,l,n-o/2,r,{r:[Math.PI/2,0,0]})]}).flat()}function wx(e,t,n,r){let i=new dp(e,t,8,8),a=i.attributes.position;for(let r=0;r<a.count;r++){let i=a.getX(r)/e*2,o=a.getY(r)/t*2;a.setZ(r,n/2*Math.sqrt(Math.max(0,(1-i**4)*(1-o**6)))),a.setX(r,a.getX(r)*(1-.06*o*o))}return r||i.rotateY(Math.PI),i.computeVertexNormals(),i}var Tx=(e,t,n)=>[G(wx(.2,.27,.14,!0),`#ffffff`,0,.137,0,{label:e}),G(wx(.2,.27,.14,!1),t,0,.137,0),G(K(.18,.03,.014,.005),n,0,.278,0)],Ex=(e,t,n,r)=>G(new wu(t,t,n,14,1,!0,-1.25,2.5),`#ffffff`,0,r,0,{label:e}),e5=(e,t,n,r,i)=>G(new dp(t,n),`#ffffff`,0,r,i,{label:e}),t5=(e,t,n=16)=>G(new up(e.map(e=>new R(...e)),n),t),n5={pao:()=>[G(hx(.066,.075),`#d98a38`,0,.066,0,{r:[0,0,Math.PI/2],s:[1,1,1.05]}),G(hx(.024,.09),`#ffdc98`,0,.118,.004,{r:[0,0,Math.PI/2]}),G(hx(.012,.1),`#b96a22`,0,.127,.022,{r:[0,0,Math.PI/2]})],banana:()=>[-1,0,1].flatMap(e=>[G(new gp(.1,.031,8,12,2.1),e?`#ffd02e`:`#ffdb55`,0,.135+e*.012,e*.05,{r:[0,0,-Math.PI/2-1.05]}),G(q(.031,8),`#7b5a22`,-.087,.086+e*.012,e*.05),G(J(.014,.024,.06,8),`#9aa03a`,.098,.11+e*.012,e*.05,{r:[0,0,-.3]})]),arroz:()=>Tx(`arroz`,`#fbfaf2`,`#2468c4`),feijao:()=>Tx(`feijao`,`#b52f27`,`#8c1f1b`),farofa:()=>Tx(`farofa`,`#f2a92e`,`#c2331f`),cafe:()=>[G(K(.17,.23,.115,.014),`#7d1d1a`,0,.115,0),e5(`cafe`,.156,.21,.115,.0585),G(K(.15,.05,.035,.012),`#5e1512`,0,.245,0),G(K(.1,.014,.045,.005),`#e9b44c`,0,.262,0)],leite:()=>[G(K(.15,.24,.13,.01),`#ffffff`,0,.12,0),e5(`leite`,.142,.226,.12,.066),G(J(.095,.095,.146,3),`#2f8fd9`,0,.262,0,{r:[Math.PI/2,0,0],s:[.89,1,.65]}),G(K(.15,.035,.014,.004),`#ffffff`,0,.325,0),G(J(.026,.026,.03,12),`#e0402f`,0,.278,.05,{r:[.8,0,0]})],tomate:()=>[G(q(.09),`#e8402c`,0,.08,0,{s:[1,.88,1]}),...[0,1,2,3].map(e=>G(K(.075,.012,.022,.005),`#3f9b45`,0,.158,0,{r:[0,e*.785,0]}))],guarana:()=>[t5([[0,0],[.066,.004],[.074,.03],[.074,.2],[.06,.25],[.028,.305],[.026,.335],[0,.335]],`#157a42`),G(J(.0755,.0755,.105,16),`#e8402c`,0,.135,0),Ex(`guarana`,.077,.105,.135),G(J(.034,.034,.035,12),`#ffd23f`,0,.345,0)],pacoca:()=>[G(J(.083,.078,.17,18),`#e2b170`,0,.085,0),Ex(`pacoca`,.0845,.13,.085),G(J(.09,.09,.045,20),`#d9362b`,0,.19,0),G(J(.075,.085,.014,20),`#ee5a4c`,0,.217,0)],laranja:()=>[G(q(.09),`#ff9a1f`,0,.088,0),G(K(.06,.012,.03,.005),`#4aa03f`,.025,.178,0,{r:[0,.4,.25]})],queijo:()=>[0,.105].flatMap(e=>[G(J(.094,.094,.098,20),`#fdf6df`,0,.05+e,0),Ex(`queijo`,.0955,.08,.05+e),G(J(.06,.06,.004,18),`#2f8f5b`,0,.1+e,0)]),coxinha:()=>[G(q(.08),`#d98a32`,0,.075,0),G(new Tu(.068,.15,14),`#d98a32`,0,.155,0),G(J(.085,.055,.04),`#fff6e2`,0,.02,0)],picole:()=>[G(wx(.17,.29,.09,!0),`#ffffff`,0,.147,0,{label:`picole`}),G(wx(.17,.29,.09,!1),`#ff6f91`,0,.147,0),G(K(.15,.022,.01,.004),`#e0315c`,0,.292,0),G(K(.15,.022,.01,.004),`#e0315c`,0,.01,0)],sabao:()=>[G(K(.185,.27,.09,.01),`#2747b8`,0,.135,0),e5(`sabao`,.176,.257,.135,.0458),G(K(.187,.02,.092,.006),`#ff7a2f`,0,.26,0)],milho:()=>[G(hx(.05,.14),`#ffd640`,0,.075,0,{r:[0,0,Math.PI/2]}),G(new Tu(.066,.17,10),`#6fb344`,-.075,.07,0,{r:[0,0,-Math.PI/2]}),G(K(.12,.02,.06,.01),`#86c65a`,-.04,.035,.03,{r:[.3,.2,0]})],brigadeiro:()=>[G(J(.085,.055,.06),`#e8506e`,0,.03,0),G(q(.07),`#4b2616`,0,.09,0),...[[0,.16,0],[.04,.14,.03],[-.04,.14,.02],[.01,.13,.055],[-.01,.13,-.05]].map((e,t)=>G(K(.03,.012,.012,.004),[`#ffd23f`,`#fff`,`#5bc3e8`][t%3],e[0],e[1],e[2],{r:[0,t,0]}))],goiabada:()=>[G(J(.098,.098,.15,24),`#c8283c`,0,.082,0),Ex(`goiabada`,.0995,.13,.082),G(J(.103,.103,.014,24),`#e2c069`,0,.007,0),G(J(.103,.103,.016,24),`#f0d48a`,0,.16,0),G(J(.08,.08,.006,22),`#d9b45c`,0,.169,0)],acai:()=>[t5([[0,0],[.075,.004],[.09,.17],[0,.17]],`#5a2a78`),Ex(`acai`,.0905,.13,.088),G(J(.098,.098,.026,22),`#ffffff`,0,.183,0),G(J(.08,.08,.008,22),`#e9def2`,0,.199,0)],pipoca:()=>[G(K(.17,.2,.11,.012),`#e0453a`,0,.1,0),e5(`pipoca`,.16,.19,.1,.0562),...[[-.055,.21,.02],[0,.225,-.01],[.055,.21,.02],[-.03,.235,.02],[.03,.238,.01],[0,.25,.015],[-.055,.212,-.03],[.052,.214,-.03]].map((e,t)=>G(q(.034,8),t%3?`#fff8e2`:`#ffe9a8`,e[0],e[1],e[2]))],pamonha:()=>[G(K(.2,.09,.12,.035),`#c9d873`,0,.05,0),G(K(.15,.03,.125,.015),`#ffd95e`,0,.09,0),...[-1,1].map(e=>G(new Tu(.05,.08,10),`#b3c65a`,e*.115,.06,0,{r:[0,0,-e*Math.PI/2],s:[1,1,.8]})),G(K(.02,.102,.128,.008),`#e8dfae`,-.045,.053,0),G(K(.02,.102,.128,.008),`#e8dfae`,.045,.053,0)]},r5=(e,t)=>[t5([[0,0],[.058,.004],[.075,.16],[.07,.16],[0,.155]],e),G(J(.068,.068,.012,16),t,0,.158,0),G(new gp(.075,.008,6,18),`#ffffff`,0,.172,0,{r:[Math.PI/2,0,0]})];Object.assign(n5,{b_pao:n5.pao,b_coxinha:n5.coxinha,b_queijo:()=>[G(q(.092,16),`#f3c25c`,0,.075,0,{s:[1,.84,1]}),...[[.03,.146,.02],[-.04,.13,.03],[0,.12,.066],[.05,.105,.052]].map(e=>G(q(.017,8),`#d98f35`,e[0],e[1],e[2],{s:[1,.5,1]}))],b_bolo:()=>[G(K(.19,.11,.14,.02),`#ffd04f`,0,.056,0),G(K(.196,.035,.146,.016),`#c67a34`,0,.118,0),G(K(.15,.012,.1,.005),`#ffe9b8`,0,.138,0)],b_sonho:()=>[G(q(.095,16),`#d88e45`,0,.045,0,{s:[1,.5,1]}),G(J(.088,.088,.034,20),`#ffe48f`,0,.075,0),G(q(.093,16),`#e3a058`,0,.105,0,{s:[1,.5,1]}),G(q(.066,14),`#fffaf0`,0,.132,0,{s:[1,.36,1]})],b_pudim:()=>[G(J(.1,.1,.014,20),`#fffaf0`,0,.008,0),G(J(.066,.086,.1,20),`#ffcf62`,0,.066,0),G(J(.068,.07,.028,20),`#a4511c`,0,.122,0),G(J(.022,.022,.03,12),`#7c3a12`,0,.124,0)],b_torrada:()=>[-.055,0,.055].flatMap((e,t)=>[G(K(.17,.15,.03,.03),`#b8702c`,0,.08,e,{r:[-.22,0,t*.05]}),G(K(.13,.11,.034,.025),`#eebf74`,0,.08,e,{r:[-.22,0,t*.05]})]),d_cafe:()=>[G(J(.105,.08,.014,22),`#ffffff`,0,.008,0),t5([[0,.014],[.045,.016],[.066,.1],[.06,.1],[0,.092]],`#ffffff`),G(J(.058,.058,.01,18),`#5a2d17`,0,.093,0),G(new gp(.026,.009,6,12),`#ffffff`,.075,.06,0)],d_espresso:()=>[G(J(.085,.065,.012,22),`#e07a52`,0,.007,0),t5([[0,.012],[.036,.014],[.05,.075],[.045,.075],[0,.07]],`#e07a52`),G(J(.044,.044,.008,18),`#3f1d0d`,0,.069,0),G(J(.026,.026,.004,14),`#b9743a`,0,.075,0),G(new gp(.02,.008,6,12),`#e07a52`,.057,.046,0)],d_capu:()=>[G(J(.12,.09,.014,22),`#7fc0b0`,0,.008,0),t5([[0,.014],[.05,.016],[.088,.09],[.08,.09],[0,.082]],`#7fc0b0`),G(q(.078,18),`#fffaf0`,0,.09,0,{s:[1,.42,1]}),G(J(.04,.044,.006,14),`#b5713a`,0,.122,0),G(new gp(.03,.01,6,12),`#7fc0b0`,.096,.058,0)],d_gelado:()=>[...r5(`#a8703f`,`#e9cfa6`),G(K(.05,.05,.05,.01),`#e8f8ff`,-.022,.165,.014,{r:[.4,.5,.2]}),G(K(.045,.045,.045,.01),`#d3effb`,.03,.16,-.02,{r:[.2,1,.5]}),G(J(.008,.008,.2,8),`#3f8f7c`,.03,.2,.03,{r:[.1,0,-.25]})],d_choco:()=>[G(J(.11,.085,.014,22),`#ffe3b0`,0,.008,0),t5([[0,.014],[.06,.016],[.07,.13],[.062,.13],[0,.12]],`#e4574c`),G(J(.06,.06,.01,18),`#4b2413`,0,.121,0),G(q(.042,14),`#fffaf0`,-.012,.135,0,{s:[1,.6,1]}),G(K(.026,.026,.026,.008),`#ffc2d2`,.032,.137,.02),G(new gp(.032,.01,6,12),`#e4574c`,.082,.072,0)],d_vitamina:()=>[...r5(`#ffe9a6`,`#fff6d8`),G(new gp(.03,.013,8,14),`#ffd02e`,.062,.178,.02),G(J(.03,.03,.014,14),`#fff3c4`,.062,.178,.02,{r:[Math.PI/2,0,0]}),G(J(.008,.008,.2,8),`#4f9d6a`,-.02,.2,0,{r:[0,0,.25]})],d_pingado:()=>r5(`#c98e5c`,`#f3dcb8`),d_suco:()=>[...r5(`#ff9f2a`,`#ffc04a`),G(J(.008,.008,.2,8),`#ee5a4c`,.025,.2,0,{r:[0,0,-.25]})]});var i5={};function a5(e,t,n,r=1){let i=i=>[e+i[0]*r,t+i[1]*r,n+i[2]*r];return[G(q(.17*r,18),`#fffaf2`,...i([0,0,0]),{s:[1.08,.92,.95]}),G(q(.1*r,12),`#e8944a`,...i([-.085,.07,.03]),{s:[1,.9,1]}),G(q(.1*r,12),`#4b3a3a`,...i([.09,.07,.03]),{s:[1,.9,1]}),...[-1,1].flatMap(e=>[G(new Tu(.062*r,.11*r,4),e<0?`#e8944a`:`#4b3a3a`,...i([e*.1,.17,-.01]),{r:[0,Math.PI/4,-e*.25]}),G(K(.055*r,.013*r,.014*r,.005*r),`#33262f`,...i([e*.068,.012,.158]),{r:[0,0,e*.22]}),G(q(.022*r,8),`#ffb3ae`,...i([e*.11,-.035,.128]),{s:[1.2,.7,.5]})]),G(q(.018*r,8),`#e8788a`,...i([0,-.02,.166])),G(q(.045*r,10),`#ffffff`,...i([0,-.05,.138]),{s:[1.3,.7,.7]})]}for(let e of[...x2,...w2])i5[e.id]=gx(n5[e.id]());var o5={i_caixa:()=>[G(xx(1,.8,.3,.12,.05),`#d93a34`,0,0,0),G(xx(.9,.55,.3,.12,.05),`#ee5a4c`,0,.28,-.1),G(K(.6,.02,.32,.01),`#fff0d0`,-.08,.585,-.08),...[0,1,2,3,4,5].map(e=>G(K(.13,.05,.12,.03),[`#5bbf8a`,`#ffd23f`,`#6cb2e8`][e%3],-.27+e%3*.18,.61,-.15+Math.floor(e/3)*.15)),G(J(.03,.03,.3,8),`#6b5648`,.2,.7,-.3),G(K(.42,.24,.1,.05),`#3f8f7c`,.2,.92,-.3),G(K(.32,.14,.02,.01),`#d6f5e6`,.2,.92,-.24),G(K(.3,.06,.03,.01),`#ffd23f`,0,.14,.4)],i_atacado:()=>[G(xx(1.5,.72,.42,.18,.06),`#3f9bd4`,0,.16,0),G(xx(1.44,.68,.4,.2,.09),`#fff6e6`,0,.55,0),...[-.45,-.05,.35].map(e=>G(K(.32,.2,.02,.01),`#8fcbe8`,e,.75,.345)),G(K(.02,.22,.5,.01),`#8fcbe8`,.725,.75,0),...[-.45,.45].flatMap(e=>[G(J(.18,.18,.12,20),`#35303f`,e,.17,.36,{r:[Math.PI/2,0,0]}),G(J(.08,.08,.14,16),`#fff6e6`,e,.17,.37,{r:[Math.PI/2,0,0]})]),...[-.2,.2].map(e=>G(q(.08,12),`#ffd23f`,.76,.38,e,{s:[.5,1,1]})),G(K(.4,.28,.4,.03),`#cf9a5e`,-.35,1.1,0),G(K(.34,.22,.34,.03),`#e0b078`,.1,1.07,0)],i_melhorias:()=>[G(J(.06,.08,.95,14),`#d99b63`,0,.45,0,{r:[0,0,-.6]}),G(J(.095,.095,.3,14),`#d93a34`,-.2,.15,0,{r:[0,0,-.6]}),G(K(.62,.26,.26,.07),`#8e9bb0`,.26,.84,0,{r:[0,0,-.6]}),G(K(.14,.32,.32,.06),`#b9c4d4`,.02,1,0,{r:[0,0,-.6]})],i_pedidos:()=>[G(K(.8,1.05,.08,.07),`#c98447`,0,.52,0),G(K(.66,.86,.04,.03),`#fffaf0`,0,.48,.04),G(K(.34,.14,.1,.05),`#8e9bb0`,0,1.02,.05),...[0,1,2].flatMap(e=>[G(q(.055,12),[`#5fb878`,`#5fb878`,`#ee7560`][e],-.21,.72-e*.22,.07,{s:[1,1,.5]}),G(K(.32,.06,.03,.014),`#8a7a6e`,.07,.72-e*.22,.06)])],i_festa:()=>[G(K(1,.96,.1,.1),`#fffaf0`,0,.48,0),G(K(1.01,.3,.12,.08),`#e0493e`,0,.82,0),...[-.25,.25].map(e=>G(hx(.04,.14),`#6b5648`,e,.98,.05)),...[`#ff6f5c`,`#ffc83d`,`#4fa3dc`].map((e,t)=>G(new sp(new Sd([[-.12,0],[.12,0],[.12,-.34],[0,-.23],[-.12,-.34]].map(e=>new R(e[0],e[1]))),{depth:.03,bevelEnabled:!1}),e,-.29+t*.29,.52,.05))],i_arrumar:()=>[...[0,1,2,3].flatMap(e=>{let t=e*Math.PI/2,n=Math.cos(t),r=Math.sin(t);return[G(K(.3,.13,.1,.04),`#3f8fd6`,n*.2,.5+r*.2,0,{r:[0,0,t]}),G(new Tu(.17,.2,20),`#3f8fd6`,n*.42,.5+r*.42,0,{r:[0,0,t-Math.PI/2],s:[1,1,.5]})]}),G(q(.12,16),`#ffd23f`,0,.5,.05)],i_quadro:()=>[G(K(.86,1.02,.08,.05),`#a9683a`,0,.55,0),G(K(.72,.86,.04,.03),`#3a4742`,0,.55,.04),G(K(.44,.07,.02,.01),`#ffd98a`,0,.86,.065),...[.66,.48,.3].flatMap((e,t)=>[G(q(.05,10),[`#7fc0b0`,`#e8a04a`,`#ff8f7c`][t],-.24,e,.065,{s:[1,1,.4]}),G(K(.34,.05,.02,.01),`#fff6e6`,.06,e,.065)])],i_luz:()=>[G(q(.34,22),`#ffe08a`,0,.42,0),G(q(.16,14),`#fff8dc`,-.1,.52,.24),G(J(.17,.2,.2,18),`#7ba08f`,0,.8,0),G(K(1.1,.05,.05,.02),`#7ba08f`,0,.93,0)],i_ipe:()=>[G(J(.07,.1,.5),`#8a5f43`,0,.22,0),...[[0,.78,0,.34],[-.28,.62,.05,.24],[.28,.64,.05,.25],[.05,.6,.2,.22]].map(([e,t,n,r],i)=>G(q(r,16),i%2?`#ffd84a`:`#ffc62b`,e,t,n))],i_gata:()=>a5(0,.5,0,2.6),i_rua:()=>[...[`#7fc6b5`,`#ffcf5a`,`#ee7560`].flatMap((e,t)=>[G(K(.86,.3,.4,.05),e,0,.17+t*.3,0),...[-.24,0,.24].map(e=>G(K(.16,.16,.04,.03),t?`#d9f1fb`:`#ffedb5`,e,.18+t*.3,.2))]),G(K(.98,.09,.5,.04),`#a4582c`,0,1,0),G(K(1.2,.07,.6,.03),`#b9aeb0`,0,0,.05)],i_previsao:()=>[G(q(.36,22),`#ffc53d`,.2,.66,-.12),...Array.from({length:8},(e,t)=>{let n=t*Math.PI/4;return G(hx(.045,.1),`#f0a52a`,.2+Math.cos(n)*.5,.66+Math.sin(n)*.5,-.14,{r:[0,0,n+Math.PI/2]})}),G(q(.3,20),`#ffffff`,-.2,.36,.16),G(q(.23,18),`#f3f8fc`,.12,.31,.2),G(q(.2,18),`#e6f0f7`,-.45,.28,.12),G(hx(.17,.5),`#ffffff`,-.14,.2,.18,{r:[0,0,Math.PI/2]})],i_aposta:()=>[...[[.5,`#e0493e`,.1],[.38,`#fffaf0`,.13],[.26,`#e0493e`,.16],[.13,`#ffc53d`,.2]].map(([e,t,n])=>G(J(e,e,n,34),t,0,.5,0,{r:[Math.PI/2,0,0]})),G(J(.028,.028,.62,10),`#8a4f2c`,.2,.7,.26,{r:[.5,0,-.75]}),G(K(.16,.22,.03,.02),`#3f8fd6`,.4,.9,.4,{r:[.3,0,-.75]})],i_massa:()=>[G(new up([[0,0],[.26,.01],[.5,.36],[.54,.44],[0,.4]].map(e=>new R(e[0],e[1])).reverse(),28),`#5fb3a0`,0,.05,0),G(q(.42,22),`#f8e6bf`,0,.48,0,{s:[1,.72,1]}),G(J(.075,.075,.62,14),`#c98a55`,.12,.86,.1,{r:[0,.3,1.15]}),...[-1,1].map(e=>G(J(.04,.04,.16,12),`#a4582c`,.12+e*.33,.86+e*.155,.1-e*.1,{r:[0,.3,1.15]}))],i_sino:()=>[G(new up([[0,.74],[.2,.7],[.3,.5],[.34,.22],[.5,.02],[.45,0],[0,.06]].map(e=>new R(e[0],e[1])).reverse(),30),`#ffc53d`,0,.14,0),G(q(.12,14),`#c9812a`,0,.12,.05),G(new gp(.1,.035,8,18),`#c9812a`,0,.95,0),G(J(.352,.36,.05,28),`#f0a52a`,0,.36,0)],i_forno:()=>[G(K(1,.9,.6,.12),`#e9604f`,0,.45,0),G(K(.76,.42,.06,.06),`#4a2d24`,0,.36,.3),G(K(.64,.3,.04,.04),`#ffb03a`,0,.36,.33),G(K(.7,.06,.08,.03),`#fff6e6`,0,.62,.34),...[-.18,.12].map(e=>G(q(.13,14),`#e6a04a`,e,.31,.35,{s:[1,.7,.4]})),...[-.28,0,.28].map(e=>G(q(.055,10),`#ffe08a`,e,.77,.3))],i_moeda:()=>[G(J(.5,.5,.14,36),`#eea42c`,0,.5,0,{r:[Math.PI/2,0,0]}),G(J(.4,.4,.17,36),`#ffd04a`,0,.5,0,{r:[Math.PI/2,0,0]}),G(K(.1,.42,.05,.03),`#d98a1c`,0,.5,.09),G(K(.28,.09,.05,.03),`#d98a1c`,0,.62,.09),G(K(.28,.09,.05,.03),`#d98a1c`,0,.38,.09)],i_estrela:()=>{let e=new Sd;for(let t=0;t<10;t++){let n=Math.PI/2+t*Math.PI/5,r=t%2?.29:.5;e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}return e.closePath(),e.curves.shift(),[G(new sp(e,{depth:.08,bevelSize:.07,bevelThickness:.06,bevelSegments:4}),`#ffbe2e`,0,.5,0)]}},s5=new Set([`i_moeda`,`i_estrela`,`i_pedidos`,`i_festa`,`i_arrumar`,`i_rua`,`i_quadro`,`i_luz`,`i_gata`,`i_forno`,`i_sino`,`i_previsao`,`i_aposta`]);function c5(){let e=new y2({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});e.setSize(144,144);let t=new io,n=new uh(28,1,.1,20);t.add(new Tm(`#ffffff`,`#ffe2bd`,2.2));let r=new hh(`#ffffff`,1.4);r.position.set(1,2,2),t.add(r);let i={},a=(r,a,o,s,c)=>{t.add(a),n.position.copy(o).add(new z(...c).normalize().multiplyScalar(s*4.2)),n.lookAt(o),e.render(t,n),i[r]=e.domElement.toDataURL(),t.remove(a)},o=(e,t,n)=>{t.computeBoundingSphere();let r=t.boundingSphere,i=new H(t,yx),o=new H(t,bx);n&&i.add(o),a(e,i,r.center,r.radius,s5.has(e)?[0,0,1]:[.45,.5,1])};for(let e of[...x2,...w2])o(e.id,i5[e.id],0);for(let[e,t]of Object.entries(o5))o(e,gx(t()),1);let s=new a7({skin:`#c98a5c`,hair:`#4a2d24`,style:0,shirt:`#fff6e6`,pants:`#3f69a8`,cap:`#3f8f7c`,apron:!0});a(`i_equipe`,s.root,new z(0,1.12,0),.62,[.35,.12,1]),s.dispose();let c=s7();c.torso.position.y=.35,a(`i_dog`,c.root,new z(.24,.52,0),.33,[1,.1,.45]);for(let[e,t]of[...Object.entries(C4),[`filo`,{look:{skin:`#c98a5c`,hair:`#f3efe8`,style:2,shirt:`#e8879c`,pants:`#5a4a6b`}}]]){let n=new a7(t.look);a(`v_`+e,n.root,new z(0,1.14,0),.6,[.25,.08,1]),n.dispose()}return e.dispose(),e.forceContextLoss(),i}var l5=.56,u5=e=>e===`banca`?1.12:.98;function d5(e,t){let n=t%2?.45:-.45,r=Math.floor(t/2);return e===`banca`?new z(n,r?1.04:.76,r?-.25:.26):new z(n,.28+r*l5,.1-r*.02)}function f5(e,t){return e===`banca`?t>7?new z(t===8?-.11:.11,.14,0):new z(-.31+t%4*.207,0,t<4?.1:-.1):new z(-.355+t%5*.1775,0,t<5?.13:-.05)}var p5={shelf:[`Mercearia`,`#ff9c85`,`#fff3ea`,`cafe`],fridge:[`Gelados`,`#7cbfe6`,`#eef9ff`,`guarana`],banca:[`Feira`,`#83c98d`,`#f2fbe9`,`tomate`]},m5={};function h5(e){let[t,n,r]=p5[e];return m5[e]??=new sl({transparent:!0,map:u7(384,128,e=>{e.fillStyle=n,e.beginPath(),e.roundRect(2,2,380,124,44),e.fill(),e.fillStyle=r,e.beginPath(),e.roundRect(12,12,360,104,36),e.fill(),e.fillStyle=n,e.beginPath(),e.arc(66,64,42,0,7),e.fill(),e.fillStyle=`#5b4640`,e.font=`800 56px "Baloo 2"`,e.textBaseline=`middle`,e.textAlign=`center`,e.fillText(t,238,69,240)})})}function g5(e,t){let n=new Ca,r=new H(i5[p5[e][3]],yx);return n.add(new H(new dp(t,t/3),h5(e))),r.scale.setScalar(t*.72),r.position.set(-t*.328,-t*.085,.02),n.add(r),n}function _5(e){let t=[],n=new Ca,r=g5(e,e===`banca`?.72:1.02);if(e===`banca`){t.push(G(xx(1.86,.94,.1,.2),`#3f8a76`,0,0,0)),t.push(G(xx(1.94,1.02,.56,.24,.05),`#8ccbb0`,0,.08,0)),t.push(G(xx(2.02,1.1,.09,.26,.04),`#d4915a`,0,.62,0)),t.push(G(xx(1.94,.52,.32,.2,.05),`#8ccbb0`,0,.68,-.26)),t.push(...Cx(1.6,8,.56,.515,`#f0745c`,`#fff6e3`,.08));for(let e=0;e<4;e++){let n=d5(`banca`,e);t.push(G(xx(.88,.5,.1,.13,.03),`#c98447`,n.x,n.y-.08,n.z),G(xx(.79,.41,.02,.1,.008),`#8f5a30`,n.x,n.y+.008,n.z))}t.push(G(J(.022,.022,.75,8),`#fff`,-.86,1.05,.44),G(q(.04,8),`#7cc3a4`,-.86,1.44,.44)),r.position.set(-.62,1.42,.475)}else{let n=e===`fridge`,i=n?`#8fc6e3`:`#d3935c`,a=n?`#d9eef8`:`#f6d9ac`,o=n?`#5da3cd`:`#b97644`,s=new sp(Sx(-.99,.99,0,3,.34),{depth:.06,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:10});t.push(G(s,i,0,0,-.42),G(K(1.84,2.4,.03,.01),a,0,1.32,-.31));for(let e of[-.95,.95])t.push(G(K(.11,2.52,.74,.05),i,e,1.26,-.03));t.push(G(xx(2.02,.84,.22,.16,.05),i,0,0,0));for(let n=0;n<4;n++){let r=d5(e,n*2);t.push(G(xx(1.86,.66,.06,.08,.025),`#fffaf0`,0,r.y-.06,r.z-.08),G(K(1.84,.055,.03,.014),o,0,r.y-.035,r.z+.255))}t.push(G(xx(2.06,.86,.1,.2,.04),n?`#4f9fd1`:`#f0745c`,0,2.52,0)),t.push(...Cx(1.98,9,2.51,.43,n?`#4f9fd1`:`#f0745c`,`#ffffff`,.09)),r.position.set(0,2.85,.4),t.push(G(K(.7,.2,.05,.02),`#fff6e3`,0,2.7,.36))}return n.add(Y(t),r),n}function v5(){return Y([G(xx(.94,2.9,.1,.34),`#3f8a76`,0,0,0),G(xx(1.02,3,.76,.4,.06),`#7fc4aa`,0,.07,0),G(xx(1.16,3.16,.1,.46,.045),`#d99b63`,0,.83,0),G(xx(.7,1.72,.03,.2,.012),`#5c6070`,0,.92,.55),...Array.from({length:7},(e,t)=>G(K(.62,.006,.02,.002),`#747889`,0,.952,-.1+t*.22)),G(xx(.52,.36,.035,.1,.012),`#eef3f5`,0,.92,-.52),G(K(.32,.012,.04,.005),`#ff6b5c`,0,.957,-.52),G(xx(.34,.5,.16,.1,.04),`#ff9c85`,-.36,.92,-.98),G(J(.03,.03,.26,10),`#fff6e3`,-.38,1.18,-.98),G(K(.09,.27,.4,.045),`#ff9c85`,-.38,1.4,-.98,{r:[0,0,.2]}),G(K(.02,.19,.31,.01),`#d6f5e6`,-.432,1.41,-.98,{r:[0,0,.2]}),G(xx(.36,.28,.32,.07,.02),`#e3b47c`,.17,.93,-1.1),G(xx(.29,.21,.015,.05,.005),`#a97a48`,.17,1.245,-1.1),...[-.1,.1].map(e=>G(new gp(.08,.012,6,12,Math.PI),`#c28f58`,.17,1.24,-1.1+e)),G(xx(.16,.5,.18,.07,.03),`#dba066`,.58,.42,.75),G(new gp(.2,.014,6,14,Math.PI),`#ff9c85`,.58,.6,.75,{r:[0,Math.PI/2,0]}),G(xx(1.045,3.02,.09,.41,.02),`#fff6e3`,0,.66,0)])}var y5=()=>Y([G(K(.62,.46,.5,.06),`#e6b67e`,0,.23,0),G(K(.13,.468,.508,.05),`#f8dcae`,0,.23,0)]),b5=()=>Y([G(xx(2.3,1.2,.05,.3,.02),`#4f9a86`,0,0,0),G(xx(2.1,1,.11,.22,.03),`#c98a55`,0,.04,0),...[-.25,0,.25].map(e=>G(K(2,.006,.015,.002),`#9c6438`,0,.152,e))]);function x5(e=1){let t=[G(q(.24,16),`#f0745c`,0,.2,0,{s:[1,.85,1]}),G(J(.2,.2,.05,18),`#ff9c85`,0,.38,0),G(J(.17,.17,.02,16),`#7a5540`,0,.405,0)];for(let e=0;e<9;e++){let n=e*2.4,r=.75+e%4*.17,i=.16+e%3*.09;t.push(G(hx(.014,r-.4),`#5da45f`,Math.cos(n)*i*.5,r*.5+.18,Math.sin(n)*i*.5,{r:[Math.sin(n)*.3,0,-Math.cos(n)*.3]})),t.push(G(q(.19,12),e%2?`#4d9c58`:`#68b268`,Math.cos(n)*i*1.3,r,Math.sin(n)*i*1.3,{s:[1,.22,.75],r:[Math.sin(n)*.7,-n,-.5]}))}let n=Y(t);return n.scale.setScalar(e),n}var S5=()=>Y([G(J(.4,.4,.06,24),`#f2c48e`,0,.72,0),G(J(.05,.08,.7,12),`#fff6e3`,0,.36,0),G(J(.24,.28,.05,20),`#fff6e3`,0,.03,0),G(q(.2,18),`#d9774f`,0,.92,0,{s:[1,.95,1]}),G(q(.19,18),`#e58b62`,0,1.18,0,{s:[1,.95,1]}),G(J(.185,.185,.035,20),`#c4633f`,0,1.05,0),G(J(.12,.16,.05,18),`#c4633f`,0,1.36,0),G(q(.035,10),`#c4633f`,0,1.41,0),G(J(.02,.02,.09,8),`#7cbfe6`,0,.86,.21,{r:[Math.PI/2,0,0]}),G(J(.05,.04,.1,12),`#d8f1fb`,.2,.8,.18)]);function C5(e,t){let n=[G(J(.01,.01,1.6,6),`#6b5648`,0,.8,0)];if(e===`junina`){let[e,r]=[[`#ff6f5c`,`#ffd23f`],[`#4fa3dc`,`#fff0b8`],[`#5fb878`,`#ff8fb5`]][t%3],i=(e,t)=>new R(e,t);n.push(G(new up([i(.13,-.62),i(.36,-.3)],6),e),G(new up([i(.36,-.3),i(.36,-.22)],6),`#fffaf0`),G(new up([i(.36,-.22),i(0,.02)],6),r),G(J(.13,.13,.03,6),`#ffb347`,0,-.62,0),...[-.07,0,.07].map(e=>G(K(.03,.2,.01,.004),r,e,-.73,0)))}else if(e===`jogo`){n.push(G(q(.3,24),`#ffffff`,0,-.3,0));let e=(1+Math.sqrt(5))/2;for(let[t,r,i]of[[0,1,e],[0,-1,e],[0,1,-e],[0,-1,-e],[1,e,0],[-1,e,0],[1,-e,0],[-1,-e,0],[e,0,1],[-e,0,1],[e,0,-1],[-e,0,-1]]){let e=new z(t,r,i).normalize(),a=new ra().setFromQuaternion(new Tr().setFromUnitVectors(new z(0,1,0),e));n.push(G(J(.095,.1,.02,5),`#35303f`,e.x*.294,-.3+e.y*.294,e.z*.294,{r:[a.x,a.y,a.z]}))}}else if(e===`calor`){n.push(G(J(.21,.21,.07,28),`#ffd23f`,0,-.34,0,{r:[Math.PI/2,0,0]}),...[-.07,.07].map(e=>G(q(.025,8),`#5b4640`,e,-.31,.04)),G(new gp(.07,.013,6,12,Math.PI),`#5b4640`,0,-.37,.04,{r:[0,0,Math.PI]}));for(let e=0;e<10;e++){let t=e*Math.PI/5;n.push(G(new Tu(.055,.13,4),`#ff9f43`,Math.cos(t)*.29,-.34+Math.sin(t)*.29,0,{r:[0,0,t-Math.PI/2]}))}}let r=Y(n,!0);if(r.castShadow=!1,e===`feira`){let e=new H(i5[[`tomate`,`banana`,`laranja`,`milho`][t%4]],yx);e.scale.setScalar(2.7),e.position.y=-.55,r.add(e)}return r}var w5=e=>e[Math.floor(Math.random()*e.length)],T5=e=>({skin:w5([`#f6cfae`,`#e5ad82`,`#c98a5c`,`#9b623e`,`#6e4229`,`#ffdcc2`]),hair:w5([`#2a1c18`,`#4a2d1e`,`#7a4a27`,`#d9a441`,`#b5452c`,`#e58bb0`,`#8d8d95`]),style:Math.floor(Math.random()*5),shirt:w5(e?.shirts??[`#ee6a50`,`#f5bd3c`,`#3f9bd4`,`#3aa57e`,`#fff6e6`,`#f07fa5`,`#7d5fd0`,`#35303f`,`#9a5a34`]),pants:w5([`#3f69a8`,`#35303f`,`#b98a5c`,`#5a6b3c`,`#efe6d6`]),...Math.random()<(e?.hatChance??.35)?{cap:w5([`#d93a34`,`#2f86e0`,`#f2b83a`,`#7a5fc4`]),hat:e?.hat??w5([`cap`,`bucket`,`straw`])}:{}}),E5=[.4,.365,.375],e7=(e,t)=>E5[2]*Math.sqrt(Math.max(0,1-(e/E5[0])**2-(t/E5[1])**2)),t7=[`#3f5fae`,`#4c8a63`,`#8a5232`,`#3a8fa0`],n7=new z,r7=new z(0,-1,0),i7=new Set(Object.values(i5)),a7=class{root=new Ca;head;arms=[];legs=[];phase=Math.random()*6;basket;bag;reachAt=null;reachK=0;stretch=[0,0];aim=new Tr;load=null;sitting=!1;base=0;constructor(e){let{skin:t,hair:n}=e,r=w5(t7),i=[G(q(1,28),t,0,0,0,{s:E5})];for(let e of[-1,1]){let a=e*.15,o=-.055,s=e7(a,o),c=e*.36;i.push(G(q(1,14),`#ffffff`,a,o,s-.006,{s:[.07,.082,.02],r:[0,c,0]})),i.push(G(q(1,14),`#262338`,a-e*.006,o,s+.001,{s:[.05,.078,.021],r:[0,c,0]})),i.push(G(K(.14,.024,.02,.01),`#262338`,a,.022,e7(a,.022)+.006,{r:[-.2,c,-e*.1]})),i.push(G(q(1,12),r,a,-.08499999999999999,s+.007,{s:[.036,.042,.017],r:[0,c,0]})),i.push(G(q(1,10),`#ffffff`,a+.016,-.019000000000000003,s+.013,{s:[.019,.023,.012]})),i.push(G(q(1,8),`#ffffff`,a-.016,-.097,s+.018,{s:[.009,.01,.007]})),i.push(G(hx(.009,.06),n,a,.065,e7(a,.065)+.002,{r:[0,0,Math.PI/2+e*.12]})),i.push(G(q(1,10),`#ff9d92`,e*.235,-.15,e7(.235,-.15)-.004,{s:[.05,.026,.012],r:[0,e*.65,0]})),i.push(G(q(.066,12),t,e*.4,-.05,-.01,{s:[.65,1,.8]}))}if(i.push(G(new gp(.032,.0085,6,10,Math.PI),`#a34d45`,0,-.155,e7(0,-.17)+.004,{r:[0,0,Math.PI]})),i.push(G(q(1,24),n,0,.075,-.065,{s:[.432,.385,.385]})),!e.cap)for(let e=0;e<5;e++){let t=(e-2)/2,r=t*.27;i.push(G(q(1,14),n,r,.2-Math.abs(t)*.035,Math.sqrt(1-t*t*.55)*.29,{s:[.115,.165,.09],r:[-.42,t*.5,t*.38+.16]}))}for(let e of[-1,1])i.push(G(q(1,12),n,e*.365,.02,.09,{s:[.06,.18,.1],r:[0,0,e*.08]}));if(e.style===1&&i.push(G(q(1,20),n,0,-.2,-.17,{s:[.41,.46,.23]}),...[-1,1].map(e=>G(q(1,14),n,e*.32,-.25,-.03,{s:[.1,.33,.12]}))),e.style===2&&!e.cap&&i.push(G(q(.17,16),n,0,.5,-.12),G(new gp(.095,.03,8,16),`#ff9c85`,0,.42,-.1,{r:[Math.PI/2-.15,0,0]})),e.style===3)for(let t=e.cap?9:0;t<13;t++){let r=t*2.4,a=1-t/14;i.push(G(q(.17,12),n,Math.cos(r)*.34*Math.sqrt(1-a*a*.8),(e.cap?-.1:.17)+a*.24,-.09+Math.sin(r)*.29*Math.sqrt(1-a*a*.8)-.03))}if(e.style===4)for(let e of[-1,1])i.push(G(q(1,14),n,e*.47,-.16,-.1,{s:[.12,.24,.13],r:[0,0,e*.25]}),G(q(.06,10),`#ff9c85`,e*.42,.04,-.09));e.cap&&e.hat===`natal`?(i.push(G(new up([[0,.72],[.07,.68],[.2,.52],[.34,.32],[.43,.1],[.43,.02]].map(e=>new R(e[0],e[1])).reverse(),28),e.cap,0,.11,-.03,{r:[-.14,0,-.1]})),i.push(G(new gp(.42,.07,10,28),`#fffaf0`,0,.15,-.03,{r:[Math.PI/2-.14,0,0]}),G(q(.1,14),`#fffaf0`,.09,.82,-.14))):e.cap&&e.hat===`bucket`?i.push(G(new up([[0,.47],[.2,.465],[.33,.42],[.4,.25],[.44,.13],[.62,0],[.6,-.03],[.42,.07]].map(e=>new R(e[0],e[1])).reverse(),28),e.cap,0,.08,-.02,{r:[-.08,0,0]})):e.cap&&e.hat===`straw`?(i.push(G(new up([[0,.44],[.24,.43],[.36,.36],[.42,.18],[.44,.1],[.74,.02],[.73,-.02],[.42,.05]].map(e=>new R(e[0],e[1])).reverse(),32),`#eec568`,0,.09,-.02,{r:[-.1,0,0]})),i.push(G(J(.425,.45,.09,28),e.cap,0,.235,-.035,{r:[-.1,0,0]}))):e.cap&&(i.push(G(new hp(1,28,14,0,Math.PI*2,0,Math.PI/2),e.cap,0,.1,-.04,{s:[.46,.4,.44]})),i.push(G(new gp(1,.045,8,28),e.cap,0,.1,-.04,{r:[Math.PI/2,0,0],s:[.445,.425,.5]})),i.push(G(q(1,20),e.cap,0,.115,.36,{s:[.34,.035,.27],r:[.16,0,0]}),G(q(.035,10),e.cap,0,.505,-.04))),this.head=Y(i,!0),this.head.position.y=1.16;let a=(e,t)=>new R(e,t),o=[G(new up([a(0,.88),a(.09,.87),a(.155,.8),a(.19,.68),a(.225,.52),a(.235,.46),a(.215,.43),a(0,.43)].reverse(),20),e.shirt,0,0,0,{s:[1,1,.82]}),G(q(1,16),e.pants,0,.42,0,{s:[.2,.12,.165]}),G(new gp(.088,.026,8,16),`#fffaf0`,0,.845,.005,{r:[Math.PI/2-.12,0,0]})];e.scarf&&o.push(G(new gp(.125,.058,10,20),e.scarf,0,.83,.005,{r:[Math.PI/2-.12,0,0]}),G(K(.1,.27,.05,.02),e.scarf,.08,.68,.165,{r:[-.1,0,.12]})),e.apron&&o.push(G(new wu(.2,.245,.4,16,1,!0,-.85,1.7),`#ffd766`,0,.62,.008,{s:[1,1,.87]}),G(q(.045,12),`#ff7d6b`,0,.7,.19,{s:[1,1,.35]})),this.root.add(this.head,Y(o,!0));for(let n of[-1,1]){let r=Y([G(J(.062,.088,.19,14),e.shirt,0,-.08,0),G(q(.064,12),e.shirt,0,.01,0),G(hx(.043,.13),t,0,-.22,0),G(q(.056,12),t,0,-.325,0)],!0);r.position.set(n*.175,.775,0),r.rotation.z=n*.34;let i=Y([G(J(.083,.095,.2,14),e.pants,0,-.07,0),G(hx(.05,.12),e.pants,0,-.22,0),G(q(1,14),`#fffaf0`,0,-.36,.035,{s:[.085,.062,.125]}),G(q(1,12),`#ff8a75`,0,-.325,.03,{s:[.066,.05,.085]})],!0);i.position.set(n*.095,.42,0),this.arms.push(r),this.legs.push(i),this.root.add(r,i)}this.basket=Y([G(xx(.38,.27,.17,.08,.03),`#ff8a75`,0,-.08,0),G(xx(.3,.19,.015,.06,.005),`#c9503f`,0,.085,0),G(new gp(.15,.014,6,14,Math.PI),`#fffaf0`,0,.08,0)],!0),this.basket.position.set(.32,.38,.12),this.basket.visible=!1,this.bag=Y([G(xx(.3,.2,.32,.06,.02),`#e3b47c`,0,-.2,0),G(xx(.24,.14,.012,.04,.004),`#a97a48`,0,.115,0),G(q(.06,12),`#ee7560`,0,-.04,.095,{s:[1,1,.25]}),G(new gp(.07,.012,6,12,Math.PI),`#c28f58`,0,.11,0)],!0),this.bag.position.set(.32,.36,.1),this.bag.visible=!1,this.root.add(this.basket,this.bag)}hand(e){return this.arms[0].localToWorld(e.set(0,-.36,0))}static inBasket(e){return new z(-.1+e%3*.1,.03+Math.floor(e/3)*.06,e%2?.05:-.05)}carry(e){this.load?.removeFromParent(),this.load=e,e&&(e.position.set(0,.42,.42),e.scale.setScalar(.72),this.root.add(e))}animate(e,t,n=!1){this.phase+=e*(t?10:2.2);let r=Math.sin(this.phase);this.legs.forEach((e,n)=>{e.rotation.x=this.sitting?-1.45:t?r*.6*(n?1:-1):0}),this.arms.forEach((e,i)=>{e.rotation.x=n?-1.6+r*.2:this.load?-.95:t?r*.55*(i?-1:1):r*.03}),this.root.position.y=this.base+(t?Math.abs(r)*.05:0),this.reachK+=(+!!this.reachAt-this.reachK)*(1-Math.exp(-e*11));let i=this.arms[0],a=this.reachK;if(i.rotation.z=-.34,i.scale.setScalar(1),this.reachAt){let e=this.root.worldToLocal(n7.copy(this.reachAt)).sub(i.position);this.stretch=[Math.min(.45,Math.max(0,e.length()-.5)*.7),Math.min(.14,Math.max(0,e.y-.5)*.2)],this.aim.setFromUnitVectors(r7,e.normalize())}a>.01&&(i.quaternion.slerp(this.aim,a),i.scale.y=1+this.stretch[0]*a,this.root.position.y+=this.stretch[1]*a),this.head.position.y=1.16+(t?0:r*.01),this.head.rotation.z=t?r*.035:0}dispose(){this.root.traverse(e=>{e instanceof H&&!i7.has(e.geometry)&&e.geometry.dispose()}),this.root.removeFromParent()}},o7=()=>Y([G(J(.52,.56,.12,24),`#ff9c85`,0,.06,0),G(J(.43,.43,.03,24),`#ffe9c4`,0,.125,0)]);function s7(){let e=new Ca,t=new Ca,n=`#d8954a`,r=`#a9682f`,i=`#f3d2a0`,a=Y([G(hx(.16,.28),n,0,0,0,{r:[0,0,Math.PI/2]}),G(q(.13,14),i,.17,-.045,0),G(hx(.085,.1),n,.22,.11,0,{r:[0,0,-.5]}),G(new gp(.1,.022,8,18),`#d93a34`,.225,.1,0,{r:[Math.PI/2,.5,0]})],!0),o=Y([G(q(.2,18),n,0,0,0),G(q(.11,12),i,.16,-.05,0,{s:[1,.75,.95]}),G(q(.04,10),`#2b2024`,.26,-.01,0),...[-.085,.085].map(e=>G(q(.026,8),`#2b2024`,.17,.055,e)),...[-.17,.17].map(e=>G(q(.09,10),r,-.02,.05,e,{s:[.7,1.4,.45]}))],!0);o.position.set(.31,.2,0);let s=Y([G(hx(.04,.2),r,0,.13,0)],!0);s.position.set(-.27,.06,0),s.rotation.z=.7;let c=[[.17,.09],[.17,-.09],[-.17,.09],[-.17,-.09]].map(([e,t])=>{let r=Y([G(hx(.05,.15),n,0,-.12,0),G(q(.06,10),i,.015,-.225,0,{s:[1.15,.75,1]})],!0);return r.position.set(e,-.08,t),r});return t.add(a,o,s,...c),e.add(t),{root:e,torso:t,head:o,tail:s,legs:c}}function c7(){let e=new Ca,t=`#4b3a3a`,n=Y([G(q(.25,20),`#fffaf2`,0,.15,0,{s:[1.25,.66,.95]}),G(q(.17,16),`#e8944a`,.12,.2,-.03,{s:[1.05,.68,1]}),G(q(.12,14),t,-.1,.23,-.07,{s:[1.1,.6,1]}),G(new gp(.24,.045,10,22,2.5),t,.03,.06,.03,{r:[Math.PI/2,0,.35],s:[1.2,1,1]})],!0),r=Y(a5(0,0,0,.86),!0);return r.position.set(-.24,.17,.12),r.rotation.z=.12,e.add(n,r),{root:e,body:n,head:r}}function l7(e,t,n,r,i){let a=new Ca,o=`#3f8f7c`,s=new H(new xu(e+(i?0:.3),t+(i?0:.2),r),vx({color:`#ffe3b0`,side:1}));s.position.set(0,t/2,-.04-r/2);let c=Y([G(K(e,.06,.05,.02),`#a4582c`,0,1,-r+.05),G(K(e,.04,r-.05,.01),`#c98a55`,0,.01,-r/2),...i?[...[-1,1].map(n=>G(K(.16,t+.2,r+.12,.04),o,n*(e/2+.08),t/2+.1,-r/2)),G(K(e+.32,.62,r+.12,.05),o,0,t+.31,-r/2),G(K(e+.5,.1,r+.26,.04),`#fff6e6`,0,t+.66,-r/2)]:[]]),l=[-1,1].map(n=>{let r=Y([G(K(e/2,t,.06,.012),`#e7dcc4`,0,t/2,0),G(K(.05,t-.5,.02,.01),`#cdbf9f`,0,t/2-.1,.035),G(K(.035,.34,.03,.012),o,-n*(e/4-.07),1.12,.045)]);return r.position.x=n*e/4,r}),u=new H(new dp(.62,.36),new sl({transparent:!0,map:u7(192,112,e=>{e.fillStyle=`#fffaf0`,e.beginPath(),e.roundRect(1,1,190,110,46),e.fill(),e.fillStyle=`#5b4640`,e.beginPath(),e.roundRect(10,10,172,92,38),e.fill(),e.fillStyle=`#ffd766`,e.font=`800 74px "Baloo 2"`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,96,62)})}));a.add(s,c,...l,u);let d=0;return{root:a,plate:u,step(t,n){d+=(+!!n-d)*Math.min(1,t*7),l.forEach((t,n)=>{t.scale.x=1-d*.88,t.position.x=(n?1:-1)*(e/2-e/4*t.scale.x)})}}}function u7(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new _u(r);return i.colorSpace=xn,i.anisotropy=4,i}function d7(e){let t=u7(512,512,t=>{let n=function(e){return()=>(e=e*16807%0x7fffffff)/0x7fffffff}(7);if(e===`caquinho`){t.fillStyle=`#dca587`,t.fillRect(0,0,512,512);let e=51.2,r=[];for(let t=0;t<=10;t++){r[t]=[];for(let i=0;i<=10;i++)r[t][i]=[(n()-.5)*e*.6,(n()-.5)*e*.6]}let i=(t,n)=>{let i=r[t%10][n%10];return[t*e+i[0],n*e+i[1]]},a=e=>{let r=n();t.fillStyle=r<.06?`#8d5348`:r<.16?`#dda565`:[`#c26a53`,`#c9735b`,`#bb634d`,`#cf7c63`][Math.floor(n()*4)];let i=(e[0][0]+e[1][0]+e[2][0])/3,a=(e[0][1]+e[1][1]+e[2][1])/3;t.beginPath(),e.forEach(([e,n])=>t.lineTo(i+(e-i)*.87,a+(n-a)*.87)),t.fill()};for(let e=0;e<10;e++)for(let t=0;t<10;t++){let n=i(e,t),r=i(e+1,t),o=i(e,t+1),s=i(e+1,t+1);(e+t)%2?(a([n,r,s]),a([n,s,o])):(a([n,r,o]),a([r,s,o]))}}else if(e===`xadrez`)for(let e=0;e<4;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?`#8cc0ae`:`#fbf0da`,t.fillRect(e*128,n*128,128,128),t.fillStyle=`#ffffff30`,t.fillRect(e*128+6,n*128+6,116,10),t.strokeStyle=`#d8cbb0`,t.lineWidth=3,t.strokeRect(e*128,n*128,128,128);else if(e===`ladrilho`)for(let e=0;e<4;e++)for(let n=0;n<4;n++){t.save(),t.translate(e*128,n*128),t.fillStyle=`#ecdfc6`,t.fillRect(0,0,128,128),t.fillStyle=`#6f9fc2`;for(let[e,n]of[[0,0],[128,0],[0,128],[128,128]])t.beginPath(),t.arc(e,n,46,0,7),t.fill();t.fillStyle=`#fffaf0`;for(let[e,n]of[[0,0],[128,0],[0,128],[128,128]])t.beginPath(),t.arc(e,n,28,0,7),t.fill();t.fillStyle=`#e6a04e`,t.translate(64,64),t.rotate(Math.PI/4),t.fillRect(-20,-20,40,40),t.fillStyle=`#ff9c85`,t.fillRect(-8,-8,16,16),t.restore(),t.strokeStyle=`#efe6d6`,t.strokeRect(e*128,n*128,128,128)}else for(let e=0;e<8;e++)for(let r=-1;r<2;r++)t.fillStyle=[`#d79c6c`,`#cf9262`,`#dfa678`,`#c98a5b`][Math.floor(n()*4)],t.fillRect(r*256+e*3%8*32,e*64,257,64),t.fillStyle=`#ad7549`,t.fillRect(r*256+e*3%8*32,e*64,2.5,64),t.fillRect(0,e*64,512,1.5)});return t.wrapS=t.wrapT=te,t.repeat.set(8.4,3),t}function f7(){let e=u7(256,256,e=>{e.fillStyle=`#f3efe6`,e.fillRect(0,0,256,256),e.fillStyle=`#a9a3a6`;for(let t=0;t<2;t++){e.beginPath();for(let n=0;n<=256;n+=4)e.lineTo(n,t*128+32+Math.sin(n/256*Math.PI*2)*26);for(let n=256;n>=0;n-=4)e.lineTo(n,t*128+90+Math.sin(n/256*Math.PI*2)*26);e.fill()}});return e.wrapS=e.wrapT=te,e.repeat.set(20,1.6),e}var{part:p7,ball:m7,cyl:h7,box:g7}=mx,_7=`#2f8a5c`,v7=`#4aa672`,y7=`#ffc93d`,b7=`#d9382f`;function x7(e=1){let t=Y([p7(new gp(.15,.05,10,22),`#fffaf0`,0,0,0,{r:[Math.PI/2,0,0]}),p7(new Tu(.155,.27,20),b7,0,.13,0),p7(m7(.055,12),`#fffaf0`,0,.28,0)],!0);return t.scale.setScalar(e),t}function S7(e,t,n,r,i=1){for(let a of[-1,1])e.push(p7(m7(.11*i,14),b7,t+a*.1*i,n,r,{s:[1,.7,.45],r:[0,0,a*.35]}),p7(g7(.06*i,.2*i,.03,.01),b7,t+a*.06*i,n-.13*i,r,{r:[0,0,a*.3]}));e.push(p7(m7(.05*i,12),y7,t,n,r+.03))}function C7(e,t,n,r=.075){t.forEach(([t,i],a)=>{e.push(p7(m7(r,8),a%2?_7:v7,t,i,n)),a%5==2&&e.push(p7(m7(r*.8,10),[b7,y7,`#fffaf0`][(a/5|0)%3],t,i,n+r))})}function w7(e,t,n,r,i){let a=[],o=.115;for(let t=n;t<r-i;t+=o)a.push([e,t]);let s=i*Math.PI/2,c=Math.round(s/o);for(let t=0;t<=c;t++){let n=Math.PI-t/c*Math.PI/2;a.push([e+i+Math.cos(n)*i,r-i+Math.sin(n)*i])}for(let n=e+i+o;n<t-i;n+=o)a.push([n,r]);for(let e=0;e<=c;e++){let n=Math.PI/2-e/c*Math.PI/2;a.push([t-i+Math.cos(n)*i,r-i+Math.sin(n)*i])}for(let e=r-i-o;e>=n;e-=o)a.push([t,e]);return a}function T7(e,t,n,r,i=.27){for(let a=0;a<18;a++){let o=a/18*Math.PI*2;e.push(p7(m7(i*.33,10),a%2?_7:v7,t+Math.cos(o)*i,n+Math.sin(o)*i,r)),a%3==1&&e.push(p7(m7(i*.17,10),a%2?b7:y7,t+Math.cos(o)*i,n+Math.sin(o)*i,r+i*.3))}S7(e,t,n-i,r+.09,.9)}var E7=class{mats=[0,1].map(()=>new sl({vertexColors:!0}));geos=[[],[]];n=0;put(e,t,n,r=.05){let i=this.n++;this.geos[i%2].push(p7(m7(r,8),[`#ff5a4a`,`#ffd23f`,`#58c06f`,`#4fa3ff`,`#ff8fc0`][i%5],e,t,n))}done(e){this.geos.forEach((t,n)=>{let r=Y(t);r.castShadow=!1,e.add(new H(r.geometry,this.mats[n]))})}step(e){this.mats.forEach((t,n)=>t.color.setScalar(.62+.55*wr.smoothstep(Math.sin(e*2.1+n*Math.PI),-.35,.35)))}};function e9(e,t,n,r,i=1){let a=(e,t,a)=>[n+Math.cos(e)*t*i,a*i,r+Math.sin(e)*t*i];e.push(p7(h7(.3*i,.24*i,.34*i,20),b7,n,.17*i,r),p7(h7(.32*i,.32*i,.07*i,20),`#fffaf0`,n,.33*i,r),p7(h7(.08*i,.1*i,.4*i,10),`#8a5f43`,n,.45*i,r)),[[.74,.95,.56],[.6,1.36,.6],[.45,1.75,.58],[.28,2.1,.5]].forEach(([o,s,c],l)=>{e.push(p7(new Tu(o*i,c*1.25*i,22),l%2?v7:_7,n,s*i,r));let u=Math.max(5,11-l*2),d=s-c*.6;for(let t=0;t<u;t++){let n=t/u*Math.PI*2+l*.5;e.push(p7(m7(.115*i*(o+.35),10),l%2?v7:_7,...a(n,o*.95,d)))}for(let n=0;n<u-1;n++){let r=n/(u-1)*Math.PI*2+l;n%2?t.put(...a(r,o*.72,d+c*.33),.045*i):e.push(p7(m7(.072*i,12),[b7,y7,`#fffaf0`,`#4fa3dc`][(n/2+l)%4|0],...a(r,o*.8,d+c*.22)))}});for(let t=0;t<5;t++){let a=Math.PI/2+t*Math.PI*.4;e.push(p7(new Tu(.06*i,.2*i,4),y7,n+Math.cos(a)*.1*i,2.5*i+Math.sin(a)*.1*i,r,{r:[0,0,a-Math.PI/2]}))}e.push(p7(m7(.075*i,12),y7,n,2.5*i,r,{s:[1,1,.7]}))}function t9(e,t){for(let[n,r,i,a,o]of t){e.push(p7(g7(i,i*.8,i,.03),a,n,i*.4,r),p7(g7(i*.18,i*.82,i*1.02,.01),o,n,i*.4,r),p7(g7(i*1.02,i*.82,i*.18,.01),o,n,i*.4,r));for(let t of[-1,1])e.push(p7(m7(i*.17,10),o,n+t*i*.15,i*.87,r,{s:[1,.6,.6],r:[0,0,t*.5]}))}}function n9(e,t,n){for(let e=0;e<10;e++)for(let r=0;r<9;r++){let i=r/9;t.put(-16.4+(e+i)*3.6,n+3.1-Math.sin(i*Math.PI)*.45,-14,.09)}for(let e of[-10,-5.6,3,9.5,15])for(let r=0;r<9;r++){let i=r*2.4,a=-.6+r*.15;t.put(e+Math.cos(i)*.74,n+2.3+a,-8.25+Math.abs(Math.sin(i))*.78,.055)}}function r9(e,t,n){let r=[],i=new E7,a=new Ca,o=n+.24;e9(r,i,e+.82,.75,.92),t9(r,[[-5.7,1.45,.34,`#4fa3dc`,`#fffaf0`],[-5.35,1.1,.26,`#ffc93d`,b7],[-6.2,1.75,.3,b7,y7]]),C7(r,w7(-1.66,.46,.15,3.11,1),o+.02),S7(r,-.6,3.1,o+.12,1.15),T7(r,e+1.05,2.2,n+.2,.25);for(let r=0;r<=84;r++){let a=r/84;i.put(e+.2+a*(t-e-.4),4.56-Math.abs(Math.sin(a*Math.PI*12))*.2,n+.3,.055)}n9(r,i,0),a.add(Y(r)),i.done(a);let s=x7(1.15);return s.position.set(-1.68,3.62,n+.3),s.rotation.z=.38,a.add(s),{g:a,step:e=>i.step(e)}}function i9(e,t,n){let r=[],i=new E7,a=new Ca;e9(r,i,e-.85,.75,.92),t9(r,[[e-1.6,1.45,.32,`#ffc93d`,b7],[e-1.15,1.8,.26,`#4fa3dc`,`#fffaf0`]]),C7(r,w7(4.72,6.28,.15,2.99,.74),t+.22,.07),S7(r,5.5,2.62,t+.3,.9),T7(r,-6.35,3.4,t+.2,.25);for(let n=0;n<=80;n++){let r=n/80;i.put(-7.1+r*(e+6.9),4.56-Math.abs(Math.sin(r*Math.PI*12))*.2,t+.3,.055)}return n9(r,i,-n),a.add(Y(r)),i.done(a),{g:a,step:e=>i.step(e)}}var a9=new z(1.35,0,-.35),o9=new z(1.1,0,-1.7),s9=new z(.5,0,-3.1),c9=(e,t)=>e+Math.random()*(t-e),l9=(e,t)=>1-Math.exp(-e*t),u9=class{m=s7();root=this.m.root;mood=`sleep`;path=[];then=`sleep`;left=8;waited=0;face=.45;t=0;joy=0;lie=1;sit=0;constructor(){this.root.position.copy(a9),this.root.rotation.y=-this.face}go(e,t){let n=this.root.position,r=e=>e.z<-.8;this.path=r(n)===r(e)?[e.clone()]:r(e)?[a9.clone(),o9.clone(),e.clone()]:[o9.clone(),a9.clone(),e.clone()],this.mood=`walk`,this.then=t,this.waited=0}decide(){let e=Math.random();e<.4&&this.root.position.distanceTo(a9)>.1?this.go(a9,`sleep`):this.go(new z(c9(-2.2,9),0,c9(1.3,2.1)),e<.75?`sit`:`stand`)}touca=null;natal(e){e&&!this.touca&&(this.touca=x7(.8),this.touca.position.set(-.03,.165,0),this.touca.rotation.set(.12,0,.2),this.m.head.add(this.touca)),this.touca&&(this.touca.visible=e)}greet(){this.mood!==`walk`&&Math.random()<.4&&this.go(s9,`sit`)}pet(){let e=this.mood===`sleep`;return this.joy=1.8,this.face=Math.PI/2-.35,this.mood!==`walk`&&(this.mood=`stand`,this.left=3),e}update(e,t){let n=this.root.position;this.t+=e,this.joy=Math.max(0,this.joy-e);let r=!1;if(this.mood===`walk`&&!this.joy){let i=this.path[0].clone().sub(n),a=i.length();if(t.some(e=>{let t=e.x-n.x,r=e.z-n.z;return Math.hypot(t,r)<.8&&t*i.x+r*i.z>0})&&this.waited<1.5)this.waited+=e;else{r=!0;let t=e*1.25;a<=t?(n.copy(this.path[0]),this.path.shift()):n.addScaledVector(i,t/a),a>.01&&(this.face=Math.atan2(i.z,i.x)),this.path.length||(this.mood=this.then,this.left=this.mood===`sleep`?c9(14,26):c9(4,8),this.face=this.mood===`sleep`?.45:n.z<-1?-2.6:Math.PI/2-c9(-.7,.7))}}else this.mood!==`walk`&&(this.left-=e)<=0&&this.decide();this.pose(e,r)}pose(e,t){let{root:n,torso:r,head:i,tail:a,legs:o}=this.m,s=this.t,c=this.joy>0,l=-(c?Math.PI/2-.35:this.face)-n.rotation.y;l=Math.atan2(Math.sin(l),Math.cos(l)),n.rotation.y+=l*l9(e,7),this.lie+=(+(this.mood===`sleep`)-this.lie)*l9(e,6),this.sit+=(+(this.mood===`sit`&&!c)-this.sit)*l9(e,7);let{lie:u,sit:d}=this,f=t?Math.sin(s*13)*.6:0;r.position.y=.35-u*.05-d*.07+(t?Math.abs(Math.sin(s*13))*.025:0)+(c?Math.abs(Math.sin(s*11))*.1:0),r.rotation.z=d*.55,o.forEach((e,t)=>{let n=t<2;e.rotation.z=(t===0||t===3?f:-f)+u*(n?1.45:1.5)+d*(n?-.55:.9)}),i.position.y=.2-u*.12+Math.sin(s*1.6)*.012,i.rotation.z=-d*.55-u*.12,i.rotation.x=c?Math.sin(s*9)*.18:Math.sin(s*.5)*.16*(1-u),a.rotation.x=Math.sin(s*(c?22:u>.5?2:9))*(c?.8:u>.5?.12:.45)}},d9=e=>({chuva:`chuva`,calor:`calor`,friagem:`frio`})[a3(e).id]??`sol`,f9=e=>e[Math.floor(Math.random()*e.length)];function p9(e,t,n=o3()){return t===`frio`&&Math.random()<.7&&(e.scarf=f9([`#d9483c`,`#3f8fd6`,`#f2b83a`,`#5fb878`,`#c2508a`])),n&&t!==`calor`&&Math.random()<.3&&(e.cap=`#d9382f`,e.hat=`natal`),e}var m9=[`#e2574a`,`#3f8fd6`,`#f2b83a`,`#5fb878`,`#c2508a`];function h9(){let e=f9(m9),t=(e,t)=>new R(e,t),n=Y([G(new up([t(.74,0),t(.68,.14),t(.5,.29),t(.26,.38),t(0,.41)],10),e),G(new up([t(0,.36),t(.26,.34),t(.5,.25),t(.67,.11),t(.73,-.01)],10),`#fff6e6`),G(J(.018,.018,1,8),`#6b5648`,0,-.1,0),G(q(.035,8),e,0,.43,0)]);return n.position.set(.16,1.58,.06),n}function g9(){let{part:e,box:t,cyl:n,ball:r}=mx,i=[],a=-4.5,o=-10.3;i.push(e(t(3,.75,1.3,.22),`#ffc93d`,a,.68,o),e(t(2.9,.72,1.2,.26),`#fffaf0`,a,1.3,o),e(t(3.03,.2,1.33,.08),`#3a3a44`,a,.86,o));for(let n of[-.98,-.3,.38,1.04])i.push(e(t(.54,.4,.06,.05),`#a9d9ef`,a+n,1.36,-9.700000000000001));for(let t of[-.9,.9])i.push(e(n(.29,.29,.18,20),`#4a4a55`,a+t,.26,-9.700000000000001,{r:[Math.PI/2,0,0]}),e(n(.14,.14,.2,16),`#fffaf0`,a+t,.26,-9.690000000000001,{r:[Math.PI/2,0,0]}));i.push(e(r(.1,12),`#fff3c4`,-3.02,.66,-9.9));let s=new Ca,c=new H(new dp(1.5,.2),new sl({transparent:!0,map:u7(384,52,e=>{e.fillStyle=`#ffd84d`,e.font=`800 48px "Baloo 2"`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`ESCOLAR`,192,28)})}));return c.position.set(a,.86,-9.620000000000001),s.add(Y(i),c),s}function _9(){let{part:e,box:t,cyl:n}=mx,r=-4.7,i=-7.3,a=(e,t)=>new R(e,t),o=[];o.push(e(t(1.15,.62,.7,.12),`#fffaf0`,r,.7,i),e(t(1.18,.14,.73,.05),`#5db7ea`,r,.6,i),e(t(1,.08,.6,.04),`#ee7560`,r,1.03,i));for(let t of[-.35,.35])o.push(e(n(.22,.22,.08,20),`#4a4a55`,r+t,.22,-6.96,{r:[Math.PI/2,0,0]}),e(n(.1,.1,.1,14),`#ffd766`,r+t,.22,-6.95,{r:[Math.PI/2,0,0]}));o.push(e(n(.025,.025,1.4,8),`#c98a55`,-4.4,1.7,i));for(let t=0;t<8;t++)o.push(e(new up([a(.95,0),a(.6,.26),a(0,.42)],3,t*Math.PI/4,Math.PI/4),t%2?`#fffaf0`:`#ee7560`,-4.4,2.25,i));let s=Y(o);return s.material=s.material.clone(),s.material.side=2,s}var v9=12,y9=700,b9=class{tempo=`sol`;g=new Ca;chuva=null;gotas=null;aneis=[];extra=new Map;constructor(e,t=0){this.g.position.y=t,e.add(this.g)}set(e){this.tempo=d9(e),this.tempo===`chuva`&&!this.chuva&&this.fazChuva(),this.chuva&&(this.chuva.visible=this.tempo===`chuva`),this.mostra(`perua`,a3(e).id===`excursao`,g9),this.mostra(`picole`,this.tempo===`calor`,_9)}mostra(e,t,n){let r=this.extra.get(e);t&&!r&&(r=n(),this.extra.set(e,r),this.g.add(r)),r&&(r.visible=t)}fazChuva(){let e=this.chuva=new Ca,t=new bi,n=new bi().makeRotationZ(-.1),r=new lu(new dp(.024,.55),new sl({color:`#eaf5fb`,transparent:!0,opacity:.7,depthWrite:!1}),y9*2);for(let e=0;e<y9;e++){let i=e%5==0,a=e%5<3,o=i?e%10?17.5+Math.random()*8:-8.6-Math.random()*9:a?-9+Math.random()*12:-17+Math.random()*42,s=i?-5+Math.random()*9:-5.7-Math.random()*(a?4:8),c=Math.random()*v9;for(let i of[0,1])r.setMatrixAt(e*2+i,t.makeTranslation(o,c+i*v9,s).multiply(n))}r.frustumCulled=!1,this.gotas=r;let i=[];for(let[e,t,n]of[[-3.6,-7.4,.8],[-.2,-7.3,.62],[3.4,-7,.7],[-9.5,-7.2,.9],[18,-7,.9]])i.push(G(q(n,24),`#8fb4c9`,e,-.03,t,{s:[1.3,.02,.5]}),G(q(n*.5,18),`#c9e2ee`,e+n*.3,-.022,t-n*.08,{s:[1.2,.02,.3]}));for(let[e,t,n]of[[-5.5,-9.6,.9],[1.2,-9.4,.8],[6,-10,1]])i.push(G(q(n,24),`#7f93ad`,e,-.07,t,{s:[1.4,.02,.4]}));let a=new fp(.85,1,24),o=new sl({color:`#ffffff`,transparent:!0,depthWrite:!1});for(let t=0;t<12;t++){let n=new H(a,o.clone());n.rotation.x=-Math.PI/2,n.position.set(-7+t*3.7%13,0,-6.2-t*1.3%1.9),e.add(n),this.aneis.push(n)}e.add(r,Y(i)),this.g.add(e)}luz(e,t,n){this.tempo===`chuva`?(n.lerp(x9,.72),e.intensity*=.45,e.color.lerp(C9,.6),t.color.lerp(C9,.55)):this.tempo===`frio`?(n.lerp(S9,.55),e.intensity*=.78,e.color.lerp(C9,.35),t.color.lerp(C9,.35)):this.tempo===`calor`&&(e.intensity*=1.12,e.color.lerp(w9,.35))}step(e){this.chuva?.visible&&(this.gotas.position.y=-(e*13%v9),this.aneis.forEach((t,n)=>{let r=(e*1.3+n*.37)%1;t.scale.setScalar(.05+r*.24),t.material.opacity=.75*(1-r)}))}},x9=new V(`#93a7b6`),S9=new V(`#d6dfe6`),C9=new V(`#d3e2f2`),w9=new V(`#ffd28a`);function T9(){let{part:e,ball:t,cyl:n,box:r}=mx,i=new Ca,a=new Ca,o=[];i.add(Y([e(r(.08,.34,.24,.03),`#fffaf0`,.04,0,0),e(n(.035,.035,.36,10),`#fffaf0`,.2,.02,0,{r:[0,0,Math.PI/2]})])),o.push(e(t(.13,16),`#fffaf0`,-.06,0,0));for(let[t,n]of[[.42,.1],[.28,.17],[.14,.2]])o.push(e(new gp(t,.012,6,30),`#fffaf0`,n,0,0,{r:[0,Math.PI/2,0]}));for(let t=0;t<8;t++){let r=t*Math.PI/4;o.push(e(n(.008,.008,.42,6),`#fffaf0`,.15,Math.cos(r)*.21,Math.sin(r)*.21,{r:[r,0,0]}))}let s=Y([e(t(.07,12),`#ee7560`,.02,0,0),...[0,1,2].map(n=>e(t(.17,14),`#7fc6b5`,0,Math.cos(n*2.094)*.2,Math.sin(n*2.094)*.2,{s:[.12,1.05,.72],r:[n*2.094,0,0]}))]);return a.add(Y(o),s),a.position.set(.42,.02,0),a.rotation.z=-.22,i.add(a),{g:i,step(e,t,n){n&&(s.rotation.x+=e*16,a.rotation.y=Math.sin(t*.7)*.6)}}}var E9=[`Dominó na praça às cinco`,`O caramelo tomou banho`,`Bingo hoje na paróquia`,`Acharam um chinelo azul`,`Tem pipa no fio de novo`,`Seu Osvaldo faz anos logo`,`Doa-se muda de hortelã`,`A Kombi do gás já passou`,`Ensaio da banda às seis`,`Troco figurinha repetida`,`Roda de samba no domingo`];function eS(e=new Date){if(!o3(e))return``;let t=e.getMonth(),n=e.getDate();return t===11?n===24?`Hoje é véspera de Natal!`:n===25?`Feliz Natal!`:n===31?`Feliz Ano-Novo!`:n<25?`O Natal está chegando`:`Boas festas!`:n===1?`Feliz Ano-Novo!`:n===6?`Hoje é Dia de Reis`:`Boas festas!`}function tS(e,t=new Date){let{festa:n,days:r}=r3(e.day),i=e.orders[0]&&E4(e.orders[0]),a=E9[e.day*7%E9.length],o=r===1?`Amanhã: ${n.name.toLowerCase()}`:``;return[a3(e.day).name,i?`${C4[i.who].name} fez um pedido`:a,eS(t)||o||(i?a:`Bom dia, freguesia!`)]}var nS=-7.3,rS=16.1,iS=-5.1,aS=3.2,oS=4.7,sS=-.6,cS=new z(-4.6,0,-1),lS=new z(14.9,0,-2.55),uS=new z(1.85,0,-4.2),dS=(e,t,n)=>new pc({map:u7(96,96,r=>{r.fillStyle=t,r.strokeStyle=`#fff`,r.lineWidth=7,r.beginPath(),r.arc(48,48,40,0,7),r.fill(),r.stroke(),r.fillStyle=n,r.font=`800 62px "Baloo 2"`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,48,53)})}),fS=class{scene=new io;picks=[];dog=new u9;elevator=l7(1.3,2.5,`1`,.75,!0);cat=null;purr=0;bulbs=null;ipes=!1;near=[];dogPick;wallMat=vx();floorMat=vx();floorId=``;flags;party=null;decor=new Map;fixtures=[];lifted=-1;liftX=0;mark=new H(new xu(1,1,1),new sl({transparent:!0,opacity:.38,depthTest:!1}));grip=new pc({depthTest:!1,map:u7(96,96,e=>{e.fillStyle=`#3f8fd6`,e.strokeStyle=`#fff`,e.lineWidth=7,e.beginPath(),e.arc(48,48,42,0,7),e.fill(),e.stroke(),e.fillStyle=`#fff`,e.fillRect(24,44,48,8),e.fillRect(44,24,8,48);for(let t=0;t<4;t++)e.save(),e.translate(48,48),e.rotate(t*Math.PI/2),e.beginPath(),e.moveTo(32,0),e.lineTo(18,-11),e.lineTo(18,11),e.fill(),e.restore()})});slotMarks=[];boxes=[];hit=new sl({visible:!1});plus=dS(`+`,`#6fbfa5`,`#fff`);empty=dS(`!`,`#ff7d6b`,`#fff`);pointer=new el(dS(`↓`,`#ee7560`,`#fff`));openSign;signs;m4=new bi;hemi=new Tm(`#ffffff`,`#f3c9ad`,1.85);sun=new hh(`#fff0d8`,1.6);glow=new pc({transparent:!0,depthWrite:!1,opacity:0,blending:2,map:u7(128,128,e=>{let t=e.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,`rgba(255,214,140,.9)`),t.addColorStop(.35,`rgba(255,190,110,.32)`),t.addColorStop(1,`rgba(255,170,90,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)})});sky=`#a5d8f0`;constructor(){let e=this.scene;e.background=new V(`#a5d8f0`),e.add(this.hemi);let t=this.sun;t.position.set(1.5,13,7),t.target.position.set(4.4,0,-1.5),t.castShadow=!0,t.shadow.mapSize.set(3072,1536),t.shadow.radius=7,Object.assign(t.shadow.camera,{left:-13,right:13,top:8,bottom:-7,near:1,far:32}),t.shadow.normalBias=.03,e.add(t,t.target),this.signs=[this.signTex(`FECHADO`,`#ff7d6b`),this.signTex(`ABERTO`,`#55b488`)],this.openSign=new H(new dp(.95,.36),new sl({map:this.signs[0],transparent:!0})),this.openSign.position.set(-.6,2.62,-4.8999999999999995),e.add(this.openSign),this.flags=this.makeFlags(),this.flags.castShadow=!1,e.add(this.flags),this.pointer.scale.setScalar(.55),this.pointer.visible=!1,e.add(this.pointer),this.mark.visible=!1,this.mark.renderOrder=5,e.add(this.mark),this.room(),this.street(),this.makeWear(),this.quadro(),this.vento.g.position.set(nS,3.35,-.9),e.add(this.vento.g);for(let t of[-3.6,5.2,9.4,13.6]){let n=new el(this.glow);n.position.set(t,3.6,-1.6),n.scale.setScalar(2.6),e.add(n)}let n=v5();n.position.copy(cS),e.add(n),this.addPick({type:`till`},[1.7,1.9,3.2],cS.x+.1,.85,cS.z);let r=o7();r.position.copy(a9),e.add(r,this.dog.root),this.dogPick=this.addPick({type:`dog`},[1,.75,.9],a9.x,.38,a9.z),this.elevator.root.position.set(15.100000000000001,0,lS.z+.1),this.elevator.root.rotation.y=-.95,this.elevator.plate.position.set(0,2.82,.09),e.add(this.elevator.root),this.addPick({type:`lift`},[.95,3.1,1.7],15.700000000000001,1.5,lS.z);let i=b5();i.position.copy(uS),e.add(i),this.addPick({type:`box`},[2.2,1.9,1.2],uS.x,.95,uS.z)}wear=[];makeWear(){let e=(e,t,n,r,i,a,o,s)=>{let c=u7(256,256,e=>{let t=s,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=t=>{e.beginPath();for(let n=0;n<=14;n++){let r=n/14*Math.PI*2,i=(n===14?0:n)*1.7+s,a=(74+Math.sin(i)*22)*t;e[n?`lineTo`:`moveTo`](128+Math.cos(r)*a,128+Math.sin(r)*a)}e.closePath()};e.lineJoin=`round`,e.strokeStyle=`#e9c79c`,e.lineWidth=16,r(1),e.stroke(),e.save(),r(1),e.clip(),e.fillStyle=`#e3b48f`,e.fillRect(0,0,256,256);for(let t=0;t<11;t++)for(let r=-1;r<6;r++)e.fillStyle=[`#cf8263`,`#c57557`,`#d98f6f`][Math.floor(n()*3)],e.beginPath(),e.roundRect(r*52+t%2*26,t*24,47,19,5),e.fill();e.restore(),e.strokeStyle=`#b98f6b`,e.lineWidth=5;for(let[t,r,i,a]of[[190,70,1,-1],[70,190,-1,1]]){e.beginPath(),e.moveTo(t,r);let o=t,s=r;for(let t=0;t<4;t++)o+=i*(4+n()*18),s+=a*(8+n()*10),e.lineTo(o,s);e.stroke()}}),l=new H(new dp(e,t),new tm({map:c,transparent:!0,depthWrite:!1}));l.position.set(n,r,i),l.rotation.y=a,this.scene.add(l),this.wear.push({m:l,until:o})},t=-4.994;e(1,.95,.95,3.75,t,0,2,5),e(1.25,1.1,3,3.9,t,0,4,11),e(1.1,1.05,-6.45,3.3,t,0,2,23),e(1,.9,8.1,3.8,t,0,4,31),e(1.2,1.1,-7.294,3.4,-2.6,Math.PI/2,4,47)}signTex(e,t){return u7(256,96,n=>{n.fillStyle=t,n.beginPath(),n.roundRect(1,1,254,94,40),n.fill(),n.strokeStyle=`#fff`,n.lineWidth=5,n.beginPath(),n.roundRect(9,9,238,78,32),n.stroke(),n.fillStyle=`#fff`,n.font=`800 50px "Baloo 2"`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,128,52)})}addPick(e,t,n,r,i){let a=new H(new xu(...t),this.hit);return a.position.set(n,r,i),a.userData.pick=e,this.picks.push(a),this.scene.add(a),a.updateMatrixWorld(),a}room(){let e=this.scene,{part:t,box:n,ball:r,cyl:i}=mx,a=new H(new xu(23.6,.2,8.4),this.floorMat);a.position.set(4.4,-.1,-.9499999999999997),a.receiveShadow=!0,e.add(a);let o=(t,n,r)=>{let i=new H(new sp(t,{depth:n,bevelEnabled:!1,curveSegments:20}),this.wallMat);i.position.z=r,i.receiveShadow=!0,e.add(i)},s=[-5.65,-2.4,1.15,2.95,.7],c=[-1.5,.3,0,2.95,.9],l=new Sd([[nS,-.2],[rS,-.2],[rS,oS],[nS,oS]].map(e=>new R(e[0],e[1])));l.holes.push(Sx(...s),Sx(c[0],c[1],-.1,c[3],c[4])),o(l,.2,-5.199999999999999);for(let t of[-7.3999999999999995,16.200000000000003]){let n=new H(new xu(.2,oS,8.3),this.wallMat);n.position.set(t,oS/2,-.9999999999999998),n.receiveShadow=!0,e.add(n)}let u=e=>{let t=u7(128,128,e=>{e.fillStyle=`#e3efe6`,e.fillRect(0,0,128,128),e.fillStyle=`#5f9fcb`,e.beginPath();for(let t=0;t<6.4;t+=.1){let n=26+20*Math.cos(t*4);e.lineTo(64+Math.cos(t)*n,64+Math.sin(t)*n)}e.fill();for(let[t,n]of[[0,0],[128,0],[0,128],[128,128]])e.beginPath(),e.arc(t,n,22,0,7),e.fill();e.fillStyle=`#ffe08a`,e.beginPath(),e.arc(64,64,9,0,7),e.fill(),e.strokeStyle=`#c3d6cf`,e.lineWidth=2,e.strokeRect(0,0,128,128)});return t.wrapS=t.wrapT=te,t.repeat.set(e/.48,2),vx({map:t})},d=(t,n,r,i=0)=>{let a=new H(new dp(t,.96),u(t));a.position.set(n,.48,r),a.rotation.y=i,a.receiveShadow=!0,e.add(a)};d(5.8,-4.4,-4.994999999999999),d(15.8,8.200000000000001,-4.994999999999999),d(8.3,-7.295,-.9499999999999997,Math.PI/2),d(8.3,16.095000000000002,-.9499999999999997,-Math.PI/2);let f=`#3f8f7c`,p=`#fff6e6`,m=`#ee7560`,h=(e,n,r)=>{let i=Sx(e[0]-n,e[1]+n,e[2]?e[2]-n:-.2,e[3]+n,e[4]+n);return i.holes.push(Sx(e[0],e[1],e[2]?e[2]:-.1,e[3],e[4])),t(new sp(i,{depth:.26,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:20}),f,0,0,r)},g=(s[0]+s[1])/2,_=.98,v=[h(s,.11,-5.22),h(c,.13,-5.22),t(n(.09,1.8,.12,.03),p,g,2.05,iS),t(n(3.25,.08,.12,.03),p,g,2.15,iS),t(xx(3.7,.5,.1,.18),p,g,1.02,-4.9399999999999995),t(n(5.67,.08,.08,.035),m,-4.465,_,-4.9799999999999995),t(n(15.670000000000002,.08,.08,.035),m,8.265,_,-4.9799999999999995),...[-7.28,16.080000000000002].flatMap(e=>[t(n(.08,.08,8.3,.035),m,e,_,-.9499999999999997),t(n(.07,.13,8.3,.03),p,e,.06,-.9499999999999997)]),...[-7.3999999999999995,16.200000000000003].flatMap(e=>[t(n(.34,.16,8.3+.3,.07),p,e,4.74,-.9499999999999997),t(i(.17,.17,oS,16),p,e,oS/2,aS),t(r(.21,16),m,e,4.82,aS)]),t(n(23.900000000000002,.16,.34,.07),p,4.4,4.74,iS),t(n(24.1,.3,.4,.14),`#c98a55`,4.4,-.13,3.3200000000000003),t(xx(1.7,.95,.025,.4,.01),m,-.6,0,-4.25),t(xx(1.45,.7,.03,.3,.01),`#ffae9b`,-.6,.002,-4.25),t(i(.95,.95,.02,36),`#4f9fd1`,a9.x,.01,a9.z),t(i(.78,.78,.024,36),`#fbe3b8`,a9.x,.012,a9.z),t(i(.3,.3,.07,28),m,-7.26,2.7,-2.6,{r:[0,0,Math.PI/2]}),t(i(.24,.24,.08,28),p,-7.255,2.7,-2.6,{r:[0,0,Math.PI/2]}),t(n(.02,.17,.025,.008),`#5b4640`,-7.2,2.77,-2.6),t(n(.02,.025,.13,.008),`#5b4640`,-7.2,2.7,-2.55)];for(let[e,n]of[-5.3,-4.75,-3.3,-2.75].entries()){v.push(t(r(.12,14),e%2?`#ffd766`:m,n,1.2,-4.8999999999999995,{s:[1,.85,1]}),t(r(.16,12),`#83c98d`,n,1.38,-4.8999999999999995,{s:[1,.85,1]}));for(let e=0;e<4;e++)v.push(t(r(.045,8),e%2?`#ffa6c1`:`#fff0b8`,n+Math.cos(e*1.6)*.11,1.44+e%2*.05,-4.8999999999999995+Math.abs(Math.sin(e*1.6+.5))*.12))}for(let e=0;e<=70;e++){let n=e/70,i=-7.1499999999999995+n*23.1,a=4.35-Math.abs(Math.sin(n*Math.PI*8))*.24;v.push(t(r(.022,6),`#7ba08f`,i,a,-4.8999999999999995)),e%2&&v.push(t(r(.052,10),[`#ffe08a`,`#ffb3a3`,`#a9dcc9`][e%3],i,a-.06,-4.88))}for(let e=0;e<14;e++)v.push(t(n(.5,.05,1,.02),e%2?`#ffffff`:m,-5.9+e*.49,3.2,-5.699999999999999,{r:[.35,0,0]}));e.add(Y(v));let y=[];for(let e of[-3.6,5.2,9.4,13.6])y.push(t(i(.02,.02,1.6,8),`#6b5648`,e,4.75,-1.9),t(i(.1,.55,.42,28),`#d9b36a`,e,3.95,-1.9),t(i(.5,.5,.03,28),`#fff0b8`,e,3.735,-1.9),t(r(.15,14),`#fffbe0`,e,3.72,-1.9));for(let e of[5.16,9.4,13.64])for(let[r,i,a,o]of[[1.9,.85,f,.1],[1.7,.65,`#a8daf0`,.13]])y.push(t(n(r,i,.08,.04),a,e,3.78,iS+o));for(let e of[5.16,9.4,13.64])y.push(t(n(.07,.65,.05,.02),p,e,3.78,-4.92),t(r(.3,14),`#7cc276`,e-.45,3.53,-4.97,{s:[1.2,.7,.2]}),t(r(.2,14),`#ffffff`,e+.45,3.93,-4.97,{s:[1.5,.6,.3]}));let b=Y(y);b.castShadow=!1,e.add(b);let x=(t,n,r)=>{t.position.set(n,0,r),e.add(t)};x(S5(),-6.55,-4.35),x(x5(1.05),15.4,1),x(x5(.85),-2,-4.55);let S=x5(.9);x(S,-6.6,.9),this.vasos.push(S);let C=(t,n,r,i,a,o,s,c,l)=>{let u=u7(512,Math.round(512*n/t),e=>{let t=e.canvas.height;e.fillStyle=l,e.beginPath(),e.roundRect(1,1,510,t-2,Math.min(80,t/2)),e.fill(),e.fillStyle=c,e.beginPath(),e.roundRect(16,16,480,t-32,Math.min(66,t/2-16)),e.fill(),e.textAlign=`center`,e.textBaseline=`middle`;let n=(t-40)/s.length;s.forEach(([t,r,i],a)=>{e.fillStyle=r,e.font=`800 ${i}px "Baloo 2"`,e.fillText(t,256,26+n*(a+.5),420)})}),d=new H(new dp(t,n),new sl({map:u,transparent:!0}));d.position.set(r,i,a),d.rotation.y=o,e.add(d)};C(2.3,.5,-.6,3.37,-4.909999999999999,0,[[`MERCADINHO`,`#ffffff`,74]],`#ff8a75`,`#fffaf0`),C(.98,.6,1.9,3.42,-4.989999999999999,0,[[`FIADO`,`#ee6a57`,130],[`só amanhã`,`#5b4640`,84]],`#fff0b8`,`#ffd766`),this.wallArt(),C(1.15,.8,-7.28,2.1,-.9,Math.PI/2,[[`aceitamos`,`#ffffff`,84],[`Pix`,`#ffffff`,150]],`#5fbfa6`,`#e2f6ee`)}wallArt(){let e=(e,t,n)=>{e.fillStyle=`#3a4742`,e.fillRect(0,0,384,300),e.textBaseline=`middle`,e.textAlign=`center`,e.fillStyle=`#ffd98a`,e.font=`800 48px "Baloo 2"`,e.fillText(t,192,52),e.fillStyle=`#fff6e6`,e.font=`700 38px "Baloo 2"`,n.forEach((t,n)=>e.fillText(t,192,122+n*52,340))},t=(e,t,n,r,i,a)=>{e.fillStyle=a,e.beginPath(),e.ellipse(t,n,r,i,0,0,7),e.fill()},n=[e=>{e.fillStyle=`#ffd9a0`,e.fillRect(0,0,384,300),t(e,292,86,40,40,`#ff8f5c`),t(e,130,250,66,150,`#4f9a72`),t(e,262,262,120,82,`#6cb882`),e.fillStyle=`#4fa3cf`,e.fillRect(0,216,384,84),e.strokeStyle=`#fff`,e.lineWidth=5;for(let t=0;t<3;t++){e.beginPath();for(let n=0;n<=384;n+=8)e.lineTo(n,236+t*22+Math.sin(n/22+t)*5);e.stroke()}},t=>e(t,`Na cozinha`,[`bolo de fubá`,`café passado`,`pão na chapa`]),e=>{e.fillStyle=`#a8dcea`,e.fillRect(0,0,384,300),t(e,192,320,260,90,`#6cb35c`);for(let[n,r]of[[90,150],[196,104],[300,156]]){e.fillStyle=`#3f8a4c`,e.fillRect(n-5,r,10,140);for(let i=0;i<10;i++)t(e,n+Math.cos(i*.63)*34,r+Math.sin(i*.63)*34,16,16,`#ffc92e`);t(e,n,r,26,26,`#7a4524`)}},t=>e(t,`Avisos`,[`não esqueça a sacola`,`cachorro é bem-vindo`,`troco? tem bala`]),e=>{e.fillStyle=`#ffe3b8`,e.fillRect(0,0,384,300);for(let[n,r,i,a]of[[130,150,48,`#e8402c`],[214,132,52,`#ff9a1f`],[280,160,42,`#8cc152`],[178,176,42,`#ffd23f`]])t(e,n,r,i,i,a),t(e,n-i*.3,r-i*.35,i*.2,i*.14,`#ffffffaa`);e.fillStyle=`#b9743a`,e.beginPath(),e.roundRect(70,186,250,78,34),e.fill(),e.fillStyle=`#d3935c`;for(let t=0;t<6;t++)e.fillRect(88+t*38,196,18,56)}];i4.forEach((e,t)=>{if(!e.wall)return;let r=Math.round((e.x-4.1)/2.12),i=new Ca,a=new H(new dp(1.28,1),new sl({map:u7(384,300,n[r%n.length])}));a.position.z=.055;let o=Y([G(K(1.46,1.18,.09,.045),r%2?`#3f8f7c`:`#c98447`)]);o.castShadow=!1,i.add(o,a),i.position.set(e.x,2.1,-4.949999999999999),this.scene.add(i),this.decor.set(t,i)})}hoje=new sl;hojeTxt=``;quadro(){let{part:e,box:t,ball:n}=mx,r=new Ca,i=Y([e(t(1.72,1.36,.09,.05),`#a9683a`,0,0,0),e(t(.9,.06,.12,.02),`#c98a55`,0,-.7,.06),e(t(.16,.04,.05,.015),`#fffaf0`,-.2,-.65,.08),e(t(.12,.04,.05,.015),`#ffd766`,.05,-.65,.08),...[-.7,.7].map(t=>e(n(.04,10),`#ffd766`,t,.55,.05))]),a=new H(new dp(1.56,1.2),this.hoje);a.position.z=.055,r.add(i,a),r.position.set(1.88,2.24,-4.949999999999999),this.scene.add(r),this.addPick({type:`hoje`},[1.72,1.36,.2],1.88,2.24,-4.8999999999999995)}setHoje(e){this.hojeTxt!==e.join(`|`)&&(this.hojeTxt=e.join(`|`),this.hoje.map?.dispose(),this.hoje.map=u7(520,400,t=>{t.fillStyle=`#37453f`,t.fillRect(0,0,520,400),t.fillStyle=`rgba(255,255,255,.045)`;for(let e=0;e<7;e++)t.beginPath(),t.ellipse(70+e*68,90+e*97%240,95,30,-.4,0,7),t.fill();t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffd98a`,t.font=`800 78px "Baloo 2"`,t.fillText(`HOJE`,260,60),t.strokeStyle=`#ffd98a`,t.lineWidth=5,t.lineCap=`round`,t.beginPath(),t.moveTo(165,104),t.quadraticCurveTo(260,116,355,102),t.stroke(),e.forEach((e,n)=>{t.fillStyle=[`#fff6e6`,`#ffc9b8`,`#bfe6cf`][n%3];let r=n?41:50;do t.font=`700 ${r--}px "Baloo 2"`;while(t.measureText(e).width>478);t.fillText(e,260,164+n*84)})}),this.hoje.needsUpdate=!0)}rua=new b9(this.scene);vento=T9();natal=null;vasos=[];setNatal(e){e&&!this.natal&&(this.natal=r9(nS,rS,iS),this.scene.add(this.natal.g)),this.natal&&(this.natal.g.visible=e);for(let t of this.vasos)t.visible=!e;this.dog.natal(e)}street(e=this.scene){let{part:t,box:n,ball:r,cyl:i}=mx,a=new H(new dp(64,3.4),vx({map:f7()}));a.rotation.x=-Math.PI/2,a.position.set(4,-.03,-6.8),a.receiveShadow=!0,e.add(a);let o=[t(n(44,.1,5,.02),`#8f8a9e`,0,-.12,-11),t(n(70,.1,14,.02),`#bfe3a8`,0,-.2,-18),t(n(70,.1,40,.02),`#eebf90`,0,-.3,10)];for(let e=0;e<9;e++)o.push(t(n(1.4,.02,.14,.008),`#fffaf0`,-16+e*4,-.06,-11));let s=[`#f39a7c`,`#f7cb62`,`#7fc6b5`,`#ee9ab3`,`#8db7e6`,`#f5d68a`,`#9fce86`];for(let e=0;e<14;e++){let r=-18+e*3.6,i=3+e*7%4*.45,a=new sp(Sx(-1.6,1.6,0,i+.9,1.1),{depth:1.6,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:14});o.push(t(a,s[e%7],r,0,-16));let c=new sp(Sx(-.42,.42,0,1.7,.42),{depth:.08,bevelEnabled:!1,curveSegments:12});o.push(t(c,`#c98f63`,r-.75,0,-14.32));for(let[e,a]of[[.7,1.5],[0,i-.5]])o.push(t(n(.95,1,.1,.05),`#fffaf0`,r+e,a,-14.3),t(n(.74,.78,.12,.05),`#a9d9ef`,r+e,a,-14.29))}for(let e of[-10,-5.6,3,9.5,15])o.push(t(i(.1,.15,1.7),`#b98a63`,e,.8,-8.3),t(r(.8,16),`#62ae66`,e,2.2,-8.3),t(r(.52,14),`#7cc276`,e+.45,2.6,-8.1),t(r(.45,14),`#519a58`,e-.5,2,-8));o.push(t(r(.9,24),`#ffd766`,-1.3,.6,-10.4,{s:[1.5,.62,.8]}),t(r(.64,20),`#e4f5fb`,-1.35,1.03,-10.4,{s:[1.15,.78,.92]}),t(r(.6,20),`#ffd766`,-1.35,1.2,-10.4,{s:[1.1,.6,.9]}),...[-2.1,-.5].flatMap(e=>[t(i(.27,.27,.18,20),`#5c6070`,e,.22,-9.75,{r:[Math.PI/2,0,0]}),t(i(.13,.13,.2,16),`#fffaf0`,e,.22,-9.74,{r:[Math.PI/2,0,0]})])),e.add(Y(o))}setTime(e){gS(e,this.sun,this.hemi,this.scene.background,this.sky),this.rua.luz(this.sun,this.hemi,this.scene.background),this.sun.position.x=7.5-(e-8)*.62,this.glow.opacity=wr.smoothstep(e,17.5,19.5)*.75}setFesta(e,t){if(e?.id!==this.party?.id){if(this.party?.group.removeFromParent(),this.party?.group.traverse(e=>{e instanceof H&&!Object.values(i5).includes(e.geometry)&&(e.geometry.dispose(),e.material instanceof sl&&e.material.map&&(e.material.map.dispose(),e.material.dispose()))}),this.party=null,e){let t=new Ca,n=this.makeFlags(e.flags);n.castShadow=!1;let r=[-5.3,1.9,3.5,7.3,11.5,15].map((t,n)=>{let r=C5(e.id,n);return r.position.set(t,4.28,-2.5),r}),i=new H(new dp(3,.52),new sl({transparent:!0,map:u7(768,134,t=>{t.fillStyle=`#fffaf0`,t.beginPath(),t.roundRect(1,1,766,132,60),t.fill(),t.fillStyle=`#d9483c`,t.beginPath(),t.roundRect(10,10,748,114,52),t.fill(),t.fillStyle=`#fff6e0`,t.font=`800 66px "Baloo 2"`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.banner,384,72,690)})}));i.position.set(-.6,3.7,-3.2),t.add(n,i,...r),this.scene.add(t),this.party={id:e.id,group:t,hung:r}}this.sky=e?.sky??`#a5d8f0`}this.flags.visible=t.flags&&!this.party,t.lights&&!this.bulbs&&(this.bulbs=this.makeBulbs(),this.scene.add(this.bulbs)),this.bulbs&&(this.bulbs.visible=t.lights);let n=wb(t);n>=10&&!this.cat&&(this.cat=c7(),this.cat.root.position.set(-4.02,1.12,-4.78),this.scene.add(this.cat.root),this.addPick({type:`cat`},[.9,.7,.6],-4.02,1.35,-4.75)),n>=20&&!this.ipes&&(this.ipes=!0,this.scene.add(pS()))}makeFlags(e=[`#ff8a75`,`#ffd766`,`#7cbfe6`,`#83c98d`,`#ffa6c1`]){let t=[];for(let[n,r]of[[-4.7,4],[-3.4,4.35]])for(let i=0;i<48;i++){let a=i/47,o=-6.8999999999999995+a*22.6,s=r-Math.sin(a*5%1*Math.PI)*.28,c=new Sd([[-.13,0],[.13,0],[.13,-.34],[0,-.22],[-.13,-.34]].map(e=>new R(e[0],e[1])));t.push(G(new sp(c,{depth:.012,bevelEnabled:!1}),e[i%e.length],o,s,n)),t.push(G(K(.5,.014,.014,.004),`#fff3d9`,o,s,n))}return Y(t)}makeBulbs(){let e=[];for(let t of[-3.9,-2.4])for(let n=0;n<=44;n++){let r=n/44,i=-7+r*22.8,a=4.42-Math.abs(Math.sin(r*Math.PI*6))*.42;e.push(G(q(.075,10),n%2?`#ffe9a0`:`#ffd36b`,i,a-.08,t),G(J(.03,.035,.07,8),`#6b5648`,i,a,t))}return new H(Y(e).geometry,new sl({vertexColors:!0}))}petCat(){this.purr=1.6}point(e){this.pointer.visible=!!e,e&&(this.pointer.position.x=e.x,this.pointer.position.z=e.z,this.pointer.userData.y=e.y)}setOpen(e){this.openSign.material.map=this.signs[+!!e]}sync(e){let t=wb(e);for(let e of this.wear)e.m.visible=t<e.until;for(this.wallMat.color.set(o4.find(t=>t.id===e.wall).color),this.floorId!==e.floor&&(this.floorId=e.floor,this.floorMat.map?.dispose(),this.floorMat.map=d7(e.floor),this.floorMat.needsUpdate=!0),this.setFesta(n3(e.day),e),this.rua.set(e.day),this.setNatal(o3()),this.setHoje(tS(e)),e.fixtures.forEach((e,t)=>{this.fixtures[t]&&this.fixtures[t].slot!==e.slot&&this.reslot(t,e.slot)});this.fixtures.length<e.fixtures.length;)this.addFixture(e.fixtures[this.fixtures.length],this.fixtures.length);this.picks=this.picks.filter(e=>{let t=e.userData.pick.type===`slot`;return t&&e.removeFromParent(),!t}),this.slotMarks.forEach(e=>e.removeFromParent()),this.slotMarks=[];for(let[t,n]of this.decor)n.visible=!e.fixtures.some(e=>e.slot===t);i4.forEach((t,n)=>{if(e.fixtures.some(e=>e.slot===n))return;let r=new Ca,i=new H(new Cu(.62,32),new sl({color:`#fffaf0`,transparent:!0,opacity:.32}));i.rotation.x=-Math.PI/2,i.position.y=.02;let a=new el(this.plus);a.scale.setScalar(.38),a.position.y=.35,r.add(i,a),r.position.set(t.x,0,t.z),this.scene.add(r),this.slotMarks.push(r),this.addPick({type:`slot`,slot:n},[1.8,.7,1],t.x,.3,t.z)}),this.boxes.forEach(e=>e.removeFromParent()),this.boxes=e.boxes.slice(0,9).map((e,t)=>{let n=new Ca,r=new H(i5[e],yx);return r.position.set(0,.12,.27),r.scale.setScalar(1.05),n.add(bS.clone(),r),n.position.set(uS.x+.68-t%3*.68,.15+Math.floor(t/3)*.46,uS.z+.1),this.scene.add(n),n}),this.syncItems(e,!0)}addFixture(e,t){let n=i4[e.slot],r=new Ca;r.position.set(n.x,0,n.z),r.add(_5(e.kind));let i=e.sections.map((i,a)=>{let o=d5(e.kind,a),s=new el(this.plus);s.scale.setScalar(.27),s.position.set(o.x,o.y+.2,o.z+.2);let c=new H(_S,void 0);return c.visible=!1,e.kind===`banca`?c.position.set(o.x+.24,o.y-.03,o.z+.262):c.position.set(o.x,o.y-.035,o.z+.275),r.add(s,c),{pick:this.addPick({type:`section`,f:t,i:a},[.9,e.kind===`banca`?.36:l5-.02,.55],n.x+o.x,o.y+(e.kind===`banca`?.12:.22),n.z+o.z),mesh:null,mark:s,price:c,product:null,shown:0,grow:[]}}),a=new el(this.grip);a.scale.setScalar(.5),a.renderOrder=6,a.visible=this.arranging,e.kind===`banca`?a.position.set(0,.36,.62):a.position.set(0,2.5,.52),r.add(a),this.scene.add(r),this.fixtures.push({kind:e.kind,group:r,secs:i,slot:e.slot,handle:a})}reslot(e,t){let n=this.fixtures[e],r=i4[t].x-i4[n.slot].x,i=i4[t].z-i4[n.slot].z;n.slot=t;for(let e of n.secs)e.pick.position.x+=r,e.pick.position.z+=i,e.pick.updateMatrixWorld()}arranging=!1;handles(e){this.arranging=e;for(let t of this.fixtures)t.handle.visible=e}handlePos(e){let t=this.fixtures[e];return t.handle.position.clone().add(new z(i4[t.slot].x,0,i4[t.slot].z))}sectionPos(e,t){return this.fixtures[e].secs[t].pick.position}lift(e,t){this.lifted=e,this.liftX=wr.clamp(t,3,15.6)}dim(e){this.fixtures.forEach((t,n)=>t.secs.forEach((t,r)=>{t.mesh&&(t.mesh.visible=!(e&&e.f===n&&e.i===r))}))}highlight(e,t=[1,1,1],n=!0){this.mark.visible=!!e,e&&(this.mark.position.copy(e),this.mark.scale.set(...t),this.mark.material.color.set(n?`#5fd08a`:`#ff6b57`))}syncItems(e,t=!1){e.fixtures.forEach((e,n)=>e.sections.forEach((r,i)=>{let a=this.fixtures[n].secs[i];if(a.product!==r.product&&(a.mesh?.removeFromParent(),a.mesh?.dispose(),a.mesh=null,a.product=r.product,a.shown=0,a.grow=[],r.product&&(a.mesh=new lu(i5[r.product],yx,10),a.mesh.position.copy(d5(e.kind,i)),a.mesh.castShadow=e.kind===`banca`,a.mesh.receiveShadow=!0,a.mesh.frustumCulled=!1,a.price.material=yS(r.product),a.mesh.count=0,this.fixtures[n].group.add(a.mesh))),a.price.visible=!!r.product,a.mark.material=r.product?this.empty:this.plus,a.mark.visible=!r.product||r.qty===0,a.mesh&&(a.shown!==r.qty||t)){for(let e=a.shown;e<r.qty;e++)a.grow[e]=+!!t;a.shown=a.mesh.count=r.qty,this.place(a,e.kind)}}))}place(e,t){let n=u5(t);for(let r=0;r<e.shown;r++){let i=e.grow[r]??1,a=i>=1?1:1+2.7*(i-1)**3+1.7*(i-1)**2,o=f5(t,r);this.m4.makeScale(a*n,a*n,a*n).setPosition(o.x,o.y+(1-i)*.25,o.z),e.mesh.setMatrixAt(r,this.m4)}e.mesh.instanceMatrix.needsUpdate=!0}update(e,t){this.rua.step(t),this.natal?.step(t),this.vento.step(e,t,this.rua.tempo===`calor`),this.fixtures.forEach(t=>t.secs.forEach(n=>{n.mesh&&n.grow.some((e,t)=>t<n.shown&&e<1)&&(n.grow=n.grow.map(t=>Math.min(1,t+e*4.5)),this.place(n,t.kind))}));let n=1-Math.exp(-e*12);this.fixtures.forEach((e,t)=>{let r=t===this.lifted,i=e.group.position;i.x+=((r?this.liftX:i4[e.slot].x)-i.x)*n,i.y+=((r?.22:0)-i.y)*n,i.z+=(i4[e.slot].z+(r?.35:0)-i.z)*n}),this.pointer.visible&&(this.pointer.position.y=this.pointer.userData.y+Math.abs(Math.sin(t*4))*.18);let r=this.dog.root.position;if(this.dogPick.position.x=r.x,this.dogPick.position.z=r.z,this.dogPick.updateMatrixWorld(),this.party?.hung.forEach((e,n)=>{e.rotation.z=Math.sin(t*1.1+n)*.06,e.rotation.y=Math.sin(t*.6+n*2)*.4}),this.elevator.step(e,this.near.some(e=>Math.hypot(e.x-lS.x,e.z-lS.z)<1.5)),this.cat){this.purr=Math.max(0,this.purr-e);let n=1+Math.sin(t*1.7)*.025;this.cat.body.scale.set(1,n,1),this.cat.head.rotation.z=.12+(this.purr?Math.sin(t*9)*.09:0),this.cat.head.position.y=.17+(this.purr?.05:0)}for(let e of this.slotMarks)e.children[1].position.y=.38+Math.sin(t*2.4+e.position.x)*.04}};function pS(){let e=[];for(let[t,n]of[[-7.6,1],[-3.2,1.1],[.9,.95],[6.2,1.1],[12,1.05],[17.5,1]]){e.push(G(J(.1,.15,2.2*n),`#8a5f43`,t,1.05*n,-8.6));for(let[r,i,a,o]of[[0,3,0,.85],[-.75,2.5,.1,.62],[.75,2.6,.1,.64],[.1,2.35,.45,.55]])e.push(G(q(o*n,16),r?`#ffd84a`:`#ffc62b`,t+r*n,i*n,-8.6+a));for(let n=0;n<9;n++)e.push(G(q(.07,6),`#ffd84a`,t+Math.cos(n*2.3)*(.5+n*.12),.02,-7.6+Math.sin(n*2.3)*.7,{s:[1,.3,1]}))}return Y(e)}var mS=new V,hS=[{h:4.5,sun:`#93a6ea`,si:.45,hemi:`#a3a9e2`,hi:1,sky:`#2f3a70`},{h:6,sun:`#ffc59a`,si:1,hemi:`#f6e2e6`,hi:1.5,sky:`#f5bd9c`},{h:8,sun:`#ffdfb8`,si:1.35,hemi:`#fff4e6`,hi:1.8,sky:`#cfe3ea`},{h:10,sun:`#fff0d8`,si:1.6,hemi:`#ffffff`,hi:1.85,sky:``},{h:15.5,sun:`#fff0d8`,si:1.6,hemi:`#ffffff`,hi:1.85,sky:``},{h:17.8,sun:`#ffb069`,si:1.7,hemi:`#ffe6cf`,hi:1.62,sky:`#f8b27f`},{h:20,sun:`#ffd9c2`,si:1,hemi:`#ece2ff`,hi:1.75,sky:`#5a5f9f`}];function gS(e,t,n,r,i=`#a5d8f0`){let a=0;for(;a<hS.length-2&&e>hS[a+1].h;)a++;let o=hS[a],s=hS[a+1],c=wr.clamp((e-o.h)/(s.h-o.h),0,1),l=(e,t,n)=>e.set(t).lerp(mS.set(n),c);l(t.color,o.sun,s.sun),l(n.color,o.hemi,s.hemi),l(r,o.sky||i,s.sky||i),t.intensity=wr.lerp(o.si,s.si,c),n.intensity=wr.lerp(o.hi,s.hi,c)}var _S=new dp(.27,.115),vS={};function yS(e){return vS[e]??=new sl({transparent:!0,map:u7(192,82,t=>{t.fillStyle=`#ffd84d`,t.beginPath(),t.roundRect(1,1,190,80,18),t.fill(),t.fillStyle=`#c2331f`,t.font=`800 62px "Baloo 2"`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText((S2(e).price/100).toFixed(2).replace(`.`,`,`),96,46,176)})})}var bS=y5();function xS(e,t){for(let n=1;n<e.length;n++)if(t<=e[n][0]){let r=(t-e[n-1][0])/(e[n][0]-e[n-1][0]),i=r*r*(3-2*r);return e[n-1][1]+(e[n][1]-e[n-1][1])*i}return e[e.length-1][1]}var SS=[[0,.62],[.2,1.12],[.42,1],[1,.45]],CS=[[0,0],[.07,1],[.36,.8],[.68,.22],[1,0]],wS=[{f:[[0,480],[.22,980],[.5,860],[1,420]],larga:150,vol:1},{f:[[0,1150],[.22,1650],[.5,1400],[1,820]],larga:210,vol:2},{f:[[0,2500],[.25,2900],[1,2400]],larga:380,vol:1.9}];function TS(e,t=430,n=.2,r=Math.random){let i=Math.round(e*n),a=new Float32Array(i+Math.round(e*.03)),o=wS.map(()=>[0,0]),s=0,c=0,l=1,u=0,d=0,f=0;for(let n=0;n<a.length;n++){let p=Math.min(1,n/i),m=t*xS(SS,p)*(1+c*.035);(s+=m/e)>=1&&(--s,c=r()*2-1,l=l===1?.62+r()*.16:1);let h=s<.6?Math.sin(Math.PI*s/1.2)**2:s<.72?Math.cos(Math.PI*(s-.6)/.24):0,g=h*l-f;f=h*l,d+=(r()*2-1-d)*.6;let _=n<i?(g*2.4+d*(.14+.22*h))*xS(CS,p):0,v=0;wS.forEach((t,n)=>{let r=Math.exp(-Math.PI*t.larga/e),i=2*Math.PI*xS(t.f,p)/e,a=_*(1-r)*4+2*r*Math.cos(i)*o[n][0]-r*r*o[n][1];o[n][1]=o[n][0],o[n][0]=a,v+=a*t.vol}),a[n]=Math.tanh(v*1.6),u=Math.max(u,Math.abs(a[n]))}let p=Math.round(e*.012);for(let e=0;e<a.length;e++)a[e]*=Math.min(1,(a.length-e)/p)/u;return a}var ES=(e,t)=>({acordes:e.split(` `),mel:t.trim().split(/\s+/).filter(e=>e!==`|`)}),eC=[{nome:`Café coado`,bpm:116,ritmo:`bossa`,suingue:.04,solos:[`vibra`,`flauta`],a:ES(`Cmaj7 Am7 Dm7 G7 Em7 A7 Dm7 G7`,`E5 - - G5 - - E5 D5 | C5 - - - - - . . | . D5 E5 F5 - - A5 - | G5 - - F5 - - D5 -
      | E5 - - - . G5 - - | E5 - - C#5 - - . . | F5 - - E5 - - D5 - | B4 - - - - - . .`),b:ES(`Fmaj7 Fm6 Em7 A7 Dm7 G7 Cmaj7 G7`,`A5 - - - G5 - F5 - | G#5 - - - G5 - F5 - | G5 - - - E5 - B4 - | C#5 - - - - - . .
      | D5 - - F5 - - A5 - | G5 - - F5 - - B4 - | C5 - - - - - - - | . . . . . . . .`)},{nome:`Rede na varanda`,bpm:104,ritmo:`bossa`,suingue:.06,solos:[`flauta`,`violao`],a:ES(`Fmaj7 Fmaj7 Gm7 C7 Am7 D7 Gm7 C7`,`A4 - - C5 - - E5 - | D5 - C5 - A4 - - - | . Bb4 - D5 - F5 - D5 | E5 - - D5 - C5 - -
      | . C5 - E5 - G5 - E5 | F#5 - - E5 - D5 - - | . D5 - Bb4 - D5 - F5 | E5 - - - - - . .`),b:ES(`Bbmaj7 Bbm6 Am7 D7 Gm7 C7 Fmaj7 C7`,`D5 - - F5 - - A5 - | G5 - - F5 - - Db5 - | C5 - - E5 - - G5 - | F#5 - - - D5 - - -
      | Bb4 - D5 - F5 - A5 - | G5 - E5 - Bb4 - C5 - | A4 - - - - - - - | . . . . . . . .`)},{nome:`Samba do caramelo`,bpm:128,ritmo:`samba`,suingue:.05,solos:[`violao`,`vibra`],a:ES(`G6 G6 Am7 D7 Bm7 E7 Am7 D7`,`B4 - D5 B4 - D5 - E5 | D5 - - B4 - - G4 - | A4 - C5 A4 - C5 - E5 | D5 - - C5 - - A4 -
      | B4 - D5 B4 - D5 - F#5 | E5 - - D5 - - G#4 - | A4 - C5 - E5 - C5 - | F#5 - E5 D5 - - . .`),b:ES(`Cmaj7 Cm6 Bm7 E7 Am7 D7 G6 D7`,`E5 - E5 G5 - E5 - C5 | Eb5 - Eb5 G5 - Eb5 - C5 | D5 - D5 F#5 - D5 - B4 | E5 - - - D5 - B4 -
      | C5 - B4 A4 - C5 - E5 | D5 - C5 - F#4 - A4 - | G4 - - - - B4 - D5 | F#5 - - - D5 - . .`)},{nome:`Chorinho da vó Filó`,bpm:96,ritmo:`choro`,suingue:.03,solos:[`flauta`,`violao`],a:ES(`Dm A7 Dm D7 Gm Dm E7 A7`,`D5 F5 E5 D5 C#5 D5 A4 - | C#5 E5 G5 E5 C#5 - A4 - | F5 A5 G5 F5 E5 F5 D5 - | F#5 - D5 - C5 - A4 -
      | Bb4 D5 G5 D5 Bb4 - D5 - | A4 D5 F5 D5 A4 - D5 - | B4 E5 G#5 E5 D5 - B4 - | C#5 - - - A4 - - -`),b:ES(`F F Gm C7 Gm Dm A7 Dm`,`C5 - A4 C5 F5 - C5 - | A5 - G5 F5 C5 - - - | Bb4 - D5 F5 G5 - D5 - | E5 - D5 C5 Bb4 - G4 -
      | G5 - F5 D5 Bb4 - D5 - | F5 - E5 D5 A4 - D5 - | C#5 - E5 - G5 - E5 - | D5 - - - - - . .`)},{nome:`Fim de tarde`,bpm:92,ritmo:`bossa`,suingue:.08,solos:[`vibra`,`flauta`],a:ES(`Dmaj7 Bm7 Em7 A7 F#m7 B7 Em7 A7`,`F#5 - - - E5 - D5 - | C#5 - - D5 - - A4 - | B4 - - D5 - - G5 - | F#5 - - E5 - - C#5 -
      | E5 - - C#5 - - A4 - | D#5 - - F#5 - - A5 - | G5 - - F#5 - E5 - D5 | C#5 - - - - - . .`),b:ES(`Gmaj7 Gm6 F#m7 B7 Em7 A7 Dmaj7 A7`,`B4 - D5 - F#5 - A5 - | Bb4 - D5 - E5 - G5 - | A5 - - - F#5 - C#5 - | D#5 - - - - - . .
      | G5 - - E5 - - B4 - | C#5 - - E5 - - G5 - | F#5 - - - - - - - | . . . . . . . .`)}],tC=[{nome:`Arraiá do mercadinho`,bpm:120,ritmo:`baiao`,suingue:.02,solos:[`sanfona`,`flauta`],a:ES(`G7 G7 C G7 G7 F C G`,`G4 - B4 D5 - D5 F5 D5 | E5 - D5 B4 - - G4 - | C5 - E5 G5 - G5 E5 C5 | D5 - B4 - G4 - - -
      | G4 - B4 D5 - D5 F5 D5 | F5 - E5 C5 - A4 - - | E5 - C5 - G4 - C5 - | D5 - - - - - . .`),b:ES(`C G D7 G C G D7 G`,`E5 G5 E5 C5 - E5 - - | D5 G5 D5 B4 - D5 - - | C5 D5 F#5 D5 - C5 A4 - | B4 - G4 - - - . .
      | E5 G5 E5 C5 - E5 - - | D5 G5 D5 B4 - D5 - - | C5 - A4 - F#4 - A4 - | G4 - - - - - . .`)}],nC=[{nome:`Jingle Bells em bossa`,bpm:116,ritmo:`bossa`,suingue:.05,solos:[`vibra`,`flauta`],a:ES(`C6 C6 C6 C6 F6 C6 D7 G7`,`E5 - E5 - E5 - - - | E5 - E5 - E5 - - - | E5 - G5 - C5 - - D5 | E5 - - - - - . .
      | F5 - F5 - F5 - - F5 | F5 - E5 - E5 - E5 E5 | E5 - D5 - D5 - E5 - | D5 - - - G5 - - -`),b:ES(`C6 C6 C6 C7 F6 C6 G7 C6`,`E5 - E5 - E5 - - - | E5 - E5 - E5 - - - | E5 - G5 - C5 - - D5 | E5 - - - - - . .
      | F5 - F5 - F5 - - F5 | F5 - E5 - E5 - E5 E5 | G5 - G5 - F5 - D5 - | C5 - - - - - . .`)},{nome:`Enfeite a loja`,bpm:124,ritmo:`samba`,suingue:.04,solos:[`violao`,`vibra`],a:ES(`C C G7/C G7/C C C G7/C G7/C`,`G5 - - F5 E5 - D5 - | C5 - D5 - E5 - C5 - | D5 E5 F5 D5 E5 - - D5 | C5 - B4 - C5 - - -
      | G5 - - F5 E5 - D5 - | C5 - D5 - E5 - C5 - | D5 E5 F5 D5 E5 - - D5 | C5 - B4 - C5 - - -`),b:ES(`G7 C C/Am D7/G C C F/C G7/C`,`D5 - - E5 F5 - D5 - | E5 - - F5 G5 - D5 - | E5 F#5 G5 - A5 B5 C6 - | B5 - A5 - G5 - - -
      | G5 - - F5 E5 - D5 - | C5 - D5 - E5 - C5 - | A5 A5 A5 A5 G5 - - F5 | E5 - D5 - C5 - - -`)}],rC={C:0,D:2,E:4,F:5,G:7,A:9,B:11},iC=e=>rC[e[0]]+(e[1]===`#`?1:e[1]===`b`?-1:0),aC=e=>iC(e)+12*(+e.slice(-1)+1),oC={"":[0,4,7],m:[0,3,7],6:[4,9,2,7],m6:[3,9,0,7],maj7:[4,11,2,7],m7:[3,10,2,7],7:[4,10,2,7]};function sC(e){let[,t,n]=/^([A-G][#b]?)(.*)$/.exec(e),r=(iC(t+`0`)+12)%12,i=r<4?48+r:36+r;if(!oC[n])throw Error(`acorde sem receita: ${e}`);return{baixo:i,quinta:i>=45?i-5:i+7,vozes:oC[n].map(e=>53+(r+e-5+24)%12).sort((e,t)=>e-t),classes:new Set([0,7,...oC[n],...n===`7`?[9]:[]].map(e=>(r+e)%12))}}function cC(e,t){let[n,r]=e.acordes[Math.floor(t/8)%8].split(`/`);return t%8>=4&&r?r:n}var lC=e=>440*2**((e-69)/12),uC=[{parte:`a`,solo:0},{parte:`a`,solo:0},{parte:`b`,solo:1},{parte:`a`,solo:0},{parte:`a`,solo:null},{parte:`b`,solo:1},{parte:`a`,solo:0}],dC=64,fC={bossa:[0,3,6,10,13],samba:[0,2,5,7,10,12,15],choro:[2,3,6,7,10,11,14,15],baiao:[2,6,10,14]},pC=[0,2,5,7,9,12,14],mC=[0,6,12],hC=class{ctx;clima;sorte;cordas=new Map;chiado;canal;fila=[];pos=0;musica=eC[0];constructor(e,t,n=`casa`,r=Math.random){this.ctx=e,this.clima=n,this.sorte=r,this.chiado=e.createBuffer(1,Math.ceil(e.sampleRate*.12),e.sampleRate);let i=this.chiado.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let a=Math.round(e.sampleRate*1.1),o=e.createBuffer(2,a,e.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e),n=0;for(let e=0;e<a;e++)n+=(Math.random()*2-1-n)*.32,t[e]=n*Math.exp(-5.2*e/a)*Math.min(1,e/300)}let s=e.createConvolver();s.buffer=o,s.connect(t);let c=(n,r,i,a)=>{let o=e.createGain();o.gain.value=r;let c=o;if(a){let t=e.createBiquadFilter();t.type=a[0],t.frequency.value=a[1],t.gain.value=a[2],t.Q.value=.8,c.connect(t),c=t}let l=e.createGain();if(l.gain.value=i,c.connect(l).connect(s),e.createStereoPanner){let t=e.createStereoPanner();t.pan.value=n,c.connect(t),c=t}return c.connect(t),o};this.canal={violao:c(-.28,1.5,.3,[`peaking`,220,3]),baixo:c(0,1,.04),solo:c(.22,1.35,.42),ritmo:c(.34,1.2,.12)},this.proxima()}lista(){let e=[...eC].sort(()=>this.sorte()-.5);return this.clima===`arraia`?[tC[0],tC[0],e[0]]:this.clima===`natal`?nC.flatMap((t,n)=>[t,e[n]]):e}proxima(){this.fila.length||(this.fila=this.lista(),this.fila.length>1&&this.fila[0]===this.musica&&this.fila.push(this.fila.shift())),this.musica=this.fila.shift(),this.pos=0}corda(e,t,n,r,i){let a=22050,o=Math.round(a/lC(e)-.5),s=this.cordas.get(e);if(!s){s=this.ctx.createBuffer(1,35280,a),this.cordas.set(e,s);let t=s.getChannelData(0),n=0,r=0;for(let e=0;e<o;e++)n+=(Math.random()*2-1-n)*.36,t[e]=n,r+=n/o;let i=0;for(let e=0;e<o;e++)t[e]-=r,i=Math.max(i,Math.abs(t[e]));for(let e=0;e<o;e++)t[e]/=i;for(let e=o;e<t.length;e++)t[e]=.997*(t[e-o]+(e>o?t[e-o-1]:0))/2}let c=this.ctx.createBufferSource(),l=this.ctx.createGain();c.buffer=s,c.playbackRate.value=lC(e)*(o+.5)/a,l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+.005),l.gain.setTargetAtTime(0,t+r,.07),c.connect(l).connect(i),c.start(t),c.stop(t+r+.45)}onda(e,t,n,r,i,a,o,s,c=0){let l=this.ctx.createOscillator(),u=this.ctx.createGain(),d=n+a+o;if(l.type=e,l.frequency.value=t,u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(r,n+i),o>.3?u.gain.exponentialRampToValueAtTime(1e-4,d):(u.gain.setValueAtTime(r,Math.max(n+i,n+a-.02)),u.gain.linearRampToValueAtTime(1e-4,d)),c&&a>.45){let e=this.ctx.createOscillator(),r=this.ctx.createGain();e.frequency.value=5.1,r.gain.setValueAtTime(0,n+.2),r.gain.linearRampToValueAtTime(t*c,n+.6),e.connect(r).connect(l.frequency),e.start(n),e.stop(d+.02)}l.connect(u).connect(s),l.start(n),l.stop(d+.02)}canta(e,t,n,r,i){let a=this.canal.solo,o=lC(t);if(e===`violao`)this.corda(t,n,r*2.6,Math.max(.3,i),a),this.corda(t-12,n+.008,r*.7,i,a);else if(e===`vibra`)this.onda(`sine`,o,n,r,.01,i,.6,a),this.onda(`sine`,o*4,n,r*.14,.004,.02,.32,a);else if(e===`flauta`){let e=Math.max(.12,i*.94);this.onda(`sine`,o,n,r*.95,.045,e,.09,a,.006),this.onda(`triangle`,o,n,r*.3,.06,e,.08,a,.006),this.onda(`sine`,o*2,n,r*.13,.03,e,.06,a,.006),this.sopro(n,r*.1,.07,`bandpass`,o*2,a)}else for(let[e,t]of[[.997,.32],[1.003,.32],[2,.1]])this.onda(`triangle`,o*e,n,r*t*1.5,.03,i*.92,.07,a)}sopro(e,t,n,r,i,a){let o=this.ctx.createBufferSource(),s=this.ctx.createBiquadFilter(),c=this.ctx.createGain();o.buffer=this.chiado,s.type=r,s.frequency.value=i,c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(t,e+Math.min(.014,n/3)),c.gain.exponentialRampToValueAtTime(1e-4,e+n),o.connect(s).connect(c).connect(a),o.start(e),o.stop(e+n+.01)}tambor(e,t,n,r,i){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.frequency.setValueAtTime(n,e),a.frequency.exponentialRampToValueAtTime(r,e+i*.5),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(t,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+i),a.connect(o).connect(this.canal.ritmo),a.start(e),a.stop(e+i+.02)}toca(e,t,n){n!==this.clima&&this.pos%8==0&&(this.clima=n,this.fila=[],this.proxima()),this.pos>=dC*uC.length&&this.proxima();let r=this.musica,{parte:i,solo:a}=uC[Math.floor(this.pos/dC)],o=r[i],s=this.pos%dC,c=s%8,l=s%16,u=30/r.bpm;this.pos++;let d=()=>(this.sorte()-.5)*.012,f=()=>.88+this.sorte()*.24,p=e+(c%2?u*r.suingue:0)+.008,m=sC(cC(o,s)),{violao:h,baixo:g,ritmo:_}=this.canal,v=(e,t,n)=>{this.onda(`sine`,lC(e),p,.085*t,.012,n*u,.12,g),this.onda(`triangle`,lC(e),p,.06*t,.008,n*u*.7,.1,g)};if(r.ritmo===`samba`?(c===0&&v(m.baixo,.8,2),c===4&&v(m.quinta,1,2.6)):r.ritmo===`choro`?((c===0||c===4)&&v(c?m.quinta:m.baixo,.95,2.6),c===7&&v(sC(cC(o,(s+1)%dC)).baixo-2,.5,.8)):r.ritmo===`baiao`?(c===0&&v(m.baixo,1,2.6),c===3&&v(m.quinta,.9,2),c===6&&v(m.baixo,.5,1.4)):(c===0&&v(m.baixo,1,2.8),c===3&&v(m.quinta,.4,.8),c===4&&v(m.quinta,.85,2.8),c===7&&v(sC(cC(o,(s+1)%dC)).baixo,.35,.8)),a===null)this.corda([...m.vozes,m.vozes[1]+12][[0,1,2,3,4,3,2,1][c]%(m.vozes.length+1)],p+d(),.21*f(),u*3,h);else if(fC[r.ritmo].includes(l)){let e=f()*(c===0?1.1:1),t=d();m.vozes.forEach((n,i)=>this.corda(n,p+.006+t+i*.009,.135*e,u*(r.ritmo===`bossa`?1.9:1.1),h))}let y=o.mel[s];if(a!==null&&y.length>1){let e=1;for(;o.mel[s+e]===`-`;)e++;this.canta(r.solos[a],aC(y),p+d(),(t?.12:.075)*f(),e*u)}if(t){let e=this.pos>16;if(this.sopro(p+d()/2,(c%4==2?.05:.024)*f(),.07,`highpass`,6500,_),e&&r.ritmo===`bossa`&&mC.includes(l)&&this.sopro(p,.12*f(),.035,`bandpass`,1900,_),e&&r.ritmo===`samba`&&(pC.includes(l)&&this.sopro(p,.13*f(),.045,`bandpass`,2600,_),c===4&&this.tambor(p,.26,92,62,.34),c===0&&this.tambor(p,.1,100,80,.12)),e&&r.ritmo===`choro`&&(c===0&&this.tambor(p,.17,120,82,.16),c===4&&this.sopro(p,.12,.06,`bandpass`,1500,_),this.sopro(p+u/2,.018,.05,`highpass`,7e3,_)),r.ritmo===`baiao`){(c===0||c===3)&&this.tambor(p,.34,130,58,.2);let e=c%4==2;for(let t of[4180,6350])this.onda(`sine`,t,p,e?.026:.013,.003,.01,e?.31:.05,_)}}return u}},gC=null,_C,vC,yC,bC=!1,xC=!0,SC=!1,CC=!1,wC=0,TC=0,EC=.17,ew=1.7,tw=!1,nw=e=>{tw=e},rw=e=>{bC=e,hw()};function iw(e){xC=e,gC&&vC.gain.setTargetAtTime(e?EC:0,gC.currentTime,.15)}var aw=()=>gC&&xC?yC.musica.nome:``;function ow(){gC&&yC.proxima()}var sw=e=>{SC=e},cw=e=>{CC=e},lw=!1,uw=!1,dw=null,fw=()=>CC?`arraia`:lw?`natal`:`casa`,pw=e=>{lw=e},mw=e=>{uw=e,hw()};function hw(){if(gC){if(uw&&!dw){let e=gC.sampleRate*3,t=gC.createBuffer(1,e,gC.sampleRate),n=t.getChannelData(0),r=gC.createBufferSource(),i=gC.createBiquadFilter(),a=gC.createBiquadFilter();for(let t=0;t<e;t++)n[t]=Math.random()*2-1;r.buffer=t,r.loop=!0,i.type=`lowpass`,i.frequency.value=2200,a.type=`highpass`,a.frequency.value=350,dw=gC.createGain(),dw.gain.value=0,r.connect(i).connect(a).connect(dw).connect(_C),r.start()}dw?.gain.setTargetAtTime(uw&&!bC?.022:0,gC.currentTime,.6)}}function gw(){if(gC)return gC;gC=new AudioContext;let e=gC.createDynamicsCompressor();return e.threshold.value=-10,e.ratio.value=6,e.connect(gC.destination),_C=gC.createGain(),_C.gain.value=ew,_C.connect(e),vC=gC.createGain(),vC.gain.value=xC?EC:0,vC.connect(e),yC=new hC(gC,vC,fw()),setInterval(_w,100),hw(),gC}function _w(){if(gC&&gC.state===`running`&&xC)for(TC<gC.currentTime&&(TC=gC.currentTime+.08);TC<gC.currentTime+.45;)TC+=yC.toca(TC,SC,fw()),wC++}var vw=()=>{let e=gw();e.state!==`running`&&e.resume().catch(()=>{}),xw()},yw=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,bw=null;function xw(){if(!yw||bC&&!xC)return;let e=navigator.audioSession;try{e&&e.type!==`playback`&&(e.type=`playback`)}catch{}if(!bw){let e=new Uint8Array(4044).fill(128),t=new DataView(e.buffer),n=(t,n)=>{for(let r=0;r<n.length;r++)e[t+r]=n.charCodeAt(r)};n(0,`RIFF`),t.setUint32(4,4036,!0),n(8,`WAVEfmt `),t.setUint32(16,16,!0),t.setUint16(20,1,!0),t.setUint16(22,1,!0),t.setUint32(24,8e3,!0),t.setUint32(28,8e3,!0),t.setUint16(32,1,!0),t.setUint16(34,8,!0),n(36,`data`),t.setUint32(40,4e3,!0),bw=new Audio(URL.createObjectURL(new Blob([e],{type:`audio/wav`}))),bw.loop=!0,bw.setAttribute(`playsinline`,``)}bw.paused&&bw.play().catch(()=>{})}for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,vw,!0);addEventListener(`visibilitychange`,()=>{document.hidden&&bw?.pause(),gC&&(document.hidden?gC.suspend():gC.resume()).catch(()=>{})});function Sw(e,t,n=0,r=`sine`,i=.12,a=1){if(bC||tw||!gC||gC.state!==`running`)return;let o=gC.currentTime+n,s=gC.createOscillator(),c=gC.createGain();s.type=r,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(e*a,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c).connect(_C),s.start(o),s.stop(o+t+.02)}var Cw=[],ww=0;function Tw(e,t,n){if(bC||tw||!gC||gC.state!==`running`)return;let r=gC;Cw.length||(Cw=[.19,.22,.2].map(e=>{let t=TS(r.sampleRate,430,e),n=r.createBuffer(1,t.length,r.sampleRate);return n.getChannelData(0).set(t),n}));let i=r.createBufferSource(),a=r.createGain();i.buffer=Cw[Math.floor(Math.random()*Cw.length)],i.playbackRate.value=t,a.gain.value=n,i.connect(a).connect(_C),i.start(r.currentTime+e)}var X={pop:(e=0)=>Sw(330+e*38,.09,0,`sine`,.16,1.5),take:()=>Sw(440,.08,0,`sine`,.045,1.35),beep:()=>Sw(1180,.09,0,`square`,.045),tap:()=>Sw(520,.05,0,`triangle`,.08),no:()=>Sw(210,.16,0,`triangle`,.12,.7),open:()=>{Sw(160,.12,0,`triangle`,.2,.6),Sw(620,.12,.09,`sine`,.1,1.4)},bell:()=>{Sw(1568,.5,0,`sine`,.05),Sw(1318,.6,.13,`sine`,.05)},ding:()=>[0,.42,.84].forEach(e=>{Sw(1175,.9,e,`sine`,.13),Sw(2350,.5,e,`sine`,.045),Sw(2960,.3,e,`sine`,.02)}),cash:()=>[784,988,1318].forEach((e,t)=>Sw(e,.22,t*.075,`triangle`,.11)),level:()=>[523,659,784,1046].forEach((e,t)=>Sw(e,.3,t*.11,`triangle`,.12)),dog:()=>{let e=gC?.currentTime??0;if(e<ww)return;ww=e+.5;let t=.94+Math.random()*.12;Tw(0,t,.2),Tw(.27+Math.random()*.04,t*1.05,.23)},cat:()=>{Sw(620,.16,0,`triangle`,.07,1.5);for(let e=0;e<7;e++)Sw(88,.06,.24+e*.075,`triangle`,.09,.8)},lift:()=>{Sw(988,.35,0,`sine`,.08),Sw(1318,.45,.14,`sine`,.08)}},Ew=class{s;world;ui;project;groundX;pan;save;on=!1;held=null;dragging=!1;moved=!1;at={x:0,y:0};from={x:0,y:0};history=[];constructor(e,t,n,r,i,a,o){this.s=e,this.world=t,this.ui=n,this.project=r,this.groundX=i,this.pan=a,this.save=o}get canUndo(){return this.history.length>0}get tip(){return this.held?this.held.t===`fix`?`Solte em outro lugar. Se houver móvel, eles trocam`:`Solte em outro espaço. Se houver produto, eles trocam`:`Arraste um produto ou a alça de um móvel`}enter(){this.on=!0,this.history=[],this.world.handles(!0)}exit(){this.letGo(),this.on=!1,this.history=[],this.world.handles(!1),this.world.sync(this.s),this.save()}secPos=(e,t)=>this.world.sectionPos(e,t);slotPos(e){let t=i4[e];return new z(t.x,t.wall?1.35:.65,t.z+.1)}near(e,t,n,r){let i=null,a=r;for(let r of e){let e=this.project(t(r)),o=Math.hypot(e.x-n.x,e.y-n.y);o<a&&(a=o,i=r)}return i}sections=()=>this.s.fixtures.flatMap((e,t)=>e.sections.map((e,n)=>({f:t,i:n})));grab(e){let t=this.near(this.s.fixtures.map((e,t)=>t),e=>this.world.handlePos(e),e,34);if(t!==null)return{t:`fix`,f:t};let n=this.near(this.sections(),e=>this.secPos(e.f,e.i),e,46);return n?this.s.fixtures[n.f].sections[n.i].product?{t:`sec`,...n}:{t:`fix`,f:n.f}:null}target(e){let t=this.held;if(!t)return null;if(t.t===`sec`){let n=this.near(this.sections().filter(e=>e.f!==t.f||e.i!==t.i),e=>this.secPos(e.f,e.i),e,70),r=this.project(this.secPos(t.f,t.i));if(!n)return null;let i=this.project(this.secPos(n.f,n.i));return Math.hypot(r.x-e.x,r.y-e.y)<Math.hypot(i.x-e.x,i.y-e.y)?null:{ok:this.s.fixtures[n.f].kind===this.s.fixtures[t.f].kind,pos:this.secPos(n.f,n.i),size:[.9,.42,.5],apply:()=>o8(this.s,t.f,t.i,n.f,n.i)}}let n=i4[this.s.fixtures[t.f].slot].wall,r=-1,i=1/0;return i4.forEach((t,a)=>{if(t.wall!==n)return;let o=Math.abs(this.project(this.slotPos(a)).x-e.x);o<i&&(i=o,r=a)}),r<0||r===this.s.fixtures[t.f].slot?null:{ok:!0,pos:this.slotPos(r),size:n?[2.04,2.6,.9]:[2.04,1.25,1.1],apply:()=>s8(this.s,t.f,r)}}down(e,t){if(this.at={x:e,y:t},this.from={x:e,y:t},this.moved=!1,this.held){let e=this.target(this.at);return e?(this.drop(e),!0):(this.letGo(),!1)}return this.held=this.grab(this.at),this.held?(this.dragging=!0,X.tap(),!0):!1}move(e,t){this.at={x:e,y:t},!this.moved&&Math.hypot(e-this.from.x,t-this.from.y)>8&&(this.moved=!0)}up(){if(this.dragging=!1,!this.moved||!this.held)return;let e=this.target(this.at);e?this.drop(e):this.letGo()}letGo(){this.held=null,this.dragging=!1,this.ui.ghost(null),this.world.highlight(null),this.world.lift(-1,0),this.world.dim(null)}drop(e){let t=this.held,n=l8(this.s);if(e.ok&&e.apply())this.history.push(n),X.pop(3);else if(X.no(),t.t===`sec`){let e=S2(this.s.fixtures[t.f].sections[t.i].product);this.ui.toast(`${e.name} só vai em ${{shelf:`prateleira`,fridge:`geladeira`,banca:`banca`}[e.kind]}`,`bad`)}this.letGo(),this.world.sync(this.s),this.save()}undo(){let e=this.history.pop();e&&(this.letGo(),u8(this.s,e),this.world.sync(this.s),X.tap(),this.save())}auto(){this.letGo();let e=l8(this.s);c8(this.s),l8(this.s)===e?this.ui.toast(`Já está tudo juntinho`,`good`):(this.history.push(e),this.world.sync(this.s),X.level(),this.save())}update(e){let t=this.held;if(!this.on||!t)return;let n=this.dragging&&this.moved;if(n){let t=Math.min(70,innerWidth*.14),n=t-this.at.x,r=this.at.x-(innerWidth-t);n>0?this.pan(-e*7*Math.min(1,n/t)):r>0&&this.pan(e*7*Math.min(1,r/t))}if(t.t===`sec`){let e=n?this.at:this.project(this.secPos(t.f,t.i));this.ui.ghost(this.s.fixtures[t.f].sections[t.i].product,e.x,e.y),this.world.dim(t)}else{let e=i4[this.s.fixtures[t.f].slot];this.world.lift(t.f,n?this.groundX(this.at.x,this.at.y,e.z):e.x)}let r=n?this.target(this.at):null;this.world.highlight(r&&r.pos,r?.size,r?.ok)}},eT=-3.35,tT=-1.15,nT=-2.7,rT=e=>aT(eT+e*.98,tT),iT=e=>e[Math.floor(Math.random()*e.length)],aT=(e,t)=>new z(e,0,t);function oT(e,t){return Math.abs(e.z-t.z)<.15?[t]:[aT(e.x,nT),aT(t.x,nT),t]}function sT(e,t,n){let r=i4[e.slot];return d5(e.kind,t).add(f5(e.kind,n)).add(aT(r.x,r.z))}var cT=1.15,lT=class{from;who;place;size;mesh;t=0;hand=new z;end=new z;constructor(e,t,n,r,i,a){this.from=t,this.who=n,this.place=r,this.size=i,this.mesh=new H(i5[e],yx),this.mesh.castShadow=!0,this.mesh.position.copy(t),this.mesh.scale.setScalar(i),a.add(this.mesh)}step(e){this.t+=e;let t=Math.min(1,this.t/.22),n=Math.min(1,Math.max(0,(this.t-.3)/.38)),r=this.mesh;return this.who.hand(this.hand),this.hand.y-=.08,r.position.lerpVectors(this.from,this.hand,t),n>0&&(this.who.basket.localToWorld(this.end.copy(a7.inBasket(this.place))),r.position.lerp(this.end,n),r.position.y+=Math.sin(n*Math.PI)*.22,r.scale.setScalar(this.size+(.62-this.size)*n)),n<1?!1:(this.who.basket.add(r),r.position.copy(a7.inBasket(this.place)),r.castShadow=!1,!0)}},uT=class{person;pos;path=[];face=null;speed=2.1;constructor(e,t,n){this.person=new a7(e),this.pos=n.clone(),t.add(this.person.root)}router=oT;goTo(e){this.path=this.router(this.pos,e)}get idle(){return!this.path.length}step(e,t=!1){let n=this.face;if(this.path.length){let t=this.path[0].clone().sub(this.pos),r=t.length(),i=this.speed*e;r<=i?(this.pos.copy(this.path[0]),this.path.shift()):this.pos.addScaledVector(t,i/r),r>.01&&(n=Math.atan2(t.x,t.z))}let r=this.person.root;if(n!==null){let t=n-r.rotation.y;t=Math.atan2(Math.sin(t),Math.cos(t)),r.rotation.y+=t*Math.min(1,e*11)}this.person.animate(e,!!this.path.length,t),r.position.x=this.pos.x,r.position.z=this.pos.z}},dT=class extends uT{state=`enter`;cart=[];paid=!1;missing=[];wants;timer=0;current=null;at=null;flying=null;grabbed=!1;chuva=null;constructor(e,t,n,r=!1){super(n,e,aT(Math.random()<.5?-11:11,-6.9+Math.random()*.4)),this.wants=t,r&&(this.chuva=h9(),this.person.root.add(this.chuva)),this.speed=1.9+Math.random()*.5,this.path=[aT(sS+.3,-6.7),aT(sS+.3,-3.9)]}},fT=aT(2.75,-2.2),pT=[`Achei tudo!`,`Que capricho!`,`Adoro esse mercadinho!`,`O caramelo é uma graça!`,`Preço bom, hein?`,`Volto amanhã!`,`Tudo fresquinho!`],mT=class{scene;s;ev;list=[];queue=[];toSpawn=0;tempo=`sol`;rush=!1;calm=!1;upstairs=!1;get held(){if(!this.calm)return!1;let e=this.s.fixtures.flatMap(e=>e.sections.filter(e=>e.product));return!this.s.staff.includes(`cashier`)&&this.queue.length>2||e.filter(e=>!e.qty).length*3>e.length}heroAt=``;guests=[];next=0;stocker=null;job=null;wait=0;carton=y5();constructor(e,t,n){this.scene=e,this.s=t,this.ev=n}open(e){this.toSpawn=e,this.next=.4}get carts(){return this.list.filter(e=>!e.paid).map(e=>e.cart)}get front(){let e=this.queue[0];return e?.idle?e:null}spawn(){this.list.push(new dT(this.scene,cb(this.s),p9(T5(n3(this.s.day)?.crowd),this.tempo),this.tempo===`chuva`)),this.toSpawn--,this.ev.bell()}visit(e){let t=Math.random()<.5?-7:7,n=new uT(e.look,this.scene,aT(t,-6.8));n.speed=2.6,n.face=0,n.path=[aT(sS+.2,-6.7),aT(sS+.2,-3.7)],this.guests.push({w:n,n:e,wait:2.4})}updateGuests(e){for(let t of[...this.guests])t.w.step(e),t.w.idle&&(t.wait<0?(t.w.person.dispose(),this.guests.splice(this.guests.indexOf(t),1)):(t.w.person.bag.visible||(t.w.person.bag.visible=!0,this.ev.say(t.w,t.n.thanks,!0)),(t.wait-=e)<0&&(t.w.path=[aT(sS-.3,-4.3),aT(sS-.3,-6.9),aT(Math.random()<.5?-11:11,-7)])))}leave(e){this.queue=this.queue.filter(t=>t!==e),e.state=`leave`,e.person.basket.visible=!1,e.person.bag.visible=e.paid;let t=this.upstairs&&e.paid&&Math.random()<.3;t?(e.goTo(aT(lS.x,lS.z)),e.path.push(aT(lS.x+.85,lS.z))):(e.goTo(aT(sS-.3,-4.3)),e.path.push(aT(sS-.3,-6.9),aT(Math.random()<.5?-11:11,-7))),t?this.ev.say(e,`Vou subir para um café!`,!0):e.cart.length?e.missing.length||this.ev.say(e,iT(pT),!0):this.ev.say(e,`Volto outro dia…`,!1),this.queue.forEach((e,t)=>{e.path=[rT(t)]})}advance(e){let t=e.wants.shift();if(!t){if(!e.cart.length)return this.leave(e);if(this.queue.length>=4){e.timer=1;return}e.state=`queue`,e.face=-Math.PI/2,e.goTo(rT(this.queue.length)),this.queue.push(e);return}let n=n8(this.s,t)??r8(this.s,t);if(!n){e.missing.includes(t)||(e.missing.push(t),this.ev.say(e,`Não achei: ${S2(t).name.toLowerCase()}`,!1));return}let r=i4[n.f.slot];e.current=t,e.at=n,e.grabbed=!1,e.state=`shop`,e.timer=cT,e.face=r.wall?Math.PI:0,e.goTo(aT(r.x+(n.i%2?.46:-.46),r.standZ+Math.random()*.12))}update(e,t){t&&this.toSpawn>0&&!this.held&&(this.next-=e)<=0&&(this.list.filter(e=>e.state!==`leave`).length<(this.rush?10:7)&&this.spawn(),this.next=(2.6+Math.random()*3.2)*(this.rush?.5:1)*(this.calm?1.5:1));for(let t of[...this.list])if(t.step(e),t.chuva&&(t.chuva.visible=t.pos.z<-4.7),t.flying?.step(e)&&(t.flying=null),t.idle){if(t.state===`leave`)t.person.dispose(),this.list.splice(this.list.indexOf(t),1),this.ev.gone(t);else if(t.state===`enter`)this.advance(t);else if(t.state===`shop`){if(t.timer>0&&t.current&&t.at){let e=t.at.f.sections[t.at.i];t.state=`pick`,t.person.reachAt=sT(t.at.f,t.at.i,Math.max(0,e.qty-1)).setY(d5(t.at.f.kind,t.at.i).y+.15)}else(t.timer-=e)<=0&&this.advance(t)}else t.state===`pick`&&(t.timer-=e,!t.grabbed&&t.timer<=.7499999999999999&&this.grab(t),t.timer<=.4499999999999999&&(t.person.reachAt=null),t.timer<=0&&(t.current=null,t.person.reachAt=null,t.state=`shop`,t.timer=0))}this.updateStocker(e),this.updateGuests(e)}grab(e){let t=e.current,n=e.at,r=n.f.sections[n.i];e.grabbed=!0,r.product===t&&r.qty>0?(r.qty--,e.person.basket.visible=!0,e.flying=new lT(t,sT(n.f,n.i,r.qty),e.person,e.cart.length,u5(n.f.kind),this.scene),e.cart.push(t),this.ev.items(),this.ev.take()):n8(this.s,t)?(e.wants.unshift(t),e.person.reachAt=null,e.current=null,e.state=`shop`,e.timer=0):(e.person.reachAt=null,e.missing.includes(t)||(e.missing.push(t),this.ev.say(e,`Acabou: ${S2(t).name.toLowerCase()}`,!1)))}paused=!1;pause(e){this.paused=e,this.job=null,this.wait=.5;let t=this.stocker;e&&t&&(t.person.carry(null),t.person.reachAt=null,t.face=0,t.goTo(fT))}updateStocker(e){if(!this.s.staff.includes(`stocker`))return;if(this.paused){this.stocker?.step(e);return}this.stocker??=new uT({skin:`#9b623e`,hair:`#8d8d95`,style:0,shirt:`#ffffff`,pants:`#34507d`,cap:`#1f7a55`,apron:!0},this.scene,fT);let t=this.stocker,n=this.job&&t.idle?this.s.fixtures[this.job.f]:null;if(t.person.reachAt=n?sT(n,this.job.i,Math.min(9,n.sections[this.job.i].qty)):null,t.step(e),!t.idle||(this.wait-=e)>0)return;if(this.job){let e=this.s.fixtures[this.job.f].sections[this.job.i];if(Eb(this.s,e)){this.ev.items(),this.wait=.28;return}this.job=null,this.wait=.8,t.person.carry(null);return}let r=(e,t)=>this.list.some(n=>n.at&&n.current&&n.at.f.slot===e&&n.at.i%2==t%2),i=null;if(this.s.fixtures.forEach((e,t)=>e.sections.forEach((n,a)=>{n.product&&n.qty<=5&&this.s.stock[n.product]>0&&!r(e.slot,a)&&!this.heroAt.startsWith(`repor${t}.`)&&(!i||n.qty<i.q)&&(i={f:t,i:a,q:n.qty})})),i){let e=i,n=i4[this.s.fixtures[e.f].slot];this.job=e,t.face=n.wall?Math.PI:0,t.person.carry(this.carton),t.goTo(aT(n.x+(e.i%2?.46:-.46),n.standZ))}else this.wait=1.2,t.face=0,t.pos.distanceTo(fT)>.3&&t.goTo(fT)}},hT=class extends uT{max;tasks=[];started=null;left=0;dots=[];constructor(e,t,n){super({skin:`#c98a5c`,hair:`#4a2d24`,style:0,shirt:`#fffaf0`,pants:`#7d9cc9`,cap:`#3f8f7c`,apron:!0},e,t),this.max=n,this.speed=5;let r=dS(`•`,`#ffb03a`,`#fff`);r.depthTest=!1;for(let t=0;t<n;t++){let t=new el(r);t.scale.setScalar(.34),t.renderOrder=9,t.visible=!1,e.add(t),this.dots.push(t)}}has(e){return this.tasks.some(t=>t.key===e)}get full(){return this.tasks.length>=this.max}add(e){return this.has(e.key)||this.full?!1:(this.tasks.push(e),!0)}rest(){this.started&&(this.started=null,this.person.carry(null),this.person.reachAt=null,this.path=[])}clear(){this.rest(),this.tasks=[]}work(e){let t=this.tasks[0];return t?(this.started!==t&&(this.started=t,this.left=t.wait,t.carry&&this.person.carry(t.carry),this.pos.distanceTo(t.to)>.15&&this.goTo(t.to)),!this.idle||(this.face=t.face,this.person.reachAt=(typeof t.reach==`function`?t.reach():t.reach)??null,(this.left-=e)>0)?!0:t.run()?(this.left=t.every??.1,!0):(this.person.reachAt=null,this.tasks=this.tasks.filter(e=>e!==t),this.started=null,t.carry&&this.person.carry(null),!0)):!1}goHome(e,t){return this.idle?this.pos.distanceTo(e)>.2?(this.goTo(e),!1):(this.face=t,!0):!1}showTasks(e){this.dots.forEach((t,n)=>{let r=this.tasks[n];t.visible=!!r,r&&(t.position.copy(r.mark),t.position.y+=Math.sin(e*5+n)*.04)})}},gT=class{scene=new io;picks=[];panX=0;sun=new hh(`#fff0d8`,1.6);hemi=new Tm(`#ffffff`,`#f3c9ad`,1.85);hit=new sl({visible:!1});constructor(e){let t=this.sun;this.scene.background=new V(`#a5d8f0`),t.position.set(2,13,8),t.castShadow=!0,t.shadow.mapSize.set(2048,1536),t.shadow.radius=7,t.shadow.normalBias=.03,Object.assign(t.shadow.camera,{left:-e,right:e,top:9,bottom:-7,near:1,far:34}),this.scene.add(t,t.target,this.hemi)}rua;light(e){let t=this.scene.background;gS(e,this.sun,this.hemi,t),this.rua?.luz(this.sun,this.hemi,t)}addPick(e,t,n,r,i){let a=new H(new xu(...t),this.hit);return a.position.set(n,r,i),a.userData.pick=e,this.picks.push(a),this.scene.add(a),a.updateMatrixWorld(),a}sign(e,t,n,r,i=`#ffffff`,a=`#fffaf0`){let o=u7(512,Math.round(512*t/e),e=>{let t=e.canvas.height,o=Math.min(t*.42,60);e.fillStyle=a,e.beginPath(),e.roundRect(1,1,510,t-2,o),e.fill(),e.fillStyle=r,e.beginPath(),e.roundRect(13,13,486,t-26,o-8),e.fill(),e.fillStyle=i,e.font=`800 ${Math.round(t*.62)}px "Baloo 2"`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,256,t*.54,440)});return new H(new dp(e,t),new sl({map:o,transparent:!0}))}zoomBy(e){}},Z=(e,t,n=0)=>new z(e,n,t),_T=-7.3,vT=4.6,yT=14.6,bT=-5.1,xT=3.2,ST=4.7,CT=-2.55,wT=-1.85,TT=-.1,ET=-.5,eE=Z(1.75,wT),tE=Z(1.75,.62),nE=Z(3,-1.1,.96),rE=Z(-6.35,-4.35),iE=Z(-4.75,-4.2),aE=Z(-3.05,-4.15),oE=Z(-.3,-4.2),sE=Z(3.75,-4.25),cE=Z(4.32,-1.9,2.75),lE=new up([[0,0],[.09,.03],[.12,.12],[.085,.26],[.035,.38],[0,.46]].map(e=>new R(e[0],e[1])),16),uE=[0,-.72,.72],dE=w2.filter(e=>e.kind===`forno`),fE=e=>-5.62+e*1,pE=e=>fE(dE.findIndex(t=>t.id===e)),mE=[Z(7.6,-3.35),Z(8.5,-1.5),Z(9.95,-3.35),Z(11,-1.5),Z(12.5,-3.35),Z(13.4,-1.5)],hE=-2.45,gE=[6.4,0,9.75,0,12.2,0],_E=[Z(6.2,-2.75),Z(6.2,-1.85),Z(6.2,-.95)],vE=e=>{let t=mE[e>>1];return Z(t.x+(e%2?.68:-.68),t.z)},yE=1.3,bE=12,xE=3.4,SE=e=>new z(-.27+e%3*.27,e<6?.29:.585,e%6<3?.21:-.05),CE=e=>Z(tE.x+e*.92,tE.z),wE=e=>e[Math.floor(Math.random()*e.length)],TE=e=>`+ R$ ${(e/100).toFixed(2).replace(`.`,`,`)}`,EE=[`Que cheirinho bom!`,`Pão quentinho, que delícia!`,`Melhor café do bairro!`,`Volto amanhã!`,`Que lugar gostoso!`],eD=Y([G(xx(.86,.56,.03,.1,.01),`#8d959f`,0,0,0)]),tD=Y([G(xx(.5,.34,.03,.1,.01),`#a4582c`,0,0,0)]),nD=yx.clone();nD.transparent=!0;var rD=vx({color:`#f7e8c8`});function iD(e){let t=vE(e),n=e>>1;return gE[n]?[Z(gE[n],ET),Z(gE[n],hE),Z(t.x,hE),t]:[Z(t.x,ET),t]}function aD(e,t){let n=e.x>4.1,r=t.x>4.1;return n&&r?[Z(e.x,ET),Z(t.x,ET),t]:!n&&!r?Math.abs(e.z-t.z)<.15?[t]:[Z(e.x,CT),Z(t.x,CT),t]:n?[Z(e.x,ET),Z(4.75,ET),Z(4.75,CT),Z(t.x,CT),t]:[Z(e.x,CT),Z(4.75,CT),Z(4.75,ET),Z(t.x,ET),t]}var oD=Z(5.5,-5.95),sD=Z(6.35,.1),cD=class e extends uT{wants;regular;called;state=`enter`;cart=[];missing=[];paid=!1;timer=0;seat=-1;visit=null;static last=0;id=++e.last;constructor(e,t,n,r,i){super(t,e,Z(oD.x,oD.z)),this.wants=n,this.regular=r,this.called=i,this.speed=(i?2.9:2.1)+Math.random()*.5,this.path=[Z(5.5,-4.6),Z(5.3,TT)]}},lD=class extends gT{s;ev;open=!1;hour=l3;guests=[];queue=[];toSpawn=0;called=0;rung=0;hero;bia=null;regulars=[];total=1;next=0;nextCalled=0;cleaned=0;hotSold=0;batches=0;peak=!1;transit={};lifted=new Set;moves=[];moving=null;client=null;turn=!1;count=0;lift=l7(1.28,2.9,`2`,1.5,!1);easel;easelKey=``;ipes=!1;extra=0;calm=!1;progress=()=>1-this.toSpawn/this.total;dayOn=()=>this.open;walkIns=0;seats=Array(12).fill(null);meals=Array(12).fill(null);cases=[];people=[];racks=[];mouths=[];tables=[];neon;fire=new sl({color:`#ff9a3c`});flames=[];whisk=new Ca;ball;leftovers=[];bell=new Ca;swing=0;cup;lamp=new fh(`#ffc98a`,0,13,1.6);hearth=new fh(`#ff8f45`,0,6,1.6);outside=new fh(`#ffcf94`,0,14,1.5);puffs=[];zoom=1;panZ=0;m4=new bi;plus=dS(`+`,`#6fbfa5`,`#fff`);hintX=null;constructor(e,t,n){super(12.8),this.s=e,this.ev=t,this.sun.position.set(1.5,13,7),this.sun.target.position.set(3.6,0,-1.5),this.sun.shadow.mapSize.set(3072,1536);let r=new Set(this.scene.children);n(this.scene);for(let e of this.scene.children)r.has(e)||(e.position.y-=xE);this.rua=new b9(this.scene,-3.4),this.dia(),this.building(),this.kitchen(),this.counter(),this.salon(),this.lift.root.position.set(5.5,0,-5.27),this.lift.plate.position.set(0,3.17,.36),this.scene.add(this.lift.root),this.addPick({t:`lift`},[1.3,2.9,.4],5.5,1.45,bT);let{part:i,box:a}=mx,o=`#a9683a`,s=Y([i(a(.98,1.12,.05,.03),o,0,.78,0),...[-.42,.42].flatMap(e=>[i(a(.07,1.34,.07,.02),o,e,.66,0),i(a(.06,1.3,.06,.02),o,e,.62,-.32,{r:[.42,0,0]})])]);this.easel=new sl;let c=new H(new dp(.84,.98),this.easel);c.position.set(0,.79,.03);let l=new Ca;l.add(s,c),l.rotation.x=-.16,l.position.copy(sD),this.scene.add(l),this.addPick({t:`menu`},[1,1.4,.3],sD.x,.7,sD.z),this.lamp.position.set(-1.6,3.5,-1.4),this.hearth.position.set(oE.x,1.5,-2.5),this.outside.position.set(9.8,3.5,-1),this.scene.add(this.lamp,this.hearth,this.outside),this.hero=new hT(this.scene,eE,8),this.hero.router=aD,this.hero.face=0;let u=u7(64,64,e=>{let t=e.createRadialGradient(32,32,2,32,32,31);t.addColorStop(0,`rgba(255,255,255,.9)`),t.addColorStop(.5,`rgba(255,255,255,.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)});for(let e=0;e<56;e++){let e=new el(new pc({map:u,transparent:!0,depthWrite:!1}));e.visible=!1,e.renderOrder=4,this.scene.add(e),this.puffs.push({s:e,t:1,life:1,v:Z(0,0),size:1})}this.panX=innerWidth<innerHeight?.5:.4}building(){let{part:e,box:t,ball:n,cyl:r,slab:i}=mx,a=this.scene,o=[],s=`#c9694a`,c=`#fff3dc`,l=`#8a4f2c`,u=11.899999999999999,d=-1.35,f=8.3,p=-.9499999999999997,m=d7(`caquinho`);m.repeat.set(u/2.1,f/2.1);let h=new H(new xu(12.099999999999998,.2,8.4),vx({map:m,color:`#ffeedd`}));h.position.set(d,-.1,p),h.receiveShadow=!0,a.add(h);let g=vx({color:`#fff0d0`}),_=new Sd([[_T,-.2],[vT,-.2],[vT,ST],[_T,ST]].map(e=>new R(e[0],e[1])));for(let[n,r]of[[-4.1,1.35],[3.1,.95]]){_.holes.push(Sx(n-r,n+r,1.95,3.6,.75));let a=Sx(n-r-.12,n+r+.12,1.83,3.72,.87);a.holes.push(Sx(n-r,n+r,1.95,3.6,.75)),o.push(e(new sp(a,{depth:.26,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:20}),l,0,0,-5.22),e(t(.07,1.7,.1,.03),c,n,2.75,bT),e(i(r*2+.3,.34,.09,.14),c,n,1.8,-4.93))}let v=new H(new sp(_,{depth:.2,bevelEnabled:!1,curveSegments:20}),g);v.position.z=-5.199999999999999,v.receiveShadow=!0,a.add(v);let y=new H(new xu(.2,ST,f),g);y.position.set(-7.3999999999999995,ST/2,-.9999999999999998),y.receiveShadow=!0,a.add(y);for(let n=0;n<5;n++){let r=.13+n*.24,i=n%2?.27:0;for(let a=-7+i;a<4.5;a+=.54)o.push(e(t(.5,.2,.08,.03),[`#c9694a`,`#d67a58`,`#bd5f43`][(Math.floor(a*7)+n*5+99)%3],a,r,-4.9799999999999995));for(let a=-4.75+i;a<3.1;a+=.54)o.push(e(t(.08,.2,.5,.03),[`#c9694a`,`#d67a58`,`#bd5f43`][(Math.floor(a*7)+n*5+99)%3],-7.26,r,a))}o.push(e(t(u,.09,.16,.04),c,d,1.28,-4.96),e(t(.16,.09,f,.04),c,-7.24,1.28,p)),o.push(e(t(12.299999999999999,.18,.36,.08),s,d,4.74,bT),e(t(.36,.18,8.5,.08),s,-7.3999999999999995,4.74,p),e(r(.17,.17,ST,16),c,-7.3999999999999995,ST/2,xT),e(n(.21,16),s,-7.3999999999999995,4.82,xT)),o.push(e(r(.15,.18,ST,18),c,vT,ST/2,-5),e(t(.16,.18,3.5,.05),l,cE.x,3.62,-3.3499999999999996),e(r(.05,.05,1,10),l,cE.x,4.1,-1.95),e(t(.16,.14,8.4,.05),`#d9c9b4`,4.659999999999999,-.06,p),e(t(12.2,.3,.4,.14),l,d,-.13,3.3200000000000003)),a.add(Y(o));let b=[],x=[];for(let t of[-5,-2.2,.8,3])b.push(e(r(.02,.02,1.5,8),`#6b5648`,t,4.7,-1.2),e(r(.08,.36,.3,24),`#3d6b5c`,t,3.98,-1.2)),x.push(e(n(.14,14),`#fff3c4`,t,3.84,-1.2));let S=Y(b),C=Y(x);S.castShadow=C.castShadow=!1,C.material=new sl({color:`#fff0b8`}),a.add(S,C);let w=this.sign(3.1,.55,`PADARIA E CAFÉ`,`#8a4f2c`);w.position.set(oE.x,3,-4.119999999999999),a.add(w)}kitchen(){let{part:e,box:t,ball:n,cyl:r,slab:i}=mx,a=this.scene,o=`#a9683a`,s=[],c=oE,l=[`#c9694a`,`#d67a58`,`#bd5f43`];s.push(e(t(3.7,.92,1.6,.14),`#e8d3b2`,c.x,.46,c.z),e(n(1,36),`#f3dfbd`,c.x,.9,c.z-.05,{s:[1.72,1.55,.86]}),e(i(3.4,1.75,.12,.2,.04),`#d8bd96`,c.x,.88,c.z+.18),e(t(1.05,2.4,.62,.1),`#f3dfbd`,c.x,3.45,c.z-.45),e(t(1.25,.16,.76,.06),l[0],c.x,2.5,c.z-.4));let u=Sx(-1.36,1.36,0,1.12,.95);s.push(e(new sp(u,{depth:1,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:24}),`#e0b98a`,c.x,.98,c.z-.1));for(let n=0;n<=14;n++){let r=Math.PI*n/14;s.push(e(t(.27,.2,.16,.04),l[n%3],c.x-Math.cos(r)*1.26,1.1+Math.sin(r)*1,c.z+.93,{r:[0,0,Math.PI/2+Math.PI/2-r+Math.PI/2]}))}let d=Sx(-.8,.8,0,.62,.3);s.push(e(new sp(d,{depth:.05,bevelEnabled:!1,curveSegments:12}),`#6d4632`,c.x,.08,c.z+.79));for(let[t,n]of[[-.5,.2],[-.24,.2],[.02,.2],[.28,.2],[.52,.2],[-.37,.41],[-.11,.41],[.15,.41],[.41,.41]])s.push(e(r(.12,.12,.2,14),`#8a5634`,c.x+t,n,c.z+.88,{r:[Math.PI/2,0,0]}),e(r(.09,.09,.21,14),`#e2b27c`,c.x+t,n,c.z+.885,{r:[Math.PI/2,0,0]}));let f=new H(new pp(Sx(-1.12,1.12,0,.94,.8),24),this.fire);f.position.set(c.x,1.01,c.z+.945),a.add(f);let p=[`#ffb84a`,`#ffe28f`].map(e=>new sl({color:e}));for(let e=0;e<9;e++){let t=new H(lE,p[e%2]);t.position.set(c.x-.88+e*.22,1.02,c.z+.955+e%2*.01),a.add(t),this.flames.push(t)}this.addPick({t:`oven`},[3.4,2.4,1.6],c.x,1.2,c.z+.2),uE.forEach((e,t)=>{this.addPick({t:`oven`,i:t},[.72,1.7,.3],c.x+e,1.75,c.z+1.2);let n=new Ca,r=new Ca,i=(e,t,n,i)=>{let a=new H(new dp(t,n),new sl({color:e,depthTest:!1,transparent:!0}));return a.renderOrder=i,r.add(a),a};n.position.set(c.x+e,1.02,c.z+1.08),r.position.set(c.x+e,2.3,c.z+1.1),i(`#4a2d24`,.62,.15,6);let o=i(`#ffb03a`,1,.1,7),s=this.check();s.position.set(c.x+e,2.3,c.z+1.1),a.add(n,r),this.mouths.push({items:n,gauge:r,bar:o,mark:s,id:``})});let m=rE;for(let n of[-.78,.78])for(let r of[-.36,.36])s.push(e(t(.09,2.3,.09,.03),o,m.x+n,1.15,m.z+r));for(let n=0;n<4;n++){let r=.38+n*.5,o=new Ca,c=this.check(.34);s.push(e(t(1.64,.06,.8,.025),`#c98a55`,m.x,r,m.z),e(i(1.4,.66,.03,.1,.01),`#9aa1aa`,m.x,r+.03,m.z)),o.position.set(m.x,r+.06,m.z),c.position.set(m.x+.66,r+.3,m.z+.5),a.add(o),this.racks.push({items:o,mark:c,id:``}),this.addPick({t:`dough`,i:n},[1.7,.5,.95],m.x,r+.22,m.z)}s.push(e(t(1.8,.1,.95,.04),o,m.x,2.33,m.z));let h=iE;s.push(e(i(1.05,.95,.5,.22,.05),`#5fa08c`,h.x,0,h.z),e(t(.3,1.5,.3,.09),`#5fa08c`,h.x,1.1,h.z-.36),e(t(.42,.36,.95,.14),`#74b8a2`,h.x,1.9,h.z-.06),e(new up([[0,0],[.3,.02],[.48,.34],[.52,.56],[.47,.56],[.42,.34],[0,.1]].map(e=>new R(e[0],e[1])).reverse(),28),`#e4e8ec`,h.x,.52,h.z+.06),e(r(.4,.36,.05,24),`#fbf3df`,h.x,.92,h.z+.06),e(n(.05,10),`#ffd23f`,h.x+.13,1.95,h.z+.42)),this.whisk.add(Y([e(r(.035,.035,.62,10),`#b9c1c8`,0,.3,0),e(new gp(.17,.035,8,18,Math.PI*1.5),`#b9c1c8`,.06,0,0)])),this.whisk.position.set(h.x,1.12,h.z+.08),a.add(this.whisk);let g=aE;s.push(e(t(1.66,.12,1,.05),`#e2b27c`,g.x,.9,g.z),e(t(1.5,.08,.8,.03),o,g.x,.3,g.z),...[-.7,.7].flatMap(n=>[-.38,.38].map(r=>e(t(.11,.86,.11,.04),o,g.x+n,.43,g.z+r))),e(r(.5,.5,.012,24),`#fffaf0`,g.x,.965,g.z+.12),e(r(.07,.07,.5,14),`#c98a55`,g.x+.45,1.03,g.z-.3,{r:[0,.3,Math.PI/2]}),e(n(.24,18),`#f6ead0`,g.x-.4,.5,g.z,{s:[1,.95,.8]}),e(n(.22,18),`#f6ead0`,g.x+.2,.5,g.z,{s:[1,.95,.8]}),e(r(.16,.13,.22,18),`#e07a52`,g.x-.55,1.07,g.z-.25)),this.ball=new H(new hp(.27,24,16),rD),this.ball.castShadow=!0,this.ball.visible=!1,a.add(this.ball),this.addPick({t:`mix`},[2.9,2,1.2],-3.95,1,h.z+.05);for(let[r,i,a]of[[2.15,-4.45,1],[2.75,-4.5,.9]])s.push(e(t(.55*a,.8*a,.42,.15),`#f2e2c0`,r,.4*a,i),e(t(.34*a,.26,.03,.04),`#c9694a`,r,.42*a,i+.215),e(n(.13,12),`#e6d2a8`,r,.84*a,i,{s:[1.3,.7,1]}));s.push(e(r(.5,.38,.55,22),`#c98a55`,sE.x,.28,sE.z),e(new gp(.5,.05,8,26),o,sE.x,.55,sE.z,{r:[Math.PI/2,0,0]}),e(r(.45,.45,.02,22),`#8a5634`,sE.x,.5,sE.z));for(let e=0;e<6;e++){let t=new H(i5.b_pao,yx);t.scale.setScalar(1.7),t.position.set(sE.x-.22+e%3*.22,.53+(e>2?.12:0),sE.z+(e%2?.14:-.1)),t.rotation.y=e,a.add(t),this.leftovers.push(t)}let _=this.sign(.95,.24,`Pão de ontem`,`#8a4f2c`);_.position.set(sE.x,.27,sE.z+.52),a.add(_),this.addPick({t:`old`},[1.2,1.1,1.2],sE.x,.5,sE.z),a.add(Y(s)),this.bell.add(Y([e(r(.03,.03,.5,8),`#6b5648`,0,-.2,0),e(new up([[0,.42],[.12,.4],[.19,.28],[.22,.12],[.32,0],[.28,-.02],[0,.05]].map(e=>new R(e[0],e[1])).reverse(),26),`#ffc53d`,0,-.8,0),e(n(.07,12),`#c9812a`,0,-.83,0),e(r(.012,.012,.5,6),`#fff3dc`,0,-1.1,0),e(n(.055,10),`#e0523f`,0,-1.36,0)])),this.bell.position.set(cE.x,3.55,cE.z),a.add(this.bell),this.addPick({t:`bell`},[.95,1.6,.9],cE.x,2.7,cE.z)}check(e=.5){let t=new el(dS(`✓`,`#3fa868`,`#fff`));return t.material.depthTest=!1,t.renderOrder=8,t.scale.setScalar(e),t.visible=!1,this.scene.add(t),t}counter(){let{part:e,box:t,cyl:n,slab:r}=mx,i=this.scene,a=`#a9683a`,o=`#fff3dc`,s=`#3d7d6b`,c=fE(0)-.55,l=fE(dE.length-1)+.55,u=3.6,d=[e(t(u-c,.24,.9,.08),s,(c+u)/2,.13,-1),e(t(u-c+.06,.05,.94,.022),o,(c+u)/2,.26,-1),e(t(u-l,.52,.86,.08),s,(l+u)/2,.5,-1),e(t(u-l+.14,.09,1.06,.04),`#d99b63`,(l+u)/2,.8,-1),e(t(l-c+.06,.06,.34,.025),`#d99b63`,(c+l)/2,.93,-1.3),e(t(l-c,.025,.5,.01),`#fbe6c0`,(c+l)/2,.57,-1),e(t(l-c,.64,.05,.02),a,(c+l)/2,.6,-1.42)];for(let n=0;n<=dE.length;n++)d.push(e(t(.04,.68,.055,.018),a,c+.05+n*1,.61,-.5800000000000001));d.push(e(t(u-c,.2,.95,.04),`#b98352`,(c+u)/2,.1,-1.88)),d.push(e(t(l-c,.045,.065,.02),a,(c+l)/2,.94,-.5800000000000001)),d.push(e(r(.44,.4,.14,.1,.04),`#e07a52`,1.02,.84,-1),e(n(.03,.03,.14,10),o,1.02,1.02,-1.08),e(t(.4,.23,.09,.045),`#e07a52`,1.02,1.17,-1.1));let f=nE;d.push(e(t(.86,.46,.34,.1),`#d9483c`,f.x,1.1,-.88),e(t(.92,.18,.62,.08),`#ee5f50`,f.x,1.38,-1),e(r(.86,.5,.06,.1,.02),`#b8322c`,f.x,.84,-1.12),...[-.2,.2].map(t=>e(n(.05,.065,.09,14),`#cfd6dc`,f.x+t,1.26,-1.2)),e(t(.5,.16,.03,.04),o,f.x,1.12,-.7));for(let t=0;t<4;t++)d.push(e(n(.07,.055,.09,14),`#fffaf0`,2.36+t%2*.02,.89+t*.07,-1.15));i.add(Y(d));let p=new H(new dp(l-c,.66),new sl({color:`#eafaff`,transparent:!0,opacity:.16,depthWrite:!1}));p.position.set((c+l)/2,.61,-.5700000000000001),i.add(p),this.cup=new H(i5.d_cafe,yx),this.cup.scale.setScalar(1.5),this.cup.position.set(f.x,.9,-1.2),this.cup.visible=!1,i.add(this.cup),dE.forEach((e,t)=>{let n=new lu(i5[e.id],yx,12),r=this.sign(.92,.23,e.name,`#fffaf0`,`#8a4f2c`);n.position.set(fE(t),0,-1),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,r.position.set(fE(t),.13,-.54),i.add(n,r),this.cases.push({id:e.id,name:r,items:n,n:-1,puff:0}),this.addPick({t:`case`,id:e.id},[.98,1.2,1],fE(t),.65,-1)})}salon(){let{part:e,box:t,ball:n,cyl:r}=mx,i=this.scene,a=`#fff3dc`,o=`#8a4f2c`,s=[],c=9.6,l=8.3,u=-.9499999999999997,d=d7(`taco`);d.repeat.set(10/2.6,l/2.6);let f=new H(new xu(10,.2,8.4),vx({map:d}));f.position.set(9.7,-.1,u),f.receiveShadow=!0,i.add(f);let p=vx({color:`#f6d9a8`}),m=new Sd([[vT,-.2],[yT,-.2],[yT,ST],[vT,ST]].map(e=>new R(e[0],e[1]))),h=(t,n,r,i,a)=>{m.holes.push(Sx(t,n,r,i,a));let c=Sx(t-.12,n+.12,r-.12,i+.12,a+.12);c.holes.push(Sx(t,n,r-(r?0:.03),i,a)),s.push(e(new sp(c,{depth:.26,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:20}),o,0,0,-5.22))};h(4.86,6.14,0,2.85,.6);for(let[n,r]of[[7.65,1.02],[12.5,1.5]])h(n-r,n+r,1.3,3.65,.85),s.push(e(t(.07,2.3,.1,.03),a,n,2.45,bT),e(t(r*2,.07,.1,.03),a,n,2.55,bT),e(t(r*2+.4,.1,.4,.04),a,n,1.2,-4.8999999999999995));let g=new H(new sp(m,{depth:.2,bevelEnabled:!1,curveSegments:20}),p);g.position.z=-5.199999999999999,g.receiveShadow=!0,i.add(g);let _=new H(new xu(.2,ST,l),p);_.position.set(14.7,ST/2,-.9999999999999998),_.receiveShadow=!0,i.add(_);let v=e=>{let t=u7(128,128,e=>{e.fillStyle=`#fdfaf0`,e.fillRect(0,0,128,128),e.strokeStyle=`#3f7fae`,e.lineWidth=6,e.fillStyle=`#5b9cc7`;for(let[t,n]of[[0,0],[128,0],[0,128],[128,128]])e.beginPath(),e.arc(t,n,42,0,7),e.stroke(),e.beginPath(),e.arc(t,n,18,0,7),e.fill();for(let t=0;t<4;t++)e.save(),e.translate(64,64),e.rotate(t*Math.PI/2),e.beginPath(),e.ellipse(0,-21,9,18,0,0,7),e.fill(),e.restore();e.fillStyle=`#f2b43c`,e.beginPath(),e.arc(64,64,8,0,7),e.fill(),e.strokeStyle=`#d9d2c2`,e.lineWidth=3,e.strokeRect(0,0,128,128)});return t.wrapS=t.wrapT=te,t.repeat.set(e,2),vx({map:t})};for(let[e,t]of[[10.43,8.34]]){let n=new H(new dp(t,1),v(Math.round(t*2)));n.position.set(e,.55,-4.975),n.receiveShadow=!0,i.add(n)}let y=new H(new dp(l,1),v(17));y.rotation.y=-Math.PI/2,y.position.set(14.59,.55,u),y.receiveShadow=!0,i.add(y),s.push(e(t(8.34,.09,.16,.04),o,10.43,1.08,-4.96),e(t(.16,.09,l,.04),o,14.54,1.08,u),e(t(10.3,.18,.36,.08),`#c9694a`,c,4.74,bT),e(t(.36,.18,8.5,.08),`#c9694a`,14.7,4.74,u),e(r(.17,.17,ST,16),a,14.7,ST/2,xT),e(n(.21,16),`#c9694a`,14.7,4.82,xT),e(t(10.2,.3,.4,.14),o,c,-.13,3.3200000000000003)),s.push(e(t(1.7,.08,.36,.03),o,9.95,1.75,-4.819999999999999),...[-.62,.62].map(n=>e(t(.07,.26,.26,.03),o,9.95+n,1.6,-4.88))),s.push(e(r(.02,.02,.5,8),o,9.5,2.04,-4.8),e(new gp(.1,.014,8,20),o,9.63,2.26,-4.8,{r:[Math.PI/2,0,0]}),e(new Tu(.1,.24,18),`#c9a071`,9.63,2.14,-4.8,{r:[Math.PI,0,0]}),e(r(.08,.1,.16,18),`#5fa08c`,9.63,1.87,-4.8),e(r(.12,.12,.3,20),`#c9483c`,10.05,1.94,-4.819999999999999),e(r(.125,.125,.05,20),`#ffc53d`,10.05,2.1,-4.819999999999999));for(let t=0;t<3;t++)s.push(e(r(.075,.055,.1,16),[`#e07a52`,`#fffaf0`,`#7fc0b0`][t],10.36+t*.17,1.85,-4.8));for(let[r,i,c]of[[-3.6,2.6,`#e07a52`],[-2.7,2.9,`#5fa08c`],[.6,2.7,`#5b9cc7`]])s.push(e(t(.08,.8,.62,.03),o,14.58,i,r),e(t(.09,.62,.46,.02),a,14.57,i,r),e(n(.14,14),c,14.52,i,r,{s:[.2,1,1]}));s.push(e(t(.3,.2,.04,.03),`#fffaf0`,10.85,.72,-4.949999999999999),e(t(.04,.2,.3,.03),`#fffaf0`,14.56,.72,-1.2));let b=(t,i,a,o=1)=>{s.push(e(r(.012,.012,ST-i,6),`#6b5648`,t,i+(ST-i)/2,a),e(r(.2*o,.13*o,.24*o,16),`#c9694a`,t,i,a));for(let r=0;r<14;r++){let c=r*2.4,l=(.16+r%3*.12)*o;s.push(e(n(.2*o,10),[`#4d9c58`,`#6cb868`,`#3f8a50`][r%3],t+Math.cos(c)*l,i+(.18-r%3*.17)*o,a+Math.sin(c)*l,{s:[.5,.26,1.25],r:[.9,-c+Math.PI/2,0]}))}};b(10.35,3.15,-2,1.1),b(11.65,3.3,-2,1.1),b(14.1,3.3,-4.5,.9),b(6.45,3.4,-4.55,.8),i.add(Y(s));let x=x5(.95);x.position.set(14.15,0,-4.6),i.add(x);let S=[],C=[];for(let t of[7.6,9.95,12.5])S.push(e(r(.02,.02,1.2,8),`#6b5648`,t,4.7,-3),e(r(.07,.34,.28,24),`#3d6b5c`,t,4.05,-3)),C.push(e(n(.14,14),`#fff0b8`,t,3.92,-3));let w=Y(S),T=Y(C);w.castShadow=T.castShadow=!1,T.material=new sl({color:`#fff0b8`}),i.add(w,T);let E=u7(512,256,e=>{e.lineCap=e.lineJoin=`round`;let t=(t,n)=>{for(let[r,i,a]of[[15,t,34],[9,t,14],[4,`#fff8f0`,0]])e.lineWidth=r,e.strokeStyle=i,e.shadowColor=t,e.shadowBlur=a,e.beginPath(),n(),e.stroke()};t(`#ff6f8f`,()=>{e.moveTo(60,110),e.lineTo(72,186),e.quadraticCurveTo(78,206,104,206),e.lineTo(136,206),e.quadraticCurveTo(162,206,168,186),e.lineTo(180,110),e.closePath(),e.moveTo(177,128),e.quadraticCurveTo(222,128,210,158),e.quadraticCurveTo(202,176,171,172)}),t(`#ffc861`,()=>{for(let t of[96,124,152])e.moveTo(t,90),e.quadraticCurveTo(t-14,74,t,60),e.quadraticCurveTo(t+12,46,t,32)}),e.font=`700 118px "Baloo 2"`,e.textBaseline=`middle`;for(let[t,n,r]of[[13,`#54d6c2`,30],[8,`#54d6c2`,12],[3,`#f3fffc`,0]])e.lineWidth=t,e.strokeStyle=n,e.shadowColor=`#54d6c2`,e.shadowBlur=r,e.strokeText(`café`,246,150)});this.neon=new sl({map:E,transparent:!0,depthWrite:!1});let D=new H(new dp(2,1),this.neon);D.position.set(9.98,3,-4.9399999999999995),i.add(D),mE.forEach((a,s)=>{let c=[`janela`,`balcao`,`tomada`,`verde`,`janela`,`tomada`][s],l={janela:`#5b9cc7`,balcao:`#e07a52`,tomada:`#e9b13f`,verde:`#4f9d6a`}[c],u=[e(r(.48,.48,.06,28),`#c98a55`,0,.72,0),e(r(.49,.49,.03,28),o,0,.69,0),e(r(.05,.07,.68,12),`#4a4038`,0,.35,0),e(r(.24,.27,.05,20),`#4a4038`,0,.03,0)];for(let n of[-1,1])u.push(e(r(.26,.26,.1,22),l,n*.68,.34,0),e(r(.05,.05,.3,10),`#4a4038`,n*.68,.15,0),e(r(.2,.22,.04,18),`#4a4038`,n*.68,.02,0),e(t(.08,.44,.44,.04),l,n*.95,.62,0));if(c===`tomada`)u.push(e(r(.09,.11,.03,16),`#4a4038`,0,.77,-.28),e(r(.014,.014,.34,8),`#4a4038`,0,.93,-.28),e(r(.06,.15,.14,18),`#ffd766`,0,1.12,-.28));else if(c===`verde`){u.push(e(r(.09,.07,.12,16),`#c9694a`,0,.81,-.2));for(let t=0;t<6;t++)u.push(e(n(.075,10),t%2?`#6cb868`:`#4d9c58`,Math.cos(t)*.07,.93+t%3*.04,-.2+Math.sin(t)*.06))}else u.push(e(r(.04,.05,.13,12),`#fffaf0`,0,.81,-.26),e(n(.065,10),c===`janela`?`#ff8fa5`:`#ffc53d`,0,.93,-.26));let d=Y(u);d.position.copy(a),i.add(d);let f=new Ca,p=new H(new Cu(.62,32),new sl({color:`#fffaf0`,transparent:!0,opacity:.45})),m=new el(this.plus);p.rotation.x=-Math.PI/2,p.position.y=.04,m.scale.setScalar(.38),m.position.y=.4,f.add(p,m),f.position.copy(a),i.add(f),this.tables.push({mesh:d,pad:f}),this.addPick({t:`table`,i:s},[2,.85,1.1],a.x,.42,a.z);for(let e of[0,1]){let t=vE(s*2+e);this.addPick({t:`table`,i:s},[1.15,2.1,.5],t.x,1.4,t.z),this.people.push(this.picks.at(-1))}})}puff(e,t,n,r){let i=this.puffs.find(e=>e.t>=e.life);i&&(i.t=0,i.life=r,i.v.copy(t),i.size=n,i.s.position.copy(e),i.s.visible=!0)}smoke(e){for(let t of this.puffs){if(t.t>=t.life){t.s.visible=!1;continue}t.t+=e;let n=Math.min(1,t.t/t.life);t.s.position.addScaledVector(t.v,e),t.s.scale.setScalar(t.size*(.5+n)),t.s.material.opacity=Math.sin(n*Math.PI)*.5}}add(e){return this.hero.has(e.key)?!1:this.hero.full?(this.ev.toast(`Calma, uma coisa de cada vez`),!1):(X.tap(),this.hero.add(e),!0)}chain(e){this.hero.tasks.splice(1,0,e)}raw(e,t=1){let n=new Ca;for(let r=0;r<6;r++){let i=new H(i5[e],T2(e).old?yx:rD);i.position.set(-.27+r%3*.27,.02,r<3?.13:-.13),i.scale.setScalar(t),n.add(i)}return n}tray(e,t){if(!t)return this.meal([e,e,e,e,e,e],!0);let n=this.raw(e,1.05);return n.add(eD.clone()),n}planned=[];blocked(e){return p3(this.s,e,this.planned)}dough(e){let t=this.blocked(e);if(t)return X.no(),this.ev.toast(t===`ontem`?`Falta pão de ontem para essa receita`:`A estante de massas está cheia`,`bad`),!1;let n=++this.count,r=!!T2(e).old,i=this.hero.person,a={key:`estante`+n,to:Z(rE.x+.35,-3.2),face:Math.PI,wait:.25,reach:Z(rE.x,-3.9,1.4),mark:Z(rE.x,-3.6,2.7),run:()=>{this.planned.splice(this.planned.indexOf(e),1),i.carry(null),this.turn=!0,m3(this.s,e)>=0&&(this.batches++,X.pop(2),this.ev.save())}},o=!1,s={key:`modelar`+n,to:Z(aE.x,-3.2),face:Math.PI,wait:.05,every:1.15,reach:Z(aE.x,-3.85,1.15),mark:Z(aE.x,-3.6,1.9),run:()=>o?(this.ball.visible=!1,i.carry(this.tray(e,!0)),X.pop(4),this.chain(a),!1):(o=!0,i.carry(null),r||(this.ball.visible=!0,this.ball.position.set(aE.x,1.1,aE.z+.25)),this.puff(Z(aE.x,-3.7,1.15),Z(0,.2,.3),.8,.9),!0)},c=this.add(r?s:{key:`bater`+n,to:Z(iE.x,-3.15),face:Math.PI,wait:1.35,reach:Z(iE.x+.2,-3.8,1.3),mark:Z(iE.x,-3.6,2.4),run:()=>{let e=new Ca,t=new H(this.ball.geometry,rD);t.position.y=.16,e.add(t),i.carry(e),X.open(),this.chain(s)}});return c&&this.planned.push(e),c}get toOven(){return this.hero.tasks.filter(e=>e.key.startsWith(`enfornar`)||e.key.startsWith(`forno`)).length}bake(e){let t=this.s.bakery.dough[e];return!t||this.hero.has(`enfornar`+e)||this.lifted.has(e)?!1:this.s.bakery.ovens.filter(e=>!e).length<=this.toOven?(X.no(),this.ev.toast(this.s.bakery.ovens.some(e=>e&&e.left<=0)?`Forno cheio. Tire uma fornada pronta antes`:`Forno cheio. A massa espera sem problema`),!1):this.add({key:`enfornar`+e,to:Z(rE.x+.35,-3.2),face:Math.PI,wait:.2,reach:Z(rE.x,-3.9,.6+e*.5),mark:Z(rE.x,-3.6,.7+e*.5),run:()=>{this.lifted.add(e),this.hero.person.carry(this.tray(t.id,!0)),X.pop(2),this.chain({key:`forno`+e,to:Z(oE.x,-2.35),face:Math.PI,wait:.3,reach:Z(oE.x,-3,1.2),mark:Z(oE.x,-3,2.6),run:()=>{this.lifted.delete(e),this.hero.person.carry(null),this.turn=!0,h3(this.s,e)>=0&&(X.open(),this.ev.save())}})}})}room(e){let t=this.s.bakery,n=this.hero.tasks.filter(n=>n.key.startsWith(`tirar`)&&t.ovens[+n.key.slice(5)]?.id===e||n.key.startsWith(`descer`)&&t.dough[+n.key.slice(6)]?.id===e).length;return f3(this.s,e)+(n+1)*6<=12}toCounter(e,t){this.transit[e]=(this.transit[e]??0)+6,this.hero.person.carry(this.tray(e,!1)),X.pop(3),this.ev.save(),this.chain({key:`balcao`+ ++this.count,to:Z(pE(e),wT),face:0,wait:.3,mark:Z(pE(e),-1,1.7),run:()=>{this.transit[e]-=6,this.hero.person.carry(null),this.turn=!0,t&&b3(this.s,e),X.pop(6),this.ev.save()}})}store(e){let t=this.s.bakery.ovens[e],n=T2(t.id).name;this.s.bakery.dough.filter(e=>!e).length<=this.planned.length?(X.no(),this.ev.toast(`${n}: balcão e estante cheios. No forno continua quentinho`)):this.add({key:`guardar`+e,to:Z(oE.x+uE[e]*.6,-2.35),face:Math.PI,wait:.3,reach:Z(oE.x+uE[e],-3,1.15),mark:Z(oE.x+uE[e],-3,2.6),run:()=>{let n=v3(this.s,e);n<0||(this.lifted.add(n),this.hero.person.carry(this.tray(t.id,!1)),X.pop(3),this.ev.save(),this.chain({key:`estocar`+n,to:Z(rE.x+.35,-3.2),face:Math.PI,wait:.25,reach:Z(rE.x,-3.9,1.2),mark:Z(rE.x,-3.6,2.7),run:()=>{this.lifted.delete(n),this.hero.person.carry(null),this.turn=!0,X.pop(2)}}))}})&&this.ev.toast(`${n} já tem no balcão. Essa fornada vai para a estante`)}bring(e){let t=this.s.bakery.dough[e];this.room(t.id)?this.add({key:`descer`+e,to:Z(rE.x+.35,-3.2),face:Math.PI,wait:.2,reach:Z(rE.x,-3.9,.6+e*.5),mark:Z(rE.x,-3.6,.7+e*.5),run:()=>{let t=y3(this.s,e);t&&this.toCounter(t,!1)}}):(X.no(),this.ev.toast(`Ainda não cabe mais ${T2(t.id).name.toLowerCase()} no balcão`))}unload(e){this.add({key:`tirar`+e,to:Z(oE.x+uE[e]*.6,-2.35),face:Math.PI,wait:.3,reach:Z(oE.x+uE[e],-3,1.15),mark:Z(oE.x+uE[e],-3,2.6),run:()=>{let t=_3(this.s,e);t&&this.toCounter(t,!0)}})}ring(){this.open?this.toSpawn?this.s.bakery.news?this.add({key:`sino`,to:Z(cE.x-.45,-2.2),face:Math.PI/2,wait:.15,reach:Z(cE.x,cE.z,2.3),mark:Z(cE.x,cE.z,3.9),run:()=>{let e=w3(this.s,this.hour,this.rung++);if(e){this.ev.rang(),this.called+=e,this.nextCalled=.5,this.swing=1.8,this.turn=!0,X.ding(),this.ev.say({pos:Z(cE.x,cE.z)},`Saiu pão quentinho!`,``,3.1),this.ev.toast(`O cheirinho chamou ${e} ${e>1?`pessoas`:`pessoa`}${this.rung>2?`. A rua já veio bastante hoje`:``}`,`good`),this.ev.save();for(let e=0;e<22;e++)this.puff(Z(-4+Math.random()*8,-1.2,1.1+Math.random()*.5),Z(2.2+Math.random()*2.4,-.7-Math.random()*.9,.3),.55,2.2)}}}):(X.no(),this.ev.toast(`O sino é para quando chega pão quente no balcão`,`bad`)):(X.no(),this.ev.toast(`A rua já foi dormir. Amanhã tem mais`)):(X.no(),this.ev.toast(`Abra a padaria antes de tocar o sino`,`bad`))}hall=()=>this.guests.filter(e=>e.visit?.stage===`chegando`&&e.state===`queue`);chair=e=>e<this.s.bakery.tables?[e*2,e*2+1].find(e=>this.seats[e]===null)??-1:-1;tickets=()=>this.guests.flatMap(e=>e.visit?.stage===`pedido`?[{id:e.id,table:(e.seat>>1)+1,order:e.visit.order}]:[]);icon(e,t){let n=e.visit;if(n.icon?.removeFromParent(),n.icon=null,!t.length)return;let r=new Ca;t.forEach((e,n)=>{let i=(n-(t.length-1)/2)*.56,a=new el(dS(``,`#4f9d8a`,`#fff`));a.material.depthTest=!1,a.renderOrder=8,a.scale.setScalar(.64),a.position.x=i;let o=new H(i5[e],nD);o.renderOrder=9,o.scale.setScalar(2.5),o.position.set(i,-.13,.12),o.rotation.x=.35,r.add(a,o)}),this.scene.add(r),n.icon=r}seatNext(){let e=this.hall()[0];if(!e?.idle)return;let t=mE.map((e,t)=>this.chair(t)).filter(e=>e>=0),n=t.filter(e=>this.seats[e^1]===null),r=wE(n.length?n:t);r!==void 0&&(e.visit.stage=`sentando`,this.seats[r]=`ocupado`,e.seat=r,e.state=`seat`,e.path=[Z(6.2,ET),...iD(r)],this.hall().forEach((e,t)=>{e.path=[_E[t]]}))}table=e=>mE[e.seat>>1];place(e,t){let n=e.seat%2==0,r=vE(e.seat),i=this.meal(t.slice(0,4));this.meals[e.seat]?.removeFromParent(),i.position.set(r.x+(n?.44:-.44),.76,r.z+.05),i.scale.setScalar(.85),i.rotation.y=Math.PI/2,this.scene.add(i),this.meals[e.seat]=i}stock=e=>this.shown(e);serveOrder(e,t){let n=this.guests.find(t=>t.id===e),r=n?.visit,i=this.hero.person;if(!n||r?.stage!==`pedido`||!t.length)return!1;let a=t.filter(e=>T2(e).kind===`forno`),o=t.filter(e=>T2(e).kind===`copo`),s=a.find(e=>this.shown(e)<a.filter(t=>t===e).length);if(s)return X.no(),this.ev.toast(`${T2(s).name}: acabaram de levar o último`),!1;if(this.hero.full)return this.add({key:`cafe`+e});r.stage=`preparo`,this.icon(n,[]),n.missing=[...new Set(E6(r.order,t))];for(let e of a)C3(this.s,e)===`quente`&&r.hot++;let c=this.table(n),l=[];if(o.length&&l.push({key:`cafe`+e,to:Z(nE.x,wT),face:0,wait:.9,reach:Z(nE.x,-1.25,1.2),mark:Z(nE.x,-1,1.9),run:()=>{o.forEach(e=>T3(this.s,e)),X.pop(3),i.carry(this.meal(o))}}),a.length){let n=pE(a[0]);l.push({key:`quitute`+e,to:Z(n,wT),face:0,wait:.2,reach:Z(n,-1,.75),mark:Z(n,-1,1.7),run:()=>{i.carry(this.meal(t)),X.take()}})}return l.push({key:`levar`+e,to:Z(c.x,c.z+.85),face:Math.PI,wait:.2,reach:Z(c.x,c.z,.9),mark:Z(c.x,c.z,1.5),run:()=>{i.carry(null),this.turn=!0,this.place(n,t),X.pop(5),n.cart=[...t],r.stage=`comendo`,n.timer=9+Math.random()*4,n.missing.length||v4(this.s,`salao`),this.ev.tray(!n.missing.length),this.ev.say(n,n.missing.length?`Já está ótimo, obrigado!`:r.hot?`Pão quentinho, que delícia!`:`Era isso mesmo!`,n.missing.length?``:`good`)}}),l.slice(0,-1).forEach((e,t)=>{let n=e.run;e.run=()=>{n(),this.chain(l[t+1])}}),this.add(l[0])}payTable(e){let t=e.visit,n=E3(e.cart),r=C6(this.s,e.cart),i=nb(!e.missing.length)+t.hot*50+r;e6(this.s,e.cart),e.paid=!0,this.hotSold+=t.hot,this.cleaned++,v4(this.s,`mesa`),this.ev.sold(n,e.cart,t.hot,!0),this.ev.tip(i),X.cash(),this.ev.say({pos:this.table(e)},TE(n+i),`cash`,1.3),this.meals[e.seat]?.removeFromParent(),this.meals[e.seat]=null,this.seats[e.seat]=null,this.leave(e),r&&this.ev.say(e,wE([`Era isso que eu queria hoje!`,`Acertou no cardápio!`]),`good`)}stepVisit(e,t){let n=e.visit;n.icon&&n.icon.position.set(e.pos.x,2.1+Math.sin(performance.now()/260+e.id)*.05,e.pos.z),e.state===`eat`&&n.stage===`comendo`&&(e.timer-=t,e.person.reachAt=Math.floor(e.timer*1.1)%3==0?Z(e.pos.x+(e.seat%2?-.36:.36),e.pos.z+.1,1.02):null,e.timer<=0&&this.payTable(e))}stepHero(e){let t=this.hero,n=this.s.bakery;t.step(e),this.moves.length&&!n.helper?this.act(t,e):!n.helper&&(this.turn||!t.tasks.length)&&this.queue[0]?.idle?(this.turn=!1,t.rest(),this.serve()):t.work(e)||(n.helper?t.goHome(Z(-2.4,CT),0):t.goHome(eE,0))}stepBia(e){if(!this.s.bakery.helper)return;this.bia||(this.bia=new uT({skin:`#9b623e`,hair:`#2a1c18`,style:4,shirt:`#5fb3a0`,pants:`#35303f`,apron:!0},this.scene,eE),this.bia.router=aD,this.bia.speed=5,this.moves=[],this.moving=null,this.client=null,this.hero.person.carry(null));let t=this.bia;t.step(e),this.moves.length?this.act(t,e):this.queue[0]?.idle?t.pos.distanceTo(eE)<.2?this.serve():t.idle&&t.goTo(eE):t.idle&&(t.pos.distanceTo(eE)>.2?t.goTo(eE):t.face=0)}act(e,t){let n=this.moves[0];this.moving!==n&&(this.moving=n,e.path=n.path.filter(t=>t.distanceTo(e.pos)>.05)),e.idle&&(e.face=n.face,e.person.reachAt=n.reach??null,(n.wait-=t)>0||(e.person.reachAt=null,this.moves.shift(),this.moving=null,n.run?.()))}serve(){let e=this.queue[0],t=this.s.bakery.helper?this.bia:this.hero,{got:n,missing:r}=n6(this.s,e.wants,!e.regular,e.called);if(this.client=e,e.missing=r,e.regular&&this.ev.say(e,e.regular.text,``),!n.length){this.moves=[{path:[eE],face:0,wait:.5,run:()=>{this.ev.say(e,`Passo na próxima fornada!`,`bad`),this.nextInLine(),this.leave(e)}}];return}let i=n.filter(e=>T2(e).kind===`forno`),a=[...new Set(i)].sort((e,t)=>pE(t)-pE(e)),o=[],s=0;this.moves=[{path:[eE],face:0,wait:e.regular?.7:.15}];for(let e of a)this.moves.push({path:[Z(pE(e),wT)],face:0,wait:.2,reach:Z(pE(e),-1,.75),run:()=>{for(let t of i)t===e&&(C3(this.s,e)===`quente`&&s++,o.push(e));t.person.carry(this.meal(o.slice(0,6),o.length>3)),X.take()}});for(let e of n.filter(e=>T2(e).kind===`copo`))this.moves.push({path:[Z(nE.x,wT)],face:0,wait:.85,reach:Z(nE.x,-1.25,1.2),run:()=>{T3(this.s,e),o.push(e),X.pop(5)}});this.moves.push({path:[eE],face:0,wait:.3,reach:Z(tE.x,-.7,1.05),run:()=>{t.person.carry(null),e.cart=o,this.settle(e,s)}})}settle(e,t){let n=E3(e.cart),r=!!e.regular&&!e.missing.length,i=t*50+(r?200:0);e6(this.s,e.cart),e.paid=!0,this.hotSold+=t,X.cash(),this.ev.say({pos:Z(tE.x-.3,-1)},TE(n+i),`cash`,1.9),this.ev.sold(n,e.cart,t,!1),i&&this.ev.tip(i),this.nextInLine(),this.ev.say(e,r?C4[e.regular.who].thanks:e.missing.length?`Queria ${T2(e.missing[0]).name.toLowerCase()}, mas valeu!`:wE(t?EE.slice(0,2):EE),e.missing.length?`bad`:`good`),this.leave(e)}nextInLine(){this.client=null,this.queue.shift(),this.queue.forEach((e,t)=>{e.path=[CE(t)]})}toggle(){return this.open?(this.toSpawn=this.called=0,this.regulars=[],this.ev.toast(`Porta fechada. Falta atender quem já chegou`),X.tap(),!1):dE.some(e=>this.shown(e.id)>0)?(this.extra=S6(this.s),this.open=!0,this.cleaned=this.hotSold=this.rung=this.walkIns=0,this.next=.8,this.peak=!1,this.hour=Math.max(this.hour,5.7),X.bell(),this.toSpawn=this.total=ab(this.s),this.regulars=o6(this.s).map((e,t)=>({at:this.total-(t?Math.round(this.total*.45):1),r:e})),!0):(this.ev.toast(`Ponha uma fornada no balcão antes de abrir`,`bad`),X.no(),!1)}newDay(){this.hour=l3,this.batches=0,this.dia()}natal=null;dia(){this.rua.set(this.s.day);let e=o3();e&&!this.natal&&(this.natal=i9(yT,bT,xE),this.scene.add(this.natal.g)),this.natal&&(this.natal.g.visible=e)}shown=e=>f3(this.s,e)-(this.transit[e]??0);spawn(e){let t=e?-1:this.regulars.findIndex(e=>e.at===this.toSpawn),n=t>=0?this.regulars.splice(t,1)[0].r:null;if(this.guests.push(new cD(this.scene,n?C4[n.who].look:p9(T5(n3(this.s.day)?.crowd),this.rua.tempo),n?[...n.wants]:t6(this.s,e),n,e)),!n&&!e&&(eb(this.walkIns++)||this.walkIns%5==1&&this.extra-->0)){let e=this.guests.at(-1);e.wants=[],e.path=[Z(5.5,-3.9)],e.visit={stage:`chegando`,order:[],hot:0,icon:null}}e?this.called--:this.toSpawn--}leave(e){e.state=`leave`,e.person.bag.visible=e.paid&&e.seat<0,e.person.sitting=!1,e.person.reachAt=null,e.visit?.icon&&this.icon(e,[]);let t=e.seat>=0?ET:1.5;e.path=[...e.seat>=0?iD(e.seat).slice(0,-1).reverse():[Z(e.pos.x,t)],Z(5.15,t),Z(5.5,-4.3),Z(oD.x,oD.z)]}meal(e,t=!1){let n=new Ca;return n.add((t?eD:tD).clone()),e.forEach((e,r)=>{let i=new H(i5[e],yx);i.position.set(t?-.26+r%3*.26:-.15+r*.12,.03,t?r<3?.13:-.13:r%2?.06:-.03),i.scale.setScalar(t?1.15:.9),n.add(i)}),n}tap(e){if(!e)return;let t=this.s.bakery;if(e.t===`table`&&e.i<t.tables){let t=this.tickets().find(t=>t.table===e.i+1);if(t){X.tap(),this.ev.order(t.id);return}}if(e.t===`mix`||e.t===`old`)X.tap(),this.ev.sheet(`massa`);else if(e.t===`lift`||e.t===`menu`)X.tap(),this.ev.sheet(e.t===`lift`?`andares`:`festa`);else if(e.t===`bell`)this.ring();else if(e.t===`dough`){let n=t.dough[e.i];n?n.left>0?(X.tap(),this.ev.toast(`Essa massa ainda está crescendo`)):n.baked?this.bring(e.i):this.bake(e.i):(X.tap(),this.ev.sheet(`massa`))}else if(e.t===`oven`)this.useOven(e.i);else if(e.t===`case`){let n=t.ovens.findIndex((t,n)=>t?.id===e.id&&t.left<=0&&!this.hero.has(`tirar`+n)),r=t.dough.findIndex((t,n)=>t?.baked&&t.id===e.id&&!this.lifted.has(n)&&!this.hero.has(`descer`+n));n>=0&&this.room(e.id)?this.unload(n):r>=0&&this.room(e.id)?this.bring(r):(X.tap(),this.ev.sheet(t.menu.includes(e.id)?`massa`:`padaria`))}else e.t===`table`&&e.i>=t.tables&&(X.tap(),this.ev.sheet(`padaria`))}useOven(e){let t=this.s.bakery,n=t.ovens.flatMap((e,t)=>e&&e.left<=0&&!this.hero.has(`tirar`+t)&&!this.hero.has(`guardar`+t)?[t]:[]),r=[...n].sort((t,n)=>(n===e)-+(t===e)).find(e=>this.room(t.ovens[e].id)),i=t.dough.flatMap((e,t)=>e&&e.left<=0&&!e.baked&&!this.lifted.has(t)&&!this.hero.has(`enfornar`+t)?[t]:[]),a=t.ovens.filter(e=>!e).length-this.toOven;r===void 0?i.length&&a>0?i.slice(0,a).forEach(e=>this.bake(e)):n.length?this.store(n.includes(e)?e:n[0]):t.ovens.some(e=>e&&e.left>0)?(X.tap(),this.ev.toast(`Está assando. Falta pouquinho`)):t.dough.some(e=>e)?(X.tap(),this.ev.toast(`A massa ainda está crescendo na estante`)):(X.tap(),this.ev.sheet(`massa`)):this.unload(r)}toBake(){let e=this.s.bakery;return y6(this.s).filter(t=>T2(t).kind===`forno`&&this.shown(t)<=0&&!this.transit[t]&&!this.planned.includes(t)&&!e.dough.some(e=>e?.id===t)&&!e.ovens.some(e=>e?.id===t)&&!this.blocked(t))}get ready(){return dE.some(e=>this.shown(e.id)>0)}get needs(){let e=this.s.bakery;return this.tickets().length+e.ovens.filter((e,t)=>e&&e.left<=0&&this.room(e.id)&&!this.hero.has(`tirar`+t)).length+(e.ovens.includes(null)?e.dough.filter((e,t)=>e&&e.left<=0&&!e.baked&&!this.lifted.has(t)&&!this.hero.has(`enfornar`+t)).length:0)+(this.open&&!this.ready&&!e.ovens.some(e=>e)?1:0)}get held(){return this.calm&&(!this.ready||this.tickets().length+this.hall().length>2||this.queue.length>4)}focusHint(){let e=this.hintDo;e&&(this.hintX!==null&&(this.panX=this.hintX,this.pan(0,-this.panZ)),e())}hintDo=null;hint(){let e=this.s.bakery,t=this.hero,n=(e,t,n)=>(this.hintX=e,this.hintDo=n,t),r=()=>{X.tap(),this.ev.sheet(`massa`)};this.hintX=this.hintDo=null;let i=this.open&&!this.toSpawn;if(i&&!e.dough.some(e=>e)&&!e.ovens.some(e=>e))return``;if(this.open&&e.news&&!i&&!t.has(`sino`)){if(u3(this.hour))return n(cE.x,`A rua está cheia! Toque para bater o sino`,()=>this.ring());if(!this.rung)return n(cE.x,`Tem pão quentinho. Toque para bater o sino e chamar a rua`,()=>this.ring())}let a=e.ovens.findIndex((e,n)=>e&&e.left<=0&&this.room(e.id)&&!t.has(`tirar`+n));if(a>=0)return n(oE.x,`Fornada pronta! Toque para levar ao balcão`,()=>this.unload(a));let o=e.dough.findIndex((e,n)=>e&&e.left<=0&&!e.baked&&!t.has(`enfornar`+n)&&!this.lifted.has(n));if(o>=0&&e.ovens.filter(e=>!e).length>this.toOven)return n(rE.x,`A massa cresceu. Toque para enfornar`,()=>this.bake(o));let s=e.dough.findIndex((e,n)=>e?.baked&&!this.lifted.has(n)&&!t.has(`descer`+n)&&this.room(e.id));if(s>=0)return n(rE.x,`Já cabe no balcão a fornada da estante. Toque para trazer`,()=>this.bring(s));let c=this.tickets()[0];if(c)return n(mE[c.table-1].x,`A mesa ${c.table} pediu. Toque para montar a bandeja`,()=>{X.tap(),this.ev.order(c.id)});let l=!this.planned.length&&!e.dough.some(e=>e)&&!e.ovens.some(e=>e),u=dE.some(e=>this.shown(e.id)>0);if(l&&!u)return n(iE.x,`Toque para fazer uma massa`,r);let d=this.toBake()[0];return d&&!i&&!e.dough.every(e=>e)?n(iE.x,`Falta ${T2(d).name.toLowerCase()}, que está no cardápio. Toque para fazer`,r):this.open?l?n(iE.x,`Que tal bater mais uma massa?`,r):this.hour>13&&this.hour<16?`Às 16h a rua enche. Guarde uma fornada no forno`:``:!u||this.dayOn()?``:(this.hintDo=()=>this.ev.openDay(),`Balcão pronto. Toque para abrir a loja`)}update(e,t){this.rua.step(t),this.natal?.step(t);let n=this.dayOn()?6+14*this.progress():l3+Math.min(1.3,this.batches*.3);(this.dayOn()||this.hour<6)&&(this.hour+=(n-this.hour)*Math.min(1,e*.35)),this.light(this.hour),S3(this.s,e,this.open?1:1.6)&&X.bell(),this.open&&(u3(this.hour)&&!this.peak&&this.toSpawn>0&&(this.peak=!0,this.ev.toast(`Fim de tarde: a rua encheu! Boa hora para o sino`,`good`)),this.toSpawn>0&&!this.held&&(this.next-=e)<=0&&(this.spawn(!1),this.next=(6+Math.random()*4)*(this.calm?1.4:1)),this.called>0&&(this.nextCalled-=e)<=0&&(this.guests.length<16&&this.spawn(!0),this.nextCalled=.35+Math.random()*.4));for(let t of[...this.guests])this.stepGuest(t,e),t.visit&&this.stepVisit(t,e);if(this.seatNext(),this.stepHero(e),this.stepBia(e),this.open&&!this.toSpawn&&!this.called&&!this.guests.length&&!this.hero.tasks.length){this.open=!1;let e=s6(this.s);this.ev.end(this.cleaned,this.hotSold,c6(this.s),e)}this.draw(e,t)}stepGuest(e,t){if(e.step(t),e.idle){if(e.state===`enter`&&e.visit){let t=this.hall().length;if(t>=_E.length)return;e.state=`queue`,e.path=[_E[t]]}else if(e.state===`enter`){if(this.queue.length>=bE)return;let t=CE(this.queue.length);e.state=`queue`,e.path=[Z(t.x,TT),t],this.queue.push(e)}else if(e.state===`queue`&&!e.visit)e.face=this.queue[0]===e?Math.PI:-Math.PI/2;else if(e.state===`seat`){e.state=`eat`,e.face=e.seat%2==0?Math.PI/2:-Math.PI/2,e.person.sitting=!0;let t=e.visit;t.stage=`pedido`,t.order=w6(this.s),this.icon(e,t.order),X.pop(2)}else e.state===`leave`&&(e.person.dispose(),this.guests.splice(this.guests.indexOf(e),1),this.ev.gone(e.cart.length,e.missing))}}draw(e,t){let n=this.s.bakery;for(let t of[this.hero,this.bia])if(t){let n=t.pos.z>-2.35&&t.pos.z<-1.4&&t.pos.x<3.75;t.person.base+=((n?.2:0)-t.person.base)*Math.min(1,e*12)}for(let t of this.cases){let r=n.menu.includes(t.id),i=Math.max(0,this.shown(t.id)),a=n.hot[t.id];if(t.name.visible=r,a&&i&&(t.puff-=e)<=0&&(t.puff=.5,this.puff(Z(t.items.position.x+(Math.random()-.5)*.6,-.95,1.2),Z(0,.05,.5),.5,1.6)),t.n!==i){t.n=t.items.count=i;for(let e=0;e<i;e++){let n=SE(e);t.items.setMatrixAt(e,this.m4.makeScale(yE,yE,yE).setPosition(n.x,n.y,n.z))}t.items.instanceMatrix.needsUpdate=!0}}this.racks.forEach((e,r)=>{let i=this.lifted.has(r)?null:n.dough[r],a=i?i.id+(i.baked?`*`:``):``;if(e.id!==a&&(e.id=a,e.items.clear(),i)){let t=this.raw(i.id);i.baked&&t.children.forEach(e=>{e.material=yx}),t.children.forEach(e=>{e.position.x*=1.55,e.position.z*=1.15}),e.items.add(t)}let o=i?1-i.left/11:0;e.items.children[0]?.children.forEach((e,n)=>{let r=.75+o*.85+(i.left>0?Math.sin(t*3+n)*.02:0);e.scale.set(r,r*(.7+o*.4),r)}),e.mark.visible=!!i&&i.left<=0&&(!i.baked||this.room(i.id))}),this.mouths.forEach((e,r)=>{let i=n.ovens[r];if(e.gauge.visible=!!i&&i.left>0,e.mark.visible=!!i&&i.left<=0,e.mark.position.y=2.32+Math.abs(Math.sin(t*4))*.12,i){let t=1-i.left/8;e.bar.scale.x=Math.max(.01,.56*t),e.bar.position.x=-.28+.28*t}if(e.id!==(i?.id??``)&&(e.id=i?.id??``,e.items.clear(),i)){let t=this.meal([i.id,i.id,i.id,i.id,i.id,i.id],!0);t.scale.setScalar(.76),e.items.add(t)}});let r=n.ovens.some(e=>e&&e.left>0),i=.85+Math.sin(t*9)*.08+Math.sin(t*23)*.05;this.fire.color.set(r?`#e2651f`:`#7a3520`),this.flames.forEach((e,n)=>{let i=(r?1.25:.42)*(n%2?.72:1);e.scale.set(r?1.25:.9,i*(.95+Math.sin(t*(6+n%4)+n*2)*.22),.1),e.rotation.z=Math.sin(t*3+n*1.7)*.1});let a=wr.clamp((7.4-this.hour)/2.2,0,1)+wr.clamp((this.hour-18)/2,0,1)*.4;this.lamp.intensity=9*a,this.outside.intensity=3+9*a,this.neon.opacity=.82+Math.sin(t*2.1)*.05+(Math.sin(t*31)>.985?-.25:0),this.hearth.intensity=(.6+2.6*a+(r?1.6:0))*i;let o=this.hero.idle?this.hero.tasks[0]?.key??``:``;o.startsWith(`bater`)&&(this.whisk.rotation.y+=e*14);let s=o.startsWith(`cafe`);this.ball.visible&&this.ball.scale.set(1.1+Math.sin(t*13)*.18,.72-Math.sin(t*13)*.16,1.1+Math.cos(t*13)*.12),this.leftovers.forEach((e,t)=>{e.visible=n.old>t*3}),this.swing=Math.max(0,this.swing-e),this.bell.rotation.z=Math.sin(t*14)*.5*Math.min(1,this.swing);let c=this.client&&this.moving?.wait!==void 0&&this.moving.path[0].x===nE.x&&(this.bia??this.hero).idle;if(this.cup.visible=!!c||s,this.tables.forEach((e,r)=>{e.mesh.visible=r<n.tables,e.pad.visible=r>=n.tables,e.pad.children[1].position.y=.4+Math.sin(t*2.4+r)*.04}),this.people.forEach((e,t)=>e.layers.set(this.guests.some(e=>e.seat===t&&e.visit?.stage===`pedido`)?0:31)),this.lift.step(e,this.guests.some(e=>e.pos.z<-3.7&&Math.abs(e.pos.x-5.5)<1)),!this.ipes&&wb(this.s)>=20){this.ipes=!0;let e=pS();e.position.y=-3.4,this.scene.add(e)}this.chalk(),this.smoke(e),this.hero.showTasks(t)}chalk(){let e=y6(this.s),t=e.join();t!==this.easelKey&&(this.easelKey=t,this.easel.map?.dispose(),this.easel.map=u7(384,448,t=>{t.fillStyle=`#3a4742`,t.fillRect(0,0,384,448),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffd98a`,t.font=`800 54px "Baloo 2"`,t.fillText(`Hoje tem`,192,56),t.fillStyle=`#fff6e6`,t.font=`700 44px "Baloo 2"`;let n=Math.min(80,330/e.length);e.forEach((e,r)=>t.fillText(T2(e).name,192,138+r*n,350))}),this.easel.needsUpdate=!0)}pan(e,t=0){this.panX=wr.clamp(this.panX+e,-4.9,12.2),this.panZ=wr.clamp(this.panZ+t,-1,1)}zoomBy(e){this.zoom=wr.clamp(this.zoom*e,.5/g(),1.75/g())}camera(e,t,n,r){let i=wr.clamp(this.zoom*g(),.5,1.75),a=wr.clamp(11.6/(.536*n/r),12.4,18)*i,o=.41+Math.max(0,i-1)*.1;t.set(this.panX,1.45,-1.7+this.panZ),e.set(this.panX,1.45+a*o,t.z+a*Math.sqrt(1-o*o))}hud(){let e=this.hint();this.ev.hud(e,this.s.bakery.news,this.tickets().length,!!this.hintDo)}},uD=new z(cS.x,1.02,cS.z-.52),dD=new z(cS.x+.1,1.36,cS.z-1.1),fD=class{scene;s;onChange;onDone;customer=null;items=[];scanned=[];phase=`scan`;method=`pix`;given=0;change=[];timer=0;constructor(e,t,n,r){this.scene=e,this.s=t,this.onChange=n,this.onDone=r}get due(){return p8(this.scanned)}get changeDue(){return this.given-this.due}get changeSum(){return this.change.reduce((e,t)=>e+t,0)}start(e){this.customer=e,this.scanned=[],this.change=[],this.phase=`scan`,e.person.basket.visible=!1;let t=Math.random();this.method=t<.45?`pix`:t<.7?`cartao`:`dinheiro`,this.items=e.cart.map((e,t)=>{let n=new H(i5[e],yx);return n.castShadow=!0,n.scale.setScalar(1.35),n.position.set(cS.x+(t%2?.19:-.19),.945,cS.z+.05+Math.floor(t/2)*.42),this.scene.add(n),{id:e,mesh:n,from:n.position.clone(),t:-1}}),this.onChange()}cancel(){this.items.forEach(e=>e.mesh.removeFromParent()),this.items=[],this.customer&&(this.customer.person.basket.visible=!0),this.customer=null,this.onChange()}tap(e,t,n){if(this.phase!==`scan`)return!1;let r=null,i=60;for(let a of this.items){if(a.t>=0)continue;let o=n(a.mesh.position.clone().setY(1.08)),s=Math.hypot(o.x-e,o.y-t);s<i&&(i=s,r=a)}return r&&this.scan(r),!!r}scanNext(){let e=this.items.find(e=>e.t<0);e&&this.scan(e)}scan(e){e.t=0,this.scanned.push(e.id),X.beep(),this.scanned.length===this.items.length&&(this.given=this.method===`dinheiro`?h8(this.due):0,this.phase=this.given>this.due?`pay`:`wait`,this.timer=1.5),this.onChange()}addChange(e){this.phase===`pay`&&(this.change.push(e),X.pop(this.change.length%8),this.onChange())}removeChange(e){this.change.splice(e,1),X.tap(),this.onChange()}confirmChange(){return this.changeSum===this.changeDue?(this.finish(),!0):(X.no(),!1)}finish(){let e=this.customer,t=this.due,n=m8(this.scanned)?100:0,r=g8(this.s,e.cart,n);X.cash(),v4(this.s,`caixa`),n&&v4(this.s,`gorjeta`),this.items.forEach(e=>e.mesh.removeFromParent()),this.items=[],this.customer=null,this.onDone(e,t,n,r),this.onChange()}update(e){for(let t of this.items){if(t.t<0||t.t>=1)continue;t.t=Math.min(1,t.t+e*2.6);let n=t.mesh;if(t.t<.4){let e=t.t/.4;n.position.lerpVectors(t.from,uD,e),n.position.y+=Math.sin(e*Math.PI)*.15}else{let e=(t.t-.4)/.6;n.position.lerpVectors(uD,dD,e),n.position.y+=Math.sin(e*Math.PI)*.45,n.rotation.x=e*2,n.scale.setScalar(1.35-e*.75)}t.t===1&&(n.visible=!1)}this.phase===`wait`&&this.customer&&(this.timer-=e)<=0&&this.finish()}},pD=[{versao:`0.9.5`,data:`24/12/2026`,titulo:`Música nova no rádio`,itens:[`Cinco músicas próprias que se revezam: bossa, samba e chorinho, com flauta, violão e vibrafone`,`No Natal tocam também duas canções natalinas, e a festa junina ganhou o seu baião`,`Um botão com a nota musical liga e desliga a música sem abrir o menu`,`Nas Opções dá para ver o nome da música e trocar`,`O Caramelo agora late como cachorro de verdade`,`No celular, o jogo já começa em 90% do tamanho. Quem escolheu outro continua com o seu`]},{versao:`0.9.4`,data:`24/12/2026`,titulo:`Som no iPhone`,itens:[`No iPhone e no iPad, o som sai mesmo com o aparelho no silencioso. Para calar o jogo, use as Opções`]},{versao:`0.9.3`,data:`24/12/2026`,titulo:`A loja viva`,itens:[`É Natal no prédio da vó Filó: árvore, luzinhas, música e o caramelo de gorro`,`O tempo aparece na rua: chuva com guarda-chuva, calorão com carrinho de picolé, manhã fria com cachecol`,`O quadro Hoje, ao lado da porta, conta o que está acontecendo no bairro`,`Um toque enche a prateleira toda e outro abre todas as caixas, sem segurar`,`As dicas fazem o que dizem: é só tocar nelas`,`Pix e cartão se resolvem sozinhos no caixa. Só o troco pede a sua ajuda`]},{versao:`0.9.2`,data:`24/12/2026`,titulo:`Mais espaço na tela`,itens:[`No Windows, o jogo não abre mais tão ampliado em monitores grandes. Se você tinha mudado o tamanho nas Opções, confira de novo`,`O jogo procura versões novas também enquanto está aberto`]},{versao:`0.9.1`,data:`24/12/2026`,titulo:`Do tamanho que você gosta`,itens:[`Nas Opções dá para diminuir ou aumentar os botões e textos`,`A loja também muda de tamanho, para ver mais dela de uma vez`,`Quem baixa para Windows agora recebe um instalador`,`Consertado: os pedidos do Mural apareciam cortados`]},{versao:`0.9.0`,data:`24/12/2026`,titulo:`As portas se abrem`,itens:[`O prédio da vó Filó: mercadinho no 1º andar e padaria com cafeteria no 2º, abertos no mesmo dia`,`A história da herança e os bilhetes da vó para quem está começando`,`Cardápio do dia, aposta do dia e trilha de vinte níveis`,`Menu principal, tela cheia e um lugar para mandar sua opinião`,`No Windows, o jogo passa a se atualizar sozinho`]}];function mD(e,t){let n=e.split(`.`).map(Number),r=t.split(`.`).map(Number);for(let e=0;e<3;e++)if((n[e]||0)!==(r[e]||0))return(n[e]||0)-(r[e]||0);return 0}var hD=e=>pD.filter(t=>!e||mD(t.versao,e)>0),gD=`Tem de Tudo`,_D=[`Tem de`,`Tudo`],vD=`Um prédio, um negócio por andar`,yD=e=>e>=200?`R$ ${e/100}`:e===100?`R$ 1`:`50¢`,bD={5e3:`#e8b36a`,2e3:`#f1d06b`,1e3:`#e79a8d`,500:`#b9a3d6`,200:`#9cc4e4`,100:`#e2c46c`,50:`#d5d9dc`},xD=class{s;thumbs;act;sheet=null;root=document.getElementById(`ui`);bub=document.getElementById(`bubbles`);bubbles=[];hud;sheetEl;tillEl;toasts;tab=`licencas`;mural=`missoes`;ticket=0;loaded=[];cafeKey=``;hudKey=``;ghostEl=document.createElement(`img`);ghostId=null;confirmReset=!1;constructor(e,t,n){this.s=e,this.thumbs=t,this.act=n,this.root.innerHTML=`<div class="hud"></div><section class="till" hidden></section><section class="sheet" hidden role="dialog" aria-label="Painel"></section><div class="toasts" role="status"></div>`,[this.hud,this.tillEl,this.sheetEl,this.toasts]=[...this.root.children],this.ghostEl.className=`ghost`,this.ghostEl.alt=``,this.ghostEl.hidden=!0,this.root.append(this.ghostEl),this.root.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);t&&!t.disabled&&this.click(t.dataset.a,t.dataset.v??``)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&(this.sheet&&this.sheet.t!==`day`?this.close():this.sheet||this.act.esc())}),document.addEventListener(`fullscreenchange`,()=>{this.sheet?.t===`config`&&this.render()})}click(e,t){let n=this.sheet;if(n?.t!==`day`||e===`next`){if(e===`open`)t===`equipe`?this.tab=`equipe`:t===`melhorias`&&this.tab===`equipe`&&(this.tab=`licencas`),this.open({t:t===`equipe`?`melhorias`:t});else if(e===`go`)this.close(),this.act.go(t);else if(e===`floor`)this.floorTo(t);else if(e===`board`)this.act.board(t);else if(e===`buyplace`)this.act.buyPlace();else if(e===`dough`)this.act.dough(t);else if(e===`ring`)this.act.ring();else if(e===`ticket`)this.openTicket(+t);else if(e===`put`)this.put(t);else if(e===`carry`)this.carry();else if(e===`bet`)this.act.bet(+t);else if(e===`crumbs`)this.act.crumbs();else if(e===`recipe`)this.act.recipe(t);else if(e===`upgrade`)this.act.upgrade(t);else if(e===`focus`)this.act.focus();else if(e===`close`)this.close();else if(e===`tab`)this.tab=t,this.render(),this.sheetEl.querySelector(`.body`).scrollTop=0;else if(e===`order`)this.act.order(t);else if(e===`licence`)this.act.licence(t);else if(e===`hire`)this.act.hire(t);else if(e===`decor`)this.act.decor(t);else if(e===`fixture`&&n?.t===`slot`)this.act.fixture(n.slot,t);else if(e===`assign`&&n?.t===`section`)this.act.assign(n.f,n.i,t||null);else if(e===`deliver`)this.act.deliver(t);else if(e===`claim`)this.act.claim(+t);else if(e===`arrange`)this.close(),this.act.arrange();else if(e===`arranged`)this.act.arranged();else if(e===`undo`)this.act.undo();else if(e===`tidy`)this.act.tidy();else if(e===`goal`)this.act.goal();else if(e===`mural`)this.mural=t,this.render(),this.sheetEl.querySelector(`.body`).scrollTop=0;else if(e===`dismiss`)this.act.dismiss(t);else if(e===`day`)this.act.toggleDay();else if(e===`next`)this.close(),this.act.nextDay();else if(e===`till`)this.act.goTill();else if(e===`untill`)this.act.leaveTill();else if(e===`mute`)this.act.mute(),this.render();else if(e===`tamanho`){let[e,n]=t.split(`:`);m(e,+n),X.tap(),this.render(),this.sheetEl.querySelector(`[data-v="${t}"]:not(:disabled)`)?.focus({preventScroll:!0})}else e===`outra`?(ow(),this.render()):e===`music`?(this.act.music(),this.render()):e===`reset`?this.confirmReset?this.act.reset():(this.confirmReset=!0,this.render()):e===`play`?this.act.play():e===`novo`?this.started?(X.tap(),this.open({t:`novo`})):this.act.play():e===`apagar`?this.act.reset():e===`menu`?this.act.menu():e===`skipnotes`?this.act.skipNotes():e===`novidades`?(X.tap(),this.open({t:`novidades`,lista:pD,nova:!1})):e===`tipo`?(this.rascunho.tipo=t,this.render()):e===`enviar`?this.opina():e===`atualizar`?T?.aplicar():e===`historia`?(X.tap(),this.close(),this.story(()=>{})):e===`full`?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>this.toast(`Este aparelho não deixou abrir em tela cheia`,`bad`)):e===`sair`?window.close():this.tillClick(e,t)}}tillClick=()=>{};rascunho={tipo:k[0],mensagem:``,contato:``};enviando=!1;async opina(){let e=this.rascunho;if(this.enviando)return;if(e.mensagem.trim().length<3){X.no(),this.toast(`Escreva sua mensagem primeiro`,`bad`),this.sheetEl.querySelector(`textarea`)?.focus();return}this.enviando=!0,this.render();let t=await M({...e,dados:this.dados()});this.enviando=!1,e.mensagem=``,X.level(),this.sheet?.t===`feedback`&&this.close(),this.toast(t?`Mensagem enviada. Obrigado por ajudar!`:`Sem internet agora. Guardei sua mensagem e mando depois`,`good`)}dados=()=>`v0.9.5, ${T?`Windows`:`web`}, dia ${this.s.day}, nível ${wb(this.s)}, tela ${innerWidth}x${innerHeight}`;news(e){let t=hD(e);t.length&&this.open({t:`novidades`,lista:t,nova:!0})}aviso=null;updateReady(e){this.aviso=e,this.titleEl?this.showUpdate():this.toast(e.baixar?`Saiu a versão ${e.versao}. Baixe de novo na página do jogo`:`A versão ${e.versao} já está aqui. Ela entra quando você voltar ao menu`,`good`)}showUpdate(){if(!this.aviso||!this.titleEl||this.titleEl.querySelector(`.nova`))return;let e=document.createElement(this.aviso.baixar?`p`:`button`);e.className=`nova`,this.aviso.baixar||(e.dataset.a=`atualizar`),e.innerHTML=`${this.img(`i_estrela`)}<span><b>Versão ${this.aviso.versao}</b>${this.aviso.baixar?`Baixe de novo na página do jogo. Sua loja continua salva`:`Já baixou. Toque para atualizar agora`}</span>`,this.titleEl.querySelector(`.opts`).prepend(e)}story(e){let t=document.createElement(`section`),n=0;t.className=`story`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-label`,`A história`);let r=()=>{let e=n===x.length-1;t.innerHTML=`<div class="page">${x[n].art}<p>${x[n].text}</p><div class="dots" aria-hidden="true">${x.map((e,t)=>`<i class="${t===n?`on`:``}"></i>`).join(``)}</div><div class="row2">${e?``:`<button class="btn" data-s="fim">Pular</button>`}<button class="btn go" data-s="mais">${e?`Pegar a chave`:`Continuar`}</button></div></div>`,t.querySelector(`[data-s=mais]`).focus({preventScroll:!0})};t.addEventListener(`click`,i=>{let a=i.target.closest(`[data-s]`)?.dataset.s;a&&(a===`fim`||++n>=x.length?(t.classList.add(`out`),setTimeout(()=>t.remove(),300),e()):(X.tap(),r()))}),r(),this.root.append(t)}noteEl=null;noteKey=``;coach(e,t=!1){let n=e?e.text+t:``;if(n!==this.noteKey&&(this.noteKey=n,this.noteEl?.remove(),this.noteEl=null,e)){let n=document.createElement(`div`);n.className=`bilhete`+(t?` in-till`:``),n.setAttribute(`role`,`status`),n.innerHTML=`${this.img(`v_filo`)}<div><b>Bilhete da vó Filó</b><span>${e.text}</span></div><button data-a="skipnotes">Pular dicas</button>`,this.root.append(n),this.noteEl=n}this.noteEl?.classList.toggle(`cafe`,!!this.hud.querySelector(`[data-a=ring]`));let r=e?.mark,i=r&&this.hud.querySelector([`day`,`till`,`ring`].includes(r)?`[data-a=${r}]`:`[data-v=${r}]`);this.hud.querySelectorAll(`.pulse`).forEach(e=>{e!==i&&e.classList.remove(`pulse`)}),i&&!i.classList.contains(`pulse`)&&i.classList.add(`pulse`)}started=!1;titleEl=null;title(e,t=!1){this.root.classList.toggle(`titled`,e),this.bub.hidden=e;let n=this.titleEl;if(this.titleEl=null,n&&(n.classList.add(`out`),setTimeout(()=>n.remove(),350)),!e)return;let i=this.s,a=navigator.userAgent.includes(`Electron`),o=document.createElement(`main`);this.started=t,o.className=`title`,o.innerHTML=`<div class="logo"><i></i><h1 aria-label="${gD}">${_D.map(e=>`<span>${e}</span>`).join(``)}</h1><p>${vD}</p></div>
      <div class="opts"><button class="btn go big" data-a="play">${this.started?`Continuar<small>Dia ${i.day}, nível ${wb(i)}, ${T8(i.money)}</small>`:`Jogar`}</button>
      <div>${this.started?`<button class="btn" data-a="novo">Novo jogo</button>`:``}<button class="btn" data-a="open" data-v="config">Opções</button><button class="btn" data-a="open" data-v="feedback">Opinião</button><button class="btn" data-a="novidades">Novidades</button><button class="btn" data-a="open" data-v="creditos">Créditos</button>${a?`<button class="btn" data-a="sair">Sair</button>`:``}</div>
      ${r?``:`<p class="warn">Este navegador não deixa o jogo salvar aqui. Para guardar a loja, baixe a versão para Windows ou libere os cookies desta página.</p>`}</div><small class="ver">v0.9.5</small>`;let s=o.querySelectorAll(`.opts > div .btn`).length;o.style.setProperty(`--por`,s===4?`40%`:`30%`),this.root.append(o),this.titleEl=o,this.showUpdate()}open(e){this.sheet=e,this.confirmReset=!1,this.render();let t=this.sheetEl.querySelector(`.body`);t.scrollTop=0;let n=e.t===`trilha`&&t.querySelector(`.lvl.next`);n&&(t.scrollTop=n.offsetTop-t.offsetTop-90)}close(){this.sheet=null,this.render()}toast(e,t=``){let n=document.createElement(`div`);for(n.className=`toast `+t,n.textContent=e,this.toasts.append(n);this.toasts.children.length>3;)this.toasts.firstElementChild.remove();setTimeout(()=>n.remove(),2600)}levelUp(e){let t=g6(e),n=document.createElement(`button`);n.className=`levelup`,n.dataset.a=`open`,n.dataset.v=`trilha`,n.innerHTML=`${t[0]?this.pic(t[0]):this.img(`i_estrela`)}<div><b>Nível ${e}!</b><span>${t[0]?`${t[0].name}${t.length>1?` e mais ${t.length-1}`:``}. ${t.length>1?`Toque para ver`:t[0].text}`:`O bairro inteiro está orgulhoso`}</span></div>`,this.toasts.querySelector(`.levelup`)?.remove(),this.toasts.append(n),setTimeout(()=>n.remove(),5500)}pic=e=>e.icon?this.img(e.icon):`<i class="sw" style="background:${e.color}"></i>`;floors={};floorTo(e){e===this.s.place?this.close():e===`mercado`||e===`padaria`&&this.s.bakery.owned?(this.close(),this.act.go(e)):(X.tap(),this.open({t:`predio`,id:e}))}floorKey=()=>`${this.s.place}|${this.s.bakery.owned}|${this.floors.mercado}|${this.floors.padaria}`;floorNav(){let e=E2.findIndex(e=>e.id===this.s.place),t=E2[e],n=t=>{let n=E2[e+(t?-1:1)],r=n.id===`mercado`||n.id===`padaria`&&this.s.bakery.owned,i=r?this.floors[n.id]:n.id===`padaria`&&this.s.money>=c3.cost&&wb(this.s)>=c3.level?-1:0;return`<button class="go ${t?``:`down`} ${r?``:`shut`}" data-a="floor" data-v="${n.id}" aria-label="${t?`Subir`:`Descer`}: ${n.name}${i>0?`, ${i} esperando você`:``}"><svg viewBox="0 0 24 24"><path d="${t?`M12 20V5M5 12l7-7 7 7`:`M12 4v15M5 12l7 7 7-7`}"/></svg>${i?`<em>${i>0?i:`!`}</em>`:``}</button>`};return`<div class="floors">${n(!0)}<button class="now" data-a="open" data-v="andares" aria-label="Ver o prédio. Você está no andar ${t.floor}, ${t.name}"><b>${t.floor}</b><span>${t.id===`padaria`?`Padaria`:t.name}</span></button>${n(!1)}</div>`}bubble(e,t,n=``,r=1.85){this.bubbles.filter(t=>t.who===e).forEach(e=>{e.ttl=0});let i=document.createElement(`div`);i.className=`bubble `+n,i.textContent=t,n===`good`&&i.insertAdjacentHTML(`beforeend`,`<span class="stars">${`<img src="${this.thumbs.i_estrela}" alt="">`.repeat(5)}</span>`),this.bub.append(i),this.bubbles.push({el:i,who:e,ttl:2.8,h:r})}clearBubbles(){this.bubbles.forEach(e=>e.el.remove()),this.bubbles=[]}lift(e,t){let n=E2.find(t=>t.id===e),r=document.createElement(`div`);r.className=`fade lift`,r.innerHTML=`<b>${n.floor}<span>${n.name}</span></b>`,this.root.append(r),setTimeout(()=>{t(),r.classList.add(`out`),setTimeout(()=>r.remove(),320)},420)}updateBubbles(e,t){let n=h();this.bubbles=this.bubbles.filter(r=>{if((r.ttl-=e)<=0)return r.el.remove(),!1;let i=t(r.who.pos.clone().setY(r.h));return r.el.style.transform=`translate(${(i.x/n).toFixed(1)}px, ${(i.y/n).toFixed(1)}px) translate(-50%, -100%)`,!0})}ghost(e,t=0,n=0){e!==this.ghostId&&(this.ghostId=e,this.ghostEl.hidden=!e,e&&(this.ghostEl.src=this.thumbs[e])),e&&(this.ghostEl.style.transform=`translate(${(t/h()).toFixed(1)}px, ${(n/h()).toFixed(1)}px) translate(-50%, -68%)`)}arrangeHud(e,t){let n=`arrumar|${e}|${t}`;n!==this.hudKey&&(this.hudKey=n,this.hud.innerHTML=`<div class="arr-tip">${e}</div>
      <div class="arr-bar"><button class="btn" data-a="undo" ${t?``:`disabled`}>Desfazer</button><button class="btn" data-a="tidy">Juntar iguais</button><button class="btn go" data-a="arranged">Pronto</button></div>`)}medida=(e,t)=>`<div class="row"><div><b>${t}</b><span>Tamanho na tela</span></div><div class="passo"><button class="buy alt" data-a="tamanho" data-v="${e}:-10" aria-label="Diminuir ${t.toLowerCase()}" ${p(e,-10)?``:`disabled`}>−</button><b aria-live="polite">${f(e)}%</b><button class="buy alt" data-a="tamanho" data-v="${e}:10" aria-label="Aumentar ${t.toLowerCase()}" ${p(e,10)?``:`disabled`}>+</button></div></div>`;betCard=(e,t=!1)=>`<button class="goal bet ${e.state} ${t?`mini`:``}" data-a="open" data-v="festa"><img src="${this.thumbs.i_aposta}" alt=""><span><small>${{valendo:`Aposta do dia`,ganha:`Aposta ganha!`,perdida:`Não deu hoje`}[e.state]}${e.where?` · ${e.where}`:``}</small><b>${e.title}</b><i><u style="width:${Math.round(e.pct*100)}%"></u></i><small>${e.text}</small></span></button>`;openTicket(e){this.ticket!==e&&(this.ticket=e,this.loaded=[]),this.open({t:`cafe`})}current=()=>{let e=this.act.tickets();return e.find(e=>e.id===this.ticket)??e[0]};cafeState=()=>this.act.tickets().map(e=>`${e.id}:${e.order.map(e=>Math.min(3,this.act.stock(e)))}`).join(`|`);put(e){let t=this.current();if(!t)return this.render();E6(t.order,this.loaded).includes(e)?(this.loaded.push(e),X.pop(this.loaded.length+2),E6(t.order,this.loaded).length?this.render():this.carry()):(X.no(),this.toast(`${T2(e).name} não está neste pedido`))}carry(){let e=this.current();e&&this.act.serveOrder(e.id,this.loaded)?(this.loaded=[],this.close()):this.render()}shop(e){this.tab=e,this.open({t:`melhorias`})}updateHud(e,t,n,r,i,a,o){this.noteEl&&(r=``);let s=this.s,c=wb(s),l=Math.round((s.xp-Cb(c))/(Cb(c+1)-Cb(c))*100),u=b8(s).length+s.missions.filter(y4).length,d=p4(s),f=n3(s.day),p=[s.money,s.xp,s.day,e,t,e?x4(n):``,r,i,a.toFixed(1),s.boxes.length,s.orders.length,u,d?.text,d?.have,d?.ready,d?.tight,o?.text,o?.state,s.bet?.id,s.music,this.floorKey()].join(`|`);if(p===this.hudKey)return;this.hudKey=p;let m=e=>`<img src="${this.thumbs[e]}" alt="">`,h=(e,t,n,r,i,a=0)=>`<button class="big-btn ${e}" data-a="${t}" data-v="${n}">${m(r)}<b>${i}</b>${a?`<em>${a}</em>`:``}</button>`;this.hud.innerHTML=`
      <div class="top">
        <button class="round" data-a="open" data-v="config" aria-label="Opções"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
        <button class="card level" data-a="open" data-v="trilha" aria-label="Nível ${c}. Ver a trilha de níveis"><span class="lv" aria-label="Nível ${c}">${m(`i_estrela`)}<b>${c}</b></span><i><u style="width:${l}%"></u></i><span class="rate">${m(`i_estrela`)}${a.toFixed(1).replace(`.`,`,`)}</span></button>
        <div class="center"><div class="card day"><b>Dia ${s.day}</b><span>${e?x4(n):`fechada`}</span></div>
        ${i?``:`<button class="btn ${e?`main`:`go`}" data-a="day">${e?`Fechar`:`Abrir a loja`}</button>`}</div>
        <div class="card money">${m(`i_moeda`)}${T8(s.money)}</div>
      </div>
      ${i?`<div class="side">${SD(s.music)}</div>`:`<div class="side">
        <button class="round" data-a="open" data-v="mural" aria-label="Mural: missões e pedidos${u?`, ${u} prontos`:``}">${m(`i_pedidos`)}${u?`<em>${u}</em>`:``}</button>
        <button class="round ${f?`today`:``}" data-a="open" data-v="festa" aria-label="Hoje no bairro: previsão e aposta">${m(`i_previsao`)}</button>
        <button class="round" data-a="arrange" aria-label="Arrumar a loja">${m(`i_arrumar`)}</button>
        ${SD(s.music)}
        </div>${this.floorNav()}`}
      ${i?o?this.betCard(o,!0):``:o?this.betCard(o):d?`<button class="goal ${d.ready?`ready`:``}" data-a="goal">${m(d.icon)}<span><small>${d.ready?`Já dá para fazer!`:d.tight?`Quase! Guarde p/ estoque`:`Próxima meta`}</small><b>${d.text}</b><i><u style="width:${Math.round(d.have/d.need*100)}%"></u></i><small>${d.unit===`money`?`${T8(d.have)} de ${T8(d.need)}`:`${d.have} de ${d.need} pontos`}</small></span></button>`:``}
      ${r?`<button class="hint${i?` in-till`:``}" data-a="focus">${r}</button>`:``}
      ${i?``:`<nav><div class="tray">${h(`red`,`till`,``,`i_caixa`,`Caixa`,t)}${h(`yellow`,`open`,`atacado`,`i_atacado`,`Atacado`)}</div>
      <div class="tray">${h(`blue`,`open`,`equipe`,`i_equipe`,`Equipe`)}${h(`green`,`open`,`melhorias`,`i_melhorias`,`Melhorias`)}</div></nav>`}`}bakeryOpen=!1;placeHud(e){this.noteEl&&(e.hint=``);let t=this.s,n=wb(t),r=Math.round((t.xp-Cb(n))/(Cb(n+1)-Cb(n))*100);this.bakeryOpen=e.open,this.sheet?.t===`cafe`&&this.cafeKey!==this.cafeState()&&this.render();let i=b8(t).length+t.missions.filter(y4).length,a=f4(t),o=n3(t.day),s=[t.money,t.xp,t.day,e.open,(e.open,x4(e.hour)),e.hint,e.ready,e.cafes,i,a?.text,a?.have,a?.ready,e.bet?.text,e.bet?.state,t.bet?.id,t.music,this.floorKey()].join(`|`);if(s===this.hudKey)return;this.hudKey=s;let c=e=>`<img src="${this.thumbs[e]}" alt="">`;this.hud.innerHTML=`
      <div class="top">
        <button class="round" data-a="open" data-v="config" aria-label="Opções"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
        <button class="card level" data-a="open" data-v="trilha" aria-label="Nível ${n}. Ver a trilha de níveis"><span class="lv" aria-label="Nível ${n}">${c(`i_estrela`)}<b>${n}</b></span><i><u style="width:${r}%"></u></i></button>
        <div class="center"><div class="card day"><b>Dia ${t.day}</b><span>${x4(e.hour)}</span></div>
        <button class="btn ${e.open?`main`:`go`}" data-a="day">${e.open?`Fechar`:`Abrir a loja`}</button></div>
        <div class="card money">${c(`i_moeda`)}${T8(t.money)}</div>
      </div>
      <div class="side">
        <button class="round" data-a="open" data-v="mural" aria-label="Mural: missões e pedidos${i?`, ${i} prontos`:``}">${c(`i_pedidos`)}${i?`<em>${i}</em>`:``}</button>
        <button class="round ${o?`today`:``}" data-a="open" data-v="festa" aria-label="Hoje no bairro: previsão e aposta">${c(`i_previsao`)}</button>
        ${SD(t.music)}
        </div>${this.floorNav()}
      ${e.bet?this.betCard(e.bet):a?`<button class="goal ${a.ready?`ready`:``}" data-a="goal">${c(a.icon)}<span><small>${a.ready?`Já dá para fazer!`:a.tight?`Quase! Guarde um pouco`:`Próxima meta`}</small><b>${a.text}</b><i><u style="width:${Math.round(a.have/a.need*100)}%"></u></i><small>${a.unit===`money`?`${T8(a.have)} de ${T8(a.need)}`:`${a.have} de ${a.need} pontos`}</small></span></button>`:``}
      ${e.hint?e.tap?`<button class="hint cafe" data-a="focus">${e.hint}</button>`:`<div class="hint cafe">${e.hint}</div>`:``}
      <nav><div class="tray"><button class="big-btn red" data-a="open" data-v="massa">${c(`i_massa`)}<b>Massa</b></button><button class="big-btn blue" data-a="open" data-v="cafe" aria-label="Comandas das mesas${e.cafes?`, ${e.cafes} esperando`:``}">${c(`d_capu`)}<b>Mesas</b>${e.cafes?`<em>${e.cafes}</em>`:``}</button><button class="big-btn yellow ${e.ready&&e.open?u3(e.hour)?`call peak`:`call`:``}" data-a="ring" aria-label="Tocar o sino${e.ready?`, ${e.ready} quentinhos`:``}">${c(`i_sino`)}<b>Sino</b>${e.ready&&e.open?`<em>${e.ready}</em>`:``}</button></div>
      <div class="tray"><button class="big-btn green" data-a="open" data-v="padaria">${c(`i_melhorias`)}<b>Melhorias</b></button></div></nav>`}festaChips=e=>`<div class="chips">${[...e].sort((e,t)=>+this.s.licences.includes(t)-this.s.licences.includes(e)).map(e=>`<span class="${this.s.licences.includes(e)?``:`off`}">${this.img(e)}${S2(e).name}${this.s.licences.includes(e)?``:` (falta liberar)`}</span>`).join(``)}</div>`;img=e=>`<img src="${this.thumbs[e]}" alt="" width="56" height="56">`;price=(e,t,n,r=``)=>`<button class="buy" data-a="${t}" data-v="${n}" ${this.s.money<e?`disabled`:``}>${r}${T8(e)}</button>`;render(){let e=this.sheet,t=this.s,n=this.sheetEl;if(n.hidden=!e,!e)return;let r=n.querySelector(`.body`)?.scrollTop??0,i=``,a=``,o=``;if(e.t===`atacado`){i=`Atacado`;let e=x2.filter(e=>t.licences.includes(e.id)),n=e=>t.fixtures.reduce((t,n)=>t+n.sections.reduce((t,n)=>t+(n.product===e?n.qty:0),0),0);a=`<p class="note">Cada caixa traz 10 unidades e chega na hora, no estrado da loja.</p>`+e.map(e=>{let r=t.boxes.filter(t=>t===e.id).length*10;return`<div class="row">${this.img(e.id)}<div><b>${e.name}</b><span>${n(e.id)} à mostra, ${(t.stock[e.id]??0)+r} no estoque</span><span>vende a ${T8(e.price)} cada</span></div>${this.price(e.cost*10,`order`,e.id)}</div>`}).join(``)}else if(e.t===`mural`){i=`Mural`;let e=t.missions.filter(y4).length,n=b8(t).length;a=`<div class="tabs"><button data-a="mural" data-v="missoes" aria-pressed="${this.mural===`missoes`}">Missões${e?` (${e})`:``}</button><button data-a="mural" data-v="pedidos" aria-pressed="${this.mural===`pedidos`}">Pedidos${n?` (${n})`:``}</button></div>`,this.mural===`missoes`?a+=(t.missions.map((e,t)=>`<div class="row mission">${this.img(g4(e))}<div><b>${h4(e)}</b><i class="bar"><u style="width:${e.done/e.goal*100}%"></u></i><span>${e.done} de ${e.goal}</span></div><button class="buy" data-a="claim" data-v="${t}" ${y4(e)?``:`disabled`}>${T8(e.reward)}</button></div>`).join(``)||`<p class="note">Tudo feito por hoje!</p>`)+`<p class="note">Sem prazo. Cada missão concluída dá lugar a outra no dia seguinte.</p>`:a+=`<p class="note">Sem pressa: o pedido espera até você ter tudo. Sai do estoque e, se faltar, das prateleiras.</p>`+(t.orders.map(e=>{let n=E4(e),r=C4[n.who],i=(t.hearts[n.who]??0)%3;return`<article class="order"><div class="row">${this.img(`v_`+n.who)}<div><b>${r.name}</b><span>${n.text}</span><span class="hearts" aria-label="${i} de 3 para um presente">${[0,1,2].map(e=>`<i class="${e<i?`on`:``}">♥</i>`).join(``)}</span></div></div>
          <div class="chips">${Object.entries(n.items).map(([e,n])=>{let r=Math.min(n,v8(t,e));return`<span class="${r>=n?`ok`:``}">${this.img(e)}${S2(e).name} ${r}/${n}</span>`}).join(``)}</div>
          <div class="foot"><button class="link" data-a="dismiss" data-v="${e}">Dispensar</button><button class="buy" data-a="deliver" data-v="${e}" ${y8(t,n)?``:`disabled`}>Entregar por ${T8(x8(n))}</button></div></article>`}).join(``)||`<p class="note">O mural está vazio. Amanhã chegam pedidos novos.</p>`)+`<p class="note">A cada 3 corações, o vizinho manda uma caixa de presente.</p>`}else if(e.t===`festa`){let e=a3(t.day),{festa:n,days:r}=r3(t.day),o=this.act.busy();i=`Hoje no bairro`,a=`<div class="fore"><img src="${this.thumbs[r?`i_previsao`:`i_festa`]}" alt=""><div><b>${e.name}</b><p>${e.clue}</p><small>Movimento ${e.move<0?`fraco`:e.move>1?`forte`:`normal`}</small></div></div>`;let s=t.orders[0]&&E4(t.orders[0]),c=eS();if(c&&(a+=`<p class="note"><b>${c}</b></p>`),s&&(a+=`<div class="row">${this.img(`v_`+s.who)}<div><b>${C4[s.who].name}${t.orders.length>1?` e mais ${t.orders.length-1}`:``}</b><span>${s.text}</span></div><button class="buy alt" data-a="open" data-v="mural">Ver pedido</button></div>`),r||(a+=this.festaChips(n.wants)+`<p class="note">No mercadinho, cada item desses rende ${T8(50)} a mais.</p>`),t.bakery.owned){let e=y6(t),n=m6(wb(t)),r=n=>`<div class="foods menu">${w2.filter(e=>e.kind===n&&t.bakery.menu.includes(e.id)).map(r=>`<button data-a="board" data-v="${r.id}" aria-pressed="${e.includes(r.id)}" ${o?`disabled`:``}>${this.img(r.id)}<span>${r.name}</span>${n===`forno`?`<small>${f3(t,r.id)} no balcão</small>`:``}</button>`).join(``)}</div>`,i=t=>`<span class="count">${e.filter(e=>T2(e).kind===t).length} de ${n[t]}</span>`;a+=o?`<h3>Cardápio do dia</h3><div class="chips">${e.map(e=>`<span>${this.img(e)}${T2(e).name}</span>`).join(``)}</div>`:`<h3>Cardápio do dia</h3><p class="note">É o que as mesas vão pedir. Acertar o gosto do dia traz mais gente e gorjeta.</p><p class="kind">${i(`copo`)}Bebida</p>${r(`copo`)}<p class="kind">${i(`forno`)}Quitutes</p>${r(`forno`)}`}a+=`<h3>Aposta do dia</h3><p class="note">${o?t.bet?`Valendo até o fim do dia.`:`A porta já abriu. Amanhã tem outra.`:`Escolha uma, se quiser. Se não der certo, você não perde nada.`}</p>`+gb(t).map((e,n)=>{let r=t.bet?.id===e.id&&t.bet.place===e.place,i=vb(t,e);return`<div class="row betrow ${r?`on`:``} ${o&&!r?`off`:``}"><div><small class="lv${n}">${lb[n]}${t.bakery.owned?` · ${e.place===`padaria`?`padaria`:`mercadinho`}`:``}</small><b>${mb(r?t.bet:e)}</b><span>Prêmio de ${T8(e.reward)}</span></div>${r?o?`<span class="lock ok">Valendo</span>`:`<button class="buy ok" data-a="bet" data-v="${n}" aria-pressed="true">Escolhida</button>`:o?``:i?`<button class="buy" data-a="bet" data-v="${n}">Apostar</button>`:`<span class="lock">Já gastou mais</span>`}</div>`}).join(``),r&&(a+=`<h3>${r===1?`Amanhã`:`Em ${r} dias`}: ${n.name}</h3><p class="note">${n.text}</p>${this.festaChips(n.wants)}`)}else if(e.t===`melhorias`){i=`Melhorias`;let e={licencas:`Produtos`,moveis:`Móveis`,equipe:`Equipe`,decor:`Decoração`},n=wb(t);if(a=`<div class="tabs">${Object.entries(e).map(([e,t])=>`<button data-a="tab" data-v="${e}" aria-pressed="${e===this.tab}">${t}</button>`).join(``)}</div>`,this.tab===`licencas`){let e=x2.filter(e=>!t.licences.includes(e.id));a+=e.length?e.map(e=>`<div class="row ${n<e.level?`off`:``}">${this.img(e.id)}<div><b>${e.name}</b><span>vai na ${e4[e.kind].name.toLowerCase()}, vende a ${T8(e.price)}</span></div>${n<e.level?`<span class="lock">Nível ${e.level}</span>`:this.price(e.licence,`licence`,e.id)}</div>`).join(``):`<p class="note">Você já vende de tudo por aqui.</p>`}else this.tab===`moveis`?a+=`<button class="btn go wide" data-a="arrange">Arrumar a loja</button><p class="note">${t.fixtures.length<i4.length?`Toque em um <b>+</b> no chão da loja para montar o móvel ali.`:`A loja está completa.`}</p>`+Object.keys(e4).map(e=>`<div class="row"><div><b>${e4[e].name}</b><span>${e4[e].desc}</span><span>${e===`banca`?`fica na frente, no meio da loja`:`fica na parede do fundo`}</span></div><span class="lock">${T8(i8(t,e))}</span></div>`).join(``):this.tab===`equipe`?a+=Object.keys(a4).map(e=>{let r=a4[e];return`<div class="row ${n<r.level?`off`:``}"><div><b>${r.name}</b><span>${r.desc}</span></div>${t.staff.includes(e)?`<span class="lock ok">Na equipe</span>`:n<r.level?`<span class="lock">Nível ${r.level}</span>`:this.price(r.cost,`hire`,e)}</div>`}).join(``):a+=o4.map(e=>{let r=t.owned.includes(e.id),i=e.group===`flags`||e.group===`lights`,a=e.group===`flags`||e.group===`lights`?t[e.group]:t[e.group]===e.id;return`<div class="row ${n<(e.level??1)?`off`:``}"><i class="sw" style="background:${e.color}"></i><div><b>${e.name}</b></div>${r?`<button class="buy alt" data-a="decor" data-v="${e.id}" ${a&&!i?`disabled`:``}>${a?i?`Tirar`:`Em uso`:`Usar`}</button>`:n<(e.level??1)?`<span class="lock">Nível ${e.level}</span>`:this.price(e.cost,`decor`,e.id)}</div>`}).join(``)}else if(e.t===`section`){let n=t.fixtures[e.f],r=n.sections[e.i];if(i=r.product?S2(r.product).name:`O que vai aqui?`,r.product){let e=t.stock[r.product]??0;a=`<div class="row">${this.img(r.product)}<div><b>${r.qty} de 10 no lugar</b><span>${e} no estoque</span></div>${e||t.boxes.includes(r.product)?``:this.price(S2(r.product).cost*10,`order`,r.product,`Pedir caixa `)}</div><p class="note">Trocar por:</p>`}a+=`<div class="grid">${x2.filter(e=>e.kind===n.kind&&t.licences.includes(e.id)&&e.id!==r.product).map(e=>`<button data-a="assign" data-v="${e.id}">${this.img(e.id)}<b>${e.name}</b><span>${t.stock[e.id]??0} no estoque</span></button>`).join(``)||`<p class="note">Nenhum produto liberado para ${e4[n.kind].name.toLowerCase()}. Veja em Melhorias.</p>`}</div>`,r.product&&(a+=`<button class="link" data-a="assign" data-v="">Esvaziar este espaço</button>`)}else if(e.t===`slot`)i=`Montar móvel`,a=Object.keys(e4).filter(t=>i4[e.slot].wall!==(t===`banca`)).map(e=>`<div class="row"><div><b>${e4[e].name}</b><span>${e4[e].desc}</span></div>${this.price(i8(t,e),`fixture`,e)}</div>`).join(``);else if(e.t===`massa`){i=`Que massa vamos fazer?`;let e=t.bakery,n=!e.dough.includes(null),r=e=>[...new Set(e)].map(t=>`${e.filter(e=>e===t).length}x ${T2(t).name.toLowerCase()}`).join(` e `);a=(this.bakeryOpen?``:`<p class="note"><b>Fregueses de hoje:</b> ${o6(t).map(e=>`${C4[e.who].name} (${r(e.wants)})`).join(`; `)}.</p>`)+(n?`<p class="note">A estante está cheia. Leve uma massa crescida ao forno.</p>`:``)+w2.filter(t=>t.kind===`forno`&&e.menu.includes(t.id)).map(n=>{let r=this.act.doughBlock(n.id),i=[e.dough.some(e=>e?.id===n.id&&!e.baked)&&`crescendo`,e.dough.some(e=>e?.id===n.id&&e.baked)&&`guardado na estante`,e.ovens.some(e=>e?.id===n.id)&&`no forno`].filter(Boolean).join(` e `);return`<div class="row">${this.img(n.id)}<div><b>${n.name}</b><span>${f3(t,n.id)} de 12 no balcão${i?`, mais ${i}`:``}</span><span>${n.old?`usa ${n.old} pães de ontem`:`rende 6`}, vende a ${T8(n.price)}</span></div>${r===`ontem`?`<span class="lock">Falta pão</span>`:`<button class="buy" data-a="dough" data-v="${n.id}" ${r?`disabled`:``}>Fazer ${T8(n.cost)}</button>`}</div>`}).join(``)+(e.old?`<div class="row"><div><b>${e.old} ${e.old>1?`pães`:`pão`} de ontem</b><span>Pode ralar e vender como farinha de rosca</span></div><button class="buy alt" data-a="crumbs">+ ${T8(e.old*60)}</button></div>`:``)}else if(e.t===`cafe`){let e=this.act.tickets(),n=this.current();if(this.cafeKey=this.cafeState(),i=n?`Pedido da mesa ${n.table}`:`Pedidos das mesas`,!n)a=`<p class="note center">Nenhuma mesa esperando agora.</p>`;else{this.ticket!==n.id&&(this.ticket=n.id,this.loaded=[]),e.length>1&&(a=`<div class="tabs">${e.map(e=>`<button data-a="ticket" data-v="${e.id}" aria-pressed="${e===n}">Mesa ${e.table}</button>`).join(``)}</div>`);let r=[...this.loaded],i=E6(n.order,this.loaded),s=e=>T2(e).kind===`copo`,c=i.filter(e=>!s(e)&&this.act.stock(e)<=0);a+=`<div class="bandeja">${n.order.map(e=>{let t=r.indexOf(e),n=t>=0;return n&&r.splice(t,1),`<div class="${n?`ok`:``}">${this.img(e)}<b>${T2(e).name}</b></div>`}).join(``)}</div><p class="pick">Toque para pôr na bandeja</p><div class="foods">${T6(t,n.order,n.id).map(e=>`<button data-a="put" data-v="${e}" ${!s(e)&&this.act.stock(e)<=0?`disabled`:``}>${this.img(e)}<span>${T2(e).name}</span></button>`).join(``)}</div>`,c.length&&(a+=`<p class="note">${[...new Set(c)].map(e=>T2(e).name).join(` e `)} acabou no balcão. A mesa espera sem pressa a próxima fornada.</p>`),this.loaded.length&&i.length===c.length&&(o=`<button class="btn go wide" data-a="carry">${i.length?`Levar assim mesmo`:`Levar para a mesa`}</button>`)}}else if(e.t===`padaria`){i=`Melhorias`;let e=wb(t),n=(t,n,r,i)=>e<t?`<span class="lock">Nível ${t}</span>`:this.price(n,r,i);a=w2.filter(e=>!t.bakery.menu.includes(e.id)).map(t=>`<div class="row ${e<t.level?`off`:``}">${this.img(t.id)}<div><b>${t.name}</b><span>${t.kind===`forno`?t.old?`aproveita ${t.old} pães de ontem`:`sai do forno`:`servido no copo`}, vende a ${T8(t.price)}</span></div>${n(t.level,t.licence,`recipe`,t.id)}</div>`).join(``)+[`forno`,`mesa`,`bia`].map(r=>{let i=l6(t,r);return`<div class="row ${!i.done&&e<i.level?`off`:``}">${this.img(r===`forno`?`i_forno`:r===`bia`?`i_equipe`:`i_melhorias`)}<div><b>${i.name}</b><span>${i.desc}</span></div>${i.done?`<span class="lock ok">Pronto</span>`:n(i.level,i.cost,`upgrade`,r)}</div>`}).join(``)}else if(e.t===`predio`){let n=E2.find(t=>t.id===e.id),r=wb(t);i=n.name,a=n.id===`padaria`?`<p class="note">${n.text}</p><div class="chips">${[`b_pao`,`b_queijo`,`d_cafe`,`d_espresso`].map(e=>`<span>${this.img(e)}${T2(e).name}</span>`).join(``)}</div>
        <p class="note">Os andares abrem juntos, com o mesmo dinheiro e o mesmo nível. Suba e desça quando quiser: ninguém vai embora porque você estava no outro andar.</p>
        ${r<c3.level?`<p class="note"><b>Disponível no nível ${c3.level}.</b> Você está no nível ${r}.</p>`:`<div class="row"><div><b>Ficar com o ponto</b></div>${this.price(c3.cost,`buyplace`,`padaria`)}</div>`}`:`<p class="note">${n.text}</p><p class="note"><b>Em obras.</b> Este andar ainda vai abrir no prédio.</p>`}else if(e.t===`andares`)i=`O prédio`,a=`<div class="plan"><div class="roof"></div>${E2.map(e=>{let n=e.id===`mercado`||e.id===`padaria`&&t.bakery.owned,r=e.id===t.place,i=this.floors[e.id]??0;return`<div class="${r?`here`:``} ${n||e.id===`padaria`?``:`soon`} ${e.id===`bar`?`ground`:``}"><span class="n">${e.floor}</span><p><b>${e.name}</b><span>${r?`Você está aqui`:n?i?`${i} ${i>1?`coisas esperam`:`coisa espera`} por você`:`Tudo em ordem`:e.id===`padaria`?wb(t)<c3.level?`Disponível no nível ${c3.level}`:`À venda`:`Em obras`}</span></p>${r?``:`<button class="buy ${n?``:`alt`}" data-a="floor" data-v="${e.id}">${n?`Ir`:`Ver`}</button>`}</div>`}).join(``)}</div>`;else if(e.t===`trilha`){let e=wb(t);i=`Trilha de níveis`,a=`<p class="note">${e<20?`Faltam ${Cb(e+1)-t.xp} pontos para o nível ${e+1}. `:`Você chegou ao fim da trilha. Por enquanto! `}Atender, entregar pedidos e cumprir missões dão pontos.</p>`+Array.from({length:19},(e,t)=>t+2).map(t=>`<div class="lvl ${t===e+1?`next`:t>e?`later`:``}"><b>${t}</b><div>${g6(t).map(e=>`<div class="new">${this.pic(e)}<div><b>${e.name}</b><span>${e.text}</span></div></div>`).join(``)}</div></div>`).join(``)}else if(e.t===`config`)i=`Opções`,a=`<div class="row"><div><b>Música</b>${aw()?`<span>Tocando: ${aw()}</span>`:``}</div>${aw()?`<button class="link" data-a="outra">Trocar</button>`:``}<button class="buy alt" data-a="music">${t.music?`Desligar`:`Ligar`}</button></div>
        <div class="row"><div><b>Efeitos sonoros</b></div><button class="buy alt" data-a="mute">${t.muted?`Ligar`:`Desligar`}</button></div>
        ${document.fullscreenEnabled?`<div class="row"><div><b>Tela cheia</b></div><button class="buy alt" data-a="full">${document.fullscreenElement?`Desligar`:`Ligar`}</button></div>`:``}
        ${this.medida(`ui`,`Botões e textos`)}${this.medida(`loja`,`Loja`)}
        <div class="row"><div><b>Dê sua opinião</b><span>Ideia, problema ou elogio</span></div><button class="buy alt" data-a="open" data-v="feedback">Escrever</button></div>
        <div class="row"><div><b>A história do prédio</b></div><button class="buy alt" data-a="historia">Rever</button></div>
        ${this.titleEl?``:`<div class="row"><div><b>Menu principal</b><span>A loja fica parada esperando você</span></div><button class="buy alt" data-a="menu">Voltar</button></div>`}
        ${this.titleEl?``:`<div class="row"><div><b>Começar de novo</b><span>${this.confirmReset?`Isso apaga a loja atual. Tem certeza?`:`O jogo salva sozinho`}</span></div><button class="buy ${this.confirmReset?`danger`:`alt`}" data-a="reset">${this.confirmReset?`Apagar tudo`:`Recomeçar`}</button></div>`}`;else if(e.t===`novo`)i=`Novo jogo`,a=`<p>Você já tem uma loja no dia ${t.day}, nível ${wb(t)}. Começar outra apaga essa, e não dá para voltar atrás.</p>`,o=`<button class="btn main wide" data-a="apagar">Apagar e começar outra</button><button class="btn wide" data-a="close">Ficar com a minha loja</button>`;else if(e.t===`feedback`){let e=this.rascunho;i=`Dê sua opinião`,a=`<div class="tipos" role="group" aria-label="Tipo de mensagem">${k.map(t=>`<button data-a="tipo" data-v="${t}" aria-pressed="${e.tipo===t}">${t}</button>`).join(``)}</div>
        <label class="campo">Sua mensagem<textarea data-campo="mensagem" maxlength="2000" rows="6" placeholder="${{Ideia:`O que deixaria o prédio mais gostoso?`,Problema:`O que aconteceu, e o que você estava fazendo?`,Elogio:`Do que você mais gostou?`}[e.tipo]}"></textarea></label>
        <label class="campo">Contato, se quiser resposta<input data-campo="contato" maxlength="120" autocomplete="off" placeholder="Opcional"></label>
        <p class="note">Junto vai só isto: ${this.dados()}.</p>`,o=`<button class="btn main wide" data-a="enviar" ${this.enviando?`disabled`:``}>${this.enviando?`Enviando…`:`Enviar`}</button>`}else if(e.t===`novidades`)i=e.nova?`O que há de novo`:`Novidades`,a=(e.nova?`<p class="note">O jogo foi atualizado. Sua loja continua igualzinha.</p>`:``)+e.lista.map(e=>`<section class="versao"><h3>${e.titulo}<small>v${e.versao}, ${e.data}</small></h3><ul>${e.itens.map(e=>`<li>${e}</li>`).join(``)}</ul></section>`).join(``),e.nova&&(o=`<button class="btn main wide" data-a="close">Vamos lá</button>`);else if(e.t===`creditos`)i=`Créditos`,a=`<p><b>${gD}</b><br>Os personagens, a loja, a música e os sons são todos desenhados por código, sem imagens nem gravações prontas.</p><p class="note">Feito com Three.js (licença MIT) e a fonte Baloo 2, da Ek Type (licença OFL). As marcas nas prateleiras são inventadas.</p>`;else{let n=e.stats,r=n.rated?n.stars/n.rated:0;i=`Fim do dia ${t.day}`;let s=t.today,c=(e,t,n=!1)=>t?`<dt>${e}</dt><dd>${n?`− `:``}${T8(t)}</dd>`:``,l=n.sales+n.tips+n.bonus+s.extra-s.stock;if(a=`<div class="cupom"><b class="shop">${(n.floors?.length??1)>1?`MERCADINHO E PADARIA`:n.bakery?`PADARIA E CAFÉ`:`MERCADINHO`}</b><dl>${c(`Vendas do mercadinho`,n.market??0)}${n.bakery?c(`Padaria, no balcão`,n.sales-(n.market??0)-(n.salon??0))+c(`Padaria, nas mesas`,n.salon??0):``}${c(`Gorjetas`,n.tips)}${c(`Bônus da festa`,n.bonus)}${c(n.bet?.won?`Aposta, pedidos e missões`:`Pedidos e missões`,s.extra)}${c(`Compras no atacado`,s.stock-(s.baked??0),!0)}${c(`Ingredientes da padaria`,s.baked??0,!0)}</dl>
        <div class="total"><span>${l<0?`Saldo do dia`:`Lucro do dia`}</span><b>${l<0?`− `:``}${T8(Math.abs(l))}</b></div>
        ${l<0?`<p class="note">Hoje você comprou mais do que vendeu, e tudo bem: a mercadoria continua na loja para os próximos dias.</p>`:``}${s.invest?`<p class="note">Fora da conta: ${T8(s.invest)} investidos em melhorias.</p>`:``}</div>
        <dl><dt>Clientes atendidos</dt><dd>${n.served}${n.record?` <em class="rec">Recorde!</em>`:``}</dd><dt>Avaliação</dt><dd>${n.rated?r.toFixed(1).replace(`.`,`,`)+` de 5`:`sem visitas`}</dd>${n.bakery?`<dt>Vendidos quentinhos</dt><dd>${n.hot??0}</dd><dt>Bandejas completas</dt><dd>${n.trays} de ${n.tables??0}</dd>`:``}</dl>
        ${n.missing.length?`<p class="note">Procuraram e não acharam:</p><div class="chips">${n.missing.map(e=>`<span>${this.img(e)}${(S2(e)??T2(e)).name}</span>`).join(``)}</div>`:``}
        ${n.left?`<p class="note">${n.left>1?`Sobraram ${n.left} pães`:`Sobrou 1 pão`}. Amanhã dá para fazer torrada ou farinha de rosca.</p>`:``}
        ${e.help?`<p class="note">O caixa ficou no osso, então o pessoal do atacado fiou R$ 40,00 para você se reerguer.</p>`:``}`,n.bet&&(a=`<div class="result ${n.bet.won?`won`:``}"><img src="${this.thumbs.i_aposta}" alt=""><div><b>${n.bet.won?`Aposta ganha: + ${T8(n.bet.reward)}`:`A aposta não deu desta vez`}</b><span>${n.bet.text}</span></div></div>`+a),n.wanted?.length&&(a+=`<p class="note"><b>${a3(t.day).name}:</b> o bairro procurava mais</p><div class="chips">${n.wanted.map(e=>`<span class="${n.missing.includes(e)?``:`ok`}">${this.img(e)}${bb(e)}</span>`).join(``)}</div>`),n.board?.length){let e=n.board.filter(e=>a3(t.day).bakery.includes(e)).length;a+=`<p class="note"><b>Cardápio do dia:</b> ${e?`${e} de ${n.board.length} no gosto do bairro${e?`, e ${Math.min(3,e)} ${e>1?`pessoas vieram`:`pessoa veio`} por causa ${e>1?`deles`:`dele`}`:``}`:`hoje o bairro queria outra coisa. Amanhã tem outra pista`}</p><div class="chips">${n.board.map(e=>`<span class="${a3(t.day).bakery.includes(e)?`ok`:``}">${this.img(e)}${T2(e).name}</span>`).join(``)}</div>`}n.ups?.length&&(a=n.ups.map(e=>`<div class="result won">${this.img(`i_estrela`)}<div><b>Você chegou ao nível ${e}!</b><span>${g6(e).map(e=>e.name).join(`, `)}</span></div></div>`).join(``)+a);let u=r3(t.day+1);if(u.days){let e=a3(t.day+1);a+=`<p class="note"><b>Amanhã: ${e.name.toLowerCase()}.</b> ${e.clue}</p>`}u.days||(a+=`<p class="note"><b>Amanhã: ${u.festa.name}!</b> Capriche no estoque de:</p>${this.festaChips(u.festa.wants)}`),o=`<button class="btn main wide" data-a="next">Começar o dia ${t.day+1}</button>`}n.innerHTML=`<header><h2>${i}</h2>${e.t===`day`?``:`<button class="round" data-a="close" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`}</header><div class="body">${a}</div>${o?`<footer>${o}</footer>`:``}`,n.querySelector(`.body`).scrollTop=r,n.querySelectorAll(`[data-campo]`).forEach(e=>{let t=e.dataset.campo;e.value=this.rascunho[t],e.oninput=()=>{this.rascunho[t]=e.value}})}renderTill(e,t){let n=this.tillEl,r;if(n.hidden=!e,e){if(!t.customer)r=`<p class="note center">Ninguém no caixa agora.<br>Quem chegar aparece aqui sozinho.</p>`;else{let e=new Map;t.scanned.forEach(t=>e.set(t,(e.get(t)??0)+1)),r=`<ul>${[...e].map(([e,t])=>`<li><span>${t} ${S2(e).name}</span><span>${T8(S2(e).price*t)}</span></li>`).join(``)}</ul><div class="total"><span>Total</span><b>${T8(t.due)}</b></div>`,t.phase===`scan`?r+=`<p class="note">Toque nos itens da esteira. Pesados primeiro e frágeis por último rendem gorjeta.</p>`:t.method===`pix`?r+=`<div class="pay"><b>Vai pagar no Pix</b><div class="qr">${CD}</div><p class="note center">Esperando o Pix cair…</p></div>`:t.method===`cartao`?r+=`<div class="pay"><b>Vai pagar no cartão</b><p class="note center">Passando na maquininha…</p></div>`:t.phase===`wait`?r+=`<div class="pay"><b>${T8(t.given)} em dinheiro</b><p class="note center">Certinho, nem precisa de troco!</p></div>`:r+=`<div class="pay"><div class="total"><span>Recebido em dinheiro</span><b>${T8(t.given)}</b></div>
        <div class="total due"><span>Troco</span><b>${T8(t.changeSum)} de ${T8(t.changeDue)}</b></div>
        <div class="given">${t.change.map((e,t)=>`<button style="--c:${bD[e]}" class="${e<=100?`coin`:`bill`}" data-a="unchange" data-v="${t}" aria-label="Tirar ${yD(e)}">${yD(e)}</button>`).join(``)}</div>
        <div class="cash">${[5e3,2e3,1e3,500,200,100,50].map(e=>`<button style="--c:${bD[e]}" class="${e<=100?`coin`:`bill`}" data-a="change" data-v="${e}">${yD(e)}</button>`).join(``)}</div>
        <button class="btn main wide" data-a="give" ${t.changeSum===t.changeDue?``:`disabled`}>Entregar troco</button></div>`}n.innerHTML=`<header><h2>Caixa</h2><button class="link" data-a="untill">Voltar para a loja</button></header>${r}`}}},SD=e=>`<button class="round som" data-a="music" aria-label="${e?`Desligar`:`Ligar`} a música" aria-pressed="${e}"><svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v11"/><ellipse cx="6.6" cy="18" rx="2.7" ry="2.2"/><ellipse cx="16.6" cy="15.2" rx="2.7" ry="2.2"/>${e?``:`<path class="risco" d="M3.5 3.5l17 17"/>`}</svg></button>`,CD=(()=>{let e=``,t=(e,t)=>`<path d="M${e} ${t}h7v7h-7z"/><path fill="#fff" d="M${e+1} ${t+1}h5v5h-5z"/><path d="M${e+2} ${t+2}h3v3h-3z"/>`;for(let t=0;t<21;t++)for(let n=0;n<21;n++)n<8&&t<8||n>12&&t<8||n<8&&t>12||(n*7+t*13+n*t*3)%5<2&&(e+=`<path d="M${n} ${t}h1v1h-1z"/>`);return`<svg viewBox="-1 -1 23 23" fill="#1f3a93">${e}${t(0,0)}${t(14,0)}${t(0,14)}</svg>`})(),wD=`mercadinho-save`,TD=`mercadinho-versao`;await Promise.all([500,600,700,800].map(e=>document.fonts.load(`${e} 20px "Baloo 2"`))),function(){for(let[e,t]of Object.entries(px)){let n=ox[e];W.save(),W.translate(n%ax*ix,Math.floor(n/ax)*ix),W.beginPath(),W.rect(0,0,ix,ix),W.clip(),t(),W.restore()}cx.needsUpdate=!0}();var ED=function(e){try{let t=JSON.parse(e??`null`);if(t?.v!==1)return null;t.owned.includes(`taco`)||(t.owned.push(`taco`),t.floor===`caquinho`&&(t.floor=`taco`));for(let e of t.fixtures)for(;e.sections.length<e4[e.kind].sections;)e.sections.push({product:null,qty:0});t.music??=!t.muted;let n=!t.orders,r={...Sb(),...t};t.tuto||(r.tuto={mercado:99,padaria:t.bakery?.owned?99:0}),r.orders=r.orders.filter(e=>E4(e)),r.missions=r.missions.filter(e=>e.id!==`ponto`),r.bakery={...s3(),...t.bakery},r.place===`padaria`&&r.bakery.owned||(r.place=`mercado`);for(let e of[`b_torrada`,`d_espresso`])r.bakery.menu.includes(e)||r.bakery.menu.push(e);return r.bet?.day===r.day&&mb(r.bet)||(r.bet=null),n&&(r.orders=[],_8(r)),r}catch{return null}}(i(wD)),Q=ED??Sb(),eO=!!s(`jogar`),tO=!0,nO=!!ED;tO||(Q.tuto={mercado:99,padaria:99}),rw(Q.muted),iw(Q.music),pw(o3());var rO=document.getElementById(`scene`),iO=new y2({canvas:rO,antialias:!0});iO.shadowMap.enabled=!0;var aO=new uh(30,1,.5,80),oO=new fS,sO=!1,cO=!1,lO=!1,uO=!1,dO=!1,fO=()=>({sales:0,served:0,tips:0,bonus:0,stars:0,rated:0,missing:[],unhappy:0,kinds:[],bags:0,run:0,streak:0,bells:0,trays:0,early:!1}),pO=fO(),mO=fO(),hO=[],gO=8,_O=1;function vO(){dO||!nO&&tO||a(wD,w8(Q,bO.carts))}function yO(e,t=``){e?(X.pop(4),t&&$.toast(t,`good`),oO.sync(Q),vO()):X.no(),$.render()}var $=new xD(Q,c5(),{order:e=>yO(function(e,t){return!e.licences.includes(t)||!Tb(e,S2(t).cost*10,`stock`)?!1:(e.boxes.push(t),!0)}(Q,e),`Chegou: ${S2(e).name}`),licence:e=>yO(function(e,t){let n=S2(t);return e.licences.includes(t)||wb(e)<n.level||!Tb(e,n.licence)?!1:(e.licences.push(t),!0)}(Q,e),`${S2(e).name} liberado no atacado`),hire:e=>{yO(d8(Q,e)),e===`cashier`&&aA()},decor:e=>yO(f8(Q,e)),fixture:(e,t)=>{let n=a8(Q,e,t);n&&($.sheet=null),yO(n,`Móvel montado`)},assign:(e,t,n)=>{let r=e8(Q,Q.fixtures[e],t,n);r&&n&&($.sheet=null),yO(r),r&&n&&Q.stock[n]>0&&hk(e,t)},toggleDay:()=>{$.sheet?.t!==`day`&&!pk()&&ik()},bet:e=>{sO||(function(e,t){let n=gb(e)[t];return!n||!vb(e,n)?!1:(e.bet=e.bet?.id===n.id&&e.bet.place===n.place?null:n,!0)}(Q,e)?(X.pop(4),vO()):X.no(),$.render())},busy:()=>sO,board:e=>{!sO&&Q.bakery.owned&&(b6(Q,e)?(X.pop(4),vO()):X.no(),$.render())},goTill:tk,leaveTill:nk,focus:()=>{Ck?ij?rA(ij):wk?.focusHint():ij?rA(ij):uO?uO=!1:rj?.()},mute:()=>{Q.muted=!Q.muted,rw(Q.muted),vO()},music:()=>{Q.music=!Q.music,iw(Q.music),vO()},deliver:e=>{let t=S8(Q,e);t?(X.cash(),bO.visit(t.who),oO.sync(Q),vO(),$.toast(t.gift?`${t.who.name} mandou um presente: 1 caixa de ${S2(t.gift).name}`:`Pedido entregue: + ${T8(t.reward)}`,`good`),CO(),$.render()):X.no()},claim:e=>{let t=b4(Q,e);t?(X.cash(),$.toast(`Missão cumprida: + ${T8(t)}`,`good`),CO(),vO(),$.render()):X.no()},goal:()=>{if(Ck&&Ck===wk){X.tap(),$.open({t:`padaria`});return}let e=p4(Q);if(e?.step){if(X.tap(),e.unit===`xp`)$.mural=`missoes`,$.open({t:`mural`});else if(`place`in e.step)$.open({t:`predio`,id:`padaria`});else if(`fixture`in e.step){let t=u4(Q,e.step.fixture);oj(i4[t].x),$.open({t:`slot`,slot:t})}else $.shop(`staff`in e.step?`equipe`:`licencas`)}},arrange:()=>{cO?(X.no(),$.toast(`Feche a loja para arrumar os móveis com calma`,`bad`)):(nk(),X.tap(),bO.pause(!0),xk.clear(),xA.enter())},arranged:()=>{xA.exit(),bO.pause(!1),X.level()},undo:()=>xA.undo(),tidy:()=>xA.auto(),go:e=>rA(e),buyPlace:()=>{var e;sO?(X.no(),$.toast(`Feche a loja antes de abrir um andar novo`,`bad`)):!((e=Q).bakery.owned||wb(e)<c3.level||!Tb(e,c3.cost))&&(e.bakery.owned=!0,1)?(X.level(),vO(),Tk(),rA(`padaria`,()=>$.toast(`O 2º andar é seu! Faça o pão antes de abrir a loja`,`good`))):X.no()},dough:e=>{wk?.dough(e),$.render()},doughBlock:e=>wk.blocked(e),tickets:()=>wk?.open?wk.tickets():[],serveOrder:(e,t)=>!!wk?.serveOrder(e,t),stock:e=>wk?.stock(e)??0,ring:()=>wk?.ring(),crumbs:()=>{var e=Q,t=e.bakery.old*60;let n=(e.bakery.old=0,e.money+=t,e.today.extra+=t,t);X.cash(),$.toast(`Farinha de rosca vendida: + ${T8(n)}`,`good`),vO(),$.render()},recipe:e=>yO(d6(Q,e),`Receita nova no caderno`),upgrade:e=>yO(u6(Q,e),e===`bia`?`Bia entrou para a equipe`:`Ficou uma beleza!`),dismiss:e=>{(function(e,t){e.orders=e.orders.filter(e=>e!==t),e.doneOrders.push(t)})(Q,e),X.tap(),vO(),$.render()},nextDay:()=>{(function(e){e.day++,e.bet=null,e.today={stock:0,invest:0,extra:0},_8(e),_4(e)})(Q),pO=fO(),mO=fO(),gO=8,wk?.newDay(),oO.sync(Q),vO(),wO(),ok()},reset:()=>{dO=!0,o(wD),s(`jogar`,`1`),location.reload()},play:Ek,skipNotes:()=>{Q.tuto[Ck?`padaria`:`mercado`]=99,X.tap(),vO()},menu:()=>{nA||xA.on||(nk(),$.close(),vO(),CA=null,xk.rest(),tO=!0,sw(!1),$.title(!0,!0))},esc:()=>{tO||xA.on||nA||(lO?nk():(X.tap(),$.open({t:`config`})))}}),bO=new mT(oO.scene,Q,{say:(e,t,n)=>Ck||$.bubble(e,t,n?`good`:`bad`),items:()=>oO.syncItems(Q),bell:()=>{X.bell(),oO.dog.greet()},take:()=>X.take(),gone:e=>xO(pO,e.cart.length,e.missing)});function xO(e,t,n){n.length&&e.unhappy++,e.rated++,e.stars+=t?Math.max(1,5-n.length):1;for(let t of n)e.missing.includes(t)||e.missing.push(t)}function SO(e,t,n,r){pO.sales+=t,pO.tips+=n,pO.bonus+=r,pO.served++,sk(pO,e.cart),lO&&(pO.run=n?pO.run+1:0),n&&pO.bags++,pO.streak=Math.max(pO.streak,pO.run),Ck||$.bubble({pos:cS},`+ ${T8(t+n+r)}`,`cash`,1.9),e.paid=!0,bO.leave(e),CO(),vO()}function CO(){let e=TO;if(!((TO=wb(Q))<=e)){nw(!1),X.level();for(let t=e+1;t<=TO;t++)EO.push(t),$.levelUp(t);oO.sync(Q)}}function wO(){let e=n3(Q.day);cw(e?.id===`junina`),pw(o3()),mw(oO.rua.tempo===`chuva`),bO.tempo=oO.rua.tempo,e&&$.toast(`Hoje é ${e.name.toLowerCase()}!`,`good`)}var TO=wb(Q),EO=[],ek=new fD(oO.scene,Q,()=>$.renderTill(lO,ek),SO);$.tillClick=(e,t)=>{e===`change`?ek.addChange(+t):e===`unchange`?ek.removeChange(+t):e===`give`&&ek.confirmChange()};function tk(){lO=!0,uO=!1,$.close(),X.tap(),$.renderTill(!0,ek)}function nk(){lO&&(lO=uO=!1,ek.cancel(),X.tap())}var rk=-1e9;function ik(){if(sO){bO.toSpawn=0,oO.setOpen(!1),wk?.open?wk.toggle():(X.tap(),$.toast(`Porta fechada. Falta atender quem já entrou`));return}let e=Q.fixtures.some(e=>e.sections.some(e=>e.qty>0)),t=[...e?[`mercado`]:[],...wk?.ready?[`padaria`]:[]];t.length?wk&&t.length<2&&performance.now()-rk>6e3?(rk=performance.now(),X.no(),$.toast(e?`A padaria está sem nada no balcão. Toque de novo para abrir só o mercadinho`:`O mercadinho está vazio. Toque de novo para abrir só a padaria`,`bad`)):(rk=-1e9,hO=t,sO=!0,pO=fO(),mO=fO(),_O=1,sw(!0),X.bell(),t.includes(`mercado`)&&(cO=!0,oO.setOpen(!0),_O=rb(Q),bO.open(_O)),t.includes(`padaria`)&&wk.toggle()):($.toast(wk?`Ponha algum produto ou uma fornada à mostra antes de abrir`:`Coloque algum produto à mostra antes de abrir`,`bad`),X.no())}function ak(){if(!sO)return;if(cO||wk?.open){$.sheet||$.toast(cO?`A padaria já fechou. Falta o mercadinho`:`O mercadinho já fechou. Falta a padaria`);return}sO=!1,sw(!1),nw(!1);let e=Q.bet?yb(Q,ck(Q.bet.place)):null,t=[pO,mO],n=e=>pO[e]+mO[e];lk=`valendo`;let r=Q.best>0&&pO.served>Q.best||Q.bakery.best>0&&mO.served>Q.bakery.best;Q.best=Math.max(Q.best,pO.served),Q.bakery.best=Math.max(Q.bakery.best,mO.served),e?.won&&CO();let i=C8(Q),a={...mO,sales:n(`sales`),served:n(`served`),tips:n(`tips`),bonus:n(`bonus`),stars:n(`stars`),rated:n(`rated`),unhappy:n(`unhappy`),bags:n(`bags`),bells:n(`bells`),trays:n(`trays`),streak:pO.streak,run:pO.run,early:pO.early,missing:t.flatMap(e=>e.missing),kinds:t.flatMap(e=>e.kinds),bet:e,record:r,ups:EO,floors:hO,market:pO.sales,bakery:hO.includes(`padaria`),wanted:[...hO.includes(`mercado`)?ob(Q):[],...hO.includes(`padaria`)?sb(Q):[]],board:hO.includes(`padaria`)?y6(Q):[]};EO=[],vO(),X.level(),$.open({t:`day`,stats:a,help:i})}function ok(){sO||Q.day<2||Q.briefed===String(Q.day)||(Q.briefed=String(Q.day),vO(),$.open({t:`festa`}))}function sk(e,t){for(let n of t)e.kinds.includes(n)||e.kinds.push(n)}var ck=e=>e===`mercado`?{...pO,hot:0,rest:0,spent:_b(Q)}:{...mO,hot:mO.hot??0,rest:mO.rest??s6(Q),spent:0},lk=`valendo`,uk={mercado:`Mercadinho`,padaria:`Padaria`};function dk(){if(!Q.bet)return null;let e=hb(Q.bet,ck(Q.bet.place));return e.state!==lk&&(lk=e.state,e.state===`ganha`?(X.level(),$.toast(`Aposta ganha! O prêmio sai no fim do dia`,`good`)):e.state===`perdida`&&$.toast(`A aposta não deu hoje, mas você não perde nada`)),{title:mb(Q.bet),where:Q.bakery.owned?uk[Q.bet.place]:``,...e}}var fk=-1e9;function pk(){return!sO||!((wk?.toSpawn??0)+bO.toSpawn)?!1:Q.bet&&lk===`valendo`&&performance.now()-fk>5e3?(fk=performance.now(),X.no(),$.toast(`Fechar agora perde a aposta. Toque de novo para fechar`,`bad`),!0):(pO.early=mO.early=!0,!1)}var mk=e=>$.toast(Q.boxes.includes(e)?`Tem ${S2(e).name.toLowerCase()} nas caixas do estrado`:`Sem ${S2(e).name.toLowerCase()} no estoque. Peça no Atacado`,`bad`);function hk(e,t,n=!1){let r=Q.fixtures[e],i=r.sections[t],a=i4[r.slot];if(!i.product||i.qty>=10||xk.has(`repor${e}.${t}`))return!1;if(!(Q.stock[i.product]>0))return n||(mk(i.product),X.no()),!1;let o=d5(r.kind,t).add(new z(a.x,0,a.z)),s=xk.add({key:`repor${e}.${t}`,to:new z(a.x+(t%2?.3:-.3),0,a.standZ+(a.wall?.12:-.12)),face:a.wall?Math.PI:0,wait:.12,every:.09,carry:bk,reach:()=>o.clone().add(f5(r.kind,Math.min(9,i.qty))),mark:o.clone().add(new z(0,.22,.35)),run:()=>(Eb(Q,i)&&(X.pop(i.qty),oO.syncItems(Q)),i.product&&i.qty<10&&Q.stock[i.product]>0?!0:(vO(),!1))});return s?X.tap():n||$.toast(`Calma, uma coisa de cada vez`),s}function gk(e,t){return hk(e,t)?(Q.fixtures[e].sections.forEach((t,n)=>hk(e,n,!0)),!0):!1}function _k(){if(xk.has(`caixas`))return;if(xk.full){$.toast(`Calma, uma coisa de cada vez`);return}let e=0;X.tap(),xk.add({key:`caixas`,to:new z(uS.x,0,uS.z+1.15),face:Math.PI,wait:.2,every:.35,reach:new z(uS.x,.75,uS.z+.4),mark:new z(uS.x,1.35,uS.z+.5),run:()=>{let t=function(e,t){let[n]=e.boxes.splice(t,1);return n?(e.stock[n]=(e.stock[n]??0)+10,v4(e,`abrir`),n):null}(Q,Q.boxes.length-1);return t&&(e++,X.open(),oO.sync(Q),vO()),Q.boxes.length?!0:(t&&$.toast(e>1?`${e} caixas guardadas no estoque`:`10 × ${S2(t).name} no estoque`,`good`),!1)}})}var vk=new z(-5.7,0,-1.3),yk=new z(.15,0,.6),bk=y5(),xk=new hT(oO.scene,Q.staff.includes(`cashier`)?yk:vk,12);function Sk(e){let t=Q.staff.includes(`cashier`),n=lO&&!uO&&!t;if(xk.step(e,!t&&xk.idle&&ek.phase===`wait`&&!xk.tasks.length),n)xk.rest();else if(xk.work(e)){bO.heroAt=xk.tasks[0]?.key??``;return}bO.heroAt=``,t?xk.goHome(yk,0):xk.goHome(vk,Math.PI/2)}var Ck=null,wk=null;function Tk(){if(wk||!Q.bakery.owned)return;let e=()=>Ck===wk;wk=new lD(Q,{toast:(t,n)=>{e()&&$.toast(t,n)},say:(t,n,r,i)=>{e()&&$.bubble(t,n,r,i)},save:vO,rang:()=>{mO.bells++},sold:(e,t,n,r)=>{mO.sales+=e,r&&(mO.salon=(mO.salon??0)+e),mO.served++,mO.hot=(mO.hot??0)+n,sk(mO,t),CO(),vO()},tip:e=>{Q.money+=e,mO.tips+=e,vO()},gone:(e,t)=>xO(mO,e,t),sheet:e=>$.open({t:e}),order:e=>$.openTicket(e),tray:e=>{mO.trays+=+e},openDay:ik,hud:(e,t,n,r)=>$.placeHud({open:sO,hour:wk.hour,hint:e,tap:r,ready:wk.open?t:0,cafes:n,bet:sO?dk():null}),end:(e,t,n,r)=>{Object.assign(mO,{tables:e,hot:t,left:n,rest:r}),ak()}},e=>oO.street(e)),wk.dayOn=()=>sO,wk.progress=()=>1-(bO.toSpawn+wk.toSpawn)/Math.max(1,(hO.includes(`mercado`)?_O:0)+(hO.includes(`padaria`)?wk.total:0))}function Ek(){if(!tO||nA)return;let e=()=>{tO=!1,nO=!0,$.title(!1),sw(sO),vO(),sO||(wO(),ok())};X.bell(),$.close(),Q.tuto.mercado<0?(nA=!0,$.title(!1),$.story(()=>{nA=!1,Q.tuto.mercado=0,e(),X.bell()})):Ck?(nA=!0,$.lift(Q.place,()=>{nA=!1,e(),gA()})):e()}function eA(){let e=Ck?`padaria`:`mercado`,t=w[e];if(Q.tuto[e]>=t.length||xA.on||nA){$.coach(null);return}let n={s:Q,open:sO,till:lO,served:pO.served,sheet:$.sheet?.t??``,bells:mO.bells,trays:mO.trays,low:Q.fixtures.reduce((e,t)=>e+t.sections.filter(e=>e.product&&e.qty<=5&&Q.stock[e.product]>0).length,0)},r=Math.max(0,Q.tuto[e]);for(;r<t.length&&t[r].done?.(n);)r++,X.pop(5);r!==Q.tuto[e]&&(Q.tuto[e]=r>=t.length?99:r,vO());let i=t[r];$.coach(i&&!$.sheet&&(i.when?.(n)??!0)?i:null,lO)}function tA(e){Tk(),Q.place=e,Ck=e===`padaria`?wk:null,$.clearBubbles(),gA(),vO()}var nA=!1;function rA(e,t){nA||xA.on||$.sheet?.t===`day`||(e===Q.place?t?.():(nk(),X.lift(),$.close(),CA=null,nA=!0,$.lift(e,()=>{nA=!1,tA(e),t?.()})))}var iA=null;function aA(){!iA&&Q.staff.includes(`cashier`)&&((iA=new a7({skin:`#c98a5c`,hair:`#8d8d95`,style:2,shirt:`#ee6c9b`,pants:`#4a4a55`,apron:!0})).root.position.copy(vk),iA.root.rotation.y=Math.PI/2,oO.scene.add(iA.root))}aA();var oA=new z(-.7,0,0),sA=1,cA=14,lA=!1,uA=()=>wr.clamp(sA*g(),.5,1.75),dA=new z,fA=new z,pA=new z;_();function mA(){_();let e=innerWidth,t=innerHeight;iO.setPixelRatio(Math.min(devicePixelRatio,2)),iO.setSize(e,t,!1),aO.aspect=e/t,aO.updateProjectionMatrix(),cA=wr.clamp(11.6/(.536*aO.aspect),11.9,18),aO.aspect<1&&!lA&&(oA.x=3)}addEventListener(`resize`,mA),mA();function hA(){if(tO){let e=innerWidth<=640,t=e?15:12.5,n=1.2+Math.sin(performance.now()/9e3)*2.6-(e?0:3);fA.set(n,e?1.1:1.9,-1.7),dA.set(n+.8,fA.y+t*.3,-1.7+t*.95);return}if(Ck){Ck.camera(dA,fA,innerWidth,innerHeight);return}let e=innerWidth<=640;if(lO&&!uO){let t=(e?13:innerHeight<=460?8.2:9.4)*g(),n=e?.52:.4;fA.set(cS.x+(e?.12:2.8),e?.3:1.05,cS.z+(e?.9:0)),dA.set(fA.x,fA.y+t*n,fA.z+t*Math.sqrt(1-n*n));return}let t=uA(),n=cA*t,r=.36+Math.max(0,t-1)*.1;fA.set(oA.x,1.62,-1.7+oA.z),dA.set(oA.x,1.62+n*r,-1.7+oA.z+n*Math.sqrt(1-r*r)),lO&&e&&(fA.y-=1.5,dA.y-=1.5*.6)}function gA(){hA(),aO.position.copy(dA),pA.copy(fA),aO.lookAt(pA)}var _A=new z,vA=e=>(_A.copy(e).project(aO),{x:(_A.x+1)/2*innerWidth,y:(1-_A.y)/2*innerHeight}),yA=new og;function bA(e,t){return yA.setFromCamera(new R(e/innerWidth*2-1,1-t/innerHeight*2),aO),yA.intersectObjects(Ck?Ck.picks:oO.picks,!1)[0]?.object.userData.pick??null}var xA=new Ew(Q,oO,$,vA,function(e,t,n){yA.setFromCamera(new R(e/innerWidth*2-1,1-t/innerHeight*2),aO);let{origin:r,direction:i}=yA.ray;return r.x+i.x*(n-r.z)/i.z},e=>ej(e,0),vO);addEventListener(`keydown`,e=>{e.key===`Escape`&&xA.on&&(xA.exit(),bO.pause(!1))});var SA=new Map,CA=null,wA=0;rO.addEventListener(`pointerdown`,e=>{if(rO.setPointerCapture(e.pointerId),SA.set(e.pointerId,{x:e.clientX,y:e.clientY}),$.sheet&&$.sheet.t!==`day`)$.close(),CA=null;else if(!tO){if(Ck){if(SA.size===2){let[e,t]=[...SA.values()];wA=Math.hypot(e.x-t.x,e.y-t.y),CA=null;return}CA={x:e.clientX,y:e.clientY,pick:bA(e.clientX,e.clientY),mode:`wait`}}else if(xA.on&&SA.size===1&&xA.down(e.clientX,e.clientY))CA=null;else if(xA.on&&SA.size===2&&xA.letGo(),lO&&ek.tap(e.clientX,e.clientY,vA))CA=null;else if(SA.size===2){let[e,t]=[...SA.values()];wA=Math.hypot(e.x-t.x,e.y-t.y),CA=null}else CA={x:e.clientX,y:e.clientY,pick:bA(e.clientX,e.clientY),mode:`wait`}}}),rO.addEventListener(`pointermove`,e=>{if(tO){rO.style.cursor=``;return}let t=SA.get(e.pointerId);if(!t){e.pointerType===`mouse`&&(rO.style.cursor=bA(e.clientX,e.clientY)?`pointer`:``);return}let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,xA.dragging)xA.move(e.clientX,e.clientY);else if(SA.size===2&&wA){let[e,t]=[...SA.values()],n=Math.hypot(e.x-t.x,e.y-t.y);Ck?Ck.zoomBy(wA/n):EA(sA*wA/n),wA=n}else if(CA){if(CA.mode===`wait`&&Math.hypot(e.clientX-CA.x,e.clientY-CA.y)>9&&(CA.mode=`drag`),Ck){if(CA.mode===`drag`){let e=.536*aO.position.distanceTo(pA)/innerHeight;Ck.pan(-n*e,-r*e*1.5)}}else if(CA.mode===`drag`){let e=.536*cA*uA()/innerHeight;ej(-n*e,-r*e*1.5)}}});var TA=e=>{SA.delete(e.pointerId),wA=0,Ck?(CA?.mode===`wait`&&e.type===`pointerup`&&Ck.tap(CA.pick),CA=null):(xA.dragging&&(e.type===`pointerup`?xA.up():xA.letGo()),CA?.mode===`wait`&&e.type===`pointerup`&&tj(CA.pick),CA=null)};rO.addEventListener(`pointerup`,TA),rO.addEventListener(`pointercancel`,TA),rO.addEventListener(`contextmenu`,e=>e.preventDefault()),rO.addEventListener(`wheel`,e=>{e.preventDefault(),tO||(Ck?Ck.zoomBy(Math.exp(e.deltaY*.001)):EA(sA*Math.exp(e.deltaY*.001)))},{passive:!1});function EA(e){sA=wr.clamp(e,.5/g(),1.75/g()),ej(0,0)}function ej(e,t){lO&&!uO&&(uO=!0,oA.x=fA.x,oA.z=0),oA.x=wr.clamp(oA.x+e,nS+2.4,rS-2.4),oA.z=wr.clamp(oA.z+t,-1,1),lA=!0}function tj(e){if(e&&!xA.on){if(lO&&e.type===`till`)uO=!1;else if(!(lO&&e.type===`slot`)){if(e.type===`section`){let t=Q.fixtures[e.f].sections[e.i];if(t.product&&t.qty<10&&!xk.has(`repor${e.f}.${e.i}`)&&(lO||Q.stock[t.product]>0)){gk(e.f,e.i)&&lO&&ej(0,0);return}if(lO)return}e.type===`section`||e.type===`slot`?(X.tap(),$.open(e.type===`slot`?{t:`slot`,slot:e.slot}:{t:`section`,f:e.f,i:e.i})):e.type===`till`?tk():e.type===`hoje`?(X.tap(),$.open({t:`festa`})):e.type===`lift`?(X.tap(),$.open({t:`andares`})):e.type===`cat`?(X.cat(),oO.petCat(),$.bubble({pos:new z(-4.02,0,-4.7)},`Rrrrr… rrrrr…`,``,1.9)):e.type===`dog`?(X.dog(),v4(Q,`carinho`),vO(),$.bubble({pos:oO.dog.root.position},oO.dog.pet()?`Zzz… hã? Au!`:[`Au au!`,`Caramelo aprovou o carinho`][Math.floor(Math.random()*2)],``,.95)):Q.boxes.length?(_k(),lO&&ej(0,0)):lO||(X.tap(),$.open({t:`atacado`}))}}}var nj=null,rj=null,ij=``,aj=()=>(sO&&cO&&!Q.staff.includes(`cashier`)?bO.queue.filter(e=>e.idle).length:0)+(!Q.staff.includes(`stocker`)&&Q.fixtures.some(e=>e.sections.some(e=>e.product&&!e.qty&&Q.stock[e.product]>0))?1:0);function oj(e){ej(0,0),ej(e-oA.x,-oA.z)}function sj(){if(rj=nj=null,ij=``,!lO&&bO.front&&!Q.staff.includes(`cashier`))return nj=new z(cS.x+.1,2,cS.z),rj=tk,`Tem gente no caixa. Toque para atender`;if(Q.boxes.length&&!xk.has(`caixas`))return nj=new z(uS.x,1+Math.min(2,Math.floor((Q.boxes.length-1)/3))*.46,uS.z+.3),rj=()=>{oj(uS.x),_k()},`Chegou mercadoria. Toque para abrir as caixas`;let e=e=>{for(let[t,n]of Q.fixtures.entries())if(n.sections.some(e)){let r=i4[n.slot];return rj=()=>{oj(r.x),gk(t,n.sections.findIndex(e))},nj=new z(r.x,r.wall?3.35:1.85,r.z+.3),!0}return!1};if(!xk.tasks.some(e=>e.key.startsWith(`repor`))&&e(e=>!!e.product&&e.qty<=5&&Q.stock[e.product]>0))return`Prateleira com falta. Toque para repor`;if(rj=null,lO)return``;if(e(e=>!!e.product&&!e.qty))return nj=null,rj=()=>{X.tap(),$.open({t:`atacado`})},`Falta estoque. Toque para ir ao Atacado`;if(!sO&&wk&&!wk.ready)return ij=`padaria`,`Falta o pão no 2º andar. Vamos subir?`;let t=sO?void 0:b8(Q)[0];return t?(rj=()=>{X.tap(),$.mural=`pedidos`,$.open({t:`mural`})},`O pedido de ${C4[t.who].name} está pronto. Toque para entregar`):sO?``:(rj=ik,`Tudo pronto. Toque para abrir a loja`)}var cj=0;function lj(e){if(wk)gO=wk.hour;else if(cO||$.sheet?.t===`day`){let t=cO?8+12*(1-bO.toSpawn/_O):20;gO+=(t-gO)*Math.min(1,e*.5)}let t=cO&&S4(gO)&&bO.toSpawn>0;if(t&&!bO.rush&&!wk&&$.toast(`Chegou o movimento do fim da tarde!`,`good`),bO.rush=t,oO.setTime(sO?gO:Math.max(gO,7.6)),bO.update(e,cO),oO.dog.update(e,bO.list.map(e=>e.pos)),oO.near=bO.list.map(e=>e.pos),lO&&!ek.customer&&bO.front&&ek.start(bO.front),!lO&&Q.staff.includes(`cashier`)&&bO.front){if((cj+=e)>1+bO.front.cart.length*.7){cj=0;let e=bO.front,t=g8(Q,e.cart);X.cash(),SO(e,p8(e.cart),0,t)}}else cj=0;ek.update(e),cO&&!bO.toSpawn&&!bO.list.length&&(cO=!1,nk(),oO.setOpen(!1),ak()),iA?.animate(e,!1,cj>0||ek.phase===`wait`),Sk(e)}var uj=new bh;iO.setAnimationLoop(e=>{uj.update(e);let t=Math.min(uj.getDelta(),.05);if(tO){oO.setTime(15.5),oO.dog.update(t,[]),xk.step(t,!1),oO.update(t,e/1e3),oO.point(null),hA();let n=1-Math.exp(-t*3);aO.position.lerp(dA,n),pA.lerp(fA,n),aO.lookAt(pA),iO.render(oO.scene,aO);return}bO.calm=!!Ck,bO.upstairs=!!wk?.open,nw(!!Ck),lj(t),wk&&(wk.calm=!Ck,nw(!Ck),wk.update(t,e/1e3)),nw(!1),Ck||(xA.update(t),oO.update(t,e/1e3),xk.showTasks(e/1e3)),$.floors={mercado:aj(),padaria:wk?sO?wk.needs:+!wk.ready:0},hA();let n=1-Math.exp(-t*(CA?.mode===`drag`?22:6));if(aO.position.lerp(dA,n),pA.lerp(fA,n),aO.lookAt(pA),iO.render(Ck?Ck.scene:oO.scene,aO),$.updateBubbles(t,vA),eA(),Ck){ij=``,Ck.hud();return}if(xA.on){oO.point(null),$.arrangeHud(xA.tip,xA.canUndo);return}let r=sj();oO.point(nj),$.updateHud(sO,bO.queue.length,gO,uO?`Voltar ao balcão`:r,lO,pO.rated?pO.stars/pO.rated:5,sO?dk():null)}),addEventListener(`visibilitychange`,()=>{document.hidden&&vO()}),oO.sync(Q),Tk(),tA(Q.place),tO?(xk.pos.set(2.3,0,.7),xk.face=0,eO?Ek():$.title(!0,nO),gA()):(nO=!0,vO(),wO(),ok()),tO&&!eO&&nO&&i(TD)!==`0.9.5`&&$.news(i(TD)),a(TD,`0.9.5`),T?.aoAtualizar(e=>$.updateReady(e)),T?.pronto(),async function(){let e=ee();for(;e.length;){try{await j(e[0])}catch{return}e.shift(),e.length?a(O,JSON.stringify(e)):o(O)}}();