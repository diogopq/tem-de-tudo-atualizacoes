var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=[`HOTEL`,`RESTAURANTE`,`PADARIA`,`MERCADINHO`,`BARZINHO`],r=[`#8fbfe0`,`#f0a07c`,`#f5c96b`,`#8ecfa8`,`#b79bd6`];function i(e){let t=t=>t===4?e>=5:3-t<e,i=e>=5,a=e=>{let i=e===4?250:34+e*52,a=t(e),o=a?r[e]:`#cdbfae`,s=e===4?34:52;return`<rect x="96" y="${i}" width="208" height="${s}" fill="${o}"/>${e===3?``:[112,181,250].map((t,n)=>`<rect x="${t}" y="${i+13}" width="38" height="${s-21}" rx="8" fill="${a?`#ffe9a8`:`#7d7168`}" stroke="${a?`#fffcf5`:`#a99a8a`}" stroke-width="4"/>${!a&&(e+n)%2?`<path d="M${t-4} ${i+17}l46 ${s-30}M${t-4} ${i+s-15}l46 -${s-32}" stroke="#b98a5c" stroke-width="7"/>`:a?``:`<path d="M${t+10} ${i+15}l8 9-5 6 9 7" stroke="#cfc6ba" stroke-width="2" fill="none"/>`}`).join(``)}
      ${e===3?`<rect x="180" y="${i+14}" width="40" height="38" rx="16" fill="${a?`#2f8a5c`:`#7d7168`}"/><rect x="110" y="${i+20}" width="56" height="24" rx="8" fill="${a?`#ffe9a8`:`#7d7168`}"/><rect x="234" y="${i+20}" width="56" height="24" rx="8" fill="${a?`#ffe9a8`:`#7d7168`}"/>${a?Array.from({length:13},(e,t)=>`<path d="M${96+t*16} ${i-2}h16v13a8 8 0 0 1-16 0z" fill="${t%2?`#fff6e2`:`#e2574a`}"/>`).join(``):``}`:``}
      ${a&&e!==3?`<rect x="${200-n[e].length*4.6-8}" y="${i-6}" width="${n[e].length*9.2+16}" height="17" rx="8.5" fill="#fffcf5"/><text x="200" y="${i+7}" text-anchor="middle" font-size="12" font-weight="800" fill="#d94f3d">${n[e]}</text>`:``}`},o=[`M110 60l14 16-7 12 15 14`,`M296 96l-12 18 8 12-14 20`,`M232 38l-8 18 12 12`].map(e=>`<path d="${e}" stroke="#8d7d6e" stroke-width="3" fill="none"/>`).join(``),s=[[100,128],[272,48],[150,100]].map(([e,t])=>`<g fill="#c9775a"><rect x="${e}" y="${t}" width="13" height="6" rx="2"/><rect x="${e+15}" y="${t}" width="11" height="6" rx="2"/><rect x="${e+6}" y="${t+8}" width="14" height="6" rx="2"/></g>`).join(``),c=`<path d="M92 34Q200 62 308 34" stroke="#5b4640" stroke-width="2" fill="none"/>${Array.from({length:9},(e,t)=>{let n=(t+.5)/9;return`<circle cx="${92+216*n}" cy="${34+56*n*(1-n)+4}" r="5" fill="${r[t%5]}"/>`}).join(``)}`;return`<svg viewBox="0 0 400 300" role="img" aria-label="${i?`O prédio inteiro reformado, com um negócio em cada andar`:e?`O prédio velho, com o mercadinho aceso`:`Um prédio velho, com janelas pregadas e reboco caindo`}">
    <rect width="400" height="300" rx="26" fill="${i?`#a9def2`:e?`#f6d9a8`:`#c9d3d6`}"/><circle cx="342" cy="52" r="${i?26:20}" fill="${i?`#ffd766`:`#fff3cf`}"/>
    <rect x="14" y="150" width="70" height="92" rx="8" fill="#e9b7a0"/><rect x="316" y="130" width="70" height="112" rx="8" fill="#b9cfae"/>
    <rect y="242" width="400" height="8" fill="#d8c9b4"/><path d="M0 250h400v24a26 26 0 0 1-26 26H26a26 26 0 0 1-26-26z" fill="#a98467"/>
    <g ${e?``:`transform="rotate(-1.6 200 242)"`}><rect x="86" y="24" width="228" height="13" rx="6" fill="${i?`#e2574a`:`#a08c7a`}"/>${[0,1,2,3,4].map(a).join(``)}${i?c:`<path d="M100 34q-6-14-14-16M106 34q0-14 6-20M286 34q4-16 14-18" stroke="#7fa35c" stroke-width="5" fill="none" stroke-linecap="round"/>`+o+s}</g>
    <g transform="translate(60 222)"><ellipse cx="0" cy="8" rx="15" ry="9" fill="#d98f45"/><circle cx="14" cy="-2" r="9" fill="#d98f45"/><path d="M9-9l-3 10 6-2zM-14 4q-9-4-8-13" fill="#a8662c" stroke="#d98f45" stroke-width="4"/><circle cx="17" cy="-3" r="1.8" fill="#3a2a22"/><circle cx="22.5" cy="0" r="2.4" fill="#3a2a22"/><path d="M-8 14v7M8 14v7" stroke="#d98f45" stroke-width="5"/></g></svg>`}var a=[{art:`<svg viewBox="0 0 400 300" role="img" aria-label="Uma carta com uma chave antiga"><rect width="400" height="300" rx="26" fill="#f6d9a8"/><g transform="rotate(-4 200 150)"><rect x="92" y="34" width="216" height="180" rx="10" fill="#fffcf5"/><g stroke="#d9c8ae" stroke-width="7" stroke-linecap="round"><path d="M118 70h120M118 94h164M118 118h150"/></g><text x="120" y="156" font-size="24" font-weight="800" fill="#d94f3d">Vó Filó</text><rect x="70" y="128" width="260" height="140" rx="14" fill="#f1b48a"/><path d="M70 142l130 74 130-74" fill="none" stroke="#d58f63" stroke-width="7"/><path d="M200 246c-34-22-30-46-14-46 9 0 14 9 14 9s5-9 14-9c16 0 20 24-14 46z" fill="#d94f3d"/></g><g transform="translate(300 214) rotate(28)" fill="none" stroke="#c08a2b" stroke-width="11" stroke-linecap="round"><circle cx="0" cy="0" r="21"/><path d="M21 0h62M66 0v17M83 0v14"/></g></svg>`,text:`Chegou uma carta da vó Filó: “Deixo para você a chave do que eu tenho de mais precioso.”`},{art:i(0),text:`Era um prédio! Quatro andares, um porão… e tudo caindo aos pedaços.`},{art:i(1),text:`Só o mercadinho do 1º andar ainda abre as portas. O caramelo, que mora lá, também ficou de herança.`},{art:i(5),text:`“Comece por baixo, um freguês de cada vez. Um dia, nesse prédio vai ter de tudo.”`}],o=e=>Object.values(e.bakery.ready).some(e=>e>0),s=e=>e.bakery.ovens.some(e=>e),c={mercado:[{text:`Que bom que você veio! Chegou mercadoria: toque nas caixas para abrir.`,done:e=>!e.s.boxes.length||e.open},{text:`Prateleira vazia não vende. Segure o dedo num espaço com falta até encher.`,done:e=>e.low<=1||e.open},{text:`Ficou uma beleza. Agora é só abrir a loja!`,mark:`day`,done:e=>e.open},{text:`O pessoal escolhe e vai para a fila. Quando chegar alguém, toque no Caixa.`,mark:`till`,done:e=>e.till||e.served>0||e.s.day>1},{text:`Toque nos produtos da esteira e depois receba. Pesado primeiro e frágil por último rende gorjeta.`,when:e=>e.till,done:e=>e.served>0||e.s.day>1},{text:`Primeira venda! Aqui ninguém tem pressa: atenda, volte para a loja e reponha o que acabar.`,done:e=>e.served>=3||!e.open},{text:`O que vendeu precisa voltar para a prateleira. Peça mais caixas no Atacado.`,mark:`atacado`,when:e=>e.s.day>1&&!e.open,done:e=>e.sheet===`atacado`||e.s.boxes.length>0},{text:`Os vizinhos deixam pedidos e missões no mural. Vale a pena olhar todo dia.`,mark:`mural`,when:e=>e.s.day>1,done:e=>e.sheet===`mural`},{text:`Em Melhorias você libera produtos e móveis. Toque na estrela para ver o que cada nível traz.`,mark:`trilha`,when:e=>e.s.day>1,done:e=>e.sheet===`melhorias`||e.sheet===`trilha`},{text:`No nível 3 dá para reabrir o 2º andar. Era lá que eu fazia o melhor pão do bairro!`,mark:`andares`,when:e=>e.s.day>1,done:e=>e.sheet===`andares`||e.s.bakery.owned}],padaria:[{text:`O 2º andar voltou! Toque na masseira e escolha uma massa.`,mark:`massa`,done:e=>e.s.bakery.dough.some(e=>e)||s(e.s)||o(e.s)},{text:`A massa cresce sozinha na estante. Quando crescer, toque nela para enfornar.`,done:e=>s(e.s)||o(e.s)},{text:`Assou, vai para o balcão. Com pão à mostra, já dá para abrir a loja.`,done:e=>e.open},{text:`Quem senta faz o pedido sozinho. Toque na mesa e monte a bandeja.`,mark:`cafe`,when:e=>e.open,done:e=>e.trays>0},{text:`Saiu fornada? Toque o sino, que o cheiro chama a rua inteira.`,mark:`ring`,when:e=>e.open,done:e=>e.bells>0}]},l=globalThis.casca,u=!0;try{localStorage.setItem(`mercadinho-teste`,`1`),localStorage.removeItem(`mercadinho-teste`)}catch{u=!1}var d=u,f=e=>{try{return localStorage.getItem(e)}catch{return null}},p=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},m=e=>{try{localStorage.removeItem(e)}catch{}},h=(e,t)=>{try{if(t)sessionStorage.setItem(e,t);else{let t=sessionStorage.getItem(e);return sessionStorage.removeItem(e),t}}catch{}return null},g=`https://docs.google.com/forms/d/e/1FAIpQLScJVWHhuFtGBDCpXWgPT5wVSiYxFIPkB8qJ8IFLOoMTdk8ojg/formResponse`,_={tipo:`entry.456392207`,mensagem:`entry.1657242077`,contato:`entry.1151599709`,dados:`entry.171239112`},v=`mercadinho-opinioes`,y=[`Ideia`,`Problema`,`Elogio`],b=e=>new URLSearchParams(Object.entries(_).map(([t,n])=>[n,e[t].trim()]).filter(([,e])=>e)),x=e=>fetch(g,{method:`POST`,mode:`no-cors`,body:b(e)}),S=()=>{try{let e=JSON.parse(f(v)??`[]`);return Array.isArray(e)?e:[]}catch{return[]}};async function C(e){try{return await x(e),!0}catch{return p(v,JSON.stringify([...S(),e].slice(-10))),!1}}var w=1e3,T=1001,E=1002,D=1003,O=1004,ee=1005,k=1006,A=1007,te=1008,ne=1009,re=1010,j=1011,ie=1012,ae=1013,oe=1014,se=1015,ce=1016,le=1017,ue=1018,de=1020,fe=35902,pe=35899,me=1021,he=1022,ge=1023,_e=1026,ve=1027,ye=1028,be=1029,xe=1030,Se=1031,Ce=1033,we=33776,Te=33777,Ee=33778,et=33779,tt=35840,nt=35841,rt=35842,it=35843,at=36196,ot=37492,st=37496,ct=37488,lt=37489,ut=37490,M=37491,dt=37808,ft=37809,pt=37810,N=37811,mt=37812,P=37813,ht=37814,gt=37815,_t=37816,vt=37817,yt=37818,bt=37819,xt=37820,St=37821,Ct=36492,wt=36494,Tt=36495,Et=36283,en=36284,tn=36285,nn=36286,rn=2300,an=2301,on=2302,sn=2303,cn=2400,ln=2401,un=2402,dn=3200,fn=`srgb`,pn=`srgb-linear`,mn=`linear`,hn=`srgb`,gn=7680,_n=35044,vn=2e3;function yn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Sn(){let e=xn(`canvas`);return e.style.display=`block`,e}var Cn={};function wn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function En(...e){let t=e.join(` `);t in Cn||(Cn[t]=!0,F(...e))}function er(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ir=1234567,ar=Math.PI/180,or=180/Math.PI;function sr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rr[e&255]+rr[e>>8&255]+rr[e>>16&255]+rr[e>>24&255]+`-`+rr[t&255]+rr[t>>8&255]+`-`+rr[t>>16&15|64]+rr[t>>24&255]+`-`+rr[n&63|128]+rr[n>>8&255]+`-`+rr[n>>16&255]+rr[n>>24&255]+rr[r&255]+rr[r>>8&255]+rr[r>>16&255]+rr[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function cr(e,t){return(e%t+t)%t}function lr(e,t,n){return(1-n)*e+n*t}function ur(e){return 2**Math.floor(Math.log2(e))}function dr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mr={DEG2RAD:ar,RAD2DEG:or,generateUUID:sr,clamp:L,euclideanModulo:cr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:lr,damp:function(e,t,n,r){return lr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ir=e);let t=ir+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ar},radToDeg:function(e){return e*or},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ur,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pr,denormalize:fr},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_r.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_r.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gr.copy(this).projectOnVector(e),this.sub(gr)}reflect(e){return this.sub(gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gr=new z,_r=new hr,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return En(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vr.makeScale(e,t)),this}rotate(e){return En(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vr.makeRotation(-e)),this}translate(e,t){return En(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vr=new B,yr=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),br=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xr=function(){let e={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sr(e.r),e.g=Sr(e.g),e.b=Sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cr(e.r),e.g=Cr(e.g),e.b=Cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pn]:{primaries:t,whitePoint:r,transfer:mn,toXYZ:yr,fromXYZ:br,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:r,transfer:hn,toXYZ:yr,fromXYZ:br,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),e}();function Sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wr,Tr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=xn(`canvas`)),wr.width=e.width,wr.height=e.height;let t=wr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sr(t[e]/255)*255):t[e]=Sr(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Er=0,ei=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ti(r[t].image)):e.push(ti(r[t]))}else e=ti(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ti(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var ni=0,ri=new z,ii=class e extends nr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=T,i=T,a=k,o=te,s=ge,c=ne,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=sr(),this.name=``,this.source=new ei(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ri).x}get height(){return this.source.getSize(ri).y}get depth(){return this.source.getSize(ri).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case w:e.x-=Math.floor(e.x);break;case T:e.x=e.x<0?0:1;break;case E:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case w:e.y-=Math.floor(e.y);break;case T:e.y=e.y<0?0:1;break;case E:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null,ii.DEFAULT_MAPPING=300,ii.DEFAULT_ANISOTROPY=1;var ai=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=L(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oi=class extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:k,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ai(0,0,e,t),this.scissorTest=!1,this.viewport=new ai(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ii({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:k,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ei(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},si=class extends oi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ci=class extends ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=D,this.minFilter=D,this.wrapR=T,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},li=class extends ii{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=D,this.minFilter=D,this.wrapR=T,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ui=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/di.setFromMatrixColumn(e,0).length(),i=1/di.setFromMatrixColumn(e,1).length(),a=1/di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pi,e,mi)}lookAt(e,t,n){let r=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),hi.crossVectors(n,_i),hi.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),hi.crossVectors(n,_i)),hi.normalize(),gi.crossVectors(_i,hi),r[0]=hi.x,r[4]=gi.x,r[8]=_i.x,r[1]=hi.y,r[5]=gi.y,r[9]=_i.y,r[2]=hi.z,r[6]=gi.z,r[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],re=r[7],j=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*ne,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*A+c*j,i[12]=a*w+o*O+s*te+c*ie,i[1]=l*x+u*T+d*ee+f*ne,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*A+f*j,i[13]=l*w+u*O+d*te+f*ie,i[2]=p*x+m*T+h*ee+g*ne,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*A+g*j,i[14]=p*w+m*O+h*te+g*ie,i[3]=_*x+v*T+y*ee+b*ne,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*A+b*j,i[15]=_*w+v*O+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=di.set(r[0],r[1],r[2]).length(),o=di.set(r[4],r[5],r[6]).length(),s=di.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fi.copy(this);let c=1/a,l=1/o,u=1/s;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=l,fi.elements[5]*=l,fi.elements[6]*=l,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},di=new z,fi=new ui,pi=new z(0,0,0),mi=new z(1,1,1),hi=new z,gi=new z,_i=new z,vi=new ui,yi=new hr,bi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yi.setFromEuler(this),this.setFromQuaternion(yi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER=`XYZ`;var xi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Si=0,Ci=new z,wi=new hr,Ti=new ui,Ei=new z,ea=new z,ta=new z,na=new hr,ra=new z(1,0,0),ia=new z(0,1,0),aa=new z(0,0,1),oa={type:`added`},sa={type:`removed`},ca={type:`childadded`,child:null},la={type:`childremoved`,child:null},ua=!0,da=!0,fa=class e extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Si++}),this.uuid=sr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new bi,r=new hr,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ui},normalMatrix:{value:new B}}),this.matrix=new ui,this.matrixWorld=new ui,this.matrixAutoUpdate=ua,this.matrixWorldAutoUpdate=da,this.matrixWorldNeedsUpdate=!1,this.layers=new xi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(ra,e)}rotateY(e){return this.rotateOnAxis(ia,e)}rotateZ(e){return this.rotateOnAxis(aa,e)}translateOnAxis(e,t){return Ci.copy(e).applyQuaternion(this.quaternion),this.position.add(Ci.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ra,e)}translateY(e){return this.translateOnAxis(ia,e)}translateZ(e){return this.translateOnAxis(aa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ei.copy(e):Ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ea,Ei,this.up):Ti.lookAt(Ei,ea,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),wi.setFromRotationMatrix(Ti),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(I(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sa),la.child=e,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,na,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ua}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ua=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),da}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),da=e}};fa.DEFAULT_UP=new z(0,1,0);var pa=class extends fa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ma={type:`move`},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ma)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ga={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_a={h:0,s:0,l:0},va={h:0,s:0,l:0};function ya(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xr.workingColorSpace){return this.r=e,this.g=t,this.b=n,xr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xr.workingColorSpace){if(e=cr(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ya(i,r,e+1/3),this.g=ya(i,r,e),this.b=ya(i,r,e-1/3)}return xr.colorSpaceToWorking(this,r),this}setStyle(e,t=fn){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=ga[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return xr.workingToColorSpace(ba.copy(this),e),Math.round(L(ba.r*255,0,255))*65536+Math.round(L(ba.g*255,0,255))*256+Math.round(L(ba.b*255,0,255))}getHexString(e=fn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xr.workingColorSpace){xr.workingToColorSpace(ba.copy(this),t);let n=ba.r,r=ba.g,i=ba.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xr.workingColorSpace){return xr.workingToColorSpace(ba.copy(this),t),e.r=ba.r,e.g=ba.g,e.b=ba.b,e}getStyle(e=fn){xr.workingToColorSpace(ba.copy(this),e);let t=ba.r,n=ba.g,r=ba.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_a),this.setHSL(_a.h+e,_a.s+t,_a.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_a),e.getHSL(va),_a.s===0&&(_a.h=va.h),va.s===0&&(va.h=_a.h);let n=lr(_a.h,va.h,t),r=lr(_a.s,va.s,t),i=lr(_a.l,va.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ba=new V;V.NAMES=ga;var xa=class extends fa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sa=new z,Ca=new z,wa=new z,Ta=new z,Ea=new z,eo=new z,to=new z,no=new z,ro=new z,io=new z,ao=new ai,oo=new ai,so=new ai,co=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sa.subVectors(e,t),r.cross(Sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Sa.subVectors(r,t),Ca.subVectors(n,t),wa.subVectors(e,t);let a=Sa.dot(Sa),o=Sa.dot(Ca),s=Sa.dot(wa),c=Ca.dot(Ca),l=Ca.dot(wa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ta)!==null&&Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ta.x),s.addScaledVector(a,Ta.y),s.addScaledVector(o,Ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ao.setScalar(0),oo.setScalar(0),so.setScalar(0),ao.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,n),so.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ao,i.x),a.addScaledVector(oo,i.y),a.addScaledVector(so,i.z),a}static isFrontFacing(e,t,n,r){return Sa.subVectors(n,t),Ca.subVectors(e,t),Sa.cross(Ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sa.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Sa.cross(Ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ea.subVectors(r,n),eo.subVectors(i,n),no.subVectors(e,n);let s=Ea.dot(no),c=eo.dot(no);if(s<=0&&c<=0)return t.copy(n);ro.subVectors(e,r);let l=Ea.dot(ro),u=eo.dot(ro);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ea,a);io.subVectors(e,i);let f=Ea.dot(io),p=eo.dot(io);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(eo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return to.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(to,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ea,a).addScaledVector(eo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lo=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fo):fo.fromBufferAttribute(r,t),fo.applyMatrix4(e.matrixWorld),this.expandByPoint(fo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fo),fo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bo),xo.subVectors(this.max,bo),mo.subVectors(e.a,bo),ho.subVectors(e.b,bo),go.subVectors(e.c,bo),!To(wo,mo,ho,go,xo)))return!1;_o.subVectors(ho,mo),vo.subVectors(go,ho),yo.subVectors(mo,go);let t=[0,-_o.z,_o.y,0,-vo.z,vo.y,0,-yo.z,yo.y,_o.z,0,-_o.x,vo.z,0,-vo.x,yo.z,0,-yo.x,-_o.y,_o.x,0,-vo.y,vo.x,0,-yo.y,yo.x,0];return To(t,mo,ho,go,xo)?(So.crossVectors(_o,vo),t=[So.x,So.y,So.z],To(t,mo,ho,go,xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(uo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),uo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),uo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),uo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),uo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),uo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),uo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),uo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(uo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},uo=[new z,new z,new z,new z,new z,new z,new z,new z],fo=new z,po=new lo,mo=new z,ho=new z,go=new z,_o=new z,vo=new z,yo=new z,bo=new z,xo=new z,So=new z,Co=new z,wo=[1,0,0,0,1,0,0,0,1];function To(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Co.fromArray(e,a);let o=i.x*Math.abs(Co.x)+i.y*Math.abs(Co.y)+i.z*Math.abs(Co.z),s=t.dot(Co),c=n.dot(Co),l=r.dot(Co);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Eo=new z,es=new R,ts=0,ns=class extends nr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ts++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_n,this.updateRanges=[],this.gpuType=se,this.version=0,this._normalizationScale=e===void 0?void 0:dr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix3(e),this.setXY(t,es.x,es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix4(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyNormalMatrix(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.transformDirection(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pr(e,this.array):Math.round(e*t)}},rs=class extends ns{constructor(e,t,n){super(new Uint16Array(e),t,n)}},is=class extends ns{constructor(e,t,n){super(new Uint32Array(e),t,n)}},as=class extends ns{constructor(e,t,n){super(new Float32Array(e),t,n)}},os=new lo,ss=new z,cs=new z,ls=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?os.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ss,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(cs)),this.expandByPoint(ss.copy(e.center).sub(cs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},us=0,ds=new ui,fs=new fa,ps=new z,ms=new lo,hs=new lo,gs=new z,_s=new z,vs=new z,ys=class e extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:us++}),this.uuid=sr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yn(e)?is:rs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ds.makeRotationFromQuaternion(e),this.applyMatrix4(ds),this}rotateX(e){return ds.makeRotationX(e),this.applyMatrix4(ds),this}rotateY(e){return ds.makeRotationY(e),this.applyMatrix4(ds),this}rotateZ(e){return ds.makeRotationZ(e),this.applyMatrix4(ds),this}translate(e,t,n){return ds.makeTranslation(e,t,n),this.applyMatrix4(ds),this}scale(e,t,n){return ds.makeScale(e,t,n),this.applyMatrix4(ds),this}lookAt(e){return fs.lookAt(e),fs.updateMatrix(),this.applyMatrix4(fs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new as(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ms.setFromBufferAttribute(n),this.morphTargetsRelative?(_s.addVectors(this.boundingBox.min,ms.min),vs.addVectors(this.boundingBox.max,ms.max),this.boundingBox.expandByPoint(_s),this.boundingBox.expandByPoint(vs)):(this.boundingBox.expandByPoint(ms.min),this.boundingBox.expandByPoint(ms.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(ms.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hs.setFromBufferAttribute(n),this.morphTargetsRelative?(_s.addVectors(ms.min,hs.min),vs.addVectors(ms.max,hs.max),ms.expandByPoint(_s),ms.expandByPoint(vs)):(ms.expandByPoint(hs.min),ms.expandByPoint(hs.max))}ms.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)gs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(gs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)gs.fromBufferAttribute(a,t),o&&(ps.fromBufferAttribute(e,t),gs.add(ps)),r=Math.max(r,n.distanceToSquared(gs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ns(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ns(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gs.fromBufferAttribute(e,t),gs.normalize(),e.setXYZ(t,gs.x,gs.y,gs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ns(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_n,this.updateRanges=[],this.version=0,this.uuid=sr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ss=new z,Cs=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix4(e),this.setXYZ(t,Ss.x,Ss.y,Ss.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.applyNormalMatrix(e),this.setXYZ(t,Ss.x,Ss.y,Ss.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.transformDirection(e),this.setXYZ(t,Ss.x,Ss.y,Ss.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ns(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pr(e,this.data.array):Math.round(e*t)}},ws=new z,Ts=new z,Es=new B,ec=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ws.subVectors(n,t).cross(Ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ws),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Es.getNormalMatrix(e),r=this.coplanarPoint(ws).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tc=0,nc=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=sr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gn,this.stencilZFail=gn,this.stencilZPass=gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ec().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rc=class extends nc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ic,ac=new z,oc=new z,sc=new z,cc=new R,lc=new R,uc=new ui,dc=new z,fc=new z,pc=new z,mc=new R,hc=new R,gc=new R,_c=class extends fa{constructor(e=new rc){if(super(),this.isSprite=!0,this.type=`Sprite`,ic===void 0){ic=new ys;let e=new bs(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ic.setIndex([0,1,2,0,2,3]),ic.setAttribute(`position`,new Cs(e,3,0,!1)),ic.setAttribute(`uv`,new Cs(e,2,3,!1))}this.geometry=ic,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&I(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),oc.setFromMatrixScale(this.matrixWorld),uc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oc.multiplyScalar(-sc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;vc(dc.set(-.5,-.5,0),sc,a,oc,r,i),vc(fc.set(.5,-.5,0),sc,a,oc,r,i),vc(pc.set(.5,.5,0),sc,a,oc,r,i),mc.set(0,0),hc.set(1,0),gc.set(1,1);let o=e.ray.intersectTriangle(dc,fc,pc,!1,ac);if(o===null&&(vc(fc.set(-.5,.5,0),sc,a,oc,r,i),hc.set(0,1),(o=e.ray.intersectTriangle(dc,pc,fc,!1,ac))===null))return;let s=e.ray.origin.distanceTo(ac);s<e.near||s>e.far||t.push({distance:s,point:ac.clone(),uv:co.getInterpolation(ac,dc,fc,pc,mc,hc,gc,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function vc(e,t,n,r,i,a){cc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?lc.copy(cc):(lc.x=a*cc.x-i*cc.y,lc.y=i*cc.x+a*cc.y),e.copy(t),e.x+=lc.x,e.y+=lc.y,e.applyMatrix4(uc)}var yc=new z,bc=new z,xc=new z,Sc=new z,Cc=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yc.copy(this.origin).addScaledVector(this.direction,t),yc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bc.copy(e).add(t).multiplyScalar(.5),xc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(bc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xc),o=Sc.dot(this.direction),s=-Sc.dot(xc),c=Sc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bc).addScaledVector(xc,d),f}intersectSphere(e,t){if(e.radius<0)return null;yc.subVectors(e.center,this.origin);let n=yc.dot(this.direction),r=yc.dot(yc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let re=S/w,j=C/w,ie=1/w,ae=T-re*D,oe=E-j*D,se=O-re*k,ce=ee-j*k,le=A-re*ne,ue=te-j*ne,de=le*ce-ue*se,fe=ae*ue-oe*le,pe=se*oe-ce*ae;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ie*(de*D+fe*k+pe*ne);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wc=class extends nc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tc=new ui,Ec=new Cc,el=new ls,tl=new z,nl=new z,rl=new z,il=new z,al=new z,ol=new z,sl=new z,cl=new R,ll=new R,ul=new R,dl=new ai,fl=new ai,pl=new z,ml=new z,H=class extends fa{constructor(e=new ys,t=new wc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){fl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(dl.fromBufferAttribute(a[e],t),o?fl.addScaledVector(dl,r):fl.addScaledVector(dl.sub(n),r))}n.add(fl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),Ec.copy(e.ray).recast(e.near),el.containsPoint(Ec.origin)===!1&&(Ec.intersectSphere(el,tl)===null||Ec.origin.distanceToSquared(tl)>(e.far-e.near)**2)||(Tc.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(Tc),(n.boundingBox===null||Ec.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ec)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ml.copy(s),ml.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ml);return c<n.near||c>n.far?null:{distance:c,point:ml.clone(),object:e}}function gl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,nl),e.getVertexAttribute(`position`,c,rl),e.getVertexAttribute(`position`,l,il);let u=hl(e,t,n,r,nl,rl,il,pl);if(u){let t=new z;co.getBarycoord(pl,nl,rl,il,t),i&&(e.getVertexAttribute(`uv`,s,cl),e.getVertexAttribute(`uv`,c,ll),e.getVertexAttribute(`uv`,l,ul),u.uv=new R().addScaledVector(cl,t.x).addScaledVector(ll,t.y).addScaledVector(ul,t.z)),a&&(e.getVertexAttribute(`uv1`,s,cl),e.getVertexAttribute(`uv1`,c,ll),e.getVertexAttribute(`uv1`,l,ul),u.uv1=new R().addScaledVector(cl,t.x).addScaledVector(ll,t.y).addScaledVector(ul,t.z)),o&&(e.getVertexAttribute(`normal`,s,al),e.getVertexAttribute(`normal`,c,ol),e.getVertexAttribute(`normal`,l,sl),u.normal=new z().addScaledVector(al,t.x).addScaledVector(ol,t.y).addScaledVector(sl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};co.getNormal(nl,rl,il,n.normal),u.face=n,u.barycoord=t}return u}var _l=class extends ii{constructor(e=null,t=1,n=1,r,i,a,o,s,c=D,l=D,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vl=class extends ns{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yl=new ui,bl=new ui,xl=[],Sl=new lo,Cl=new ui,wl=new H,Tl=new ls,El=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yl),Sl.copy(e.boundingBox).applyMatrix4(yl),this.boundingBox.union(Sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yl),Tl.copy(e.boundingSphere).applyMatrix4(yl),this.boundingSphere.union(Tl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wl.geometry=this.geometry,wl.material=this.material,wl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(n),e.ray.intersectsSphere(Tl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yl),bl.multiplyMatrices(n,yl),wl.matrixWorld=bl,wl.raycast(e,xl);for(let e=0,n=xl.length;e<n;e++){let n=xl[e];n.instanceId=i,n.object=this,t.push(n)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _l(new Float32Array(r*this.count),r,this.count,ye,se));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},eu=new ls,tu=new R(.5,.5),nu=new z,ru=class{constructor(e=new ec,t=new ec,n=new ec,r=new ec,i=new ec,a=new ec){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eu)}intersectsSprite(e){return eu.center.set(0,0,0),eu.radius=.7071067811865476+tu.distanceTo(e.center),eu.applyMatrix4(e.matrixWorld),this.intersectsSphere(eu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nu.x=r.normal.x>0?e.max.x:e.min.x,nu.y=r.normal.y>0?e.max.y:e.min.y,nu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new ui,au=class e{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ru),n[e].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ru),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ou=class extends ii{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},su=class extends ii{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cu=class extends ii{constructor(e,t,n=oe,r,i,a,o=D,s=D,c,l=_e,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ei(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lu=class extends cu{constructor(e,t=oe,n=301,r,i,a=D,o=D,s,c=_e){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},du=class e extends ys{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new as(c,3)),this.setAttribute(`normal`,new as(l,3)),this.setAttribute(`uv`,new as(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fu=class e extends ys{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new as(o,3)),this.setAttribute(`normal`,new as(s,3)),this.setAttribute(`uv`,new as(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pu=class e extends ys{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new as(a,3)),this.setAttribute(`normal`,new as(o,3)),this.setAttribute(`uv`,new as(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mu=class e extends ys{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new as(u,3)),this.setAttribute(`normal`,new as(d,3)),this.setAttribute(`uv`,new as(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hu=class e extends mu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new ui;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(L(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(L(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_u=class extends gu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vu=class extends _u{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function yu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var bu=new z,xu=new z,Su=new yu,Cu=new yu,wu=new yu,Tu=class extends gu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(xu.subVectors(r[0],r[1]).add(r[0]),c=xu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(bu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=bu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Su.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Cu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),wu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Su.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Cu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),wu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Su.calc(s),Cu.calc(s),wu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ed(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function td(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var nd=class extends gu{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(td(e,r.x,i.x,a.x,o.x),td(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rd=class extends gu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(td(e,r.x,i.x,a.x,o.x),td(e,r.y,i.y,a.y,o.y),td(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends gu{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends gu{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends gu{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ed(e,r.x,i.x,a.x),ed(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends gu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ed(e,r.x,i.x,a.x),ed(e,r.y,i.y,a.y),ed(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends gu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Eu(o,s.x,c.x,l.x,u.x),Eu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:vu,CatmullRomCurve3:Tu,CubicBezierCurve:nd,CubicBezierCurve3:rd,EllipseCurve:_u,LineCurve:id,LineCurve3:ad,QuadraticBezierCurve:od,QuadraticBezierCurve3:sd,SplineCurve:cd}),ud=class extends gu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ld[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ld[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},dd=class extends ud{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new id(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new od(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new nd(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new cd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new _u(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fd=class extends dd{constructor(e){super(e),this.uuid=sr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new dd().fromJSON(n))}return this}};function pd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=md(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=xd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return gd(a,o,n,s,c,l,0),o}function md(e,t,n,r,i){let a;if(i===yf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gf(i/r|0,e[i],e[i+1],a);return a&&cf(a,a.next)&&(_f(a),a=a.next),a}function hd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(cf(n,n.next)||sf(n.prev,n,n.next)===0)){if(_f(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function gd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ed(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?vd(e,r,i,a):_d(e))t.push(c.i,e.i,l.i),_f(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=yd(hd(e),t),gd(e,t,n,r,i,a,2)):o===2&&bd(e,t,n,r,i,a):gd(hd(e),t,n,r,i,a,1);break}}}function _d(e){let t=e.prev,n=e,r=e.next;if(sf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&af(i,s,a,c,o,l,m.x,m.y)&&sf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(sf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=tf(p,m,t,n,r),v=tf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&af(s,u,c,d,l,f,y.x,y.y)&&sf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&af(s,u,c,d,l,f,b.x,b.y)&&sf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&af(s,u,c,d,l,f,y.x,y.y)&&sf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&af(s,u,c,d,l,f,b.x,b.y)&&sf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function yd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!cf(r,i)&&lf(r,n,n.next,i)&&pf(r,i)&&pf(i,r)&&(t.push(r.i,n.i,i.i),_f(n),_f(n.next),n=e=i),n=n.next}while(n!==e);return hd(n)}function bd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&of(o,e)){let s=hf(o,e);o=hd(o,o.next),s=hd(s,s.next),gd(o,t,n,r,i,a,0),gd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function xd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=md(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(nf(o))}i.sort(Sd);for(let e=0;e<i.length;e++)n=Cd(i[e],n);return n}function Sd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Cd(e,t){let n=wd(e,t);if(!n)return t;let r=hf(n,e);return hd(r,r.next),hd(n,n.next)}function wd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(cf(e,n))return n;do{if(cf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&rf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);pf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Td(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Td(e,t){return sf(e.prev,e,t.prev)<0&&sf(t.next,e,e.next)<0}function Ed(e,t,n,r){let i=e;do i.z===0&&(i.z=tf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ef(i)}function ef(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function tf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function nf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function rf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function af(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&rf(e,t,n,r,i,a,o,s)}function of(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ff(e,t)&&(pf(e,t)&&pf(t,e)&&mf(e,t)&&(sf(e.prev,e,t.prev)||sf(e,t.prev,t))||cf(e,t)&&sf(e.prev,e,e.next)>0&&sf(t.prev,t,t.next)>0)}function sf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cf(e,t){return e.x===t.x&&e.y===t.y}function lf(e,t,n,r){let i=df(sf(e,t,n)),a=df(sf(e,t,r)),o=df(sf(n,r,e)),s=df(sf(n,r,t));return!!(i!==a&&o!==s||i===0&&uf(e,n,t)||a===0&&uf(e,r,t)||o===0&&uf(n,e,r)||s===0&&uf(n,t,r))}function uf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function df(e){return e>0?1:e<0?-1:0}function ff(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&lf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function pf(e,t){return sf(e.prev,e,e.next)<0?sf(e,t,e.next)>=0&&sf(e,e.prev,t)>=0:sf(e,t,e.prev)<0||sf(e,e.next,t)<0}function mf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function hf(e,t){let n=vf(e.i,e.x,e.y),r=vf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gf(e,t,n,r){let i=vf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _f(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var bf=class{static triangulate(e,t,n=2){return pd(e,t,n)}},xf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Sf(e),Cf(n,e);let a=e.length;t.forEach(Sf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Cf(n,t[e]);let o=bf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Sf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Cf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var wf=class e extends ys{constructor(e=new fd([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new as(r,3)),this.setAttribute(`uv`,new as(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Tf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;xf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];xf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||I(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],ne,re=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=k(t[e],t[r],t[i]);te.push(ne),re=re.concat(ne)}let j;if(p===0)j=xf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],A[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}j=xf.triangulateShape(e,t)}let ie=j.length,ae=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],re[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],re[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],A[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ie;e++){let n=j[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ie;e++){let n=j[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=j[e];ce(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=j[e];ce(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Ef(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ld[i.type]().fromJSON(i)),new e(r,t.options)}},Tf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function Ef(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ep=class e extends ys{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=L(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new as(a,3)),this.setAttribute(`uv`,new as(o,2)),this.setAttribute(`normal`,new as(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},tp=class e extends ys{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new as(p,3)),this.setAttribute(`normal`,new as(m,3)),this.setAttribute(`uv`,new as(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},np=class e extends ys{constructor(e=new fd([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new as(r,3)),this.setAttribute(`normal`,new as(i,3)),this.setAttribute(`uv`,new as(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;xf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];xf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=xf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return rp(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function rp(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ip=class e extends ys{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new as(p,3)),this.setAttribute(`normal`,new as(m,3)),this.setAttribute(`uv`,new as(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ap=class e extends ys{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new as(c,3)),this.setAttribute(`normal`,new as(l,3)),this.setAttribute(`uv`,new as(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function op(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cp(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sp(e){let t={};for(let n=0;n<e.length;n++){let r=op(e[n]);for(let e in r)t[e]=r[e]}return t}function cp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function lp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function up(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xr.workingColorSpace}var dp={clone:op,merge:sp},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mp=class extends nc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=op(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ai().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ui().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hp=class extends mp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gp=class extends nc{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new V(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_p=class extends nc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vp=class extends nc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yp=class extends nc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cp=class extends Sp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cn,endingEnd:cn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ln:i=e,o=2*t-n;break;case un:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ln:a=e,s=2*n-t;break;case un:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wp=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Tp=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ep=class extends Sp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nm(n,t,g,y,r);i[p]=em(x,o,_,b,m)}return i}};function em(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=em(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bp(t,this.TimeBufferType),this.values=bp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bp(e.times,Array),values:bp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xp(e.settings)&&(n.settings={inTangents:bp(e.settings.inTangents,Array),outTangents:bp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ep(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rn:t=this.InterpolantFactoryMethodDiscrete;break;case an:t=this.InterpolantFactoryMethodLinear;break;case on:t=this.InterpolantFactoryMethodSmooth;break;case sn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rn;case this.InterpolantFactoryMethodLinear:return an;case this.InterpolantFactoryMethodSmooth:return on;case this.InterpolantFactoryMethodBezier:return sn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xp(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xp(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===on,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function im(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function am(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rm.prototype.ValueTypeName=``,rm.prototype.TimeBufferType=Float32Array,rm.prototype.ValueBufferType=Float32Array,rm.prototype.DefaultInterpolation=an;var om=class extends rm{constructor(e,t,n){super(e,t,n)}};om.prototype.ValueTypeName=`bool`,om.prototype.ValueBufferType=Array,om.prototype.DefaultInterpolation=rn,om.prototype.InterpolantFactoryMethodLinear=void 0,om.prototype.InterpolantFactoryMethodSmooth=void 0;var sm=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}};sm.prototype.ValueTypeName=`color`;var cm=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}};cm.prototype.ValueTypeName=`number`;var lm=class extends Sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hr.slerpFlat(i,0,a,c-o,a,c,s);return i}},um=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lm(this.times,this.values,this.getValueSize(),e)}};um.prototype.ValueTypeName=`quaternion`,um.prototype.InterpolantFactoryMethodSmooth=void 0;var dm=class extends rm{constructor(e,t,n){super(e,t,n)}};dm.prototype.ValueTypeName=`string`,dm.prototype.ValueBufferType=Array,dm.prototype.DefaultInterpolation=rn,dm.prototype.InterpolantFactoryMethodLinear=void 0,dm.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}};fm.prototype.ValueTypeName=`vector`;var pm=class extends fa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mm=class extends pm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hm=new ui,gm=new z,_m=new z,vm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=ne,this.map=null,this.mapPass=null,this.matrix=new ui,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ru,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new ai(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gm.setFromMatrixPosition(e.matrixWorld),t.position.copy(gm),_m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ym=new z,bm=new hr,xm=new z,Sm=class extends fa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ui,this.projectionMatrix=new ui,this.projectionMatrixInverse=new ui,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ym,bm,xm),xm.x===1&&xm.y===1&&xm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ym,bm,xm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ym,bm,xm),xm.x===1&&xm.y===1&&xm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ym,bm,xm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cm=new z,wm=new R,Tm=new R,Em=class extends Sm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cm.x,Cm.y).multiplyScalar(-e/Cm.z),Cm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cm.x,Cm.y).multiplyScalar(-e/Cm.z)}getViewSize(e,t){return this.getViewBounds(e,wm,Tm),t.subVectors(Tm,wm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eh=class extends vm{constructor(){super(new Em(90,1,.5,500)),this.isPointLightShadow=!0}},th=class extends pm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nh=class extends Sm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends vm{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ih=class extends pm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fa.DEFAULT_UP),this.updateMatrix(),this.target=new fa,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ah=-90,oh=1,sh=class extends fa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Em(ah,oh,e,t);r.layers=this.layers,this.add(r);let i=new Em(ah,oh,e,t);i.layers=this.layers,this.add(i);let a=new Em(ah,oh,e,t);a.layers=this.layers,this.add(a);let o=new Em(ah,oh,e,t);o.layers=this.layers,this.add(o);let s=new Em(ah,oh,e,t);s.layers=this.layers,this.add(s);let c=new Em(ah,oh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends Em{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=uh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function uh(){this._document.hidden===!1&&this.reset()}var dh=RegExp(`[\\[\\]\\.:\\/]`,`g`),fh=`[^\\[\\]\\.:\\/]`,ph=`((?:WC+[\\/:])*)`.replace(`WC`,fh),mh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fh),hh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fh),gh=RegExp(`^`+ph+`([^\\[\\]:\\/]+)?`+mh+hh+`$`),_h=[`material`,`materials`,`bones`,`map`],vh=[`__proto__`,`constructor`,`prototype`],yh=class{constructor(e,t,n){let r=n||bh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dh,``)}static parseTrackName(e){let t=gh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_h.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vh.includes(r)||vh.includes(n.objectIndex)||vh.includes(i)||vh.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bh.Composite=yh,bh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bh.prototype.GetterByBindingType=[bh.prototype._getValue_direct,bh.prototype._getValue_array,bh.prototype._getValue_arrayElement,bh.prototype._getValue_toArray],bh.prototype.SetterByBindingTypeAndVersioning=[[bh.prototype._setValue_direct,bh.prototype._setValue_direct_setNeedsUpdate,bh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bh.prototype._setValue_array,bh.prototype._setValue_array_setNeedsUpdate,bh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bh.prototype._setValue_arrayElement,bh.prototype._setValue_arrayElement_setNeedsUpdate,bh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bh.prototype._setValue_fromArray,bh.prototype._setValue_fromArray_setNeedsUpdate,bh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xh=new ui,Sh=class{constructor(e,t,n=0,r=1/0){this.ray=new Cc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):I(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(e,t=!0,n=[]){return wh(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)wh(e[r],this,n,t);return n.sort(Ch),n}};function Ch(e,t){return e.distance-t.distance}function wh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)wh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Th(e,t,n,r){let i=Eh(r);switch(n){case me:return e*t;case ye:case be:return e*t/i.components*i.byteLength;case xe:case Se:return e*t*2/i.components*i.byteLength;case he:return e*t*3/i.components*i.byteLength;case ge:case Ce:return e*t*4/i.components*i.byteLength;case we:case Te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ee:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nt:case it:return Math.max(e,16)*Math.max(t,8)/4;case tt:case rt:return Math.max(e,8)*Math.max(t,8)/2;case at:case ot:case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case st:case ut:case M:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ft:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case N:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case mt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case P:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _t:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case bt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case St:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ct:case wt:case Tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Et:case en:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tn:case nn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eh(e){switch(e){case ne:case re:return{byteLength:1,components:1};case ie:case j:case ce:return{byteLength:2,components:1};case le:case ue:return{byteLength:2,components:4};case oe:case ae:case se:return{byteLength:4,components:1};case fe:case pe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function eg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function tg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ng={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},rg=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ou(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new du(5,5,5),i=new mp({name:`CubemapFromEquirect`,uniforms:op(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=k),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ig=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sh(1,10,null),this._boxMesh=new H(new du(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ag(e,t,n){return new rg(e,{minFilter:te,generateMipmaps:t,type:ce,colorSpace:pn,depthBuffer:n})}function og(e,t,n){return new mp({name:e,uniforms:t,vertexShader:ng.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sg(e){return og(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function cg(e){return og(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lg=256,ug=256,dg=512,fg=class{constructor(e){this._cubeMapGenerator=new ig(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ur(6/i),16),lg),o=Math.min(2*a,ug),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ag(a,!1,!1),n.texture.minFilter=k);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ur(n),ug),dg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ag(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pg(){return og(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},mg={basic:{uniforms:sp([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:ng.meshbasic_vert,fragmentShader:ng.meshbasic_frag},lambert:{uniforms:sp([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:ng.meshlambert_vert,fragmentShader:ng.meshlambert_frag},phong:{uniforms:sp([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ng.meshphong_vert,fragmentShader:ng.meshphong_frag},standard:{uniforms:sp([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ng.meshphysical_vert,fragmentShader:ng.meshphysical_frag},toon:{uniforms:sp([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:ng.meshtoon_vert,fragmentShader:ng.meshtoon_frag},matcap:{uniforms:sp([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:ng.meshmatcap_vert,fragmentShader:ng.meshmatcap_frag},points:{uniforms:sp([U.points,U.fog]),vertexShader:ng.points_vert,fragmentShader:ng.points_frag},dashed:{uniforms:sp([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ng.linedashed_vert,fragmentShader:ng.linedashed_frag},depth:{uniforms:sp([U.common,U.displacementmap]),vertexShader:ng.depth_vert,fragmentShader:ng.depth_frag},normal:{uniforms:sp([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:ng.meshnormal_vert,fragmentShader:ng.meshnormal_frag},sprite:{uniforms:sp([U.sprite,U.fog]),vertexShader:ng.sprite_vert,fragmentShader:ng.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ng.background_vert,fragmentShader:ng.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:ng.backgroundCube_vert,fragmentShader:ng.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ng.cube_vert,fragmentShader:ng.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ng.equirect_vert,fragmentShader:ng.equirect_frag},distance:{uniforms:sp([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ng.distance_vert,fragmentShader:ng.distance_frag},shadow:{uniforms:sp([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:ng.shadow_vert,fragmentShader:ng.shadow_frag}};mg.physical={uniforms:sp([mg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:ng.meshphysical_vert,fragmentShader:ng.meshphysical_frag};var hg={r:0,b:0,g:0},gg=new ui,_g=new B;_g.set(-1,0,0,0,1,0,0,0,1);function vg(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new fg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(hg,up(e)),n.buffers.color.setClear(hg.r,hg.g,hg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new du(1,1,1),new mp({name:`BackgroundCubeMaterial`,uniforms:op(mg.backgroundCube.uniforms),vertexShader:mg.backgroundCube.vertexShader,fragmentShader:mg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_g),l.material.toneMapped=xr.getTransfer(i.colorSpace)!==hn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new tp(2,2),new mp({name:`BackgroundMaterial`,uniforms:op(mg.background.uniforms),vertexShader:mg.background.vertexShader,fragmentShader:mg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xr.getTransfer(i.colorSpace)!==hn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function yg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function bg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Sg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ec,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cg=256,wg=3,Tg=20,Eg=256,e_=16,t_=3,n_=new z,r_=new V,i_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ig(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=n_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(r_));let h=new sh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cg,ur(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ag(e,!1,!1),n=Math.log2(e)-wg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ag(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=o_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/e_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-t_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Eg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function a_(){return og(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eg}u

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
	`)}function o_(){return og(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e_}},`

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
	`)}function s_(){return og(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function c_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new rg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new i_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new i_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function l_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&En(`WebGLRenderer: `+e+` extension not supported.`),t}}}function u_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?is:rs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function d_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function f_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function p_(e,t,n){let r=new WeakMap,i=new ai;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ci(h,p,m,u);g.type=se,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new R(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function m_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var h_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function g_(e,t,n,r,i,a){let o=new si(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ys;u.setAttribute(`position`,new as([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new as([0,2,0,0,2,0],2));let d=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new nh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new si(t,n,{type:ce,depthBuffer:!1,stencilBuffer:!1}),c=new si(t,n,{type:ce,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cu(t,n),a===!0&&(l.format=ve,l.type=de)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=h_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var __=new ii,v_=new cu(1,1),y_=new lu(1),b_=new ci,x_=new li,S_=new ou,C_=[],w_=[],T_=new Float32Array(16),E_=new Float32Array(9),e1=new Float32Array(4);function t1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=C_[i];if(a===void 0&&(a=new Float32Array(i),C_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function n1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function r1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function i1(e,t){let n=w_[t];n===void 0&&(n=new Int32Array(t),w_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function a1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(n1(n,t))return;e.uniform2fv(this.addr,t),r1(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(n1(n,t))return;e.uniform3fv(this.addr,t),r1(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(n1(n,t))return;e.uniform4fv(this.addr,t),r1(n,t)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(n1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),r1(n,t)}else{if(n1(n,r))return;e1.set(r),e.uniformMatrix2fv(this.addr,!1,e1),r1(n,r)}}function u1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(n1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),r1(n,t)}else{if(n1(n,r))return;E_.set(r),e.uniformMatrix3fv(this.addr,!1,E_),r1(n,r)}}function d1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(n1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),r1(n,t)}else{if(n1(n,r))return;T_.set(r),e.uniformMatrix4fv(this.addr,!1,T_),r1(n,r)}}function f1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(n1(n,t))return;e.uniform2iv(this.addr,t),r1(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(n1(n,t))return;e.uniform3iv(this.addr,t),r1(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(n1(n,t))return;e.uniform4iv(this.addr,t),r1(n,t)}}function g1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(n1(n,t))return;e.uniform2uiv(this.addr,t),r1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(n1(n,t))return;e.uniform3uiv(this.addr,t),r1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(n1(n,t))return;e.uniform4uiv(this.addr,t),r1(n,t)}}function b1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?b1(v_):__,n.setTexture2D(t||a,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||x_,i)}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?b1(y_):S_,n.setTextureCube(t||a,i)}function w1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||b_,i)}function T1(e){switch(e){case 5126:return a1;case 35664:return o1;case 35665:return s1;case 35666:return c1;case 35674:return l1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return h1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return w1}}function E1(e,t){e.uniform1fv(this.addr,t)}function e0(e,t){let n=t1(t,this.size,2);e.uniform2fv(this.addr,n)}function t0(e,t){let n=t1(t,this.size,3);e.uniform3fv(this.addr,n)}function n0(e,t){let n=t1(t,this.size,4);e.uniform4fv(this.addr,n)}function r0(e,t){let n=t1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i0(e,t){let n=t1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a0(e,t){let n=t1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o0(e,t){e.uniform1iv(this.addr,t)}function s0(e,t){e.uniform2iv(this.addr,t)}function c0(e,t){e.uniform3iv(this.addr,t)}function l0(e,t){e.uniform4iv(this.addr,t)}function u0(e,t){e.uniform1uiv(this.addr,t)}function d0(e,t){e.uniform2uiv(this.addr,t)}function f0(e,t){e.uniform3uiv(this.addr,t)}function p0(e,t){e.uniform4uiv(this.addr,t)}function m0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i),o;n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?b1(v_):__;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i);n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||x_,a[e])}function g0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i),o;n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?b1(y_):S_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _0(e,t,n){let r=this.cache,i=t.length,a=i1(n,i);n1(r,a)||(e.uniform1iv(this.addr,a),r1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||b_,a[e])}function v0(e){switch(e){case 5126:return E1;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return r0;case 35675:return i0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return s0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}var y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T1(t.type)}},b0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v0(t.type)}},x0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},S0=/(\w+)(\])?(\[|\.)?/g;function C0(e,t){e.seq.push(t),e.map[t.id]=t}function w0(e,t,n){let r=e.name,i=r.length;for(S0.lastIndex=0;;){let a=S0.exec(r),o=S0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){C0(n,l===void 0?new y0(s,e,t):new b0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new x0(s),C0(n,e)),n=e}}}var T0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);w0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function E0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ev=37297,tv=0;function nv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var rv=new B;function iv(e){xr._getMatrix(rv,xr.workingColorSpace,e);let t=`mat3( ${rv.elements.map(e=>e.toFixed(4))} )`;switch(xr.getTransfer(e)){case mn:return[t,`LinearTransferOETF`];case hn:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function av(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+nv(e.getShaderSource(t),r)}return i}var ov={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sv=new z;function cv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function lv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function uv(e){return e!==``}function dv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mv(e){return e.replace(pv,hv)}function hv(e,t){let n=ng[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return mv(n)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _v(e){return e.replace(gv,vv)}function vv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function yv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var bv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},xv={302:`ENVMAP_MODE_REFRACTION`},Sv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Cv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return bv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:xv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Sv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(uv).join(`
`),p=cv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uv).join(`
`)).length>0&&(g+=`
`)):(h=[yv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(uv).join(`
`),g=[yv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ng.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ov[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ng.colorspace_pars_fragment,function(e,t){let n=iv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xr.getLuminanceCoefficients(sv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sv.x.toFixed(4)}, ${sv.y.toFixed(4)}, ${sv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(uv).join(`
`)),o=mv(o),o=dv(o,n),o=fv(o,n),s=mv(s),s=dv(s,n),s=fv(s,n),o=_v(o),s=_v(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=E0(i,i.VERTEX_SHADER,v),x=E0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=av(i,b,`vertex`),n=av(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new T0(i,m),w=lv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ev)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wv=0,Tv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ev(e),t.set(e,n)),n}},Ev=class{constructor(e){this.id=wv++,this.code=e,this.usedTimes=0}};function ey(e,t,n,r,i,a){let o=new xi,s=new Tv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=mg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,j=!!i.map,ie=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,M=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,N=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(N=e.toneMapping);let mt=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,P={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?mt.length-1:null,envMapSize:oe?mt[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:M,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:M&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(j||M),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:N,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&xr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&xr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return P.vertexUv1s=c.has(1),P.vertexUv2s=c.has(2),P.vertexUv3s=c.has(3),c.clear(),P},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mg[t];n=dp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Cv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ty(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ny(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ry(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ny),r.length>1&&r.sort(t||ry),i.length>1&&i.sort(t||ry)}}}function ay(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new iy,e.set(t,[i])):n>=r.length?(i=new iy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function oy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function sy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var cy=0;function ly(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function uy(e){let t=new oy,n=sy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new ui,o=new ui;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ly);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=cy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function dy(e){let t=new uy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function fy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dy(e),t.set(n,[a])):r>=i.length?(a=new dy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
}`,hy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],gy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],_y=new ui,vy=new z,yy=new z;function by(e,t,n){let r=new ru,i=new R,a=new R,o=new ai,s=new vp,c=new yp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new mp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:py,fragmentShader:my}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ys;m.setAttribute(`position`,new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new H(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){F(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new si(i.x,i.y,{format:xe,type:ce,minFilter:k,magFilter:k,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new cu(i.x,i.y,se),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_e,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=D,d.map.depthTexture.magFilter=D}else l.isPointLight?(d.map=new rg(i.x),d.map.depthTexture=new lu(i.x,oe)):(d.map=new si(i.x,i.y),d.map.depthTexture=new cu(i.x,i.y,oe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_e,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=k,d.map.depthTexture.magFilter=k):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=D,d.map.depthTexture.magFilter=D);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),vy.setFromMatrixPosition(l.matrixWorld),e.position.copy(vy),yy.copy(e.position),yy.add(hy[t]),e.up.copy(gy[t]),e.lookAt(yy),e.updateMatrixWorld(),n.makeTranslation(-vy.x,-vy.y,-vy.z),_y.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_y,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new si(i.x,i.y,{format:xe,type:ce}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function xy(e,t){let n=new function(){let t=!1,n=new ai,r=null,i=new ai(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,re={},j=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new ai().fromArray(j),oe=new ai().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,re={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Sy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xn(`canvas`)}function v(e,t,n){let r=1,i=ot(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mn:xr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),j(e),ce(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),j(e),ue(e)}function ce(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let de=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function me(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?we(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let he={[w]:e.REPEAT,[T]:e.CLAMP_TO_EDGE,[E]:e.MIRRORED_REPEAT},ge={[D]:e.NEAREST,[O]:e.NEAREST_MIPMAP_NEAREST,[ee]:e.NEAREST_MIPMAP_LINEAR,[k]:e.LINEAR,[A]:e.LINEAR_MIPMAP_NEAREST,[te]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&En(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=D,s=s!==1003&&s!==1006&&a.mipmaps.length>0?O:D),e.texParameteri(n,e.TEXTURE_WRAP_S,he[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=fe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=xe(n.start,r.width,4),c=xe(t.start,r.width,4);n.start<=i+1&&a===c&&xe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=be(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xr.getPrimaries(xr.workingColorSpace),r=o.colorSpace===``?null:xr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=at(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ye(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=ne(o,r);if(o.isDepthTexture)h=C(o.format===ve,o.type),w&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&w&&n.texStorage2D(e.TEXTURE_2D,E,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(w&&n.texStorage2D(e.TEXTURE_2D,E,h,r.width,r.height),T&&Se(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(T){if(o.layerUpdates.size>0){let r=Th(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&w&&n.texStorage2D(e.TEXTURE_2D,E,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,h,r.width,r.height,r.depth),T){if(o.layerUpdates.size>0){let t=Th(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(w&&n.texStorage3D(e.TEXTURE_3D,E,h,r.width,r.height,r.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(w){if(x)n.texStorage2D(e.TEXTURE_2D,E,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<E;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(w||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&w){let t=ot(_[0]);n.texStorage2D(e.TEXTURE_2D,E,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(w){let t=ot(r);n.texStorage2D(e.TEXTURE_2D,E,h,t.width,t.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,o,s){if(o.image.length!==6)return;let c=be(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xr.getPrimaries(xr.workingColorSpace),r=o.colorSpace===``?null:xr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=at(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=ne(o,h),O;if(ye(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ve,o.type),T){if(w)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ot(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Te(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,rt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);it(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?me(i.depthTexture,0):pe(i.depthTexture,0);let u=c.__webglTexture,d=rt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)it(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function tt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)et(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?et(i.__webglFramebuffer[0],t,0):et(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let nt=[];function rt(e){return Math.min(i.maxSamples,e.samples)}function it(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function at(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=de;return e>=i.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=me,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&tt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),re(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&it(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=rt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ye(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Te(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ye(c,a),Te(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ye(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Te(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&tt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(it(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&nt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=it,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}m.clear(),d.clear()}}function Cy(e,t){return{convert:function(n,r=``){let i,a=xr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Ey=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mp({vertexShader:wy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new tp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e2=class extends nr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ey,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new R,C=null,w=null,T=new Em;T.viewport=new ai;let E=new Em;E.viewport=new ai;let D=[T,E],O=new ch,ee=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ha,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ha,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ha,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,k=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ve:_e,a=_.stencil?de:oe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new si(d.textureWidth,d.textureHeight,{format:ge,type:ne,depthTexture:new cu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new si(f.framebufferWidth,f.framebufferHeight,{format:ge,type:ne,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function j(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(ee!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ee=O.near,k=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;j(O,i);for(let e=0;e<a.length;e++)j(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,O,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=or*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ae=null,se=new eg;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Em,o.layers.enable(n),o.viewport=new ai,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new uu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},t2=new ui,n2=new B;n2.set(-1,0,0,0,1,0,0,0,1);function r2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(n2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,up(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function i2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var a2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),o2=null;function s2(){return o2===null&&(o2=new _l(a2,16,16,xe,ce),o2.name=`DFG_LUT`,o2.minFilter=k,o2.magFilter=k,o2.wrapS=T,o2.wrapT=T,o2.generateMipmaps=!1,o2.needsUpdate=!0),o2}var c2=class{constructor(e={}){let{canvas:t=Sn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ne}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ce,Se,be]),g=new Set([ne,oe,ie,de,le,ue]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,ee=null,k=null;this._outputColorSpace=fn;let A=0,re=0,j=null,ae=-1,se=null,fe=new ai,pe=new ai,me=null,he=new V(0),ge=0,_e=t.width,ve=t.height,ye=1,xe=null,we=null,Te=new ai(0,0,_e,ve),Ee=new ai(0,0,_e,ve),et=!1,tt=new ru,nt=new au,rt=!1,it=!1,at=new ui,ot=new z,st=new ai,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return j===null?ye:1}let M=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,N,mt,P,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),M===null){let t=`webgl2`;if((M=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),I(`WebGLRenderer: `+e.message),e}function sn(){ft=new l_(M),ft.init(),rn=new Cy(M,ft),pt=new xg(M,ft,e,rn),N=new xy(M,ft),pt.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),O=M.createFramebuffer(),ee=M.createFramebuffer(),k=M.createFramebuffer(),mt=new f_(M),P=new ty,ht=new Sy(M,ft,N,P,pt,rn,mt),gt=new c_(T),_t=new tg(M),an=new yg(M,_t),vt=new u_(M,_t,mt,an),yt=new m_(M,vt,_t,an,mt),en=new p_(M,pt,ht),wt=new Sg(P),bt=new ey(T,gt,ft,pt,an,wt),xt=new r2(T,P),St=new ay,Ct=new fy(ft),Et=new vg(T,gt,N,yt,p,s),Tt=new by(T,yt,pt),on=new i2(M,mt,pt,N),tn=new bg(M,ft,mt),nn=new d_(M,ft,mt),mt.programs=bt.programs,T.capabilities=pt,T.extensions=ft,T.properties=P,T.renderLists=St,T.shadowMap=Tt,T.state=N,T.info=mt}m!==1009&&(w=new g_(m,t.width,t.height,o,r,i));let cn=new e2(T,M);this.xr=cn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),N.viewport(fe.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),N.scissor(pe.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){N.setScissorTest(et=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=h.has(t)}if(e){let e=j.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,M.clearBufferuiv(M.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,M.clearBufferiv(M.COLOR,0,v))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),ht.dispose(),P.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,gn),cn.removeEventListener(`sessionend`,_n),yn.stop()};function ln(e){e.preventDefault(),wn(`WebGLRenderer: Context Lost.`),E=!0}function un(){wn(`WebGLRenderer: Context Restored.`),E=!1;let e=mt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),mt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),P.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=or(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=_t.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ut()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),rt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),it=this.localClippingEnabled,(rt=wt.init(this.clippingPlanes,it))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=P.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){yn.stop()}function _n(){yn.start()}let yn=new eg;yn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){hn=e,cn.setAnimationLoop(e),e===null?yn.stop():yn.start()},cn.addEventListener(`sessionstart`,gn),cn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(j===null||n)&&w.begin(T,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,j),x=Ct.get(e,C.length),x.init(t),x.state.textureUnits=ht.getTextureUnits(),C.push(x),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,vn,t.reversedDepth),it=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,it),b=St.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,T.sortObjects)}bn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(xe,we),(lt=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),rt===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(b,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&Et.render(e),xn(b,e,t)}j!==null&&re===0&&(ht.updateMultisampleRenderTarget(j),ht.updateRenderTargetMipmap(j)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),ae=-1,se=null,C.pop(),C.length>0?(x=C[C.length-1],ht.setTextureUnits(x.state.textureUnits),rt===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=yt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,st.z,s,t)}}else a.visible&&b.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),rt===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&N.viewport(fe.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new si(1,1,{generateMipmaps:!0,type:e?ce:ne,minFilter:te,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(he),(ge=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),lt&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),rt===!0&&wt.setGlobalState(T.clippingPlanes,r),Tn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(he,ge),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ct);let r=P.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=bt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e,t,n,r,i){let a=P.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=T0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e,t,n,r,i){t.isScene!==!0&&(t=ct),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=P.get(r),b=x.state.lights;if(rt===!0&&(it===!0||e!==se)){let t=e===se&&r.id===ae;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?rr(r,t,i,s,h):nr(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,ee=!1,k=w.getUniforms(),A=v.uniforms;if(N.useProgram(w.program)&&(ee=O=E=!0),r.id!==ae&&(ae=r.id,O=!0),E||se!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(M,`projectionMatrix`,e.projectionMatrix),k.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(M,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&k.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,ee=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(M,`sunShadowMap`,b.state.sunShadowMap,ht),b.state.directionalShadowMap.length>0&&k.setValue(M,`directionalShadowMap`,b.state.directionalShadowMap,ht),b.state.spotShadowMap.length>0&&k.setValue(M,`spotShadowMap`,b.state.spotShadowMap,ht),b.state.pointShadowMap.length>0&&k.setValue(M,`pointShadowMap`,b.state.pointShadowMap,ht)),i.isSkinnedMesh){k.setOptional(M,i,`bindMatrix`),k.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(M,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(k.setOptional(M,i,`batchingTexture`),k.setValue(M,`batchingTexture`,i._matricesTexture,ht),k.setOptional(M,i,`batchingIdTexture`),k.setValue(M,`batchingIdTexture`,i._indirectTexture,ht),k.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(M,`batchingColorTexture`,i._colorsTexture,ht));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=s2()),O){if(k.setValue(M,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&sr(A,ee),a&&r.fog===!0&&xt.refreshFogUniforms(A,a),xt.refreshMaterialUniforms(A,r,ye,ve,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}T0.upload(M,ir(v),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(T0.upload(M,ir(v),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(M,`center`,i.center),k.setValue(M,`modelViewMatrix`,i.modelViewMatrix),k.setValue(M,`normalMatrix`,i.normalMatrix),k.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}function sr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,A=t,re=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,N.viewport(fe),N.scissor(pe),N.setScissorTest(me),ae=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Te).multiplyScalar(ye).round(),pe.copy(Ee).multiplyScalar(ye).round(),me=et;if(n!==0&&(r=O),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(fe),N.scissor(pe),N.setScissorTest(me),i){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=P.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function L(e){let t=P.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=L(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=L(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await er(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ee),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,k);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){A=0,re=0,j=null,N.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xr._getDrawingBufferColorSpace(e),t.unpackColorSpace=xr._getUnpackColorSpace()}},l2=(e,t,n,r,i,a,o,s=!1)=>({id:e,name:t,kind:n,cost:r,price:i,level:a,licence:o,fragile:s}),u2=[l2(`pao`,`Pão francês`,`banca`,50,100,1,0,!0),l2(`banana`,`Banana`,`banca`,150,300,1,0,!0),l2(`arroz`,`Arroz`,`shelf`,500,900,1,0),l2(`cafe`,`Café`,`shelf`,700,1200,1,0),l2(`feijao`,`Feijão`,`shelf`,400,750,1,3e3),l2(`leite`,`Leite`,`fridge`,300,550,1,3e3),l2(`tomate`,`Tomate`,`banca`,200,400,2,4e3,!0),l2(`guarana`,`Guaraná`,`fridge`,250,450,2,5e3),l2(`pacoca`,`Paçoca`,`shelf`,100,250,2,4e3),l2(`laranja`,`Laranja`,`banca`,150,300,3,6e3),l2(`queijo`,`Queijo minas`,`fridge`,900,1600,3,12e3),l2(`farofa`,`Farofa`,`shelf`,300,550,3,8e3),l2(`coxinha`,`Coxinha`,`banca`,300,600,4,14e3,!0),l2(`picole`,`Picolé`,`fridge`,250,500,4,14e3,!0),l2(`sabao`,`Sabão em pó`,`shelf`,600,1050,5,18e3),l2(`milho`,`Milho verde`,`banca`,250,450,5,18e3),l2(`brigadeiro`,`Brigadeiro`,`banca`,150,350,6,22e3,!0),l2(`goiabada`,`Goiabada`,`shelf`,350,650,8,26e3),l2(`acai`,`Açaí`,`fridge`,500,900,11,32e3),l2(`pipoca`,`Pipoca`,`shelf`,150,350,16,38e3,!0),l2(`pamonha`,`Pamonha`,`banca`,300,600,18,42e3)],d2=e=>u2.find(t=>t.id===e),f2=(e,t,n,r,i,a=1,o=0,s=0)=>({id:e,name:t,kind:n,cost:r,price:i,level:a,licence:o,...s&&{old:s}}),p2=[f2(`b_pao`,`Pão francês`,`forno`,300,200),f2(`b_queijo`,`Pão de queijo`,`forno`,600,350),f2(`b_bolo`,`Bolo de fubá`,`forno`,900,450,3,6e3),f2(`b_sonho`,`Sonho`,`forno`,1100,550,4,1e4),f2(`b_coxinha`,`Coxinha`,`forno`,1300,650,5,15e3),f2(`b_pudim`,`Pudim de pão`,`forno`,1400,800,6,2e4,4),f2(`b_torrada`,`Torrada`,`forno`,100,250,1,0,4),f2(`d_cafe`,`Cafezinho`,`copo`,60,300),f2(`d_espresso`,`Espresso`,`copo`,80,350),f2(`d_pingado`,`Pingado`,`copo`,100,400,3,5e3),f2(`d_suco`,`Suco de laranja`,`copo`,180,600,4,12e3),f2(`d_capu`,`Cappuccino`,`copo`,200,700,3,8e3),f2(`d_gelado`,`Café gelado`,`copo`,220,750,4,11e3),f2(`d_choco`,`Chocolate quente`,`copo`,240,800,9,24e3),f2(`d_vitamina`,`Vitamina de banana`,`copo`,250,850,14,34e3)],m2=e=>p2.find(t=>t.id===e),h2=[{id:`hotel`,floor:`4`,name:`Hotel`,text:`Quartos para arrumar e hóspedes que vêm de longe.`},{id:`restaurante`,floor:`3`,name:`Restaurante`,text:`Pratos montados conforme o pedido e um salão para cuidar.`},{id:`padaria`,floor:`2`,name:`Padaria e cafeteria`,text:`De madrugada você faz o pão. De dia, toca o sino e recebe quem quer sentar e tomar um café.`},{id:`mercado`,floor:`1`,name:`Mercadinho`,text:`Onde tudo começou.`},{id:`bar`,floor:`-1`,name:`Barzinho`,text:`Petiscos, bebida gelada e música ao vivo à noite, no subsolo.`}],g2={shelf:{name:`Prateleira`,desc:`8 espaços para mercearia seca`,cost:6e3,sections:8},fridge:{name:`Geladeira`,desc:`8 espaços para gelados`,cost:9e3,sections:8},banca:{name:`Banca`,desc:`4 espaços para feira e padaria`,cost:5e3,sections:4}},_2=e=>4.1+e*2.12,v2=e=>({x:_2(e),z:-4.5,standZ:-3.45,wall:!0}),y2=e=>({x:_2(e),z:-.75,standZ:-1.85,wall:!1}),b2=[v2(0),v2(1),v2(2),y2(0),y2(1),y2(2),y2(3),y2(4),y2(5),v2(3),v2(4),v2(5)],x2={cashier:{name:`Dona Neide`,desc:`Atende o caixa quando você não está lá`,cost:25e3,level:3},stocker:{name:`Seu Zé`,desc:`Repõe as prateleiras com o que há no estoque`,cost:35e3,level:4}},S2=[{id:`creme`,group:`wall`,name:`Parede creme`,cost:0,color:`#f9e6bd`},{id:`rosa`,group:`wall`,name:`Parede rosa`,cost:4e3,color:`#f5bdb4`},{id:`agua`,group:`wall`,name:`Parede verde-água`,cost:4e3,color:`#a9d6c2`},{id:`ceu`,group:`wall`,name:`Parede azul-céu`,cost:4e3,color:`#a8d0ec`},{id:`caquinho`,group:`floor`,name:`Piso caquinho`,cost:8e3,color:`#c4513d`},{id:`ladrilho`,group:`floor`,name:`Ladrilho hidráulico`,cost:8e3,color:`#5c86b0`},{id:`taco`,group:`floor`,name:`Taco de madeira`,cost:0,color:`#d79c6c`},{id:`junina`,group:`flags`,name:`Bandeirinhas de festa junina`,cost:6e3,color:`#f2b632`},{id:`xadrez`,group:`floor`,name:`Piso xadrez`,cost:2e4,color:`#7fb5a3`,level:13},{id:`luzes`,group:`lights`,name:`Varal de luzinhas`,cost:3e4,color:`#ffe08a`,level:17}],C2=[{licence:`feijao`},{fixture:`fridge`,n:1},{licence:`leite`},{licence:`guarana`},{licence:`tomate`},{fixture:`banca`,n:2},{licence:`pacoca`},{licence:`laranja`},{staff:`cashier`},{place:`padaria`},{fixture:`shelf`,n:2},{licence:`queijo`},{licence:`farofa`},{staff:`stocker`},{licence:`coxinha`},{fixture:`banca`,n:3},{licence:`picole`},{licence:`sabao`},{licence:`milho`},{fixture:`fridge`,n:2},{licence:`brigadeiro`},{fixture:`banca`,n:4},{fixture:`shelf`,n:3},{fixture:`banca`,n:6},{fixture:`fridge`,n:3},{licence:`goiabada`},{licence:`acai`},{licence:`pipoca`},{licence:`pamonha`}],w2=2500,T2=(e,t)=>b2.findIndex((n,r)=>n.wall===(t!==`banca`)&&!e.fixtures.some(e=>e.slot===r)),E2=T2;function e4(e,t,n,r,i,a){let o=fb(e);return o<a?{step:t,text:`Chegar ao nível ${o+1}`,icon:`i_estrela`,have:e.xp-db(o),need:db(o+1)-db(o),unit:`xp`,ready:!1}:{step:t,text:n,icon:r,have:Math.min(e.money,i),need:i,unit:`money`,ready:e.money>=i+w2,tight:e.money>=i&&e.money<i+2500}}function t4(e){let t=t6(e);return t&&e4(e,null,t.text,t.icon,t.cost,t.level)}function n4(e){for(let t of C2){let n,r,i,a=1;if(`licence`in t){if(e.licences.includes(t.licence))continue;let o=d2(t.licence);n=`Liberar ${o.name.toLowerCase()}`,r=o.id,i=o.licence,a=o.level}else if(`place`in t){if(e.bakery.owned)continue;n=`Abrir a padaria no 2º andar`,r=`i_rua`,i=C4.cost,a=C4.level}else if(`staff`in t){if(e.staff.includes(t.staff))continue;let o=x2[t.staff];n=`Contratar ${o.name}`,r=`i_equipe`,i=o.cost,a=o.level}else{if(e.fixtures.filter(e=>e.kind===t.fixture).length>=t.n||T2(e,t.fixture)<0)continue;n=`Montar ${{shelf:`uma prateleira`,fridge:`uma geladeira`,banca:`uma banca`}[t.fixture]}`,r=`i_melhorias`,i=yb(e,t.fixture)}return e4(e,t,n,r,i,a)}return null}var r4={assar:{goal:3,reward:1200},mesa:{goal:4,reward:1300},sino:{goal:3,reward:1400},salao:{goal:4,reward:1500},repor:{goal:30,reward:1200},clientes:{goal:10,reward:1500},caixa:{goal:4,reward:1500},gorjeta:{goal:2,reward:1800},abrir:{goal:3,reward:1e3},vender:{goal:8,reward:0},pedido:{goal:1,reward:1e3},carinho:{goal:3,reward:600}};function i4(e){switch(e.id){case`assar`:return`Tirar ${e.goal} fornadas na padaria`;case`mesa`:return`Atender ${e.goal} clientes nas mesas`;case`sino`:return`Tocar o sino do pão quentinho ${e.goal} vezes`;case`salao`:return`Servir ${e.goal} bandejas sem faltar nada`;case`repor`:return`Repor ${e.goal} produtos nas prateleiras`;case`clientes`:return`Atender ${e.goal} clientes`;case`caixa`:return`Passar ${e.goal} clientes no caixa com as suas mãos`;case`gorjeta`:return`Ganhar ${e.goal} gorjetas com sacola caprichada`;case`abrir`:return`Abrir ${e.goal} caixas do atacado`;case`vender`:return`Vender ${e.goal} unidades de ${d2(e.product).name.toLowerCase()}`;case`pedido`:return`Entregar um pedido da vizinhança`;case`carinho`:return`Fazer carinho no caramelo ${e.goal} vezes`}}var a4=e=>e.product??{assar:`i_forno`,mesa:`d_cafe`,salao:`d_capu`,sino:`i_sino`,repor:`arroz`,clientes:`i_equipe`,caixa:`i_caixa`,gorjeta:`i_moeda`,abrir:`i_atacado`,vender:`pao`,pedido:`v_cida`,carinho:`i_dog`}[e.id];function o4(e,t=Math.random){for(;e.missions.length<3;){let n=Object.keys(r4).filter(t=>!e.missions.some(e=>e.id===t)&&!e.lastMissions.includes(t)&&(e.bakery.owned||![`assar`,`mesa`,`sino`,`salao`].includes(t))),r=n[Math.floor(t()*n.length)],{goal:i,reward:a}=r4[r],o={id:r,goal:i,reward:a,done:0};if(r===`vender`){let n=gb(e),r=n.length?n:e.licences;o.product=r[Math.floor(t()*r.length)],o.reward=Math.max(400,Math.round(d2(o.product).price*i*.35/50)*50)}e.missions.push(o)}e.lastMissions=[]}function s4(e,t,n=1,r){for(let i of e.missions)i.id!==t||i.product&&i.product!==r||(i.done=Math.min(i.goal,i.done+n))}var c4=e=>e.done>=e.goal;function l4(e,t){let n=e.missions[t];return!n||!c4(n)?0:(e.missions.splice(t,1),e.lastMissions.push(n.id),e.money+=n.reward,e.xp+=8,e.today.extra+=n.reward,n.reward)}var u4=e=>{let t=Math.floor(e*6)*10;return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},d4=e=>e>=16.5&&e<18.8,f4={cida:{name:`Dona Cida`,thanks:`Deus te pague, meu bem!`,look:{skin:`#e5ad82`,hair:`#8d8d95`,style:2,shirt:`#7d5fd0`,pants:`#5a4a6b`}},osvaldo:{name:`Seu Osvaldo`,thanks:`Coisa boa! O dominó agradece.`,look:{skin:`#6e4229`,hair:`#d9d4cc`,style:0,shirt:`#3aa57e`,pants:`#b98a5c`,cap:`#fff0c9`,hat:`straw`}},juninho:{name:`Juninho`,thanks:`Valeu demais!`,look:{skin:`#c98a5c`,hair:`#2a1c18`,style:3,shirt:`#f5bd3c`,pants:`#3f69a8`}},ivone:{name:`Nonna Ivone`,thanks:`Que beleza! Vou guardar um prato.`,look:{skin:`#f6cfae`,hair:`#efe6d6`,style:2,shirt:`#ee6a50`,pants:`#35303f`}},marli:{name:`Professora Marli`,thanks:`A turma vai adorar!`,look:{skin:`#9b623e`,hair:`#2a1c18`,style:1,shirt:`#3f9bd4`,pants:`#efe6d6`}},lu:{name:`Tia Lu`,thanks:`Você salvou a quermesse!`,look:{skin:`#ffdcc2`,hair:`#b5452c`,style:4,shirt:`#f07fa5`,pants:`#5a6b3c`}},jorge:{name:`Seu Jorge`,level:7,thanks:`Essa eu ponho na manchete!`,look:{skin:`#8a5636`,hair:`#5b5560`,style:0,shirt:`#e8dcc0`,pants:`#4a5a78`,cap:`#3f69a8`,hat:`cap`}},zuleica:{name:`Dona Zuleica`,level:15,thanks:`Ficou um doce, igual a você!`,look:{skin:`#b97a50`,hair:`#3a2420`,style:4,shirt:`#ffc53d`,pants:`#8c4a6b`,apron:!0}}},p4=(e,t,n,r)=>({id:e,who:t,text:n,items:r}),m4=[p4(`visita`,`cida`,`Vem visita hoje e não posso ficar sem café.`,{cafe:3}),p4(`domino`,`osvaldo`,`É o lanche da turma do dominó.`,{pao:6,cafe:1}),p4(`vitamina`,`juninho`,`A mãe vai bater vitamina pra rua toda.`,{banana:5}),p4(`forno`,`ivone`,`Arroz de forno pra família inteira!`,{arroz:4}),p4(`excursao`,`marli`,`Amanhã tem excursão da escola.`,{banana:5,pao:6}),p4(`feijoada`,`cida`,`Sábado é dia de feijoada lá em casa.`,{feijao:4,arroz:2}),p4(`molho`,`ivone`,`Molho de domingo se faz com tomate de verdade.`,{tomate:8}),p4(`pingado`,`osvaldo`,`Pingado bom começa no leite.`,{leite:3,cafe:2}),p4(`festinha`,`juninho`,`Vai ter festinha lá na garagem!`,{guarana:6}),p4(`pudim`,`cida`,`Prometi um pudim pros netos.`,{leite:4}),p4(`quermesse`,`lu`,`É pra barraca de doces da quermesse.`,{pacoca:8}),p4(`suco`,`marli`,`Suco fresquinho pra turma.`,{laranja:8}),p4(`mineiro`,`osvaldo`,`Queijo com goiabada, conhece coisa melhor?`,{queijo:2}),p4(`churrasco`,`juninho`,`Churrasco sem farofa não dá.`,{farofa:3,guarana:3}),p4(`time`,`juninho`,`O time ganhou, picolé pra todo mundo!`,{picole:7}),p4(`lanche`,`lu`,`Lanche da tarde com as amigas.`,{coxinha:6,guarana:2}),p4(`faxina`,`ivone`,`Hoje é dia de faxina geral.`,{sabao:3}),p4(`bolo`,`lu`,`Bolo de milho pra vender na praça.`,{milho:5,leite:2}),p4(`aniversario`,`marli`,`Aniversário surpresa na sala dos professores!`,{brigadeiro:10,guarana:2}),p4(`jornal`,`jorge`,`A banca de jornal abre antes do sol.`,{cafe:2,pao:4}),p4(`pescaria`,`jorge`,`Domingo tem pescaria na represa.`,{goiabada:3,pao:6}),p4(`cruzadinha`,`jorge`,`Tarde de palavras cruzadas pede um lanchinho.`,{banana:4,leite:2}),p4(`acaizada`,`juninho`,`Depois do futebol, açaí na calçada!`,{acai:5}),p4(`docinhos`,`zuleica`,`Encomenda de docinhos pra semana toda.`,{leite:5,pacoca:5}),p4(`romeu`,`zuleica`,`Vou fazer torta de Romeu e Julieta.`,{goiabada:4,queijo:2}),p4(`casamento`,`zuleica`,`Tem casamento na paróquia, e o doce é comigo!`,{brigadeiro:12}),p4(`cinema`,`marli`,`Vai ter cinema no pátio da escola.`,{pipoca:6,guarana:2}),p4(`pamonhada`,`lu`,`Tarde de pamonha na varanda, vem também!`,{pamonha:6})],h4=e=>m4.find(t=>t.id===e),g4=[{id:`feira`,name:`Dia de feira`,banner:`HOJE É DIA DE FEIRA`,text:`O bairro acorda cedo atrás de fruta e pão fresquinho.`,wants:[`banana`,`pao`,`tomate`,`laranja`,`milho`],bakes:[`b_pao`,`b_queijo`,`d_pingado`],flags:[`#6cb35c`,`#ffc83d`,`#ff8f4a`,`#fff6e6`],sky:`#a5d8f0`,crowd:{hat:`bucket`,hatChance:.45}},{id:`junina`,name:`Festa junina`,banner:`ARRAIÁ DO MERCADINHO`,text:`Tem quadrilha na rua, e ninguém dança de barriga vazia.`,wants:[`arroz`,`milho`,`pacoca`,`guarana`,`coxinha`,`brigadeiro`,`pamonha`],bakes:[`b_bolo`,`b_coxinha`,`b_queijo`],flags:[`#ff6f5c`,`#ffd23f`,`#4fa3dc`,`#5fb878`,`#ff8fb5`],sky:`#f6b18c`,crowd:{shirts:[`#d9483c`,`#3f69a8`,`#e08a2c`,`#3f8f5c`,`#c2508a`],hat:`straw`,hatChance:.8}},{id:`calor`,name:`Dia de calorão`,banner:`CALORÃO: TEM GELADO`,text:`Quarenta graus na sombra. O pessoal quer se refrescar.`,wants:[`banana`,`guarana`,`picole`,`laranja`,`leite`,`acai`],bakes:[`d_suco`,`d_gelado`,`b_queijo`,`b_sonho`],flags:[`#5db7ea`,`#ffffff`,`#ffd23f`],sky:`#7fd0f7`,crowd:{hat:`bucket`,hatChance:.75}},{id:`jogo`,name:`Dia de jogo`,banner:`HOJE TEM JOGO!`,text:`O bairro vai se juntar pra ver o jogo, e torcida dá fome.`,wants:[`pao`,`guarana`,`coxinha`,`farofa`,`pacoca`,`pipoca`],bakes:[`b_coxinha`,`b_queijo`,`b_pao`],flags:[`#3aa05a`,`#ffd83d`,`#3f7fd0`],sky:`#a5d8f0`,crowd:{shirts:[`#ffd83d`,`#ffd83d`,`#3aa05a`,`#3f7fd0`],hat:`cap`,hatChance:.4}}],_4=3,v4=e=>e%_4?null:g4[(e/_4-1)%g4.length];function y4(e){let t=(_4-e%_4)%_4;return{festa:v4(e+t),days:t}}var b4=[{id:`friagem`,name:`Manhã fria`,clue:`Esfriou de noite. O bairro acordou querendo um café da manhã quentinho e reforçado.`,market:[`cafe`,`pao`,`leite`],bakery:[`b_pao`,`d_cafe`,`d_pingado`,`d_capu`,`d_choco`],move:0},{id:`excursao`,name:`Excursão da escola`,clue:`A criançada vai passear e cada um leva o próprio lanche. Nada que faça sujeira na mochila!`,market:[`banana`,`pacoca`,`guarana`,`laranja`],bakery:[`b_queijo`,`b_sonho`,`d_suco`],move:2},{id:`almoco`,name:`Almoço em família`,clue:`Tem panela grande no fogão em toda casa da rua, e a mesa precisa de acompanhamento e sobremesa.`,market:[`arroz`,`feijao`,`tomate`,`farofa`,`goiabada`],bakery:[`b_pao`,`b_pudim`,`b_bolo`],move:1},{id:`chuva`,name:`Chuva o dia todo`,clue:`Pouca gente vai sair de casa. Quem sair quer encher a despensa, e a tarde pede um lanchinho com café.`,market:[`arroz`,`cafe`,`leite`,`sabao`],bakery:[`b_bolo`,`b_queijo`,`d_cafe`,`d_capu`,`d_choco`],move:-3,big:!0},{id:`saude`,name:`Campanha do postinho`,clue:`O postinho de saúde passou recomendando comida leve e muita fruta. O bairro prometeu obedecer, pelo menos hoje.`,market:[`banana`,`laranja`,`tomate`,`milho`],bakery:[`b_torrada`,`d_suco`,`b_queijo`,`d_vitamina`],move:0},{id:`aniversario`,name:`Aniversário na rua de baixo`,clue:`Todo mundo foi convidado e ninguém quer chegar de mãos vazias. Depois do parabéns, sempre passam um café.`,market:[`guarana`,`brigadeiro`,`coxinha`,`pacoca`,`cafe`],bakery:[`b_coxinha`,`b_bolo`,`b_sonho`,`b_queijo`],move:1},{id:`mutirao`,name:`Mutirão na praça`,clue:`O bairro inteiro vai pintar a praça. É muita gente, e todos querem algo para comer com uma mão só.`,market:[`pao`,`banana`,`guarana`],bakery:[`b_queijo`,`b_coxinha`,`b_pao`,`d_suco`,`d_gelado`],move:3}];function x4(e){let t=v4(e);if(t)return{id:t.id,name:t.name,clue:t.text,market:t.wants,bakery:t.bakes,move:4};let n=b4.length,r=e-1-Math.floor(e/_4),i=Math.floor(r/n);return b4[(r%n*(1+i%3)+i)%n]}var S4=()=>({owned:!1,menu:[`b_pao`,`b_queijo`,`b_torrada`,`d_cafe`,`d_espresso`],ready:{},dough:[,,,,].fill(null),ovens:[null],hot:{},news:0,old:4,tables:2,helper:!1,best:0,board:[]}),C4={cost:25e3,level:3},w4=4.5,T4=e=>e>=16&&e<19;function E4(e,t){let n=Math.min(e.money,t);e.money-=n,e.today.stock+=n,e.today.baked=(e.today.baked??0)+n}var e3=(e,t)=>e.bakery.ready[t]??0;function t3(e,t,n=[]){let r=n.reduce((e,t)=>e+(m2(t).old??0),m2(t).old??0);return m2(t).old&&e.bakery.old<r?`ontem`:e.bakery.dough.filter(e=>!e).length>n.length?null:`estante`}function n3(e,t){let n=m2(t);if(!e.bakery.menu.includes(t)||n.kind!==`forno`||t3(e,t))return-1;let r=e.bakery.dough.indexOf(null);return E4(e,n.cost),e.bakery.old-=n.old??0,e.bakery.dough[r]={id:t,left:n.old?0:11},r}function r3(e,t){let n=e.bakery,r=n.dough[t],i=n.ovens.indexOf(null);return!r||r.left>0||r.baked||i<0?-1:(n.dough[t]=null,n.ovens[i]={id:r.id,left:8},i)}var i3=(e,t)=>e3(e,t)+6<=12;function a3(e,t){let n=e.bakery.ovens[t];return!n||n.left>0||!i3(e,n.id)?null:(e.bakery.ovens[t]=null,e.bakery.ready[n.id]=e3(e,n.id)+6,s4(e,`assar`),n.id)}function o3(e,t){let n=e.bakery,r=n.ovens[t],i=n.dough.indexOf(null);return!r||r.left>0||i<0?-1:(n.ovens[t]=null,n.dough[i]={id:r.id,left:0,baked:!0},s4(e,`assar`),i)}function s3(e,t){let n=e.bakery.dough[t];return!n?.baked||!i3(e,n.id)?null:(e.bakery.dough[t]=null,e.bakery.ready[n.id]=e3(e,n.id)+6,n.id)}function c3(e,t){let n=e.bakery;n.hot[t]={n:Math.min(e3(e,t),(n.hot[t]?.n??0)+6),left:50},n.news+=6}var l3=e=>Object.values(e.bakery.hot).reduce((e,t)=>e+t.n,0);function u3(e,t,n=1){let r=e.bakery,i=0;for(let e of r.dough)e&&(e.left=Math.max(0,e.left-t*n));for(let e of r.ovens)e&&e.left>0&&(e.left=Math.max(0,e.left-t))===0&&i++;for(let e in r.hot)(r.hot[e].left-=t)<=0&&delete r.hot[e];return r.news=Math.min(r.news,l3(e)),i}function d3(e,t){if(e3(e,t)<=0)return!1;let n=e.bakery.hot[t];return e.bakery.ready[t]--,n?(--n.n<=0&&delete e.bakery.hot[t],`quente`):`frio`}function f3(e,t,n=0){if(!e.bakery.news)return 0;let r=Math.min(14,Math.max(1,Math.round(e.bakery.news*.55*(T4(t)?1.7:1)*.6**n)));return e.bakery.news=0,s4(e,`sino`),r}function p3(e,t){E4(e,m2(t).cost)}var m3=e=>e.reduce((e,t)=>e+m2(t).price,0);function h3(e,t){e.money+=m3(t),e.xp+=Math.min(4,t.length)+2,s4(e,`clientes`)}function g3(e,t=!1,n=Math.random){let r=e.bakery,i=e=>e[Math.floor(n()*e.length)],a=r.menu.filter(e=>m2(e).kind===`copo`),o=Object.keys(r.hot),s=r.menu.filter(e=>m2(e).kind===`forno`),c=s.filter(t=>e3(e,t)>0),l=c.length?c:s,u=x4(e.day).bakery.filter(e=>r.menu.includes(e)),d=(e,t)=>{let r=u.filter(t=>m2(t).kind===e);return i(r.length&&n()<.6?r:t)};if(t)return[i(o.length?o:l),i(o.length&&n()<.7?o:l),...n()<.3?[i(a)]:[]];let f=n()<.85?[d(`forno`,l)]:[];return(!f.length||n()<.65)&&f.push(d(`copo`,a)),n()<.45&&f.push(d(`forno`,l)),f}function _3(e,t,n=!0,r=!1){let i=r?[]:x4(e.day).bakery,a={...e.bakery.ready},o=[],s=[];for(let e of t){if(m2(e).kind===`copo`){o.push(e);continue}let t=a[e]>0?e:n?p2.find(e=>a[e.id]>0)?.id:void 0;t&&(a[t]--,o.push(t)),t===e||t&&!i.includes(e)||s.includes(e)||s.push(e)}return{got:o,missing:s}}var v3=e=>Math.min(17,7+Math.floor(fb(e)/2)+e.bakery.tables-2),y3=(e,t)=>Array(t).fill(e),b3=[{who:`cida`,wants:y3(`b_queijo`,4),text:`Meus quatro pães de queijo, meu bem!`},{who:`juninho`,wants:[...y3(`b_pao`,3),`b_queijo`],text:`A mãe mandou buscar três pãezinhos!`},{who:`marli`,wants:y3(`b_bolo`,3),text:`Bolo de fubá para a sala dos professores!`},{who:`ivone`,wants:[`b_pao`,`b_pao`,`d_cafe`],text:`Dois pãezinhos e um café, tesoro.`},{who:`lu`,wants:y3(`b_sonho`,3),text:`Três sonhos, que hoje eu mereço!`},{who:`jorge`,wants:[`b_queijo`,`b_queijo`,`d_cafe`],text:`O de sempre: dois pães de queijo e um cafezinho.`},{who:`zuleica`,wants:y3(`b_pudim`,2),text:`Dois pudins, para eu comparar com o meu!`}];function x3(e){let t=b3.filter(t=>fb(e)>=(f4[t.who].level??1)&&t.wants.every(t=>e.bakery.menu.includes(t)));return[{who:`osvaldo`,wants:y3(`b_pao`,6),text:`Bom dia! Os meus seis pãezinhos.`},t[e.day%t.length]]}var S3=e=>Object.values(e.bakery.ready).reduce((e,t)=>e+t,0)+(e.bakery.dough.filter(e=>e?.baked).length+e.bakery.ovens.filter(e=>e).length)*6;function C3(e){let t=e.bakery,n=e3(e,`b_pao`);return t.old=Math.min(24,t.old+n),t.ready.b_pao=0,t.hot={},t.news=0,n}function w3(e,t){let n=e.bakery;return t===`forno`?{name:n.ovens.length>=3?`Forno grande`:`Forno maior`,desc:`Mais uma fornada ao mesmo tempo`,cost:n.ovens.length>1?2e4:9e3,level:n.ovens.length>1?5:3,done:n.ovens.length>=3}:t===`mesa`?{name:n.tables>=6?`Mesas do salão`:`Mais uma mesa`,desc:`Mais gente vem tomar café no salão`,cost:6e3+(n.tables-2)*3e3,level:3,done:n.tables>=6}:{name:`Bia`,desc:`Atende o balcão sozinha, enquanto você cuida do forno e das mesas`,cost:22e3,level:5,done:n.helper}}function T3(e,t){let n=w3(e,t);return!e.bakery.owned||n.done||fb(e)<n.level||!pb(e,n.cost)?!1:(t===`forno`?e.bakery.ovens.push(null):t===`mesa`?e.bakery.tables++:e.bakery.helper=!0,!0)}function E3(e,t){let n=m2(t);return!e.bakery.owned||e.bakery.menu.includes(t)||fb(e)<n.level||!pb(e,n.licence)?!1:(e.bakery.menu.push(t),!0)}var e6=[{recipe:`d_pingado`},{up:`forno`,n:2},{recipe:`b_bolo`},{recipe:`d_capu`},{up:`mesa`,n:3},{recipe:`b_sonho`},{recipe:`d_suco`},{recipe:`d_gelado`},{up:`bia`},{recipe:`b_coxinha`},{up:`forno`,n:3},{up:`mesa`,n:4},{recipe:`b_pudim`},{up:`mesa`,n:6},{recipe:`d_choco`},{recipe:`d_vitamina`}];function t6(e){for(let t of e6)if(`recipe`in t){if(!e.bakery.menu.includes(t.recipe)){let e=m2(t.recipe);return{step:t,text:`Aprender ${e.name.toLowerCase()}`,icon:e.id,cost:e.licence,level:e.level}}}else{let n=w3(e,t.up),r=t.up===`forno`?e.bakery.ovens.length:e.bakery.tables;if(!n.done&&!(t.n&&r>=t.n))return{step:t,text:t.up===`bia`?`Contratar a Bia`:t.up===`forno`?`Aumentar o forno`:`Pôr mais uma mesa`,icon:t.up===`bia`?`i_equipe`:t.up===`forno`?`i_forno`:`i_melhorias`,cost:n.cost,level:n.level}}return null}var n6=e=>({copo:e>=19?2:1,forno:e>=12?3:2}),r6=()=>({[C4.level]:[{icon:`i_rua`,name:`Padaria e cafeteria`,text:`O segundo andar do prédio está à venda`},{icon:`i_forno`,name:`Forno maior`,text:`Nas melhorias da padaria`},{icon:`d_cafe`,name:`Mais mesas`,text:`Nas melhorias da padaria`}],2:[{color:`#f2d3a4`,name:`Reboco novo`,text:`O pior das paredes já foi consertado`,gift:!0}],4:[{color:`#ffe9b0`,name:`Paredes em ordem`,text:`Nem parece mais um prédio abandonado`,gift:!0}],5:[{icon:`i_equipe`,name:`Bia`,text:`Pode atender o balcão da padaria`}],10:[{icon:`i_gata`,name:`Gata Mimi`,text:`Adotou o mercadinho. Faça um carinho nela`,gift:!0}],12:[{icon:`i_quadro`,name:`Cardápio maior`,text:`Cabe mais um quitute no cardápio do dia`,gift:!0}],19:[{icon:`i_quadro`,name:`Cardápio completo`,text:`Cabe mais uma bebida no cardápio do dia`,gift:!0}],20:[{icon:`i_ipe`,name:`Ipês floridos`,text:`A rua inteira amanheceu amarela`,gift:!0}]});function i6(e){return[...r6()[e]??[],...Object.entries(f4).filter(([,t])=>t.level===e).map(([e,t])=>({icon:`v_`+e,name:t.name,text:`Chegou ao bairro e vai deixar pedidos no mural`,gift:!0})),...u2.filter(t=>t.level===e&&e>1).map(e=>({icon:e.id,name:e.name,text:`Novidade do atacado, em Melhorias`})),...Object.values(x2).filter(t=>t.level===e).map(e=>({icon:`i_equipe`,name:e.name,text:`Quer trabalhar no mercadinho`})),...S2.filter(t=>t.level===e).map(e=>({...e.group===`lights`?{icon:`i_luz`}:{color:e.color},name:e.name,text:`Decoração nova, em Melhorias`})),...p2.filter(t=>t.level===e&&e>1).map(e=>({icon:e.id,name:e.name,text:`Receita nova na padaria`}))]}var a6=(e,t)=>e[Math.floor(t()*e.length)],o6=(e,t)=>e.filter(e=>m2(e).kind===t);function s6(e){let t=n6(fb(e)),n=e.bakery.menu;return[`copo`,`forno`].flatMap(r=>{let i=o6(e.bakery.board.filter(e=>n.includes(e)),r).slice(0,t[r]);return i.length?i:o6(n,r).slice(0,t[r])})}function c6(e,t){if(!e.bakery.menu.includes(t))return!1;let n=s6(e),r=m2(t).kind,i=o6(n,r);return n.includes(t)?i.length<2?!1:(e.bakery.board=n.filter(e=>e!==t),!0):(e.bakery.board=[...i.length>=n6(fb(e))[r]?n.filter(e=>e!==i[0]):n,t],!0)}var l6=e=>s6(e).filter(t=>x4(e.day).bakery.includes(t)),u6=e=>Math.min(3,l6(e).length),d6=(e,t)=>t.filter(t=>x4(e.day).bakery.includes(t)).length*100;function f6(e,t=Math.random){let n=s6(e),r=a6(o6(n,`forno`),t),i=o6(n,`forno`).filter(e=>e!==r);return[a6(o6(n,`copo`),t),r,...i.length&&t()<.3?[a6(i,t)]:[]]}function p6(e,t,n,r=4){return[`copo`,`forno`].flatMap(i=>{let a=p2.filter(t=>t.kind===i&&e.bakery.menu.includes(t.id)).map(e=>e.id),o=a.filter(e=>t.includes(e)),s=a.filter(e=>!t.includes(e)),c=s.map((e,t)=>s[(t+n)%s.length]).slice(0,Math.max(0,r-o.length));return a.filter(e=>o.includes(e)||c.includes(e))})}function m6(e,t){let n=[...t];return e.filter(e=>{let t=n.indexOf(e);return t<0||(n.splice(t,1),!1)})}var h6=e=>e%5%2==1,g6=e=>Array.from({length:Math.max(0,e)},(e,t)=>+h6(t)).reduce((e,t)=>e+t,0),_6=e=>e?300:50,v6=e=>Math.max(5,Math.min(24,6+fb(e)+e.fixtures.length)+x4(e.day).move),y6=e=>Math.max(5,v3(e)+x4(e.day).move),b6=e=>y6(e)+u6(e),x6=e=>x4(e.day).market.filter(t=>e.licences.includes(t)),S6=e=>x4(e.day).bakery.filter(t=>e.bakery.menu.includes(t));function C6(e,t=Math.random){let n=e=>e[Math.floor(t()*e.length)],r=gb(e),i=x6(e),a=[],o=Math.min(new Set([...r,...i]).size,1+Math.floor(t()*3)+ +!!x4(e.day).big);for(let e=0;e<40&&a.length<o;e++){let e=n(i.length&&(!r.length||t()<.5)?i:r);e&&!a.includes(e)&&a.push(e)}return a.length&&t()<.45&&a.push(a[0]),a.sort()}var w6=[`Fácil`,`Média`,`Difícil`],T6={mercado:[[`variedade`,`sacolas`],[`economia`,`sequencia`],[`tudo`,`enxuto`]],padaria:[[`quentes`,`receitas`],[`faltas`,`mesas`,`sobras`],[`sino`,`perfeito`]]},E6=(e,t)=>Math.max(t,Math.round(e/t)*t);function eb(e,t,n,r){let i=e.bakery.ovens.length,a=g6(y6(e)-2),o=E6(function(e){let t=[...x6(e),...gb(e).length?gb(e):e.licences],n=t.reduce((e,t)=>e+d2(t).price,0)/t.length;return v6(e)*n*(x4(e.day).big?3.2:2.3)}(e)*.75,500),[s,c]={variedade:[Math.max(3,Math.ceil(e.licences.length*.6)),0],sacolas:[4,0],economia:[o,E6(o*.5,500)],sequencia:[5,0],tudo:[0,0],enxuto:[1,E6(o*.65,500)],quentes:[11+i*3,0],receitas:[Math.max(3,Math.ceil(e.bakery.menu.length*.75)),0],faltas:[2,0],sobras:[y6(e)+3,4],sino:[16+i*6,2],perfeito:[1,10+i*2],mesas:[Math.max(1,Math.ceil(a*.8)),0]}[n];return{id:n,day:e.day,place:t,level:r,goal:s,limit:c,reward:E6([800,1800,3500][r]*Math.min(2,1+fb(e)*.05),50)}}var tb=(e,t)=>T6[t].map((n,r)=>eb(e,t,n[(e.day+(e.day*7+r*3>>2))%n.length],r));function nb(e){switch(e.id){case`variedade`:return`Vender ${e.goal} produtos diferentes`;case`sacolas`:return`Arrumar ${e.goal} sacolas sem amassar nada`;case`economia`:return`Vender ${p8(e.goal)} gastando até ${p8(e.limit)} no atacado`;case`sequencia`:return`Arrumar ${e.goal} sacolas seguidas sem amassar nada`;case`tudo`:return`Ninguém sair sem achar o que queria`;case`perfeito`:return`No máximo ${e.goal} cliente sem achar algo e sobrarem até ${e.limit} quitutes`;case`enxuto`:return`No máximo ${e.goal} cliente sem achar algo, gastando até ${p8(e.limit)} no atacado`;case`quentes`:return`Vender ${e.goal} quitutes ainda quentes`;case`receitas`:return`Vender ${e.goal} itens diferentes do cardápio`;case`faltas`:return`No máximo ${e.goal} clientes sem achar o que queriam`;case`sobras`:return`Atender ${e.goal} clientes e sobrarem até ${e.limit} quitutes`;case`mesas`:return`Servir ${e.goal} ${e.goal>1?`mesas`:`mesa`} sem faltar nada na bandeja`;case`sino`:return`Vender ${e.goal} quitutes quentes tocando o sino até ${e.limit} vezes`}}function rb(e,t,n=!1){let r=(t,r,i=!1)=>({text:r,pct:Math.min(1,t/e.goal),state:i?`perdida`:t>=e.goal?`ganha`:n?`perdida`:`valendo`}),i=(i,a,o,s=o)=>{let c=r(i,a,s);return s?c:n?{...c,state:i>=e.goal&&!o&&!t.early?`ganha`:`perdida`}:{...c,state:`valendo`}},a=(e,r,i=!1)=>({text:e,pct:+!r,state:r?`perdida`:n?i||t.early||!t.served?`perdida`:`ganha`:`valendo`}),o=`${t.unhappy} sem achar algo`;switch(e.id){case`variedade`:case`receitas`:return r(t.kinds.length,`${t.kinds.length} de ${e.goal}`);case`sacolas`:return r(t.bags,`${t.bags} de ${e.goal}`);case`sequencia`:return r(t.streak,`${t.streak} de ${e.goal} seguidas`);case`quentes`:return r(t.hot,`${t.hot} de ${e.goal}`);case`mesas`:return r(t.trays,`${t.trays} de ${e.goal}`);case`economia`:return i(t.sales,`${p8(t.sales)} vendidos, ${p8(t.spent)} gastos`,t.spent>e.limit);case`sino`:return i(t.hot,`${t.hot} de ${e.goal}, sino ${t.bells} de ${e.limit}`,t.bells>e.limit);case`sobras`:return i(t.served,`${t.served} de ${e.goal} clientes, ${t.rest} no balcão`,t.rest>e.limit,!1);case`tudo`:return a(o,t.unhappy>0);case`faltas`:return a(o,t.unhappy>e.goal);case`enxuto`:return a(`${o}, ${p8(t.spent)} gastos`,t.unhappy>e.goal||t.spent>e.limit);case`perfeito`:return a(`${o}, ${t.rest} no balcão`,t.unhappy>e.goal,t.rest>e.limit)}}var ib=e=>{let t=tb(e,`mercado`);return e.bakery.owned?tb(e,`padaria`).map((n,r)=>(e.day+r)%2?n:t[r]):t},ab=e=>e.today.stock-(e.today.baked??0),ob=(e,t)=>!([`economia`,`enxuto`].includes(t.id)&&ab(e)>t.limit);function sb(e,t){let n=e.bet;if(!n)return null;let r=rb(n,t,!0).state===`ganha`;return e.bet=null,r&&(e.money+=n.reward,e.today.extra+=n.reward,e.xp+=[4,8,15][n.level],e.betsWon++),{text:nb(n),won:r,reward:n.reward}}var cb=e=>(u2.find(t=>t.id===e)??p2.find(t=>t.id===e)??m2(e)).name,lb=e=>Array.from({length:g2[e].sections},()=>({product:null,qty:0}));function ub(){let e={slot:0,kind:`shelf`,sections:lb(`shelf`)},t={slot:3,kind:`banca`,sections:lb(`banca`)};return e.sections[2]={product:`arroz`,qty:4},e.sections[3]={product:`cafe`,qty:3},t.sections[0]={product:`pao`,qty:5},t.sections[1]={product:`banana`,qty:0},{v:1,money:12e3,xp:0,day:1,stock:{pao:8,arroz:4},boxes:[`banana`,`cafe`],fixtures:[e,t],licences:u2.filter(e=>e.licence===0).map(e=>e.id),staff:[],owned:[`creme`,`taco`],wall:`creme`,floor:`taco`,flags:!1,lights:!1,muted:!1,music:!0,orders:[`visita`],doneOrders:[],hearts:{},missions:[{id:`carinho`,goal:3,done:0,reward:600},{id:`repor`,goal:30,done:0,reward:1200},{id:`caixa`,goal:4,done:0,reward:1500}],lastMissions:[],today:{stock:0,invest:0,extra:0},best:0,place:`mercado`,bakery:S4(),bet:null,betsWon:0,briefed:``,tuto:{mercado:-1,padaria:0}}}var db=e=>15*e*(e-1);function fb(e){let t=1;for(;e.xp>=db(t+1);)t++;return t}function pb(e,t,n=`invest`){return e.money<t?!1:(e.money-=t,e.today[n]+=t,!0)}function mb(e,t){return!t.product||t.qty>=10||!(e.stock[t.product]>0)?!1:(e.stock[t.product]--,t.qty++,s4(e,`repor`),!0)}function hb(e,t,n,r){if(r&&(d2(r).kind!==t.kind||!e.licences.includes(r)))return!1;let i=t.sections[n];return i.product&&(e.stock[i.product]=(e.stock[i.product]??0)+i.qty),t.sections[n]={product:r,qty:0},!0}var gb=e=>[...new Set(e.fixtures.flatMap(e=>e.sections.map(e=>e.product)).filter(e=>!!e))];function _b(e,t,n=Math.random()){let r=e.fixtures.flatMap(e=>e.sections.flatMap((n,r)=>n.product===t&&n.qty>0?[{f:e,i:r}]:[]));return r[Math.floor(n*r.length)]??null}function vb(e,t){for(let n of e.fixtures){let e=n.sections.findIndex(e=>e.product===t);if(e>=0)return{f:n,i:e}}return null}var yb=(e,t)=>g2[t].cost+Math.max(0,e.fixtures.length-2)*3e3;function bb(e,t,n){return e.fixtures.some(e=>e.slot===t)||b2[t].wall===(n===`banca`)||!pb(e,yb(e,n))?!1:(e.fixtures.push({slot:t,kind:n,sections:lb(n)}),!0)}function xb(e,t,n,r,i){let a=e.fixtures[t],o=e.fixtures[r];if(a.kind!==o.kind||t===r&&n===i)return!1;let s=a.sections[n];return a.sections[n]=o.sections[i],o.sections[i]=s,!0}function Sb(e,t,n){let r=e.fixtures[t];if(!b2[n]||n===r.slot||b2[n].wall!==b2[r.slot].wall)return!1;let i=e.fixtures.find(e=>e.slot===n);return i&&(i.slot=r.slot),r.slot=n,!0}function Cb(e){for(let t of Object.keys(g2)){let n=e.fixtures.filter(e=>e.kind===t).sort((e,t)=>b2[e.slot].x-b2[t.slot].x),r=n.flatMap(e=>e.sections),i=u2.filter(e=>e.kind===t).flatMap(e=>{let t=r.filter(t=>t.product===e.id);return t.length?[{id:e.id,spots:t.length,qty:t.reduce((e,t)=>e+t.qty,0)}]:[]});i.sort((e,t)=>t.spots%2==e.spots%2?0:e.spots%2-t.spots%2);let a=i.flatMap(e=>Array.from({length:e.spots},(t,n)=>({product:e.id,qty:Math.floor((e.qty+e.spots-1-n)/e.spots)}))),o=0;for(let e of n)e.sections=e.sections.map(()=>a[o++]??{product:null,qty:0})}}var wb=e=>JSON.stringify(e.fixtures);function Tb(e,t){JSON.parse(t).forEach((t,n)=>{e.fixtures[n].slot=t.slot,e.fixtures[n].sections=t.sections})}function Eb(e,t){return e.staff.includes(t)||fb(e)<x2[t].level||!pb(e,x2[t].cost)?!1:(e.staff.push(t),!0)}function e8(e,t){let n=S2.find(e=>e.id===t);if(!e.owned.includes(t)){if(fb(e)<(n.level??1)||!pb(e,n.cost))return!1;if(e.owned.push(t),n.group===`flags`||n.group===`lights`)return e[n.group]=!0,!0}return n.group===`flags`||n.group===`lights`?e[n.group]=!e[n.group]:e[n.group]=t,!0}var t8=e=>e.reduce((e,t)=>e+d2(t).price,0);function n8(e){let t=e.findIndex(e=>d2(e).fragile);return t>0&&e.slice(t).every(e=>d2(e).fragile)}function r8(e,t=Math.random()){let n=[500,1e3,2e3,5e3,1e4,2e4].filter(t=>t>=e);return n[t<.65?0:Math.min(1,n.length-1)]}function i8(e,t,n=0){let r=function(e,t){let n=v4(e.day);return n?t.filter(e=>n.wants.includes(e)).length*50:0}(e,t);e.money+=t8(t)+n+r,e.xp+=t.length+2,s4(e,`clientes`);for(let n of t)s4(e,`vender`,1,n);return r}function a8(e,t=Math.random){for(;e.orders.length<3;){let n=e.orders.map(e=>h4(e).who),r=m4.filter(t=>fb(e)>=(f4[t.who].level??1)&&!n.includes(t.who)&&!e.doneOrders.includes(t.id)&&Object.keys(t.items).every(t=>e.licences.includes(t)));if(!r.length)break;e.orders.push(r[Math.floor(t()*r.length)].id)}e.doneOrders=[]}var o8=(e,t)=>(e.stock[t]??0)+e.fixtures.reduce((e,n)=>e+n.sections.reduce((e,n)=>e+(n.product===t?n.qty:0),0),0),s8=(e,t)=>Object.entries(t.items).every(([t,n])=>o8(e,t)>=n),c8=e=>e.orders.map(e=>h4(e)).filter(t=>s8(e,t)),l8=e=>Math.ceil(Object.entries(e.items).reduce((e,[t,n])=>e+d2(t).price*n,0)*1.4/50)*50;function u8(e,t,n=Math.random()){let r=e.orders.includes(t)?h4(t):void 0;if(!r||!s8(e,r))return null;for(let[t,n]of Object.entries(r.items)){let r=n,i=Math.min(r,e.stock[t]??0);i&&(e.stock[t]-=i,r-=i);for(let n of e.fixtures)for(let e of n.sections)if(r&&e.product===t){let t=Math.min(r,e.qty);e.qty-=t,r-=t}}e.orders=e.orders.filter(e=>e!==t),e.doneOrders.push(t);let i=l8(r),a=Object.values(r.items).reduce((e,t)=>e+t,0);e.money+=i,e.xp+=a+5,e.today.extra+=i,s4(e,`pedido`),e.hearts[r.who]=(e.hearts[r.who]??0)+1;let o=e.hearts[r.who]%3==0?e.licences[Math.floor(n*e.licences.length)]:null;return o&&e.boxes.push(o),{order:r,who:f4[r.who],reward:i,gift:o}}function d8(e){let t=e.boxes.length+Object.values(e.stock).reduce((e,t)=>e+t,0)+e.fixtures.reduce((e,t)=>e+t.sections.reduce((e,t)=>e+t.qty,0),0);return e.money>=1500||t>4?!1:(e.money+=4e3,!0)}function f8(e,t=[]){let n=structuredClone(e);for(let e of t.flat())n.stock[e]=(n.stock[e]??0)+1;return JSON.stringify(n)}var p8=e=>`R$\xA0`+(e/100).toLocaleString(`pt-BR`,{minimumFractionDigits:2,maximumFractionDigits:2}),m8=new z;function h8(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;m8.copy(t),m8[r]=0,m8.normalize();let l=.5*o/(o+s),u=1-m8.angleTo(e)/c;return Math.sign(m8[n])===1?u*l:s/(o+s)+l+l*(1-u)}var g8=class e extends du{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=h8(m,c,`z`,`y`,i,n),f[a+1]=1-h8(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-h8(m,c,`z`,`y`,i,n),f[a+1]=1-h8(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-h8(m,c,`x`,`z`,i,e),f[a+1]=h8(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-h8(m,c,`x`,`z`,i,e),f[a+1]=1-h8(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-h8(m,c,`x`,`y`,i,e),f[a+1]=1-h8(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=h8(m,c,`x`,`y`,i,e),f[a+1]=1-h8(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function _8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ys;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=v8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=v8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function v8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?se:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ns(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var y8=256,b8=4,x8={arroz:0,feijao:1,farofa:2,cafe:3,leite:4,sabao:5,guarana:6,pacoca:7,queijo:8,picole:9,goiabada:10,acai:11,pipoca:12,branco:15},S8=document.createElement(`canvas`);S8.width=S8.height=y8*b8;var W=S8.getContext(`2d`);W.fillStyle=`#fff`,W.fillRect(0,0,S8.width,S8.height);var C8=new su(S8);C8.colorSpace=fn,C8.anisotropy=8;function w8(e,t,n){let r=x8[e],i=.015;return[(r%b8+i+t*(1-2*i))/b8,1-(Math.floor(r/b8)+1-i-n*(1-2*i))/b8]}var T8=(e,t,n,r,i,a=``,o=224)=>{W.font=`800 ${r}px "Baloo 2"`,W.textAlign=`center`,W.textBaseline=`middle`,a&&(W.strokeStyle=a,W.lineWidth=r*.24,W.lineJoin=`round`,W.strokeText(e,t,n,o)),W.fillStyle=i,W.fillText(e,t,n,o)},E8=(e,t,n,r,i,a=0)=>{W.fillStyle=i,W.beginPath(),W.ellipse(e,t,n,r,a,0,7),W.fill()},ex=(e,t,n,r,i,a=0)=>{W.fillStyle=i,W.beginPath(),W.roundRect(e,t,n,r,a),W.fill()},tx={arroz(){ex(0,0,256,256,`#fbfaf2`),ex(0,0,256,44,`#2468c4`),ex(0,212,256,44,`#2468c4`),ex(0,44,256,9,`#ffd23f`),ex(0,203,256,9,`#ffd23f`),T8(`ARROZ`,128,92,72,`#d9362b`,`#fff`),T8(`Tio Beto`,128,24,36,`#fff`),E8(128,152,52,26,`#fff`);for(let e=0;e<26;e++)E8(88+e*37%82,134+e*23%24,7,3,e%2?`#e9dfc4`:`#fffdf2`,e);W.fillStyle=`#2468c4`,W.beginPath(),W.moveTo(66,154),W.lineTo(190,154),W.quadraticCurveTo(180,198,128,198),W.quadraticCurveTo(76,198,66,154),W.fill()},feijao(){ex(0,0,256,256,`#b52f27`),ex(0,0,256,60,`#8c1f1b`),E8(128,150,104,82,`#ffe3a3`),T8(`Da Roça`,128,32,42,`#ffd23f`),T8(`FEIJÃO`,128,112,66,`#7a2417`,`#fff3cf`);for(let e=0;e<9;e++){let t=74+e%5*27+(e>4?13:0),n=164+(e>4?30:0);E8(t,n,15,10,e%2?`#7d3d22`:`#96512e`,.5),E8(t-4,n-3,4,2.5,`#d9a071`,.5)}},farofa(){ex(0,0,256,256,`#f2a92e`);for(let e=-2;e<9;e++)W.fillStyle=`#f7bd50`,W.beginPath(),W.moveTo(e*44,256),W.lineTo(e*44+22,256),W.lineTo(e*44+90,0),W.lineTo(e*44+68,0),W.fill();T8(`da Vó`,128,34,44,`#8a2a18`),T8(`FAROFA`,128,88,64,`#fff`,`#c2331f`),ex(150,156,98,17,`#5b3a26`,8),E8(108,170,78,36,`#43332c`),E8(108,162,66,27,`#ffd97a`);for(let e=0;e<16;e++)E8(56+e*41%104,150+e*17%24,5,4,[`#e08c2a`,`#c9402c`,`#6aa345`][e%3])},cafe(){ex(0,0,256,256,`#7d1d1a`),ex(0,168,256,88,`#4a2415`),ex(0,162,256,8,`#e9b44c`),T8(`do Zé`,128,36,44,`#ffd98a`),T8(`CAFÉ`,128,96,88,`#fff3d9`,`#4a1210`),ex(76,172,90,56,`#fff3d9`,18),W.strokeStyle=`#fff3d9`,W.lineWidth=12,W.beginPath(),W.arc(170,194,18,-1.4,1.4),W.stroke(),E8(121,175,40,9,`#5b2f1a`),E8(120,238,66,8,`#e9b44c`),W.strokeStyle=`#fff3d9`,W.lineWidth=6,W.lineCap=`round`;for(let e of[106,134])W.beginPath(),W.moveTo(e,160),W.quadraticCurveTo(e-12,150,e,140),W.stroke()},leite(){ex(0,0,256,256,`#ffffff`),ex(0,166,256,90,`#7cc36a`),E8(60,170,90,24,`#8fd07c`),ex(0,0,256,62,`#2f8fd9`),T8(`Malhada`,128,34,46,`#fff`),T8(`LEITE`,128,100,74,`#1f63a8`),E8(128,184,46,38,`#fff`),E8(94,158,17,10,`#3b3138`,.6),E8(162,158,17,10,`#fff`,-.6),E8(108,172,17,20,`#3b3138`),E8(128,206,35,20,`#ffb3ae`),E8(116,206,5,7,`#a85a5a`),E8(140,206,5,7,`#a85a5a`),E8(110,176,6,8,`#fff`),E8(147,176,6,8,`#3b3138`)},sabao(){ex(0,0,256,256,`#2747b8`),W.fillStyle=`#ff7a2f`,W.beginPath();for(let e=0;e<32;e++){let t=e*Math.PI/16,n=e%2?84:116;W.lineTo(128+Math.cos(t)*n,122+Math.sin(t)*n)}W.fill(),E8(128,122,78,70,`#ffd23f`),T8(`Cheirim`,128,108,58,`#2747b8`,`#fff`,200),T8(`sabão em pó`,128,152,30,`#c2331f`);for(let[e,t,n]of[[36,214,24],[78,232,17],[210,210,28],[176,236,15],[28,34,18],[224,40,22]])E8(e,t,n,n,`#bfe3ff`),E8(e-n*.3,t-n*.3,n*.32,n*.32,`#fff`)},guarana(){ex(0,0,256,256,`#e8402c`),ex(0,0,256,34,`#ffd23f`),ex(0,222,256,34,`#ffd23f`),T8(`GUARANÁ`,128,80,58,`#fff`,`#8c1a14`),T8(`do Boto`,128,126,38,`#ffe48a`);for(let e of[84,128,172])E8(e,182,23,25,`#b51f17`),E8(e,184,14,16,`#fff`),E8(e,187,8,10,`#2b1a1a`)},pacoca(){ex(0,0,256,256,`#ffd76a`),ex(0,196,256,60,`#d9362b`),T8(`PAÇOCA`,128,62,62,`#a62a1c`,`#fff6dd`),T8(`Dona Zefa`,128,228,42,`#fff`);for(let[e,t]of[[92,-.3],[164,.3]])E8(e-14,132,26,24,`#c98a4b`,t),E8(e+15,142,30,27,`#c98a4b`,t),E8(e-14,128,9,6,`#e3b27a`,t),E8(e+14,136,11,7,`#e3b27a`,t)},queijo(){ex(0,0,256,256,`#fdf6df`),ex(0,46,256,164,`#2f8f5b`),ex(0,38,256,9,`#e9b44c`),ex(0,209,256,9,`#e9b44c`),T8(`QUEIJO`,128,98,66,`#fff`),T8(`minas`,128,162,62,`#ffe48a`)},picole(){ex(0,0,256,256,`#ff6f91`),W.fillStyle=`#ffd9e3`;for(let e=0;e<6;e++)W.beginPath(),W.moveTo(e*52-30,256),W.lineTo(e*52-8,256),W.lineTo(e*52+72,0),W.lineTo(e*52+50,0),W.fill();E8(128,120,96,62,`#fff`),T8(`Gelim`,128,112,66,`#e0315c`),T8(`morango`,128,154,32,`#5aa04a`)},goiabada(){ex(0,0,256,256,`#c8283c`),ex(0,0,256,54,`#2f8a4c`),ex(0,54,256,8,`#ffd23f`),T8(`Cascão`,128,30,40,`#fff`),T8(`GOIABADA`,128,98,50,`#fff3cf`,`#7a1220`);for(let e of[86,170]){E8(e,180,44,42,`#7fb84a`),E8(e,180,36,34,`#ff7f8c`),E8(e,180,20,19,`#e8485e`);for(let t=0;t<6;t++)E8(e+Math.cos(t)*11,180+Math.sin(t)*10,3,3,`#ffe6b0`)}},acai(){ex(0,0,256,256,`#5a2a78`),ex(0,188,256,68,`#3f9b52`),T8(`AÇAÍ`,128,74,84,`#fff`,`#35154c`),T8(`da Ilha`,128,224,42,`#fff`);for(let[e,t]of[[80,146],[112,158],[144,142],[176,156],[128,130]])E8(e,t,18,18,`#2c1140`),E8(e-5,t-6,5,4,`#a87fc8`)},pipoca(){ex(0,0,256,256,`#fffaf0`);for(let e=0;e<4;e++)ex(e*64,0,32,256,`#e0453a`);E8(128,104,104,44,`#ffd23f`),T8(`PIPOCA`,128,108,60,`#b52a20`,`#fff`);for(let[e,t]of[[74,200],[108,184],[142,202],[176,186],[128,218]])E8(e,t,19,16,`#fff6d8`),E8(e+9,t-8,11,10,`#fff`),E8(e-2,t+3,5,4,`#f0b84a`)}},nx=t({GEO:()=>yx,MAT:()=>sx,Person:()=>b5,TIER:()=>wx,arch:()=>ux,ball:()=>q,box:()=>K,canvasTexture:()=>T5,cartonMesh:()=>s5,counterMesh:()=>o5,cyl:()=>J,dogBed:()=>x5,fixtureMesh:()=>a5,floorTexture:()=>E5,itemOffset:()=>e5,itemScale:()=>Tx,leafyPlant:()=>l5,makeCat:()=>C5,makeDog:()=>S5,makeLift:()=>w5,mesh:()=>Y,ornament:()=>d5,palletMesh:()=>c5,part:()=>G,pavementTexture:()=>e7,pill:()=>rx,randomLook:()=>p5,sectionCenter:()=>Ex,slab:()=>lx,thumbnails:()=>Cx,toon:()=>ox,waterFilter:()=>u5});function G(e,t,n=0,r=0,i=0,a={}){let o=e.index?e.toNonIndexed():e,s=o.attributes.uv,c=o.attributes.position.count,l=new Float32Array(c*2);for(let e=0;e<c;e++)l.set(a.label?w8(a.label,s.getX(e),s.getY(e)):w8(`branco`,.5,.5),e*2);o.setAttribute(`uv`,new ns(l,2)),o.applyMatrix4(new ui().compose(new z(n,r,i),new hr().setFromEuler(new bi(...a.r??[0,0,0])),new z(...a.s??[1,1,1])));let u=new V(t),d=o.attributes.position.count,f=new Float32Array(d*3);for(let e=0;e<d;e++)f.set([u.r,u.g,u.b],e*3);return o.setAttribute(`color`,new ns(f,3)),o}var K=(e,t,n,r=.03)=>new g8(e,t,n,2,Math.min(r,e/2.01,t/2.01,n/2.01)),q=(e,t=14)=>new ip(e,t,Math.ceil(t*.7)),J=(e,t,n,r=14)=>new mu(e,t,n,r),rx=(e,t)=>new fu(e,t,4,12),ix=e=>_8(e),ax=new _l(new Uint8Array([105,135,215,255,255]),5,1,ye);ax.magFilter=ax.minFilter=k,ax.needsUpdate=!0;var ox=(e={})=>new gp({gradientMap:ax,...e}),sx=ox({vertexColors:!0,map:C8}),cx=new wc({color:`#33262f`,side:1});cx.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + normal * 0.014;`)};var Y=(e,t=!1)=>{let n=new H(ix(e),sx);return n.castShadow=n.receiveShadow=!0,t&&n.add(new H(n.geometry,cx)),n};function lx(e,t,n,r,i=.03){let a=Math.min(i,n/2.1),o=e/2-a,s=t/2-a,c=Math.max(.01,Math.min(r,o,s)-a/2),l=new fd;l.moveTo(-o+c,-s),l.lineTo(o-c,-s),l.absarc(o-c,-s+c,c,-Math.PI/2,0,!1),l.lineTo(o,s-c),l.absarc(o-c,s-c,c,0,Math.PI/2,!1),l.lineTo(-o+c,s),l.absarc(-o+c,s-c,c,Math.PI/2,Math.PI,!1),l.lineTo(-o,-s+c),l.absarc(-o+c,-s+c,c,Math.PI,Math.PI*1.5,!1);let u=new wf(l,{depth:n-2*a,bevelSize:a,bevelThickness:a,bevelSegments:3,curveSegments:8});return u.translate(0,0,a),u.rotateX(-Math.PI/2),u}function ux(e,t,n,r,i){let a=new fd;return a.moveTo(e,n),a.lineTo(t,n),a.lineTo(t,r-i),a.absarc(t-i,r-i,i,0,Math.PI/2,!1),a.lineTo(e+i,r),a.absarc(e+i,r-i,i,Math.PI/2,Math.PI,!1),a.lineTo(e,n),a}function dx(e,t,n,r,i,a,o=.12){let s=e/t;return Array.from({length:t},(t,c)=>{let l=-e/2+s*(c+.5),u=c%2?i:a;return[G(K(s,o,.05,.012),u,l,n,r),G(J(s/2,s/2,.05,18),u,l,n-o/2,r,{r:[Math.PI/2,0,0]})]}).flat()}function fx(e,t,n,r){let i=new tp(e,t,8,8),a=i.attributes.position;for(let r=0;r<a.count;r++){let i=a.getX(r)/e*2,o=a.getY(r)/t*2;a.setZ(r,n/2*Math.sqrt(Math.max(0,(1-i**4)*(1-o**6)))),a.setX(r,a.getX(r)*(1-.06*o*o))}return r||i.rotateY(Math.PI),i.computeVertexNormals(),i}var px=(e,t,n)=>[G(fx(.2,.27,.14,!0),`#ffffff`,0,.137,0,{label:e}),G(fx(.2,.27,.14,!1),t,0,.137,0),G(K(.18,.03,.014,.005),n,0,.278,0)],mx=(e,t,n,r)=>G(new mu(t,t,n,14,1,!0,-1.25,2.5),`#ffffff`,0,r,0,{label:e}),hx=(e,t,n,r,i)=>G(new tp(t,n),`#ffffff`,0,r,i,{label:e}),gx=(e,t,n=16)=>G(new ep(e.map(e=>new R(...e)),n),t),_x={pao:()=>[G(rx(.066,.075),`#d98a38`,0,.066,0,{r:[0,0,Math.PI/2],s:[1,1,1.05]}),G(rx(.024,.09),`#ffdc98`,0,.118,.004,{r:[0,0,Math.PI/2]}),G(rx(.012,.1),`#b96a22`,0,.127,.022,{r:[0,0,Math.PI/2]})],banana:()=>[-1,0,1].flatMap(e=>[G(new ap(.1,.031,8,12,2.1),e?`#ffd02e`:`#ffdb55`,0,.135+e*.012,e*.05,{r:[0,0,-Math.PI/2-1.05]}),G(q(.031,8),`#7b5a22`,-.087,.086+e*.012,e*.05),G(J(.014,.024,.06,8),`#9aa03a`,.098,.11+e*.012,e*.05,{r:[0,0,-.3]})]),arroz:()=>px(`arroz`,`#fbfaf2`,`#2468c4`),feijao:()=>px(`feijao`,`#b52f27`,`#8c1f1b`),farofa:()=>px(`farofa`,`#f2a92e`,`#c2331f`),cafe:()=>[G(K(.17,.23,.115,.014),`#7d1d1a`,0,.115,0),hx(`cafe`,.156,.21,.115,.0585),G(K(.15,.05,.035,.012),`#5e1512`,0,.245,0),G(K(.1,.014,.045,.005),`#e9b44c`,0,.262,0)],leite:()=>[G(K(.15,.24,.13,.01),`#ffffff`,0,.12,0),hx(`leite`,.142,.226,.12,.066),G(J(.095,.095,.146,3),`#2f8fd9`,0,.262,0,{r:[Math.PI/2,0,0],s:[.89,1,.65]}),G(K(.15,.035,.014,.004),`#ffffff`,0,.325,0),G(J(.026,.026,.03,12),`#e0402f`,0,.278,.05,{r:[.8,0,0]})],tomate:()=>[G(q(.09),`#e8402c`,0,.08,0,{s:[1,.88,1]}),...[0,1,2,3].map(e=>G(K(.075,.012,.022,.005),`#3f9b45`,0,.158,0,{r:[0,e*.785,0]}))],guarana:()=>[gx([[0,0],[.066,.004],[.074,.03],[.074,.2],[.06,.25],[.028,.305],[.026,.335],[0,.335]],`#157a42`),G(J(.0755,.0755,.105,16),`#e8402c`,0,.135,0),mx(`guarana`,.077,.105,.135),G(J(.034,.034,.035,12),`#ffd23f`,0,.345,0)],pacoca:()=>[G(J(.083,.078,.17,18),`#e2b170`,0,.085,0),mx(`pacoca`,.0845,.13,.085),G(J(.09,.09,.045,20),`#d9362b`,0,.19,0),G(J(.075,.085,.014,20),`#ee5a4c`,0,.217,0)],laranja:()=>[G(q(.09),`#ff9a1f`,0,.088,0),G(K(.06,.012,.03,.005),`#4aa03f`,.025,.178,0,{r:[0,.4,.25]})],queijo:()=>[0,.105].flatMap(e=>[G(J(.094,.094,.098,20),`#fdf6df`,0,.05+e,0),mx(`queijo`,.0955,.08,.05+e),G(J(.06,.06,.004,18),`#2f8f5b`,0,.1+e,0)]),coxinha:()=>[G(q(.08),`#d98a32`,0,.075,0),G(new hu(.068,.15,14),`#d98a32`,0,.155,0),G(J(.085,.055,.04),`#fff6e2`,0,.02,0)],picole:()=>[G(fx(.17,.29,.09,!0),`#ffffff`,0,.147,0,{label:`picole`}),G(fx(.17,.29,.09,!1),`#ff6f91`,0,.147,0),G(K(.15,.022,.01,.004),`#e0315c`,0,.292,0),G(K(.15,.022,.01,.004),`#e0315c`,0,.01,0)],sabao:()=>[G(K(.185,.27,.09,.01),`#2747b8`,0,.135,0),hx(`sabao`,.176,.257,.135,.0458),G(K(.187,.02,.092,.006),`#ff7a2f`,0,.26,0)],milho:()=>[G(rx(.05,.14),`#ffd640`,0,.075,0,{r:[0,0,Math.PI/2]}),G(new hu(.066,.17,10),`#6fb344`,-.075,.07,0,{r:[0,0,-Math.PI/2]}),G(K(.12,.02,.06,.01),`#86c65a`,-.04,.035,.03,{r:[.3,.2,0]})],brigadeiro:()=>[G(J(.085,.055,.06),`#e8506e`,0,.03,0),G(q(.07),`#4b2616`,0,.09,0),...[[0,.16,0],[.04,.14,.03],[-.04,.14,.02],[.01,.13,.055],[-.01,.13,-.05]].map((e,t)=>G(K(.03,.012,.012,.004),[`#ffd23f`,`#fff`,`#5bc3e8`][t%3],e[0],e[1],e[2],{r:[0,t,0]}))],goiabada:()=>[G(J(.098,.098,.15,24),`#c8283c`,0,.082,0),mx(`goiabada`,.0995,.13,.082),G(J(.103,.103,.014,24),`#e2c069`,0,.007,0),G(J(.103,.103,.016,24),`#f0d48a`,0,.16,0),G(J(.08,.08,.006,22),`#d9b45c`,0,.169,0)],acai:()=>[gx([[0,0],[.075,.004],[.09,.17],[0,.17]],`#5a2a78`),mx(`acai`,.0905,.13,.088),G(J(.098,.098,.026,22),`#ffffff`,0,.183,0),G(J(.08,.08,.008,22),`#e9def2`,0,.199,0)],pipoca:()=>[G(K(.17,.2,.11,.012),`#e0453a`,0,.1,0),hx(`pipoca`,.16,.19,.1,.0562),...[[-.055,.21,.02],[0,.225,-.01],[.055,.21,.02],[-.03,.235,.02],[.03,.238,.01],[0,.25,.015],[-.055,.212,-.03],[.052,.214,-.03]].map((e,t)=>G(q(.034,8),t%3?`#fff8e2`:`#ffe9a8`,e[0],e[1],e[2]))],pamonha:()=>[G(K(.2,.09,.12,.035),`#c9d873`,0,.05,0),G(K(.15,.03,.125,.015),`#ffd95e`,0,.09,0),...[-1,1].map(e=>G(new hu(.05,.08,10),`#b3c65a`,e*.115,.06,0,{r:[0,0,-e*Math.PI/2],s:[1,1,.8]})),G(K(.02,.102,.128,.008),`#e8dfae`,-.045,.053,0),G(K(.02,.102,.128,.008),`#e8dfae`,.045,.053,0)]},vx=(e,t)=>[gx([[0,0],[.058,.004],[.075,.16],[.07,.16],[0,.155]],e),G(J(.068,.068,.012,16),t,0,.158,0),G(new ap(.075,.008,6,18),`#ffffff`,0,.172,0,{r:[Math.PI/2,0,0]})];Object.assign(_x,{b_pao:_x.pao,b_coxinha:_x.coxinha,b_queijo:()=>[G(q(.092,16),`#f3c25c`,0,.075,0,{s:[1,.84,1]}),...[[.03,.146,.02],[-.04,.13,.03],[0,.12,.066],[.05,.105,.052]].map(e=>G(q(.017,8),`#d98f35`,e[0],e[1],e[2],{s:[1,.5,1]}))],b_bolo:()=>[G(K(.19,.11,.14,.02),`#ffd04f`,0,.056,0),G(K(.196,.035,.146,.016),`#c67a34`,0,.118,0),G(K(.15,.012,.1,.005),`#ffe9b8`,0,.138,0)],b_sonho:()=>[G(q(.095,16),`#d88e45`,0,.045,0,{s:[1,.5,1]}),G(J(.088,.088,.034,20),`#ffe48f`,0,.075,0),G(q(.093,16),`#e3a058`,0,.105,0,{s:[1,.5,1]}),G(q(.066,14),`#fffaf0`,0,.132,0,{s:[1,.36,1]})],b_pudim:()=>[G(J(.1,.1,.014,20),`#fffaf0`,0,.008,0),G(J(.066,.086,.1,20),`#ffcf62`,0,.066,0),G(J(.068,.07,.028,20),`#a4511c`,0,.122,0),G(J(.022,.022,.03,12),`#7c3a12`,0,.124,0)],b_torrada:()=>[-.055,0,.055].flatMap((e,t)=>[G(K(.17,.15,.03,.03),`#b8702c`,0,.08,e,{r:[-.22,0,t*.05]}),G(K(.13,.11,.034,.025),`#eebf74`,0,.08,e,{r:[-.22,0,t*.05]})]),d_cafe:()=>[G(J(.105,.08,.014,22),`#ffffff`,0,.008,0),gx([[0,.014],[.045,.016],[.066,.1],[.06,.1],[0,.092]],`#ffffff`),G(J(.058,.058,.01,18),`#5a2d17`,0,.093,0),G(new ap(.026,.009,6,12),`#ffffff`,.075,.06,0)],d_espresso:()=>[G(J(.085,.065,.012,22),`#e07a52`,0,.007,0),gx([[0,.012],[.036,.014],[.05,.075],[.045,.075],[0,.07]],`#e07a52`),G(J(.044,.044,.008,18),`#3f1d0d`,0,.069,0),G(J(.026,.026,.004,14),`#b9743a`,0,.075,0),G(new ap(.02,.008,6,12),`#e07a52`,.057,.046,0)],d_capu:()=>[G(J(.12,.09,.014,22),`#7fc0b0`,0,.008,0),gx([[0,.014],[.05,.016],[.088,.09],[.08,.09],[0,.082]],`#7fc0b0`),G(q(.078,18),`#fffaf0`,0,.09,0,{s:[1,.42,1]}),G(J(.04,.044,.006,14),`#b5713a`,0,.122,0),G(new ap(.03,.01,6,12),`#7fc0b0`,.096,.058,0)],d_gelado:()=>[...vx(`#a8703f`,`#e9cfa6`),G(K(.05,.05,.05,.01),`#e8f8ff`,-.022,.165,.014,{r:[.4,.5,.2]}),G(K(.045,.045,.045,.01),`#d3effb`,.03,.16,-.02,{r:[.2,1,.5]}),G(J(.008,.008,.2,8),`#3f8f7c`,.03,.2,.03,{r:[.1,0,-.25]})],d_choco:()=>[G(J(.11,.085,.014,22),`#ffe3b0`,0,.008,0),gx([[0,.014],[.06,.016],[.07,.13],[.062,.13],[0,.12]],`#e4574c`),G(J(.06,.06,.01,18),`#4b2413`,0,.121,0),G(q(.042,14),`#fffaf0`,-.012,.135,0,{s:[1,.6,1]}),G(K(.026,.026,.026,.008),`#ffc2d2`,.032,.137,.02),G(new ap(.032,.01,6,12),`#e4574c`,.082,.072,0)],d_vitamina:()=>[...vx(`#ffe9a6`,`#fff6d8`),G(new ap(.03,.013,8,14),`#ffd02e`,.062,.178,.02),G(J(.03,.03,.014,14),`#fff3c4`,.062,.178,.02,{r:[Math.PI/2,0,0]}),G(J(.008,.008,.2,8),`#4f9d6a`,-.02,.2,0,{r:[0,0,.25]})],d_pingado:()=>vx(`#c98e5c`,`#f3dcb8`),d_suco:()=>[...vx(`#ff9f2a`,`#ffc04a`),G(J(.008,.008,.2,8),`#ee5a4c`,.025,.2,0,{r:[0,0,-.25]})]});var yx={};function bx(e,t,n,r=1){let i=i=>[e+i[0]*r,t+i[1]*r,n+i[2]*r];return[G(q(.17*r,18),`#fffaf2`,...i([0,0,0]),{s:[1.08,.92,.95]}),G(q(.1*r,12),`#e8944a`,...i([-.085,.07,.03]),{s:[1,.9,1]}),G(q(.1*r,12),`#4b3a3a`,...i([.09,.07,.03]),{s:[1,.9,1]}),...[-1,1].flatMap(e=>[G(new hu(.062*r,.11*r,4),e<0?`#e8944a`:`#4b3a3a`,...i([e*.1,.17,-.01]),{r:[0,Math.PI/4,-e*.25]}),G(K(.055*r,.013*r,.014*r,.005*r),`#33262f`,...i([e*.068,.012,.158]),{r:[0,0,e*.22]}),G(q(.022*r,8),`#ffb3ae`,...i([e*.11,-.035,.128]),{s:[1.2,.7,.5]})]),G(q(.018*r,8),`#e8788a`,...i([0,-.02,.166])),G(q(.045*r,10),`#ffffff`,...i([0,-.05,.138]),{s:[1.3,.7,.7]})]}for(let e of[...u2,...p2])yx[e.id]=ix(_x[e.id]());var xx={i_caixa:()=>[G(lx(1,.8,.3,.12,.05),`#d93a34`,0,0,0),G(lx(.9,.55,.3,.12,.05),`#ee5a4c`,0,.28,-.1),G(K(.6,.02,.32,.01),`#fff0d0`,-.08,.585,-.08),...[0,1,2,3,4,5].map(e=>G(K(.13,.05,.12,.03),[`#5bbf8a`,`#ffd23f`,`#6cb2e8`][e%3],-.27+e%3*.18,.61,-.15+Math.floor(e/3)*.15)),G(J(.03,.03,.3,8),`#6b5648`,.2,.7,-.3),G(K(.42,.24,.1,.05),`#3f8f7c`,.2,.92,-.3),G(K(.32,.14,.02,.01),`#d6f5e6`,.2,.92,-.24),G(K(.3,.06,.03,.01),`#ffd23f`,0,.14,.4)],i_atacado:()=>[G(lx(1.5,.72,.42,.18,.06),`#3f9bd4`,0,.16,0),G(lx(1.44,.68,.4,.2,.09),`#fff6e6`,0,.55,0),...[-.45,-.05,.35].map(e=>G(K(.32,.2,.02,.01),`#8fcbe8`,e,.75,.345)),G(K(.02,.22,.5,.01),`#8fcbe8`,.725,.75,0),...[-.45,.45].flatMap(e=>[G(J(.18,.18,.12,20),`#35303f`,e,.17,.36,{r:[Math.PI/2,0,0]}),G(J(.08,.08,.14,16),`#fff6e6`,e,.17,.37,{r:[Math.PI/2,0,0]})]),...[-.2,.2].map(e=>G(q(.08,12),`#ffd23f`,.76,.38,e,{s:[.5,1,1]})),G(K(.4,.28,.4,.03),`#cf9a5e`,-.35,1.1,0),G(K(.34,.22,.34,.03),`#e0b078`,.1,1.07,0)],i_melhorias:()=>[G(J(.06,.08,.95,14),`#d99b63`,0,.45,0,{r:[0,0,-.6]}),G(J(.095,.095,.3,14),`#d93a34`,-.2,.15,0,{r:[0,0,-.6]}),G(K(.62,.26,.26,.07),`#8e9bb0`,.26,.84,0,{r:[0,0,-.6]}),G(K(.14,.32,.32,.06),`#b9c4d4`,.02,1,0,{r:[0,0,-.6]})],i_pedidos:()=>[G(K(.8,1.05,.08,.07),`#c98447`,0,.52,0),G(K(.66,.86,.04,.03),`#fffaf0`,0,.48,.04),G(K(.34,.14,.1,.05),`#8e9bb0`,0,1.02,.05),...[0,1,2].flatMap(e=>[G(q(.055,12),[`#5fb878`,`#5fb878`,`#ee7560`][e],-.21,.72-e*.22,.07,{s:[1,1,.5]}),G(K(.32,.06,.03,.014),`#8a7a6e`,.07,.72-e*.22,.06)])],i_festa:()=>[G(K(1,.96,.1,.1),`#fffaf0`,0,.48,0),G(K(1.01,.3,.12,.08),`#e0493e`,0,.82,0),...[-.25,.25].map(e=>G(rx(.04,.14),`#6b5648`,e,.98,.05)),...[`#ff6f5c`,`#ffc83d`,`#4fa3dc`].map((e,t)=>G(new wf(new fd([[-.12,0],[.12,0],[.12,-.34],[0,-.23],[-.12,-.34]].map(e=>new R(e[0],e[1]))),{depth:.03,bevelEnabled:!1}),e,-.29+t*.29,.52,.05))],i_arrumar:()=>[...[0,1,2,3].flatMap(e=>{let t=e*Math.PI/2,n=Math.cos(t),r=Math.sin(t);return[G(K(.3,.13,.1,.04),`#3f8fd6`,n*.2,.5+r*.2,0,{r:[0,0,t]}),G(new hu(.17,.2,20),`#3f8fd6`,n*.42,.5+r*.42,0,{r:[0,0,t-Math.PI/2],s:[1,1,.5]})]}),G(q(.12,16),`#ffd23f`,0,.5,.05)],i_quadro:()=>[G(K(.86,1.02,.08,.05),`#a9683a`,0,.55,0),G(K(.72,.86,.04,.03),`#3a4742`,0,.55,.04),G(K(.44,.07,.02,.01),`#ffd98a`,0,.86,.065),...[.66,.48,.3].flatMap((e,t)=>[G(q(.05,10),[`#7fc0b0`,`#e8a04a`,`#ff8f7c`][t],-.24,e,.065,{s:[1,1,.4]}),G(K(.34,.05,.02,.01),`#fff6e6`,.06,e,.065)])],i_luz:()=>[G(q(.34,22),`#ffe08a`,0,.42,0),G(q(.16,14),`#fff8dc`,-.1,.52,.24),G(J(.17,.2,.2,18),`#7ba08f`,0,.8,0),G(K(1.1,.05,.05,.02),`#7ba08f`,0,.93,0)],i_ipe:()=>[G(J(.07,.1,.5),`#8a5f43`,0,.22,0),...[[0,.78,0,.34],[-.28,.62,.05,.24],[.28,.64,.05,.25],[.05,.6,.2,.22]].map(([e,t,n,r],i)=>G(q(r,16),i%2?`#ffd84a`:`#ffc62b`,e,t,n))],i_gata:()=>bx(0,.5,0,2.6),i_rua:()=>[...[`#7fc6b5`,`#ffcf5a`,`#ee7560`].flatMap((e,t)=>[G(K(.86,.3,.4,.05),e,0,.17+t*.3,0),...[-.24,0,.24].map(e=>G(K(.16,.16,.04,.03),t?`#d9f1fb`:`#ffedb5`,e,.18+t*.3,.2))]),G(K(.98,.09,.5,.04),`#a4582c`,0,1,0),G(K(1.2,.07,.6,.03),`#b9aeb0`,0,0,.05)],i_previsao:()=>[G(q(.36,22),`#ffc53d`,.2,.66,-.12),...Array.from({length:8},(e,t)=>{let n=t*Math.PI/4;return G(rx(.045,.1),`#f0a52a`,.2+Math.cos(n)*.5,.66+Math.sin(n)*.5,-.14,{r:[0,0,n+Math.PI/2]})}),G(q(.3,20),`#ffffff`,-.2,.36,.16),G(q(.23,18),`#f3f8fc`,.12,.31,.2),G(q(.2,18),`#e6f0f7`,-.45,.28,.12),G(rx(.17,.5),`#ffffff`,-.14,.2,.18,{r:[0,0,Math.PI/2]})],i_aposta:()=>[...[[.5,`#e0493e`,.1],[.38,`#fffaf0`,.13],[.26,`#e0493e`,.16],[.13,`#ffc53d`,.2]].map(([e,t,n])=>G(J(e,e,n,34),t,0,.5,0,{r:[Math.PI/2,0,0]})),G(J(.028,.028,.62,10),`#8a4f2c`,.2,.7,.26,{r:[.5,0,-.75]}),G(K(.16,.22,.03,.02),`#3f8fd6`,.4,.9,.4,{r:[.3,0,-.75]})],i_massa:()=>[G(new ep([[0,0],[.26,.01],[.5,.36],[.54,.44],[0,.4]].map(e=>new R(e[0],e[1])).reverse(),28),`#5fb3a0`,0,.05,0),G(q(.42,22),`#f8e6bf`,0,.48,0,{s:[1,.72,1]}),G(J(.075,.075,.62,14),`#c98a55`,.12,.86,.1,{r:[0,.3,1.15]}),...[-1,1].map(e=>G(J(.04,.04,.16,12),`#a4582c`,.12+e*.33,.86+e*.155,.1-e*.1,{r:[0,.3,1.15]}))],i_sino:()=>[G(new ep([[0,.74],[.2,.7],[.3,.5],[.34,.22],[.5,.02],[.45,0],[0,.06]].map(e=>new R(e[0],e[1])).reverse(),30),`#ffc53d`,0,.14,0),G(q(.12,14),`#c9812a`,0,.12,.05),G(new ap(.1,.035,8,18),`#c9812a`,0,.95,0),G(J(.352,.36,.05,28),`#f0a52a`,0,.36,0)],i_forno:()=>[G(K(1,.9,.6,.12),`#e9604f`,0,.45,0),G(K(.76,.42,.06,.06),`#4a2d24`,0,.36,.3),G(K(.64,.3,.04,.04),`#ffb03a`,0,.36,.33),G(K(.7,.06,.08,.03),`#fff6e6`,0,.62,.34),...[-.18,.12].map(e=>G(q(.13,14),`#e6a04a`,e,.31,.35,{s:[1,.7,.4]})),...[-.28,0,.28].map(e=>G(q(.055,10),`#ffe08a`,e,.77,.3))],i_moeda:()=>[G(J(.5,.5,.14,36),`#eea42c`,0,.5,0,{r:[Math.PI/2,0,0]}),G(J(.4,.4,.17,36),`#ffd04a`,0,.5,0,{r:[Math.PI/2,0,0]}),G(K(.1,.42,.05,.03),`#d98a1c`,0,.5,.09),G(K(.28,.09,.05,.03),`#d98a1c`,0,.62,.09),G(K(.28,.09,.05,.03),`#d98a1c`,0,.38,.09)],i_estrela:()=>{let e=new fd;for(let t=0;t<10;t++){let n=Math.PI/2+t*Math.PI/5,r=t%2?.29:.5;e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}return e.closePath(),e.curves.shift(),[G(new wf(e,{depth:.08,bevelSize:.07,bevelThickness:.06,bevelSegments:4}),`#ffbe2e`,0,.5,0)]}},Sx=new Set([`i_moeda`,`i_estrela`,`i_pedidos`,`i_festa`,`i_arrumar`,`i_rua`,`i_quadro`,`i_luz`,`i_gata`,`i_forno`,`i_sino`,`i_previsao`,`i_aposta`]);function Cx(){let e=new c2({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});e.setSize(144,144);let t=new xa,n=new Em(28,1,.1,20);t.add(new mm(`#ffffff`,`#ffe2bd`,2.2));let r=new ih(`#ffffff`,1.4);r.position.set(1,2,2),t.add(r);let i={},a=(r,a,o,s,c)=>{t.add(a),n.position.copy(o).add(new z(...c).normalize().multiplyScalar(s*4.2)),n.lookAt(o),e.render(t,n),i[r]=e.domElement.toDataURL(),t.remove(a)},o=(e,t,n)=>{t.computeBoundingSphere();let r=t.boundingSphere,i=new H(t,sx),o=new H(t,cx);n&&i.add(o),a(e,i,r.center,r.radius,Sx.has(e)?[0,0,1]:[.45,.5,1])};for(let e of[...u2,...p2])o(e.id,yx[e.id],0);for(let[e,t]of Object.entries(xx))o(e,ix(t()),1);let s=new b5({skin:`#c98a5c`,hair:`#4a2d24`,style:0,shirt:`#fff6e6`,pants:`#3f69a8`,cap:`#3f8f7c`,apron:!0});a(`i_equipe`,s.root,new z(0,1.12,0),.62,[.35,.12,1]),s.dispose();let c=S5();c.torso.position.y=.35,a(`i_dog`,c.root,new z(.24,.52,0),.33,[1,.1,.45]);for(let[e,t]of[...Object.entries(f4),[`filo`,{look:{skin:`#c98a5c`,hair:`#f3efe8`,style:2,shirt:`#e8879c`,pants:`#5a4a6b`}}]]){let n=new b5(t.look);a(`v_`+e,n.root,new z(0,1.14,0),.6,[.25,.08,1]),n.dispose()}return e.dispose(),e.forceContextLoss(),i}var wx=.56,Tx=e=>e===`banca`?1.12:.98;function Ex(e,t){let n=t%2?.45:-.45,r=Math.floor(t/2);return e===`banca`?new z(n,r?1.04:.76,r?-.25:.26):new z(n,.28+r*wx,.1-r*.02)}function e5(e,t){return e===`banca`?t>7?new z(t===8?-.11:.11,.14,0):new z(-.31+t%4*.207,0,t<4?.1:-.1):new z(-.355+t%5*.1775,0,t<5?.13:-.05)}var t5={shelf:[`Mercearia`,`#ff9c85`,`#fff3ea`,`cafe`],fridge:[`Gelados`,`#7cbfe6`,`#eef9ff`,`guarana`],banca:[`Feira`,`#83c98d`,`#f2fbe9`,`tomate`]},n5={};function r5(e){let[t,n,r]=t5[e];return n5[e]??=new wc({transparent:!0,map:T5(384,128,e=>{e.fillStyle=n,e.beginPath(),e.roundRect(2,2,380,124,44),e.fill(),e.fillStyle=r,e.beginPath(),e.roundRect(12,12,360,104,36),e.fill(),e.fillStyle=n,e.beginPath(),e.arc(66,64,42,0,7),e.fill(),e.fillStyle=`#5b4640`,e.font=`800 56px "Baloo 2"`,e.textBaseline=`middle`,e.textAlign=`center`,e.fillText(t,238,69,240)})})}function i5(e,t){let n=new pa,r=new H(yx[t5[e][3]],sx);return n.add(new H(new tp(t,t/3),r5(e))),r.scale.setScalar(t*.72),r.position.set(-t*.328,-t*.085,.02),n.add(r),n}function a5(e){let t=[],n=new pa,r=i5(e,e===`banca`?.72:1.02);if(e===`banca`){t.push(G(lx(1.86,.94,.1,.2),`#3f8a76`,0,0,0)),t.push(G(lx(1.94,1.02,.56,.24,.05),`#8ccbb0`,0,.08,0)),t.push(G(lx(2.02,1.1,.09,.26,.04),`#d4915a`,0,.62,0)),t.push(G(lx(1.94,.52,.32,.2,.05),`#8ccbb0`,0,.68,-.26)),t.push(...dx(1.6,8,.56,.515,`#f0745c`,`#fff6e3`,.08));for(let e=0;e<4;e++){let n=Ex(`banca`,e);t.push(G(lx(.88,.5,.1,.13,.03),`#c98447`,n.x,n.y-.08,n.z),G(lx(.79,.41,.02,.1,.008),`#8f5a30`,n.x,n.y+.008,n.z))}t.push(G(J(.022,.022,.75,8),`#fff`,-.86,1.05,.44),G(q(.04,8),`#7cc3a4`,-.86,1.44,.44)),r.position.set(-.62,1.42,.475)}else{let n=e===`fridge`,i=n?`#8fc6e3`:`#d3935c`,a=n?`#d9eef8`:`#f6d9ac`,o=n?`#5da3cd`:`#b97644`,s=new wf(ux(-.99,.99,0,3,.34),{depth:.06,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:10});t.push(G(s,i,0,0,-.42),G(K(1.84,2.4,.03,.01),a,0,1.32,-.31));for(let e of[-.95,.95])t.push(G(K(.11,2.52,.74,.05),i,e,1.26,-.03));t.push(G(lx(2.02,.84,.22,.16,.05),i,0,0,0));for(let n=0;n<4;n++){let r=Ex(e,n*2);t.push(G(lx(1.86,.66,.06,.08,.025),`#fffaf0`,0,r.y-.06,r.z-.08),G(K(1.84,.055,.03,.014),o,0,r.y-.035,r.z+.255))}t.push(G(lx(2.06,.86,.1,.2,.04),n?`#4f9fd1`:`#f0745c`,0,2.52,0)),t.push(...dx(1.98,9,2.51,.43,n?`#4f9fd1`:`#f0745c`,`#ffffff`,.09)),r.position.set(0,2.85,.4),t.push(G(K(.7,.2,.05,.02),`#fff6e3`,0,2.7,.36))}return n.add(Y(t),r),n}function o5(){return Y([G(lx(.94,2.9,.1,.34),`#3f8a76`,0,0,0),G(lx(1.02,3,.76,.4,.06),`#7fc4aa`,0,.07,0),G(lx(1.16,3.16,.1,.46,.045),`#d99b63`,0,.83,0),G(lx(.7,1.72,.03,.2,.012),`#5c6070`,0,.92,.55),...Array.from({length:7},(e,t)=>G(K(.62,.006,.02,.002),`#747889`,0,.952,-.1+t*.22)),G(lx(.52,.36,.035,.1,.012),`#eef3f5`,0,.92,-.52),G(K(.32,.012,.04,.005),`#ff6b5c`,0,.957,-.52),G(lx(.34,.5,.16,.1,.04),`#ff9c85`,-.36,.92,-.98),G(J(.03,.03,.26,10),`#fff6e3`,-.38,1.18,-.98),G(K(.09,.27,.4,.045),`#ff9c85`,-.38,1.4,-.98,{r:[0,0,.2]}),G(K(.02,.19,.31,.01),`#d6f5e6`,-.432,1.41,-.98,{r:[0,0,.2]}),G(lx(.36,.28,.32,.07,.02),`#e3b47c`,.17,.93,-1.1),G(lx(.29,.21,.015,.05,.005),`#a97a48`,.17,1.245,-1.1),...[-.1,.1].map(e=>G(new ap(.08,.012,6,12,Math.PI),`#c28f58`,.17,1.24,-1.1+e)),G(lx(.16,.5,.18,.07,.03),`#dba066`,.58,.42,.75),G(new ap(.2,.014,6,14,Math.PI),`#ff9c85`,.58,.6,.75,{r:[0,Math.PI/2,0]}),G(lx(1.045,3.02,.09,.41,.02),`#fff6e3`,0,.66,0)])}var s5=()=>Y([G(K(.62,.46,.5,.06),`#e6b67e`,0,.23,0),G(K(.13,.468,.508,.05),`#f8dcae`,0,.23,0)]),c5=()=>Y([G(lx(2.3,1.2,.05,.3,.02),`#4f9a86`,0,0,0),G(lx(2.1,1,.11,.22,.03),`#c98a55`,0,.04,0),...[-.25,0,.25].map(e=>G(K(2,.006,.015,.002),`#9c6438`,0,.152,e))]);function l5(e=1){let t=[G(q(.24,16),`#f0745c`,0,.2,0,{s:[1,.85,1]}),G(J(.2,.2,.05,18),`#ff9c85`,0,.38,0),G(J(.17,.17,.02,16),`#7a5540`,0,.405,0)];for(let e=0;e<9;e++){let n=e*2.4,r=.75+e%4*.17,i=.16+e%3*.09;t.push(G(rx(.014,r-.4),`#5da45f`,Math.cos(n)*i*.5,r*.5+.18,Math.sin(n)*i*.5,{r:[Math.sin(n)*.3,0,-Math.cos(n)*.3]})),t.push(G(q(.19,12),e%2?`#4d9c58`:`#68b268`,Math.cos(n)*i*1.3,r,Math.sin(n)*i*1.3,{s:[1,.22,.75],r:[Math.sin(n)*.7,-n,-.5]}))}let n=Y(t);return n.scale.setScalar(e),n}var u5=()=>Y([G(J(.4,.4,.06,24),`#f2c48e`,0,.72,0),G(J(.05,.08,.7,12),`#fff6e3`,0,.36,0),G(J(.24,.28,.05,20),`#fff6e3`,0,.03,0),G(q(.2,18),`#d9774f`,0,.92,0,{s:[1,.95,1]}),G(q(.19,18),`#e58b62`,0,1.18,0,{s:[1,.95,1]}),G(J(.185,.185,.035,20),`#c4633f`,0,1.05,0),G(J(.12,.16,.05,18),`#c4633f`,0,1.36,0),G(q(.035,10),`#c4633f`,0,1.41,0),G(J(.02,.02,.09,8),`#7cbfe6`,0,.86,.21,{r:[Math.PI/2,0,0]}),G(J(.05,.04,.1,12),`#d8f1fb`,.2,.8,.18)]);function d5(e,t){let n=[G(J(.01,.01,1.6,6),`#6b5648`,0,.8,0)];if(e===`junina`){let[e,r]=[[`#ff6f5c`,`#ffd23f`],[`#4fa3dc`,`#fff0b8`],[`#5fb878`,`#ff8fb5`]][t%3],i=(e,t)=>new R(e,t);n.push(G(new ep([i(.13,-.62),i(.36,-.3)],6),e),G(new ep([i(.36,-.3),i(.36,-.22)],6),`#fffaf0`),G(new ep([i(.36,-.22),i(0,.02)],6),r),G(J(.13,.13,.03,6),`#ffb347`,0,-.62,0),...[-.07,0,.07].map(e=>G(K(.03,.2,.01,.004),r,e,-.73,0)))}else if(e===`jogo`){n.push(G(q(.3,24),`#ffffff`,0,-.3,0));let e=(1+Math.sqrt(5))/2;for(let[t,r,i]of[[0,1,e],[0,-1,e],[0,1,-e],[0,-1,-e],[1,e,0],[-1,e,0],[1,-e,0],[-1,-e,0],[e,0,1],[-e,0,1],[e,0,-1],[-e,0,-1]]){let e=new z(t,r,i).normalize(),a=new bi().setFromQuaternion(new hr().setFromUnitVectors(new z(0,1,0),e));n.push(G(J(.095,.1,.02,5),`#35303f`,e.x*.294,-.3+e.y*.294,e.z*.294,{r:[a.x,a.y,a.z]}))}}else if(e===`calor`){n.push(G(J(.21,.21,.07,28),`#ffd23f`,0,-.34,0,{r:[Math.PI/2,0,0]}),...[-.07,.07].map(e=>G(q(.025,8),`#5b4640`,e,-.31,.04)),G(new ap(.07,.013,6,12,Math.PI),`#5b4640`,0,-.37,.04,{r:[0,0,Math.PI]}));for(let e=0;e<10;e++){let t=e*Math.PI/5;n.push(G(new hu(.055,.13,4),`#ff9f43`,Math.cos(t)*.29,-.34+Math.sin(t)*.29,0,{r:[0,0,t-Math.PI/2]}))}}let r=Y(n,!0);if(r.castShadow=!1,e===`feira`){let e=new H(yx[[`tomate`,`banana`,`laranja`,`milho`][t%4]],sx);e.scale.setScalar(2.7),e.position.y=-.55,r.add(e)}return r}var f5=e=>e[Math.floor(Math.random()*e.length)],p5=e=>({skin:f5([`#f6cfae`,`#e5ad82`,`#c98a5c`,`#9b623e`,`#6e4229`,`#ffdcc2`]),hair:f5([`#2a1c18`,`#4a2d1e`,`#7a4a27`,`#d9a441`,`#b5452c`,`#e58bb0`,`#8d8d95`]),style:Math.floor(Math.random()*5),shirt:f5(e?.shirts??[`#ee6a50`,`#f5bd3c`,`#3f9bd4`,`#3aa57e`,`#fff6e6`,`#f07fa5`,`#7d5fd0`,`#35303f`,`#9a5a34`]),pants:f5([`#3f69a8`,`#35303f`,`#b98a5c`,`#5a6b3c`,`#efe6d6`]),...Math.random()<(e?.hatChance??.35)?{cap:f5([`#d93a34`,`#2f86e0`,`#f2b83a`,`#7a5fc4`]),hat:e?.hat??f5([`cap`,`bucket`,`straw`])}:{}}),m5=[.4,.365,.375],h5=(e,t)=>m5[2]*Math.sqrt(Math.max(0,1-(e/m5[0])**2-(t/m5[1])**2)),g5=[`#3f5fae`,`#4c8a63`,`#8a5232`,`#3a8fa0`],_5=new z,v5=new z(0,-1,0),y5=new Set(Object.values(yx)),b5=class{root=new pa;head;arms=[];legs=[];phase=Math.random()*6;basket;bag;reachAt=null;reachK=0;stretch=[0,0];aim=new hr;load=null;sitting=!1;base=0;constructor(e){let{skin:t,hair:n}=e,r=f5(g5),i=[G(q(1,28),t,0,0,0,{s:m5})];for(let e of[-1,1]){let a=e*.15,o=-.055,s=h5(a,o),c=e*.36;i.push(G(q(1,14),`#ffffff`,a,o,s-.006,{s:[.07,.082,.02],r:[0,c,0]})),i.push(G(q(1,14),`#262338`,a-e*.006,o,s+.001,{s:[.05,.078,.021],r:[0,c,0]})),i.push(G(K(.14,.024,.02,.01),`#262338`,a,.022,h5(a,.022)+.006,{r:[-.2,c,-e*.1]})),i.push(G(q(1,12),r,a,-.08499999999999999,s+.007,{s:[.036,.042,.017],r:[0,c,0]})),i.push(G(q(1,10),`#ffffff`,a+.016,-.019000000000000003,s+.013,{s:[.019,.023,.012]})),i.push(G(q(1,8),`#ffffff`,a-.016,-.097,s+.018,{s:[.009,.01,.007]})),i.push(G(rx(.009,.06),n,a,.065,h5(a,.065)+.002,{r:[0,0,Math.PI/2+e*.12]})),i.push(G(q(1,10),`#ff9d92`,e*.235,-.15,h5(.235,-.15)-.004,{s:[.05,.026,.012],r:[0,e*.65,0]})),i.push(G(q(.066,12),t,e*.4,-.05,-.01,{s:[.65,1,.8]}))}if(i.push(G(new ap(.032,.0085,6,10,Math.PI),`#a34d45`,0,-.155,h5(0,-.17)+.004,{r:[0,0,Math.PI]})),i.push(G(q(1,24),n,0,.075,-.065,{s:[.432,.385,.385]})),!e.cap)for(let e=0;e<5;e++){let t=(e-2)/2,r=t*.27;i.push(G(q(1,14),n,r,.2-Math.abs(t)*.035,Math.sqrt(1-t*t*.55)*.29,{s:[.115,.165,.09],r:[-.42,t*.5,t*.38+.16]}))}for(let e of[-1,1])i.push(G(q(1,12),n,e*.365,.02,.09,{s:[.06,.18,.1],r:[0,0,e*.08]}));if(e.style===1&&i.push(G(q(1,20),n,0,-.2,-.17,{s:[.41,.46,.23]}),...[-1,1].map(e=>G(q(1,14),n,e*.32,-.25,-.03,{s:[.1,.33,.12]}))),e.style===2&&!e.cap&&i.push(G(q(.17,16),n,0,.5,-.12),G(new ap(.095,.03,8,16),`#ff9c85`,0,.42,-.1,{r:[Math.PI/2-.15,0,0]})),e.style===3)for(let t=e.cap?9:0;t<13;t++){let r=t*2.4,a=1-t/14;i.push(G(q(.17,12),n,Math.cos(r)*.34*Math.sqrt(1-a*a*.8),(e.cap?-.1:.17)+a*.24,-.09+Math.sin(r)*.29*Math.sqrt(1-a*a*.8)-.03))}if(e.style===4)for(let e of[-1,1])i.push(G(q(1,14),n,e*.47,-.16,-.1,{s:[.12,.24,.13],r:[0,0,e*.25]}),G(q(.06,10),`#ff9c85`,e*.42,.04,-.09));e.cap&&e.hat===`bucket`?i.push(G(new ep([[0,.47],[.2,.465],[.33,.42],[.4,.25],[.44,.13],[.62,0],[.6,-.03],[.42,.07]].map(e=>new R(e[0],e[1])).reverse(),28),e.cap,0,.08,-.02,{r:[-.08,0,0]})):e.cap&&e.hat===`straw`?(i.push(G(new ep([[0,.44],[.24,.43],[.36,.36],[.42,.18],[.44,.1],[.74,.02],[.73,-.02],[.42,.05]].map(e=>new R(e[0],e[1])).reverse(),32),`#eec568`,0,.09,-.02,{r:[-.1,0,0]})),i.push(G(J(.425,.45,.09,28),e.cap,0,.235,-.035,{r:[-.1,0,0]}))):e.cap&&(i.push(G(new ip(1,28,14,0,Math.PI*2,0,Math.PI/2),e.cap,0,.1,-.04,{s:[.46,.4,.44]})),i.push(G(new ap(1,.045,8,28),e.cap,0,.1,-.04,{r:[Math.PI/2,0,0],s:[.445,.425,.5]})),i.push(G(q(1,20),e.cap,0,.115,.36,{s:[.34,.035,.27],r:[.16,0,0]}),G(q(.035,10),e.cap,0,.505,-.04))),this.head=Y(i,!0),this.head.position.y=1.16;let a=(e,t)=>new R(e,t),o=[G(new ep([a(0,.88),a(.09,.87),a(.155,.8),a(.19,.68),a(.225,.52),a(.235,.46),a(.215,.43),a(0,.43)].reverse(),20),e.shirt,0,0,0,{s:[1,1,.82]}),G(q(1,16),e.pants,0,.42,0,{s:[.2,.12,.165]}),G(new ap(.088,.026,8,16),`#fffaf0`,0,.845,.005,{r:[Math.PI/2-.12,0,0]})];e.apron&&o.push(G(new mu(.2,.245,.4,16,1,!0,-.85,1.7),`#ffd766`,0,.62,.008,{s:[1,1,.87]}),G(q(.045,12),`#ff7d6b`,0,.7,.19,{s:[1,1,.35]})),this.root.add(this.head,Y(o,!0));for(let n of[-1,1]){let r=Y([G(J(.062,.088,.19,14),e.shirt,0,-.08,0),G(q(.064,12),e.shirt,0,.01,0),G(rx(.043,.13),t,0,-.22,0),G(q(.056,12),t,0,-.325,0)],!0);r.position.set(n*.175,.775,0),r.rotation.z=n*.34;let i=Y([G(J(.083,.095,.2,14),e.pants,0,-.07,0),G(rx(.05,.12),e.pants,0,-.22,0),G(q(1,14),`#fffaf0`,0,-.36,.035,{s:[.085,.062,.125]}),G(q(1,12),`#ff8a75`,0,-.325,.03,{s:[.066,.05,.085]})],!0);i.position.set(n*.095,.42,0),this.arms.push(r),this.legs.push(i),this.root.add(r,i)}this.basket=Y([G(lx(.38,.27,.17,.08,.03),`#ff8a75`,0,-.08,0),G(lx(.3,.19,.015,.06,.005),`#c9503f`,0,.085,0),G(new ap(.15,.014,6,14,Math.PI),`#fffaf0`,0,.08,0)],!0),this.basket.position.set(.32,.38,.12),this.basket.visible=!1,this.bag=Y([G(lx(.3,.2,.32,.06,.02),`#e3b47c`,0,-.2,0),G(lx(.24,.14,.012,.04,.004),`#a97a48`,0,.115,0),G(q(.06,12),`#ee7560`,0,-.04,.095,{s:[1,1,.25]}),G(new ap(.07,.012,6,12,Math.PI),`#c28f58`,0,.11,0)],!0),this.bag.position.set(.32,.36,.1),this.bag.visible=!1,this.root.add(this.basket,this.bag)}hand(e){return this.arms[0].localToWorld(e.set(0,-.36,0))}static inBasket(e){return new z(-.1+e%3*.1,.03+Math.floor(e/3)*.06,e%2?.05:-.05)}carry(e){this.load?.removeFromParent(),this.load=e,e&&(e.position.set(0,.42,.42),e.scale.setScalar(.72),this.root.add(e))}animate(e,t,n=!1){this.phase+=e*(t?10:2.2);let r=Math.sin(this.phase);this.legs.forEach((e,n)=>{e.rotation.x=this.sitting?-1.45:t?r*.6*(n?1:-1):0}),this.arms.forEach((e,i)=>{e.rotation.x=n?-1.6+r*.2:this.load?-.95:t?r*.55*(i?-1:1):r*.03}),this.root.position.y=this.base+(t?Math.abs(r)*.05:0),this.reachK+=(+!!this.reachAt-this.reachK)*(1-Math.exp(-e*11));let i=this.arms[0],a=this.reachK;if(i.rotation.z=-.34,i.scale.setScalar(1),this.reachAt){let e=this.root.worldToLocal(_5.copy(this.reachAt)).sub(i.position);this.stretch=[Math.min(.45,Math.max(0,e.length()-.5)*.7),Math.min(.14,Math.max(0,e.y-.5)*.2)],this.aim.setFromUnitVectors(v5,e.normalize())}a>.01&&(i.quaternion.slerp(this.aim,a),i.scale.y=1+this.stretch[0]*a,this.root.position.y+=this.stretch[1]*a),this.head.position.y=1.16+(t?0:r*.01),this.head.rotation.z=t?r*.035:0}dispose(){this.root.traverse(e=>{e instanceof H&&!y5.has(e.geometry)&&e.geometry.dispose()}),this.root.removeFromParent()}},x5=()=>Y([G(J(.52,.56,.12,24),`#ff9c85`,0,.06,0),G(J(.43,.43,.03,24),`#ffe9c4`,0,.125,0)]);function S5(){let e=new pa,t=new pa,n=`#d8954a`,r=`#a9682f`,i=`#f3d2a0`,a=Y([G(rx(.16,.28),n,0,0,0,{r:[0,0,Math.PI/2]}),G(q(.13,14),i,.17,-.045,0),G(rx(.085,.1),n,.22,.11,0,{r:[0,0,-.5]}),G(new ap(.1,.022,8,18),`#d93a34`,.225,.1,0,{r:[Math.PI/2,.5,0]})],!0),o=Y([G(q(.2,18),n,0,0,0),G(q(.11,12),i,.16,-.05,0,{s:[1,.75,.95]}),G(q(.04,10),`#2b2024`,.26,-.01,0),...[-.085,.085].map(e=>G(q(.026,8),`#2b2024`,.17,.055,e)),...[-.17,.17].map(e=>G(q(.09,10),r,-.02,.05,e,{s:[.7,1.4,.45]}))],!0);o.position.set(.31,.2,0);let s=Y([G(rx(.04,.2),r,0,.13,0)],!0);s.position.set(-.27,.06,0),s.rotation.z=.7;let c=[[.17,.09],[.17,-.09],[-.17,.09],[-.17,-.09]].map(([e,t])=>{let r=Y([G(rx(.05,.15),n,0,-.12,0),G(q(.06,10),i,.015,-.225,0,{s:[1.15,.75,1]})],!0);return r.position.set(e,-.08,t),r});return t.add(a,o,s,...c),e.add(t),{root:e,torso:t,head:o,tail:s,legs:c}}function C5(){let e=new pa,t=`#4b3a3a`,n=Y([G(q(.25,20),`#fffaf2`,0,.15,0,{s:[1.25,.66,.95]}),G(q(.17,16),`#e8944a`,.12,.2,-.03,{s:[1.05,.68,1]}),G(q(.12,14),t,-.1,.23,-.07,{s:[1.1,.6,1]}),G(new ap(.24,.045,10,22,2.5),t,.03,.06,.03,{r:[Math.PI/2,0,.35],s:[1.2,1,1]})],!0),r=Y(bx(0,0,0,.86),!0);return r.position.set(-.24,.17,.12),r.rotation.z=.12,e.add(n,r),{root:e,body:n,head:r}}function w5(e,t,n,r,i){let a=new pa,o=`#3f8f7c`,s=new H(new du(e+(i?0:.3),t+(i?0:.2),r),ox({color:`#ffe3b0`,side:1}));s.position.set(0,t/2,-.04-r/2);let c=Y([G(K(e,.06,.05,.02),`#a4582c`,0,1,-r+.05),G(K(e,.04,r-.05,.01),`#c98a55`,0,.01,-r/2),...i?[...[-1,1].map(n=>G(K(.16,t+.2,r+.12,.04),o,n*(e/2+.08),t/2+.1,-r/2)),G(K(e+.32,.62,r+.12,.05),o,0,t+.31,-r/2),G(K(e+.5,.1,r+.26,.04),`#fff6e6`,0,t+.66,-r/2)]:[]]),l=[-1,1].map(n=>{let r=Y([G(K(e/2,t,.06,.012),`#e7dcc4`,0,t/2,0),G(K(.05,t-.5,.02,.01),`#cdbf9f`,0,t/2-.1,.035),G(K(.035,.34,.03,.012),o,-n*(e/4-.07),1.12,.045)]);return r.position.x=n*e/4,r}),u=new H(new tp(.62,.36),new wc({transparent:!0,map:T5(192,112,e=>{e.fillStyle=`#fffaf0`,e.beginPath(),e.roundRect(1,1,190,110,46),e.fill(),e.fillStyle=`#5b4640`,e.beginPath(),e.roundRect(10,10,172,92,38),e.fill(),e.fillStyle=`#ffd766`,e.font=`800 74px "Baloo 2"`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,96,62)})}));a.add(s,c,...l,u);let d=0;return{root:a,plate:u,step(t,n){d+=(+!!n-d)*Math.min(1,t*7),l.forEach((t,n)=>{t.scale.x=1-d*.88,t.position.x=(n?1:-1)*(e/2-e/4*t.scale.x)})}}}function T5(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new su(r);return i.colorSpace=fn,i.anisotropy=4,i}function E5(e){let t=T5(512,512,t=>{let n=function(e){return()=>(e=e*16807%0x7fffffff)/0x7fffffff}(7);if(e===`caquinho`){t.fillStyle=`#dca587`,t.fillRect(0,0,512,512);let e=51.2,r=[];for(let t=0;t<=10;t++){r[t]=[];for(let i=0;i<=10;i++)r[t][i]=[(n()-.5)*e*.6,(n()-.5)*e*.6]}let i=(t,n)=>{let i=r[t%10][n%10];return[t*e+i[0],n*e+i[1]]},a=e=>{let r=n();t.fillStyle=r<.06?`#8d5348`:r<.16?`#dda565`:[`#c26a53`,`#c9735b`,`#bb634d`,`#cf7c63`][Math.floor(n()*4)];let i=(e[0][0]+e[1][0]+e[2][0])/3,a=(e[0][1]+e[1][1]+e[2][1])/3;t.beginPath(),e.forEach(([e,n])=>t.lineTo(i+(e-i)*.87,a+(n-a)*.87)),t.fill()};for(let e=0;e<10;e++)for(let t=0;t<10;t++){let n=i(e,t),r=i(e+1,t),o=i(e,t+1),s=i(e+1,t+1);(e+t)%2?(a([n,r,s]),a([n,s,o])):(a([n,r,o]),a([r,s,o]))}}else if(e===`xadrez`)for(let e=0;e<4;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?`#8cc0ae`:`#fbf0da`,t.fillRect(e*128,n*128,128,128),t.fillStyle=`#ffffff30`,t.fillRect(e*128+6,n*128+6,116,10),t.strokeStyle=`#d8cbb0`,t.lineWidth=3,t.strokeRect(e*128,n*128,128,128);else if(e===`ladrilho`)for(let e=0;e<4;e++)for(let n=0;n<4;n++){t.save(),t.translate(e*128,n*128),t.fillStyle=`#ecdfc6`,t.fillRect(0,0,128,128),t.fillStyle=`#6f9fc2`;for(let[e,n]of[[0,0],[128,0],[0,128],[128,128]])t.beginPath(),t.arc(e,n,46,0,7),t.fill();t.fillStyle=`#fffaf0`;for(let[e,n]of[[0,0],[128,0],[0,128],[128,128]])t.beginPath(),t.arc(e,n,28,0,7),t.fill();t.fillStyle=`#e6a04e`,t.translate(64,64),t.rotate(Math.PI/4),t.fillRect(-20,-20,40,40),t.fillStyle=`#ff9c85`,t.fillRect(-8,-8,16,16),t.restore(),t.strokeStyle=`#efe6d6`,t.strokeRect(e*128,n*128,128,128)}else for(let e=0;e<8;e++)for(let r=-1;r<2;r++)t.fillStyle=[`#d79c6c`,`#cf9262`,`#dfa678`,`#c98a5b`][Math.floor(n()*4)],t.fillRect(r*256+e*3%8*32,e*64,257,64),t.fillStyle=`#ad7549`,t.fillRect(r*256+e*3%8*32,e*64,2.5,64),t.fillRect(0,e*64,512,1.5)});return t.wrapS=t.wrapT=w,t.repeat.set(8.4,3),t}function e7(){let e=T5(256,256,e=>{e.fillStyle=`#f3efe6`,e.fillRect(0,0,256,256),e.fillStyle=`#a9a3a6`;for(let t=0;t<2;t++){e.beginPath();for(let n=0;n<=256;n+=4)e.lineTo(n,t*128+32+Math.sin(n/256*Math.PI*2)*26);for(let n=256;n>=0;n-=4)e.lineTo(n,t*128+90+Math.sin(n/256*Math.PI*2)*26);e.fill()}});return e.wrapS=e.wrapT=w,e.repeat.set(20,1.6),e}var t7=new z(1.35,0,-.35),n7=new z(1.1,0,-1.7),r7=new z(.5,0,-3.1),i7=(e,t)=>e+Math.random()*(t-e),a7=(e,t)=>1-Math.exp(-e*t),o7=class{m=S5();root=this.m.root;mood=`sleep`;path=[];then=`sleep`;left=8;waited=0;face=.45;t=0;joy=0;lie=1;sit=0;constructor(){this.root.position.copy(t7),this.root.rotation.y=-this.face}go(e,t){let n=this.root.position,r=e=>e.z<-.8;this.path=r(n)===r(e)?[e.clone()]:r(e)?[t7.clone(),n7.clone(),e.clone()]:[n7.clone(),t7.clone(),e.clone()],this.mood=`walk`,this.then=t,this.waited=0}decide(){let e=Math.random();e<.4&&this.root.position.distanceTo(t7)>.1?this.go(t7,`sleep`):this.go(new z(i7(-2.2,9),0,i7(1.3,2.1)),e<.75?`sit`:`stand`)}greet(){this.mood!==`walk`&&Math.random()<.4&&this.go(r7,`sit`)}pet(){let e=this.mood===`sleep`;return this.joy=1.8,this.face=Math.PI/2-.35,this.mood!==`walk`&&(this.mood=`stand`,this.left=3),e}update(e,t){let n=this.root.position;this.t+=e,this.joy=Math.max(0,this.joy-e);let r=!1;if(this.mood===`walk`&&!this.joy){let i=this.path[0].clone().sub(n),a=i.length();if(t.some(e=>{let t=e.x-n.x,r=e.z-n.z;return Math.hypot(t,r)<.8&&t*i.x+r*i.z>0})&&this.waited<1.5)this.waited+=e;else{r=!0;let t=e*1.25;a<=t?(n.copy(this.path[0]),this.path.shift()):n.addScaledVector(i,t/a),a>.01&&(this.face=Math.atan2(i.z,i.x)),this.path.length||(this.mood=this.then,this.left=this.mood===`sleep`?i7(14,26):i7(4,8),this.face=this.mood===`sleep`?.45:n.z<-1?-2.6:Math.PI/2-i7(-.7,.7))}}else this.mood!==`walk`&&(this.left-=e)<=0&&this.decide();this.pose(e,r)}pose(e,t){let{root:n,torso:r,head:i,tail:a,legs:o}=this.m,s=this.t,c=this.joy>0,l=-(c?Math.PI/2-.35:this.face)-n.rotation.y;l=Math.atan2(Math.sin(l),Math.cos(l)),n.rotation.y+=l*a7(e,7),this.lie+=(+(this.mood===`sleep`)-this.lie)*a7(e,6),this.sit+=(+(this.mood===`sit`&&!c)-this.sit)*a7(e,7);let{lie:u,sit:d}=this,f=t?Math.sin(s*13)*.6:0;r.position.y=.35-u*.05-d*.07+(t?Math.abs(Math.sin(s*13))*.025:0)+(c?Math.abs(Math.sin(s*11))*.1:0),r.rotation.z=d*.55,o.forEach((e,t)=>{let n=t<2;e.rotation.z=(t===0||t===3?f:-f)+u*(n?1.45:1.5)+d*(n?-.55:.9)}),i.position.y=.2-u*.12+Math.sin(s*1.6)*.012,i.rotation.z=-d*.55-u*.12,i.rotation.x=c?Math.sin(s*9)*.18:Math.sin(s*.5)*.16*(1-u),a.rotation.x=Math.sin(s*(c?22:u>.5?2:9))*(c?.8:u>.5?.12:.45)}},s7=-7.3,c7=16.1,l7=-5.1,u7=3.2,d7=4.7,f7=-.6,p7=new z(-4.6,0,-1),m7=new z(14.9,0,-2.55),h7=new z(1.85,0,-4.2),g7=(e,t,n)=>new rc({map:T5(96,96,r=>{r.fillStyle=t,r.strokeStyle=`#fff`,r.lineWidth=7,r.beginPath(),r.arc(48,48,40,0,7),r.fill(),r.stroke(),r.fillStyle=n,r.font=`800 62px "Baloo 2"`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,48,53)})}),_7=class{scene=new xa;picks=[];dog=new o7;elevator=w5(1.3,2.5,`1`,.75,!0);cat=null;purr=0;bulbs=null;ipes=!1;near=[];dogPick;wallMat=ox();floorMat=ox();floorId=``;flags;party=null;decor=new Map;fixtures=[];lifted=-1;liftX=0;mark=new H(new du(1,1,1),new wc({transparent:!0,opacity:.38,depthTest:!1}));grip=new rc({depthTest:!1,map:T5(96,96,e=>{e.fillStyle=`#3f8fd6`,e.strokeStyle=`#fff`,e.lineWidth=7,e.beginPath(),e.arc(48,48,42,0,7),e.fill(),e.stroke(),e.fillStyle=`#fff`,e.fillRect(24,44,48,8),e.fillRect(44,24,8,48);for(let t=0;t<4;t++)e.save(),e.translate(48,48),e.rotate(t*Math.PI/2),e.beginPath(),e.moveTo(32,0),e.lineTo(18,-11),e.lineTo(18,11),e.fill(),e.restore()})});slotMarks=[];boxes=[];hit=new wc({visible:!1});plus=g7(`+`,`#6fbfa5`,`#fff`);empty=g7(`!`,`#ff7d6b`,`#fff`);pointer=new _c(g7(`↓`,`#ee7560`,`#fff`));openSign;signs;m4=new ui;hemi=new mm(`#ffffff`,`#f3c9ad`,1.85);sun=new ih(`#fff0d8`,1.6);glow=new rc({transparent:!0,depthWrite:!1,opacity:0,blending:2,map:T5(128,128,e=>{let t=e.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,`rgba(255,214,140,.9)`),t.addColorStop(.35,`rgba(255,190,110,.32)`),t.addColorStop(1,`rgba(255,170,90,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)})});sky=`#a5d8f0`;constructor(){let e=this.scene;e.background=new V(`#a5d8f0`),e.add(this.hemi);let t=this.sun;t.position.set(1.5,13,7),t.target.position.set(4.4,0,-1.5),t.castShadow=!0,t.shadow.mapSize.set(3072,1536),t.shadow.radius=7,Object.assign(t.shadow.camera,{left:-13,right:13,top:8,bottom:-7,near:1,far:32}),t.shadow.normalBias=.03,e.add(t,t.target),this.signs=[this.signTex(`FECHADO`,`#ff7d6b`),this.signTex(`ABERTO`,`#55b488`)],this.openSign=new H(new tp(.95,.36),new wc({map:this.signs[0],transparent:!0})),this.openSign.position.set(-.6,2.62,-4.8999999999999995),e.add(this.openSign),this.flags=this.makeFlags(),this.flags.castShadow=!1,e.add(this.flags),this.pointer.scale.setScalar(.55),this.pointer.visible=!1,e.add(this.pointer),this.mark.visible=!1,this.mark.renderOrder=5,e.add(this.mark),this.room(),this.street(),this.makeWear();for(let t of[-3.6,5.2,9.4,13.6]){let n=new _c(this.glow);n.position.set(t,3.6,-1.6),n.scale.setScalar(2.6),e.add(n)}let n=o5();n.position.copy(p7),e.add(n),this.addPick({type:`till`},[1.7,1.9,3.2],p7.x+.1,.85,p7.z);let r=x5();r.position.copy(t7),e.add(r,this.dog.root),this.dogPick=this.addPick({type:`dog`},[1,.75,.9],t7.x,.38,t7.z),this.elevator.root.position.set(15.100000000000001,0,m7.z+.1),this.elevator.root.rotation.y=-.95,this.elevator.plate.position.set(0,2.82,.09),e.add(this.elevator.root),this.addPick({type:`lift`},[.95,3.1,1.7],15.700000000000001,1.5,m7.z);let i=c5();i.position.copy(h7),e.add(i),this.addPick({type:`box`},[2.2,1.9,1.2],h7.x,.95,h7.z)}wear=[];makeWear(){let e=(e,t,n,r,i,a,o,s)=>{let c=T5(256,256,e=>{let t=s,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=t=>{e.beginPath();for(let n=0;n<=14;n++){let r=n/14*Math.PI*2,i=(n===14?0:n)*1.7+s,a=(74+Math.sin(i)*22)*t;e[n?`lineTo`:`moveTo`](128+Math.cos(r)*a,128+Math.sin(r)*a)}e.closePath()};e.lineJoin=`round`,e.strokeStyle=`#e9c79c`,e.lineWidth=16,r(1),e.stroke(),e.save(),r(1),e.clip(),e.fillStyle=`#e3b48f`,e.fillRect(0,0,256,256);for(let t=0;t<11;t++)for(let r=-1;r<6;r++)e.fillStyle=[`#cf8263`,`#c57557`,`#d98f6f`][Math.floor(n()*3)],e.beginPath(),e.roundRect(r*52+t%2*26,t*24,47,19,5),e.fill();e.restore(),e.strokeStyle=`#b98f6b`,e.lineWidth=5;for(let[t,r,i,a]of[[190,70,1,-1],[70,190,-1,1]]){e.beginPath(),e.moveTo(t,r);let o=t,s=r;for(let t=0;t<4;t++)o+=i*(4+n()*18),s+=a*(8+n()*10),e.lineTo(o,s);e.stroke()}}),l=new H(new tp(e,t),new _p({map:c,transparent:!0,depthWrite:!1}));l.position.set(n,r,i),l.rotation.y=a,this.scene.add(l),this.wear.push({m:l,until:o})},t=-4.994;e(1,.95,.95,3.75,t,0,2,5),e(1.25,1.1,3,3.9,t,0,4,11),e(1.1,1.05,-6.45,3.3,t,0,2,23),e(1,.9,8.1,3.8,t,0,4,31),e(1.2,1.1,-7.294,3.4,-2.6,Math.PI/2,4,47)}signTex(e,t){return T5(256,96,n=>{n.fillStyle=t,n.beginPath(),n.roundRect(1,1,254,94,40),n.fill(),n.strokeStyle=`#fff`,n.lineWidth=5,n.beginPath(),n.roundRect(9,9,238,78,32),n.stroke(),n.fillStyle=`#fff`,n.font=`800 50px "Baloo 2"`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,128,52)})}addPick(e,t,n,r,i){let a=new H(new du(...t),this.hit);return a.position.set(n,r,i),a.userData.pick=e,this.picks.push(a),this.scene.add(a),a.updateMatrixWorld(),a}room(){let e=this.scene,{part:t,box:n,ball:r,cyl:i}=nx,a=new H(new du(23.6,.2,8.4),this.floorMat);a.position.set(4.4,-.1,-.9499999999999997),a.receiveShadow=!0,e.add(a);let o=(t,n,r)=>{let i=new H(new wf(t,{depth:n,bevelEnabled:!1,curveSegments:20}),this.wallMat);i.position.z=r,i.receiveShadow=!0,e.add(i)},s=[-5.65,-2.4,1.15,2.95,.7],c=[-1.5,.3,0,2.95,.9],l=new fd([[s7,-.2],[c7,-.2],[c7,d7],[s7,d7]].map(e=>new R(e[0],e[1])));l.holes.push(ux(...s),ux(c[0],c[1],-.1,c[3],c[4])),o(l,.2,-5.199999999999999);for(let t of[-7.3999999999999995,16.200000000000003]){let n=new H(new du(.2,d7,8.3),this.wallMat);n.position.set(t,d7/2,-.9999999999999998),n.receiveShadow=!0,e.add(n)}let u=e=>{let t=T5(128,128,e=>{e.fillStyle=`#e3efe6`,e.fillRect(0,0,128,128),e.fillStyle=`#5f9fcb`,e.beginPath();for(let t=0;t<6.4;t+=.1){let n=26+20*Math.cos(t*4);e.lineTo(64+Math.cos(t)*n,64+Math.sin(t)*n)}e.fill();for(let[t,n]of[[0,0],[128,0],[0,128],[128,128]])e.beginPath(),e.arc(t,n,22,0,7),e.fill();e.fillStyle=`#ffe08a`,e.beginPath(),e.arc(64,64,9,0,7),e.fill(),e.strokeStyle=`#c3d6cf`,e.lineWidth=2,e.strokeRect(0,0,128,128)});return t.wrapS=t.wrapT=w,t.repeat.set(e/.48,2),ox({map:t})},d=(t,n,r,i=0)=>{let a=new H(new tp(t,.96),u(t));a.position.set(n,.48,r),a.rotation.y=i,a.receiveShadow=!0,e.add(a)};d(5.8,-4.4,-4.994999999999999),d(15.8,8.200000000000001,-4.994999999999999),d(8.3,-7.295,-.9499999999999997,Math.PI/2),d(8.3,16.095000000000002,-.9499999999999997,-Math.PI/2);let f=`#3f8f7c`,p=`#fff6e6`,m=`#ee7560`,h=(e,n,r)=>{let i=ux(e[0]-n,e[1]+n,e[2]?e[2]-n:-.2,e[3]+n,e[4]+n);return i.holes.push(ux(e[0],e[1],e[2]?e[2]:-.1,e[3],e[4])),t(new wf(i,{depth:.26,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:20}),f,0,0,r)},g=(s[0]+s[1])/2,_=.98,v=[h(s,.11,-5.22),h(c,.13,-5.22),t(n(.09,1.8,.12,.03),p,g,2.05,l7),t(n(3.25,.08,.12,.03),p,g,2.15,l7),t(lx(3.7,.5,.1,.18),p,g,1.02,-4.9399999999999995),t(n(5.67,.08,.08,.035),m,-4.465,_,-4.9799999999999995),t(n(15.670000000000002,.08,.08,.035),m,8.265,_,-4.9799999999999995),...[-7.28,16.080000000000002].flatMap(e=>[t(n(.08,.08,8.3,.035),m,e,_,-.9499999999999997),t(n(.07,.13,8.3,.03),p,e,.06,-.9499999999999997)]),...[-7.3999999999999995,16.200000000000003].flatMap(e=>[t(n(.34,.16,8.3+.3,.07),p,e,4.74,-.9499999999999997),t(i(.17,.17,d7,16),p,e,d7/2,u7),t(r(.21,16),m,e,4.82,u7)]),t(n(23.900000000000002,.16,.34,.07),p,4.4,4.74,l7),t(n(24.1,.3,.4,.14),`#c98a55`,4.4,-.13,3.3200000000000003),t(lx(1.7,.95,.025,.4,.01),m,-.6,0,-4.25),t(lx(1.45,.7,.03,.3,.01),`#ffae9b`,-.6,.002,-4.25),t(i(.95,.95,.02,36),`#4f9fd1`,t7.x,.01,t7.z),t(i(.78,.78,.024,36),`#fbe3b8`,t7.x,.012,t7.z),t(i(.3,.3,.07,28),m,-7.26,2.7,-2.6,{r:[0,0,Math.PI/2]}),t(i(.24,.24,.08,28),p,-7.255,2.7,-2.6,{r:[0,0,Math.PI/2]}),t(n(.02,.17,.025,.008),`#5b4640`,-7.2,2.77,-2.6),t(n(.02,.025,.13,.008),`#5b4640`,-7.2,2.7,-2.55)];for(let[e,n]of[-5.3,-4.75,-3.3,-2.75].entries()){v.push(t(r(.12,14),e%2?`#ffd766`:m,n,1.2,-4.8999999999999995,{s:[1,.85,1]}),t(r(.16,12),`#83c98d`,n,1.38,-4.8999999999999995,{s:[1,.85,1]}));for(let e=0;e<4;e++)v.push(t(r(.045,8),e%2?`#ffa6c1`:`#fff0b8`,n+Math.cos(e*1.6)*.11,1.44+e%2*.05,-4.8999999999999995+Math.abs(Math.sin(e*1.6+.5))*.12))}for(let e=0;e<=70;e++){let n=e/70,i=-7.1499999999999995+n*23.1,a=4.35-Math.abs(Math.sin(n*Math.PI*8))*.24;v.push(t(r(.022,6),`#7ba08f`,i,a,-4.8999999999999995)),e%2&&v.push(t(r(.052,10),[`#ffe08a`,`#ffb3a3`,`#a9dcc9`][e%3],i,a-.06,-4.88))}for(let e=0;e<14;e++)v.push(t(n(.5,.05,1,.02),e%2?`#ffffff`:m,-5.9+e*.49,3.2,-5.699999999999999,{r:[.35,0,0]}));e.add(Y(v));let y=[];for(let e of[-3.6,5.2,9.4,13.6])y.push(t(i(.02,.02,1.6,8),`#6b5648`,e,4.75,-1.9),t(i(.1,.55,.42,28),`#d9b36a`,e,3.95,-1.9),t(i(.5,.5,.03,28),`#fff0b8`,e,3.735,-1.9),t(r(.15,14),`#fffbe0`,e,3.72,-1.9));for(let e of[5.16,9.4,13.64])for(let[r,i,a,o]of[[1.9,.85,f,.1],[1.7,.65,`#a8daf0`,.13]])y.push(t(n(r,i,.08,.04),a,e,3.78,l7+o));for(let e of[5.16,9.4,13.64])y.push(t(n(.07,.65,.05,.02),p,e,3.78,-4.92),t(r(.3,14),`#7cc276`,e-.45,3.53,-4.97,{s:[1.2,.7,.2]}),t(r(.2,14),`#ffffff`,e+.45,3.93,-4.97,{s:[1.5,.6,.3]}));let b=Y(y);b.castShadow=!1,e.add(b);let x=(t,n,r)=>{t.position.set(n,0,r),e.add(t)};x(u5(),-6.55,-4.35),x(l5(1.05),15.4,1),x(l5(.85),-2,-4.55),x(l5(.9),-6.6,.9);let S=(t,n,r,i,a,o,s,c,l)=>{let u=T5(512,Math.round(512*n/t),e=>{let t=e.canvas.height;e.fillStyle=l,e.beginPath(),e.roundRect(1,1,510,t-2,Math.min(80,t/2)),e.fill(),e.fillStyle=c,e.beginPath(),e.roundRect(16,16,480,t-32,Math.min(66,t/2-16)),e.fill(),e.textAlign=`center`,e.textBaseline=`middle`;let n=(t-40)/s.length;s.forEach(([t,r,i],a)=>{e.fillStyle=r,e.font=`800 ${i}px "Baloo 2"`,e.fillText(t,256,26+n*(a+.5),420)})}),d=new H(new tp(t,n),new wc({map:u,transparent:!0}));d.position.set(r,i,a),d.rotation.y=o,e.add(d)};S(2.3,.5,-.6,3.37,-4.909999999999999,0,[[`MERCADINHO`,`#ffffff`,74]],`#ff8a75`,`#fffaf0`),S(1.3,.8,1.85,2.75,-4.989999999999999,0,[[`FIADO`,`#ee6a57`,130],[`só amanhã`,`#5b4640`,84]],`#fff0b8`,`#ffd766`),this.wallArt(),S(1.15,.8,-7.28,2.1,-.9,Math.PI/2,[[`aceitamos`,`#ffffff`,84],[`Pix`,`#ffffff`,150]],`#5fbfa6`,`#e2f6ee`)}wallArt(){let e=(e,t,n)=>{e.fillStyle=`#3a4742`,e.fillRect(0,0,384,300),e.textBaseline=`middle`,e.textAlign=`center`,e.fillStyle=`#ffd98a`,e.font=`800 48px "Baloo 2"`,e.fillText(t,192,52),e.fillStyle=`#fff6e6`,e.font=`700 38px "Baloo 2"`,n.forEach((t,n)=>e.fillText(t,192,122+n*52,340))},t=(e,t,n,r,i,a)=>{e.fillStyle=a,e.beginPath(),e.ellipse(t,n,r,i,0,0,7),e.fill()},n=[e=>{e.fillStyle=`#ffd9a0`,e.fillRect(0,0,384,300),t(e,292,86,40,40,`#ff8f5c`),t(e,130,250,66,150,`#4f9a72`),t(e,262,262,120,82,`#6cb882`),e.fillStyle=`#4fa3cf`,e.fillRect(0,216,384,84),e.strokeStyle=`#fff`,e.lineWidth=5;for(let t=0;t<3;t++){e.beginPath();for(let n=0;n<=384;n+=8)e.lineTo(n,236+t*22+Math.sin(n/22+t)*5);e.stroke()}},t=>e(t,`Hoje tem`,[`bolo de fubá`,`café passado`,`pão na chapa`]),e=>{e.fillStyle=`#a8dcea`,e.fillRect(0,0,384,300),t(e,192,320,260,90,`#6cb35c`);for(let[n,r]of[[90,150],[196,104],[300,156]]){e.fillStyle=`#3f8a4c`,e.fillRect(n-5,r,10,140);for(let i=0;i<10;i++)t(e,n+Math.cos(i*.63)*34,r+Math.sin(i*.63)*34,16,16,`#ffc92e`);t(e,n,r,26,26,`#7a4524`)}},t=>e(t,`Avisos`,[`não esqueça a sacola`,`cachorro é bem-vindo`,`troco? tem bala`]),e=>{e.fillStyle=`#ffe3b8`,e.fillRect(0,0,384,300);for(let[n,r,i,a]of[[130,150,48,`#e8402c`],[214,132,52,`#ff9a1f`],[280,160,42,`#8cc152`],[178,176,42,`#ffd23f`]])t(e,n,r,i,i,a),t(e,n-i*.3,r-i*.35,i*.2,i*.14,`#ffffffaa`);e.fillStyle=`#b9743a`,e.beginPath(),e.roundRect(70,186,250,78,34),e.fill(),e.fillStyle=`#d3935c`;for(let t=0;t<6;t++)e.fillRect(88+t*38,196,18,56)}];b2.forEach((e,t)=>{if(!e.wall)return;let r=Math.round((e.x-4.1)/2.12),i=new pa,a=new H(new tp(1.28,1),new wc({map:T5(384,300,n[r%n.length])}));a.position.z=.055;let o=Y([G(K(1.46,1.18,.09,.045),r%2?`#3f8f7c`:`#c98447`)]);o.castShadow=!1,i.add(o,a),i.position.set(e.x,2.1,-4.949999999999999),this.scene.add(i),this.decor.set(t,i)})}street(e=this.scene){let{part:t,box:n,ball:r,cyl:i}=nx,a=new H(new tp(64,3.4),ox({map:e7()}));a.rotation.x=-Math.PI/2,a.position.set(4,-.03,-6.8),a.receiveShadow=!0,e.add(a);let o=[t(n(44,.1,5,.02),`#8f8a9e`,0,-.12,-11),t(n(70,.1,14,.02),`#bfe3a8`,0,-.2,-18),t(n(70,.1,40,.02),`#eebf90`,0,-.3,10)];for(let e=0;e<9;e++)o.push(t(n(1.4,.02,.14,.008),`#fffaf0`,-16+e*4,-.06,-11));let s=[`#f39a7c`,`#f7cb62`,`#7fc6b5`,`#ee9ab3`,`#8db7e6`,`#f5d68a`,`#9fce86`];for(let e=0;e<14;e++){let r=-18+e*3.6,i=3+e*7%4*.45,a=new wf(ux(-1.6,1.6,0,i+.9,1.1),{depth:1.6,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:14});o.push(t(a,s[e%7],r,0,-16));let c=new wf(ux(-.42,.42,0,1.7,.42),{depth:.08,bevelEnabled:!1,curveSegments:12});o.push(t(c,`#c98f63`,r-.75,0,-14.32));for(let[e,a]of[[.7,1.5],[0,i-.5]])o.push(t(n(.95,1,.1,.05),`#fffaf0`,r+e,a,-14.3),t(n(.74,.78,.12,.05),`#a9d9ef`,r+e,a,-14.29))}for(let e of[-10,-5.6,3,9.5,15])o.push(t(i(.1,.15,1.7),`#b98a63`,e,.8,-8.3),t(r(.8,16),`#62ae66`,e,2.2,-8.3),t(r(.52,14),`#7cc276`,e+.45,2.6,-8.1),t(r(.45,14),`#519a58`,e-.5,2,-8));o.push(t(r(.9,24),`#ffd766`,-1.3,.6,-10.4,{s:[1.5,.62,.8]}),t(r(.64,20),`#e4f5fb`,-1.35,1.03,-10.4,{s:[1.15,.78,.92]}),t(r(.6,20),`#ffd766`,-1.35,1.2,-10.4,{s:[1.1,.6,.9]}),...[-2.1,-.5].flatMap(e=>[t(i(.27,.27,.18,20),`#5c6070`,e,.22,-9.75,{r:[Math.PI/2,0,0]}),t(i(.13,.13,.2,16),`#fffaf0`,e,.22,-9.74,{r:[Math.PI/2,0,0]})])),e.add(Y(o))}setTime(e){x7(e,this.sun,this.hemi,this.scene.background,this.sky),this.sun.position.x=7.5-(e-8)*.62,this.glow.opacity=mr.smoothstep(e,17.5,19.5)*.75}setFesta(e,t){if(e?.id!==this.party?.id){if(this.party?.group.removeFromParent(),this.party?.group.traverse(e=>{e instanceof H&&!Object.values(yx).includes(e.geometry)&&(e.geometry.dispose(),e.material instanceof wc&&e.material.map&&(e.material.map.dispose(),e.material.dispose()))}),this.party=null,e){let t=new pa,n=this.makeFlags(e.flags);n.castShadow=!1;let r=[-5.3,1.9,3.5,7.3,11.5,15].map((t,n)=>{let r=d5(e.id,n);return r.position.set(t,4.28,-2.5),r}),i=new H(new tp(3,.52),new wc({transparent:!0,map:T5(768,134,t=>{t.fillStyle=`#fffaf0`,t.beginPath(),t.roundRect(1,1,766,132,60),t.fill(),t.fillStyle=`#d9483c`,t.beginPath(),t.roundRect(10,10,748,114,52),t.fill(),t.fillStyle=`#fff6e0`,t.font=`800 66px "Baloo 2"`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.banner,384,72,690)})}));i.position.set(-.6,3.7,-3.2),t.add(n,i,...r),this.scene.add(t),this.party={id:e.id,group:t,hung:r}}this.sky=e?.sky??`#a5d8f0`}this.flags.visible=t.flags&&!this.party,t.lights&&!this.bulbs&&(this.bulbs=this.makeBulbs(),this.scene.add(this.bulbs)),this.bulbs&&(this.bulbs.visible=t.lights);let n=fb(t);n>=10&&!this.cat&&(this.cat=C5(),this.cat.root.position.set(-4.02,1.12,-4.78),this.scene.add(this.cat.root),this.addPick({type:`cat`},[.9,.7,.6],-4.02,1.35,-4.75)),n>=20&&!this.ipes&&(this.ipes=!0,this.scene.add(v7()))}makeFlags(e=[`#ff8a75`,`#ffd766`,`#7cbfe6`,`#83c98d`,`#ffa6c1`]){let t=[];for(let[n,r]of[[-4.7,4],[-3.4,4.35]])for(let i=0;i<48;i++){let a=i/47,o=-6.8999999999999995+a*22.6,s=r-Math.sin(a*5%1*Math.PI)*.28,c=new fd([[-.13,0],[.13,0],[.13,-.34],[0,-.22],[-.13,-.34]].map(e=>new R(e[0],e[1])));t.push(G(new wf(c,{depth:.012,bevelEnabled:!1}),e[i%e.length],o,s,n)),t.push(G(K(.5,.014,.014,.004),`#fff3d9`,o,s,n))}return Y(t)}makeBulbs(){let e=[];for(let t of[-3.9,-2.4])for(let n=0;n<=44;n++){let r=n/44,i=-7+r*22.8,a=4.42-Math.abs(Math.sin(r*Math.PI*6))*.42;e.push(G(q(.075,10),n%2?`#ffe9a0`:`#ffd36b`,i,a-.08,t),G(J(.03,.035,.07,8),`#6b5648`,i,a,t))}return new H(Y(e).geometry,new wc({vertexColors:!0}))}petCat(){this.purr=1.6}point(e){this.pointer.visible=!!e,e&&(this.pointer.position.x=e.x,this.pointer.position.z=e.z,this.pointer.userData.y=e.y)}setOpen(e){this.openSign.material.map=this.signs[+!!e]}sync(e){let t=fb(e);for(let e of this.wear)e.m.visible=t<e.until;for(this.wallMat.color.set(S2.find(t=>t.id===e.wall).color),this.floorId!==e.floor&&(this.floorId=e.floor,this.floorMat.map?.dispose(),this.floorMat.map=E5(e.floor),this.floorMat.needsUpdate=!0),this.setFesta(v4(e.day),e),e.fixtures.forEach((e,t)=>{this.fixtures[t]&&this.fixtures[t].slot!==e.slot&&this.reslot(t,e.slot)});this.fixtures.length<e.fixtures.length;)this.addFixture(e.fixtures[this.fixtures.length],this.fixtures.length);this.picks=this.picks.filter(e=>{let t=e.userData.pick.type===`slot`;return t&&e.removeFromParent(),!t}),this.slotMarks.forEach(e=>e.removeFromParent()),this.slotMarks=[];for(let[t,n]of this.decor)n.visible=!e.fixtures.some(e=>e.slot===t);b2.forEach((t,n)=>{if(e.fixtures.some(e=>e.slot===n))return;let r=new pa,i=new H(new pu(.62,32),new wc({color:`#fffaf0`,transparent:!0,opacity:.32}));i.rotation.x=-Math.PI/2,i.position.y=.02;let a=new _c(this.plus);a.scale.setScalar(.38),a.position.y=.35,r.add(i,a),r.position.set(t.x,0,t.z),this.scene.add(r),this.slotMarks.push(r),this.addPick({type:`slot`,slot:n},[1.8,.7,1],t.x,.3,t.z)}),this.boxes.forEach(e=>e.removeFromParent()),this.boxes=e.boxes.slice(0,9).map((e,t)=>{let n=new pa,r=new H(yx[e],sx);return r.position.set(0,.12,.27),r.scale.setScalar(1.05),n.add(T7.clone(),r),n.position.set(h7.x+.68-t%3*.68,.15+Math.floor(t/3)*.46,h7.z+.1),this.scene.add(n),n}),this.syncItems(e,!0)}addFixture(e,t){let n=b2[e.slot],r=new pa;r.position.set(n.x,0,n.z),r.add(a5(e.kind));let i=e.sections.map((i,a)=>{let o=Ex(e.kind,a),s=new _c(this.plus);s.scale.setScalar(.27),s.position.set(o.x,o.y+.2,o.z+.2);let c=new H(S7,void 0);return c.visible=!1,e.kind===`banca`?c.position.set(o.x+.24,o.y-.03,o.z+.262):c.position.set(o.x,o.y-.035,o.z+.275),r.add(s,c),{pick:this.addPick({type:`section`,f:t,i:a},[.9,e.kind===`banca`?.36:wx-.02,.55],n.x+o.x,o.y+(e.kind===`banca`?.12:.22),n.z+o.z),mesh:null,mark:s,price:c,product:null,shown:0,grow:[]}}),a=new _c(this.grip);a.scale.setScalar(.5),a.renderOrder=6,a.visible=this.arranging,e.kind===`banca`?a.position.set(0,.36,.62):a.position.set(0,2.5,.52),r.add(a),this.scene.add(r),this.fixtures.push({kind:e.kind,group:r,secs:i,slot:e.slot,handle:a})}reslot(e,t){let n=this.fixtures[e],r=b2[t].x-b2[n.slot].x,i=b2[t].z-b2[n.slot].z;n.slot=t;for(let e of n.secs)e.pick.position.x+=r,e.pick.position.z+=i,e.pick.updateMatrixWorld()}arranging=!1;handles(e){this.arranging=e;for(let t of this.fixtures)t.handle.visible=e}handlePos(e){let t=this.fixtures[e];return t.handle.position.clone().add(new z(b2[t.slot].x,0,b2[t.slot].z))}sectionPos(e,t){return this.fixtures[e].secs[t].pick.position}lift(e,t){this.lifted=e,this.liftX=mr.clamp(t,3,15.6)}dim(e){this.fixtures.forEach((t,n)=>t.secs.forEach((t,r)=>{t.mesh&&(t.mesh.visible=!(e&&e.f===n&&e.i===r))}))}highlight(e,t=[1,1,1],n=!0){this.mark.visible=!!e,e&&(this.mark.position.copy(e),this.mark.scale.set(...t),this.mark.material.color.set(n?`#5fd08a`:`#ff6b57`))}syncItems(e,t=!1){e.fixtures.forEach((e,n)=>e.sections.forEach((r,i)=>{let a=this.fixtures[n].secs[i];if(a.product!==r.product&&(a.mesh?.removeFromParent(),a.mesh?.dispose(),a.mesh=null,a.product=r.product,a.shown=0,a.grow=[],r.product&&(a.mesh=new El(yx[r.product],sx,10),a.mesh.position.copy(Ex(e.kind,i)),a.mesh.castShadow=e.kind===`banca`,a.mesh.receiveShadow=!0,a.mesh.frustumCulled=!1,a.price.material=w7(r.product),a.mesh.count=0,this.fixtures[n].group.add(a.mesh))),a.price.visible=!!r.product,a.mark.material=r.product?this.empty:this.plus,a.mark.visible=!r.product||r.qty===0,a.mesh&&(a.shown!==r.qty||t)){for(let e=a.shown;e<r.qty;e++)a.grow[e]=+!!t;a.shown=a.mesh.count=r.qty,this.place(a,e.kind)}}))}place(e,t){let n=Tx(t);for(let r=0;r<e.shown;r++){let i=e.grow[r]??1,a=i>=1?1:1+2.7*(i-1)**3+1.7*(i-1)**2,o=e5(t,r);this.m4.makeScale(a*n,a*n,a*n).setPosition(o.x,o.y+(1-i)*.25,o.z),e.mesh.setMatrixAt(r,this.m4)}e.mesh.instanceMatrix.needsUpdate=!0}update(e,t){this.fixtures.forEach(t=>t.secs.forEach(n=>{n.mesh&&n.grow.some((e,t)=>t<n.shown&&e<1)&&(n.grow=n.grow.map(t=>Math.min(1,t+e*4.5)),this.place(n,t.kind))}));let n=1-Math.exp(-e*12);this.fixtures.forEach((e,t)=>{let r=t===this.lifted,i=e.group.position;i.x+=((r?this.liftX:b2[e.slot].x)-i.x)*n,i.y+=((r?.22:0)-i.y)*n,i.z+=(b2[e.slot].z+(r?.35:0)-i.z)*n}),this.pointer.visible&&(this.pointer.position.y=this.pointer.userData.y+Math.abs(Math.sin(t*4))*.18);let r=this.dog.root.position;if(this.dogPick.position.x=r.x,this.dogPick.position.z=r.z,this.dogPick.updateMatrixWorld(),this.party?.hung.forEach((e,n)=>{e.rotation.z=Math.sin(t*1.1+n)*.06,e.rotation.y=Math.sin(t*.6+n*2)*.4}),this.elevator.step(e,this.near.some(e=>Math.hypot(e.x-m7.x,e.z-m7.z)<1.5)),this.cat){this.purr=Math.max(0,this.purr-e);let n=1+Math.sin(t*1.7)*.025;this.cat.body.scale.set(1,n,1),this.cat.head.rotation.z=.12+(this.purr?Math.sin(t*9)*.09:0),this.cat.head.position.y=.17+(this.purr?.05:0)}for(let e of this.slotMarks)e.children[1].position.y=.38+Math.sin(t*2.4+e.position.x)*.04}};function v7(){let e=[];for(let[t,n]of[[-7.6,1],[-3.2,1.1],[.9,.95],[6.2,1.1],[12,1.05],[17.5,1]]){e.push(G(J(.1,.15,2.2*n),`#8a5f43`,t,1.05*n,-8.6));for(let[r,i,a,o]of[[0,3,0,.85],[-.75,2.5,.1,.62],[.75,2.6,.1,.64],[.1,2.35,.45,.55]])e.push(G(q(o*n,16),r?`#ffd84a`:`#ffc62b`,t+r*n,i*n,-8.6+a));for(let n=0;n<9;n++)e.push(G(q(.07,6),`#ffd84a`,t+Math.cos(n*2.3)*(.5+n*.12),.02,-7.6+Math.sin(n*2.3)*.7,{s:[1,.3,1]}))}return Y(e)}var y7=new V,b7=[{h:4.5,sun:`#93a6ea`,si:.45,hemi:`#a3a9e2`,hi:1,sky:`#2f3a70`},{h:6,sun:`#ffc59a`,si:1,hemi:`#f6e2e6`,hi:1.5,sky:`#f5bd9c`},{h:8,sun:`#ffdfb8`,si:1.35,hemi:`#fff4e6`,hi:1.8,sky:`#cfe3ea`},{h:10,sun:`#fff0d8`,si:1.6,hemi:`#ffffff`,hi:1.85,sky:``},{h:15.5,sun:`#fff0d8`,si:1.6,hemi:`#ffffff`,hi:1.85,sky:``},{h:17.8,sun:`#ffb069`,si:1.7,hemi:`#ffe6cf`,hi:1.62,sky:`#f8b27f`},{h:20,sun:`#ffd9c2`,si:1,hemi:`#ece2ff`,hi:1.75,sky:`#5a5f9f`}];function x7(e,t,n,r,i=`#a5d8f0`){let a=0;for(;a<b7.length-2&&e>b7[a+1].h;)a++;let o=b7[a],s=b7[a+1],c=mr.clamp((e-o.h)/(s.h-o.h),0,1),l=(e,t,n)=>e.set(t).lerp(y7.set(n),c);l(t.color,o.sun,s.sun),l(n.color,o.hemi,s.hemi),l(r,o.sky||i,s.sky||i),t.intensity=mr.lerp(o.si,s.si,c),n.intensity=mr.lerp(o.hi,s.hi,c)}var S7=new tp(.27,.115),C7={};function w7(e){return C7[e]??=new wc({transparent:!0,map:T5(192,82,t=>{t.fillStyle=`#ffd84d`,t.beginPath(),t.roundRect(1,1,190,80,18),t.fill(),t.fillStyle=`#c2331f`,t.font=`800 62px "Baloo 2"`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText((d2(e).price/100).toFixed(2).replace(`.`,`,`),96,46,176)})})}var T7=s5(),E7=.25,e9=8,t9={C:[48,43,55,59,64],Am:[45,52,55,60,64],Dm:[50,45,57,60,65],G:[43,50,53,59,64],Em:[40,47,55,59,62],A7:[45,40,55,61,64],F:[41,48,57,60,64],Fm:[41,48,56,60,62]},n9=[`C`,`Am`,`Dm`,`G`,`Em`,`A7`,`Dm`,`G`],r9=[`F`,`Fm`,`Em`,`A7`,`Dm`,`G`,`C`,`G`],i9=e=>e.trim().split(/\s+/).filter(e=>e!==`|`),a9=i9(`E5 - - G5 - - E5 D5 | C5 - - - - - . . | . D5 E5 F5 - - A5 - | G5 - - F5 - - D5 -
  | E5 - - - . G5 - - | E5 - - C#5 - - . . | F5 - - E5 - - D5 - | B4 - - - - - . .`),o9=i9(`A5 - - - G5 - F5 - | G#5 - - - G5 - F5 - | G5 - - - E5 - B4 - | C#5 - - - - - . .
  | D5 - - F5 - - A5 - | G5 - - F5 - - B4 - | C5 - - - - - - - | . . . . . . . .`),s9=[[n9,a9],[n9,a9],[r9,o9],[n9,a9]],c9=[0,3,6,10,13],l9=s9.length*8*e9,u9=[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`],d9=e=>u9.indexOf(e.slice(0,-1))+12*(+e.slice(-1)+1),f9=e=>440*2**((e-69)/12),p9=class{ctx;out;strings=new Map;noise;constructor(e,t){this.ctx=e,this.out=t,this.noise=e.createBuffer(1,Math.ceil(e.sampleRate*.1),e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}pluck(e,t,n,r){let i=22050,a=Math.round(i/f9(e)-.5),o=this.strings.get(e);if(!o){o=this.ctx.createBuffer(1,35280,i),this.strings.set(e,o);let t=o.getChannelData(0),n=0,r=0;for(let e=0;e<a;e++)n+=(Math.random()*2-1-n)*.3,t[e]=n,r+=n/a;let s=0;for(let e=0;e<a;e++)t[e]-=r,s=Math.max(s,Math.abs(t[e]));for(let e=0;e<a;e++)t[e]/=s;for(let e=a;e<t.length;e++)t[e]=.996*(t[e-a]+(e>a?t[e-a-1]:0))/2}let s=this.ctx.createBufferSource(),c=this.ctx.createGain();s.buffer=o,s.playbackRate.value=f9(e)*(a+.5)/i,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(n,t+.006),c.gain.setTargetAtTime(0,t+r,.06),s.connect(c).connect(this.out),s.start(t),s.stop(t+r+.4)}bell(e,t,n,r){for(let[i,a,o]of[[1,1,1],[4,.16,.3]]){let s=this.ctx.createOscillator(),c=this.ctx.createGain(),l=t+(r+.5)*o;s.frequency.value=f9(e)*i,c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n*a,t+.012),c.gain.exponentialRampToValueAtTime(1e-4,l),s.connect(c).connect(this.out),s.start(t),s.stop(l+.02)}}shake(e,t){let n=this.ctx.createBufferSource(),r=this.ctx.createBiquadFilter(),i=this.ctx.createGain();n.buffer=this.noise,r.type=`highpass`,r.frequency.value=6500,i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(t,e+.015),i.gain.exponentialRampToValueAtTime(1e-4,e+.075),n.connect(r).connect(i).connect(this.out),n.start(e),n.stop(e+.09)}drum(e){let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.frequency.setValueAtTime(130,e),t.frequency.exponentialRampToValueAtTime(58,e+.1),n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.4,e+.006),n.gain.exponentialRampToValueAtTime(1e-4,e+.2),t.connect(n).connect(this.out),t.start(e),t.stop(e+.22)}triangle(e,t){let n=t?.3:.05;for(let r of[4180,6350]){let i=this.ctx.createOscillator(),a=this.ctx.createGain();i.frequency.value=r,a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t?.035:.018,e+.003),a.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(a).connect(this.out),i.start(e),i.stop(e+n+.02)}}play(e,t,n,r=!1){let i=e%l9,[a,o]=s9[Math.floor(i/64)],s=i%64,c=s%e9,[l,u,...d]=t9[a[Math.floor(s/e9)]];if(r?((c===0||c===3)&&(this.pluck(c?u:l,t,.34,.5),n&&this.drum(t)),n&&this.triangle(t,c%4==2)):(c===0||c===4)&&this.pluck(c?u:l,t,.34,.8),(r?c%4==2:c9.includes(s%16))&&d.forEach((e,n)=>this.pluck(e,t+n*.012,.17,.42)),!n)return;this.shake(t,c%4==2?.06:.028);let f=o[s];if(Math.floor(e/l9)%2==0&&f.length>1){let e=1;for(;o[s+e]===`-`;)e++;this.bell(d9(f),t,.13,e*E7)}}},m9=null,h9,g9,_9,v9=!1,y9=!0,b9=!1,x9=!1,S9=0,C9=0,w9=.17,T9=1.7,E9=!1,eS=e=>{E9=e},tS=e=>{v9=e};function nS(e){y9=e,m9&&g9.gain.setTargetAtTime(e?w9:0,m9.currentTime,.15)}var rS=e=>{b9=e},iS=e=>{x9=e};function aS(){if(m9)return m9;m9=new AudioContext;let e=m9.createDynamicsCompressor();return e.threshold.value=-10,e.ratio.value=6,e.connect(m9.destination),h9=m9.createGain(),h9.gain.value=T9,h9.connect(e),g9=m9.createGain(),g9.gain.value=y9?w9:0,g9.connect(e),_9=new p9(m9,g9),setInterval(oS,100),m9}function oS(){if(m9&&m9.state===`running`&&y9)for(C9<m9.currentTime&&(C9=m9.currentTime+.08);C9<m9.currentTime+.45;C9+=E7)_9.play(S9++,C9,b9,x9)}var sS=()=>{let e=aS();e.state!==`running`&&e.resume().catch(()=>{})};for(let e of[`pointerdown`,`pointerup`,`keydown`])addEventListener(e,sS,!0);addEventListener(`visibilitychange`,()=>{m9&&(document.hidden?m9.suspend():m9.resume()).catch(()=>{})});function cS(e,t,n=0,r=`sine`,i=.12,a=1){if(v9||E9||!m9||m9.state!==`running`)return;let o=m9.currentTime+n,s=m9.createOscillator(),c=m9.createGain();s.type=r,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(e*a,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(c).connect(h9),s.start(o),s.stop(o+t+.02)}var X={pop:(e=0)=>cS(330+e*38,.09,0,`sine`,.16,1.5),take:()=>cS(440,.08,0,`sine`,.045,1.35),beep:()=>cS(1180,.09,0,`square`,.045),tap:()=>cS(520,.05,0,`triangle`,.08),no:()=>cS(210,.16,0,`triangle`,.12,.7),open:()=>{cS(160,.12,0,`triangle`,.2,.6),cS(620,.12,.09,`sine`,.1,1.4)},bell:()=>{cS(1568,.5,0,`sine`,.05),cS(1318,.6,.13,`sine`,.05)},ding:()=>[0,.42,.84].forEach(e=>{cS(1175,.9,e,`sine`,.13),cS(2350,.5,e,`sine`,.045),cS(2960,.3,e,`sine`,.02)}),cash:()=>[784,988,1318].forEach((e,t)=>cS(e,.22,t*.075,`triangle`,.11)),level:()=>[523,659,784,1046].forEach((e,t)=>cS(e,.3,t*.11,`triangle`,.12)),dog:()=>{cS(420,.09,0,`sawtooth`,.05,.6),cS(460,.1,.16,`sawtooth`,.05,.6)},cat:()=>{cS(620,.16,0,`triangle`,.07,1.5);for(let e=0;e<7;e++)cS(88,.06,.24+e*.075,`triangle`,.09,.8)},lift:()=>{cS(988,.35,0,`sine`,.08),cS(1318,.45,.14,`sine`,.08)}},lS=class{s;world;ui;project;groundX;pan;save;on=!1;held=null;dragging=!1;moved=!1;at={x:0,y:0};from={x:0,y:0};history=[];constructor(e,t,n,r,i,a,o){this.s=e,this.world=t,this.ui=n,this.project=r,this.groundX=i,this.pan=a,this.save=o}get canUndo(){return this.history.length>0}get tip(){return this.held?this.held.t===`fix`?`Solte em outro lugar. Se houver móvel, eles trocam`:`Solte em outro espaço. Se houver produto, eles trocam`:`Arraste um produto ou a alça de um móvel`}enter(){this.on=!0,this.history=[],this.world.handles(!0)}exit(){this.letGo(),this.on=!1,this.history=[],this.world.handles(!1),this.world.sync(this.s),this.save()}secPos=(e,t)=>this.world.sectionPos(e,t);slotPos(e){let t=b2[e];return new z(t.x,t.wall?1.35:.65,t.z+.1)}near(e,t,n,r){let i=null,a=r;for(let r of e){let e=this.project(t(r)),o=Math.hypot(e.x-n.x,e.y-n.y);o<a&&(a=o,i=r)}return i}sections=()=>this.s.fixtures.flatMap((e,t)=>e.sections.map((e,n)=>({f:t,i:n})));grab(e){let t=this.near(this.s.fixtures.map((e,t)=>t),e=>this.world.handlePos(e),e,34);if(t!==null)return{t:`fix`,f:t};let n=this.near(this.sections(),e=>this.secPos(e.f,e.i),e,46);return n?this.s.fixtures[n.f].sections[n.i].product?{t:`sec`,...n}:{t:`fix`,f:n.f}:null}target(e){let t=this.held;if(!t)return null;if(t.t===`sec`){let n=this.near(this.sections().filter(e=>e.f!==t.f||e.i!==t.i),e=>this.secPos(e.f,e.i),e,70),r=this.project(this.secPos(t.f,t.i));if(!n)return null;let i=this.project(this.secPos(n.f,n.i));return Math.hypot(r.x-e.x,r.y-e.y)<Math.hypot(i.x-e.x,i.y-e.y)?null:{ok:this.s.fixtures[n.f].kind===this.s.fixtures[t.f].kind,pos:this.secPos(n.f,n.i),size:[.9,.42,.5],apply:()=>xb(this.s,t.f,t.i,n.f,n.i)}}let n=b2[this.s.fixtures[t.f].slot].wall,r=-1,i=1/0;return b2.forEach((t,a)=>{if(t.wall!==n)return;let o=Math.abs(this.project(this.slotPos(a)).x-e.x);o<i&&(i=o,r=a)}),r<0||r===this.s.fixtures[t.f].slot?null:{ok:!0,pos:this.slotPos(r),size:n?[2.04,2.6,.9]:[2.04,1.25,1.1],apply:()=>Sb(this.s,t.f,r)}}down(e,t){if(this.at={x:e,y:t},this.from={x:e,y:t},this.moved=!1,this.held){let e=this.target(this.at);return e?(this.drop(e),!0):(this.letGo(),!1)}return this.held=this.grab(this.at),this.held?(this.dragging=!0,X.tap(),!0):!1}move(e,t){this.at={x:e,y:t},!this.moved&&Math.hypot(e-this.from.x,t-this.from.y)>8&&(this.moved=!0)}up(){if(this.dragging=!1,!this.moved||!this.held)return;let e=this.target(this.at);e?this.drop(e):this.letGo()}letGo(){this.held=null,this.dragging=!1,this.ui.ghost(null),this.world.highlight(null),this.world.lift(-1,0),this.world.dim(null)}drop(e){let t=this.held,n=wb(this.s);if(e.ok&&e.apply())this.history.push(n),X.pop(3);else if(X.no(),t.t===`sec`){let e=d2(this.s.fixtures[t.f].sections[t.i].product);this.ui.toast(`${e.name} só vai em ${{shelf:`prateleira`,fridge:`geladeira`,banca:`banca`}[e.kind]}`,`bad`)}this.letGo(),this.world.sync(this.s),this.save()}undo(){let e=this.history.pop();e&&(this.letGo(),Tb(this.s,e),this.world.sync(this.s),X.tap(),this.save())}auto(){this.letGo();let e=wb(this.s);Cb(this.s),wb(this.s)===e?this.ui.toast(`Já está tudo juntinho`,`good`):(this.history.push(e),this.world.sync(this.s),X.level(),this.save())}update(e){let t=this.held;if(!this.on||!t)return;let n=this.dragging&&this.moved;if(n){let t=Math.min(70,innerWidth*.14),n=t-this.at.x,r=this.at.x-(innerWidth-t);n>0?this.pan(-e*7*Math.min(1,n/t)):r>0&&this.pan(e*7*Math.min(1,r/t))}if(t.t===`sec`){let e=n?this.at:this.project(this.secPos(t.f,t.i));this.ui.ghost(this.s.fixtures[t.f].sections[t.i].product,e.x,e.y),this.world.dim(t)}else{let e=b2[this.s.fixtures[t.f].slot];this.world.lift(t.f,n?this.groundX(this.at.x,this.at.y,e.z):e.x)}let r=n?this.target(this.at):null;this.world.highlight(r&&r.pos,r?.size,r?.ok)}},uS=-3.35,dS=-1.15,fS=-2.7,pS=e=>hS(uS+e*.98,dS),mS=e=>e[Math.floor(Math.random()*e.length)],hS=(e,t)=>new z(e,0,t);function gS(e,t){return Math.abs(e.z-t.z)<.15?[t]:[hS(e.x,fS),hS(t.x,fS),t]}function _S(e,t,n){let r=b2[e.slot];return Ex(e.kind,t).add(e5(e.kind,n)).add(hS(r.x,r.z))}var vS=1.15,yS=class{from;who;place;size;mesh;t=0;hand=new z;end=new z;constructor(e,t,n,r,i,a){this.from=t,this.who=n,this.place=r,this.size=i,this.mesh=new H(yx[e],sx),this.mesh.castShadow=!0,this.mesh.position.copy(t),this.mesh.scale.setScalar(i),a.add(this.mesh)}step(e){this.t+=e;let t=Math.min(1,this.t/.22),n=Math.min(1,Math.max(0,(this.t-.3)/.38)),r=this.mesh;return this.who.hand(this.hand),this.hand.y-=.08,r.position.lerpVectors(this.from,this.hand,t),n>0&&(this.who.basket.localToWorld(this.end.copy(b5.inBasket(this.place))),r.position.lerp(this.end,n),r.position.y+=Math.sin(n*Math.PI)*.22,r.scale.setScalar(this.size+(.62-this.size)*n)),n<1?!1:(this.who.basket.add(r),r.position.copy(b5.inBasket(this.place)),r.castShadow=!1,!0)}},bS=class{person;pos;path=[];face=null;speed=2.1;constructor(e,t,n){this.person=new b5(e),this.pos=n.clone(),t.add(this.person.root)}router=gS;goTo(e){this.path=this.router(this.pos,e)}get idle(){return!this.path.length}step(e,t=!1){let n=this.face;if(this.path.length){let t=this.path[0].clone().sub(this.pos),r=t.length(),i=this.speed*e;r<=i?(this.pos.copy(this.path[0]),this.path.shift()):this.pos.addScaledVector(t,i/r),r>.01&&(n=Math.atan2(t.x,t.z))}let r=this.person.root;if(n!==null){let t=n-r.rotation.y;t=Math.atan2(Math.sin(t),Math.cos(t)),r.rotation.y+=t*Math.min(1,e*11)}this.person.animate(e,!!this.path.length,t),r.position.x=this.pos.x,r.position.z=this.pos.z}},xS=class extends bS{state=`enter`;cart=[];paid=!1;missing=[];wants;timer=0;current=null;at=null;flying=null;grabbed=!1;constructor(e,t,n){super(n,e,hS(Math.random()<.5?-11:11,-6.9+Math.random()*.4)),this.wants=t,this.speed=1.9+Math.random()*.5,this.path=[hS(f7+.3,-6.7),hS(f7+.3,-3.9)]}},SS=hS(2.75,-2.2),CS=[`Achei tudo!`,`Que capricho!`,`Adoro esse mercadinho!`,`O caramelo é uma graça!`,`Preço bom, hein?`,`Volto amanhã!`,`Tudo fresquinho!`],wS=class{scene;s;ev;list=[];queue=[];toSpawn=0;rush=!1;calm=!1;upstairs=!1;get held(){if(!this.calm)return!1;let e=this.s.fixtures.flatMap(e=>e.sections.filter(e=>e.product));return!this.s.staff.includes(`cashier`)&&this.queue.length>2||e.filter(e=>!e.qty).length*3>e.length}heroAt=``;guests=[];next=0;stocker=null;job=null;wait=0;carton=s5();constructor(e,t,n){this.scene=e,this.s=t,this.ev=n}open(e){this.toSpawn=e,this.next=.4}get carts(){return this.list.filter(e=>!e.paid).map(e=>e.cart)}get front(){let e=this.queue[0];return e?.idle?e:null}spawn(){this.list.push(new xS(this.scene,C6(this.s),p5(v4(this.s.day)?.crowd))),this.toSpawn--,this.ev.bell()}visit(e){let t=Math.random()<.5?-7:7,n=new bS(e.look,this.scene,hS(t,-6.8));n.speed=2.6,n.face=0,n.path=[hS(f7+.2,-6.7),hS(f7+.2,-3.7)],this.guests.push({w:n,n:e,wait:2.4})}updateGuests(e){for(let t of[...this.guests])t.w.step(e),t.w.idle&&(t.wait<0?(t.w.person.dispose(),this.guests.splice(this.guests.indexOf(t),1)):(t.w.person.bag.visible||(t.w.person.bag.visible=!0,this.ev.say(t.w,t.n.thanks,!0)),(t.wait-=e)<0&&(t.w.path=[hS(f7-.3,-4.3),hS(f7-.3,-6.9),hS(Math.random()<.5?-11:11,-7)])))}leave(e){this.queue=this.queue.filter(t=>t!==e),e.state=`leave`,e.person.basket.visible=!1,e.person.bag.visible=e.paid;let t=this.upstairs&&e.paid&&Math.random()<.3;t?(e.goTo(hS(m7.x,m7.z)),e.path.push(hS(m7.x+.85,m7.z))):(e.goTo(hS(f7-.3,-4.3)),e.path.push(hS(f7-.3,-6.9),hS(Math.random()<.5?-11:11,-7))),t?this.ev.say(e,`Vou subir para um café!`,!0):e.cart.length?e.missing.length||this.ev.say(e,mS(CS),!0):this.ev.say(e,`Volto outro dia…`,!1),this.queue.forEach((e,t)=>{e.path=[pS(t)]})}advance(e){let t=e.wants.shift();if(!t){if(!e.cart.length)return this.leave(e);if(this.queue.length>=4){e.timer=1;return}e.state=`queue`,e.face=-Math.PI/2,e.goTo(pS(this.queue.length)),this.queue.push(e);return}let n=_b(this.s,t)??vb(this.s,t);if(!n){e.missing.includes(t)||(e.missing.push(t),this.ev.say(e,`Não achei: ${d2(t).name.toLowerCase()}`,!1));return}let r=b2[n.f.slot];e.current=t,e.at=n,e.grabbed=!1,e.state=`shop`,e.timer=vS,e.face=r.wall?Math.PI:0,e.goTo(hS(r.x+(n.i%2?.46:-.46),r.standZ+Math.random()*.12))}update(e,t){t&&this.toSpawn>0&&!this.held&&(this.next-=e)<=0&&(this.list.filter(e=>e.state!==`leave`).length<(this.rush?10:7)&&this.spawn(),this.next=(2.6+Math.random()*3.2)*(this.rush?.5:1)*(this.calm?1.5:1));for(let t of[...this.list])if(t.step(e),t.flying?.step(e)&&(t.flying=null),t.idle){if(t.state===`leave`)t.person.dispose(),this.list.splice(this.list.indexOf(t),1),this.ev.gone(t);else if(t.state===`enter`)this.advance(t);else if(t.state===`shop`){if(t.timer>0&&t.current&&t.at){let e=t.at.f.sections[t.at.i];t.state=`pick`,t.person.reachAt=_S(t.at.f,t.at.i,Math.max(0,e.qty-1)).setY(Ex(t.at.f.kind,t.at.i).y+.15)}else(t.timer-=e)<=0&&this.advance(t)}else t.state===`pick`&&(t.timer-=e,!t.grabbed&&t.timer<=.7499999999999999&&this.grab(t),t.timer<=.4499999999999999&&(t.person.reachAt=null),t.timer<=0&&(t.current=null,t.person.reachAt=null,t.state=`shop`,t.timer=0))}this.updateStocker(e),this.updateGuests(e)}grab(e){let t=e.current,n=e.at,r=n.f.sections[n.i];e.grabbed=!0,r.product===t&&r.qty>0?(r.qty--,e.person.basket.visible=!0,e.flying=new yS(t,_S(n.f,n.i,r.qty),e.person,e.cart.length,Tx(n.f.kind),this.scene),e.cart.push(t),this.ev.items(),this.ev.take()):_b(this.s,t)?(e.wants.unshift(t),e.person.reachAt=null,e.current=null,e.state=`shop`,e.timer=0):(e.person.reachAt=null,e.missing.includes(t)||(e.missing.push(t),this.ev.say(e,`Acabou: ${d2(t).name.toLowerCase()}`,!1)))}paused=!1;pause(e){this.paused=e,this.job=null,this.wait=.5;let t=this.stocker;e&&t&&(t.person.carry(null),t.person.reachAt=null,t.face=0,t.goTo(SS))}updateStocker(e){if(!this.s.staff.includes(`stocker`))return;if(this.paused){this.stocker?.step(e);return}this.stocker??=new bS({skin:`#9b623e`,hair:`#8d8d95`,style:0,shirt:`#ffffff`,pants:`#34507d`,cap:`#1f7a55`,apron:!0},this.scene,SS);let t=this.stocker,n=this.job&&t.idle?this.s.fixtures[this.job.f]:null;if(t.person.reachAt=n?_S(n,this.job.i,Math.min(9,n.sections[this.job.i].qty)):null,t.step(e),!t.idle||(this.wait-=e)>0)return;if(this.job){let e=this.s.fixtures[this.job.f].sections[this.job.i];if(mb(this.s,e)){this.ev.items(),this.wait=.28;return}this.job=null,this.wait=.8,t.person.carry(null);return}let r=(e,t)=>this.list.some(n=>n.at&&n.current&&n.at.f.slot===e&&n.at.i%2==t%2),i=null;if(this.s.fixtures.forEach((e,t)=>e.sections.forEach((n,a)=>{n.product&&n.qty<=5&&this.s.stock[n.product]>0&&!r(e.slot,a)&&!this.heroAt.startsWith(`repor${t}.`)&&(!i||n.qty<i.q)&&(i={f:t,i:a,q:n.qty})})),i){let e=i,n=b2[this.s.fixtures[e.f].slot];this.job=e,t.face=n.wall?Math.PI:0,t.person.carry(this.carton),t.goTo(hS(n.x+(e.i%2?.46:-.46),n.standZ))}else this.wait=1.2,t.face=0,t.pos.distanceTo(SS)>.3&&t.goTo(SS)}},TS=class extends bS{max;tasks=[];started=null;left=0;dots=[];constructor(e,t,n){super({skin:`#c98a5c`,hair:`#4a2d24`,style:0,shirt:`#fffaf0`,pants:`#7d9cc9`,cap:`#3f8f7c`,apron:!0},e,t),this.max=n,this.speed=5;let r=g7(`•`,`#ffb03a`,`#fff`);r.depthTest=!1;for(let t=0;t<n;t++){let t=new _c(r);t.scale.setScalar(.34),t.renderOrder=9,t.visible=!1,e.add(t),this.dots.push(t)}}has(e){return this.tasks.some(t=>t.key===e)}get full(){return this.tasks.length>=this.max}add(e){return this.has(e.key)||this.full?!1:(this.tasks.push(e),!0)}rest(){this.started&&(this.started=null,this.person.carry(null),this.person.reachAt=null,this.path=[])}clear(){this.rest(),this.tasks=[]}work(e){let t=this.tasks[0];return t?(this.started!==t&&(this.started=t,this.left=t.wait,t.carry&&this.person.carry(t.carry),this.pos.distanceTo(t.to)>.15&&this.goTo(t.to)),!this.idle||(this.face=t.face,this.person.reachAt=(typeof t.reach==`function`?t.reach():t.reach)??null,(this.left-=e)>0)?!0:t.run()?(this.left=t.every??.1,!0):(this.person.reachAt=null,this.tasks=this.tasks.filter(e=>e!==t),this.started=null,t.carry&&this.person.carry(null),!0)):!1}goHome(e,t){return this.idle?this.pos.distanceTo(e)>.2?(this.goTo(e),!1):(this.face=t,!0):!1}showTasks(e){this.dots.forEach((t,n)=>{let r=this.tasks[n];t.visible=!!r,r&&(t.position.copy(r.mark),t.position.y+=Math.sin(e*5+n)*.04)})}},ES=class{scene=new xa;picks=[];panX=0;sun=new ih(`#fff0d8`,1.6);hemi=new mm(`#ffffff`,`#f3c9ad`,1.85);hit=new wc({visible:!1});constructor(e){let t=this.sun;this.scene.background=new V(`#a5d8f0`),t.position.set(2,13,8),t.castShadow=!0,t.shadow.mapSize.set(2048,1536),t.shadow.radius=7,t.shadow.normalBias=.03,Object.assign(t.shadow.camera,{left:-e,right:e,top:9,bottom:-7,near:1,far:34}),this.scene.add(t,t.target,this.hemi)}light(e){x7(e,this.sun,this.hemi,this.scene.background)}addPick(e,t,n,r,i){let a=new H(new du(...t),this.hit);return a.position.set(n,r,i),a.userData.pick=e,this.picks.push(a),this.scene.add(a),a.updateMatrixWorld(),a}sign(e,t,n,r,i=`#ffffff`,a=`#fffaf0`){let o=T5(512,Math.round(512*t/e),e=>{let t=e.canvas.height,o=Math.min(t*.42,60);e.fillStyle=a,e.beginPath(),e.roundRect(1,1,510,t-2,o),e.fill(),e.fillStyle=r,e.beginPath(),e.roundRect(13,13,486,t-26,o-8),e.fill(),e.fillStyle=i,e.font=`800 ${Math.round(t*.62)}px "Baloo 2"`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,256,t*.54,440)});return new H(new tp(e,t),new wc({map:o,transparent:!0}))}zoomBy(e){}},Z=(e,t,n=0)=>new z(e,n,t),eC=-7.3,tC=4.6,nC=14.6,rC=-5.1,iC=3.2,aC=4.7,oC=-2.55,sC=-1.85,cC=-.1,lC=-.5,uC=Z(1.75,sC),dC=Z(1.75,.62),fC=Z(3,-1.1,.96),pC=Z(-6.35,-4.35),mC=Z(-4.75,-4.2),hC=Z(-3.05,-4.15),gC=Z(-.3,-4.2),_C=Z(3.75,-4.25),vC=Z(4.32,-1.9,2.75),yC=new ep([[0,0],[.09,.03],[.12,.12],[.085,.26],[.035,.38],[0,.46]].map(e=>new R(e[0],e[1])),16),bC=[0,-.72,.72],xC=p2.filter(e=>e.kind===`forno`),SC=e=>-5.62+e*1,CC=e=>SC(xC.findIndex(t=>t.id===e)),wC=[Z(7.6,-3.35),Z(8.5,-1.5),Z(9.95,-3.35),Z(11,-1.5),Z(12.5,-3.35),Z(13.4,-1.5)],TC=-2.45,EC=[6.4,0,9.75,0,12.2,0],ew=[Z(6.2,-2.75),Z(6.2,-1.85),Z(6.2,-.95)],tw=e=>{let t=wC[e>>1];return Z(t.x+(e%2?.68:-.68),t.z)},nw=1.3,rw=12,iw=3.4,aw=e=>new z(-.27+e%3*.27,e<6?.29:.585,e%6<3?.21:-.05),ow=e=>Z(dC.x+e*.92,dC.z),sw=e=>e[Math.floor(Math.random()*e.length)],cw=e=>`+ R$ ${(e/100).toFixed(2).replace(`.`,`,`)}`,lw=[`Que cheirinho bom!`,`Pão quentinho, que delícia!`,`Melhor café do bairro!`,`Volto amanhã!`,`Que lugar gostoso!`],uw=Y([G(lx(.86,.56,.03,.1,.01),`#8d959f`,0,0,0)]),dw=Y([G(lx(.5,.34,.03,.1,.01),`#a4582c`,0,0,0)]),fw=sx.clone();fw.transparent=!0;var pw=ox({color:`#f7e8c8`});function mw(e){let t=tw(e),n=e>>1;return EC[n]?[Z(EC[n],lC),Z(EC[n],TC),Z(t.x,TC),t]:[Z(t.x,lC),t]}function hw(e,t){let n=e.x>4.1,r=t.x>4.1;return n&&r?[Z(e.x,lC),Z(t.x,lC),t]:!n&&!r?Math.abs(e.z-t.z)<.15?[t]:[Z(e.x,oC),Z(t.x,oC),t]:n?[Z(e.x,lC),Z(4.75,lC),Z(4.75,oC),Z(t.x,oC),t]:[Z(e.x,oC),Z(4.75,oC),Z(4.75,lC),Z(t.x,lC),t]}var gw=Z(5.5,-5.95),_w=Z(6.35,.1),vw=class e extends bS{wants;regular;called;state=`enter`;cart=[];missing=[];paid=!1;timer=0;seat=-1;visit=null;static last=0;id=++e.last;constructor(e,t,n,r,i){super(t,e,Z(gw.x,gw.z)),this.wants=n,this.regular=r,this.called=i,this.speed=(i?2.9:2.1)+Math.random()*.5,this.path=[Z(5.5,-4.6),Z(5.3,cC)]}},yw=class extends ES{s;ev;open=!1;hour=w4;guests=[];queue=[];toSpawn=0;called=0;rung=0;hero;bia=null;regulars=[];total=1;next=0;nextCalled=0;cleaned=0;hotSold=0;batches=0;peak=!1;transit={};lifted=new Set;moves=[];moving=null;client=null;turn=!1;count=0;lift=w5(1.28,2.9,`2`,1.5,!1);easel;easelKey=``;ipes=!1;extra=0;calm=!1;progress=()=>1-this.toSpawn/this.total;dayOn=()=>this.open;walkIns=0;seats=Array(12).fill(null);meals=Array(12).fill(null);cases=[];people=[];racks=[];mouths=[];tables=[];neon;fire=new wc({color:`#ff9a3c`});flames=[];whisk=new pa;ball;leftovers=[];bell=new pa;swing=0;cup;lamp=new th(`#ffc98a`,0,13,1.6);hearth=new th(`#ff8f45`,0,6,1.6);outside=new th(`#ffcf94`,0,14,1.5);puffs=[];zoom=1;panZ=0;m4=new ui;plus=g7(`+`,`#6fbfa5`,`#fff`);hintX=null;constructor(e,t,n){super(12.8),this.s=e,this.ev=t,this.sun.position.set(1.5,13,7),this.sun.target.position.set(3.6,0,-1.5),this.sun.shadow.mapSize.set(3072,1536);let r=new Set(this.scene.children);n(this.scene);for(let e of this.scene.children)r.has(e)||(e.position.y-=iw);this.building(),this.kitchen(),this.counter(),this.salon(),this.lift.root.position.set(5.5,0,-5.27),this.lift.plate.position.set(0,3.17,.36),this.scene.add(this.lift.root),this.addPick({t:`lift`},[1.3,2.9,.4],5.5,1.45,rC);let{part:i,box:a}=nx,o=`#a9683a`,s=Y([i(a(.98,1.12,.05,.03),o,0,.78,0),...[-.42,.42].flatMap(e=>[i(a(.07,1.34,.07,.02),o,e,.66,0),i(a(.06,1.3,.06,.02),o,e,.62,-.32,{r:[.42,0,0]})])]);this.easel=new wc;let c=new H(new tp(.84,.98),this.easel);c.position.set(0,.79,.03);let l=new pa;l.add(s,c),l.rotation.x=-.16,l.position.copy(_w),this.scene.add(l),this.addPick({t:`menu`},[1,1.4,.3],_w.x,.7,_w.z),this.lamp.position.set(-1.6,3.5,-1.4),this.hearth.position.set(gC.x,1.5,-2.5),this.outside.position.set(9.8,3.5,-1),this.scene.add(this.lamp,this.hearth,this.outside),this.hero=new TS(this.scene,uC,8),this.hero.router=hw,this.hero.face=0;let u=T5(64,64,e=>{let t=e.createRadialGradient(32,32,2,32,32,31);t.addColorStop(0,`rgba(255,255,255,.9)`),t.addColorStop(.5,`rgba(255,255,255,.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)});for(let e=0;e<56;e++){let e=new _c(new rc({map:u,transparent:!0,depthWrite:!1}));e.visible=!1,e.renderOrder=4,this.scene.add(e),this.puffs.push({s:e,t:1,life:1,v:Z(0,0),size:1})}this.panX=innerWidth<innerHeight?.5:.4}building(){let{part:e,box:t,ball:n,cyl:r,slab:i}=nx,a=this.scene,o=[],s=`#c9694a`,c=`#fff3dc`,l=`#8a4f2c`,u=11.899999999999999,d=-1.35,f=8.3,p=-.9499999999999997,m=E5(`caquinho`);m.repeat.set(u/2.1,f/2.1);let h=new H(new du(12.099999999999998,.2,8.4),ox({map:m,color:`#ffeedd`}));h.position.set(d,-.1,p),h.receiveShadow=!0,a.add(h);let g=ox({color:`#fff0d0`}),_=new fd([[eC,-.2],[tC,-.2],[tC,aC],[eC,aC]].map(e=>new R(e[0],e[1])));for(let[n,r]of[[-4.1,1.35],[3.1,.95]]){_.holes.push(ux(n-r,n+r,1.95,3.6,.75));let a=ux(n-r-.12,n+r+.12,1.83,3.72,.87);a.holes.push(ux(n-r,n+r,1.95,3.6,.75)),o.push(e(new wf(a,{depth:.26,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:20}),l,0,0,-5.22),e(t(.07,1.7,.1,.03),c,n,2.75,rC),e(i(r*2+.3,.34,.09,.14),c,n,1.8,-4.93))}let v=new H(new wf(_,{depth:.2,bevelEnabled:!1,curveSegments:20}),g);v.position.z=-5.199999999999999,v.receiveShadow=!0,a.add(v);let y=new H(new du(.2,aC,f),g);y.position.set(-7.3999999999999995,aC/2,-.9999999999999998),y.receiveShadow=!0,a.add(y);for(let n=0;n<5;n++){let r=.13+n*.24,i=n%2?.27:0;for(let a=-7+i;a<4.5;a+=.54)o.push(e(t(.5,.2,.08,.03),[`#c9694a`,`#d67a58`,`#bd5f43`][(Math.floor(a*7)+n*5+99)%3],a,r,-4.9799999999999995));for(let a=-4.75+i;a<3.1;a+=.54)o.push(e(t(.08,.2,.5,.03),[`#c9694a`,`#d67a58`,`#bd5f43`][(Math.floor(a*7)+n*5+99)%3],-7.26,r,a))}o.push(e(t(u,.09,.16,.04),c,d,1.28,-4.96),e(t(.16,.09,f,.04),c,-7.24,1.28,p)),o.push(e(t(12.299999999999999,.18,.36,.08),s,d,4.74,rC),e(t(.36,.18,8.5,.08),s,-7.3999999999999995,4.74,p),e(r(.17,.17,aC,16),c,-7.3999999999999995,aC/2,iC),e(n(.21,16),s,-7.3999999999999995,4.82,iC)),o.push(e(r(.15,.18,aC,18),c,tC,aC/2,-5),e(t(.16,.18,3.5,.05),l,vC.x,3.62,-3.3499999999999996),e(r(.05,.05,1,10),l,vC.x,4.1,-1.95),e(t(.16,.14,8.4,.05),`#d9c9b4`,4.659999999999999,-.06,p),e(t(12.2,.3,.4,.14),l,d,-.13,3.3200000000000003)),a.add(Y(o));let b=[],x=[];for(let t of[-5,-2.2,.8,3])b.push(e(r(.02,.02,1.5,8),`#6b5648`,t,4.7,-1.2),e(r(.08,.36,.3,24),`#3d6b5c`,t,3.98,-1.2)),x.push(e(n(.14,14),`#fff3c4`,t,3.84,-1.2));let S=Y(b),C=Y(x);S.castShadow=C.castShadow=!1,C.material=new wc({color:`#fff0b8`}),a.add(S,C);let w=this.sign(3.1,.55,`PADARIA E CAFÉ`,`#8a4f2c`);w.position.set(gC.x,3,-4.119999999999999),a.add(w)}kitchen(){let{part:e,box:t,ball:n,cyl:r,slab:i}=nx,a=this.scene,o=`#a9683a`,s=[],c=gC,l=[`#c9694a`,`#d67a58`,`#bd5f43`];s.push(e(t(3.7,.92,1.6,.14),`#e8d3b2`,c.x,.46,c.z),e(n(1,36),`#f3dfbd`,c.x,.9,c.z-.05,{s:[1.72,1.55,.86]}),e(i(3.4,1.75,.12,.2,.04),`#d8bd96`,c.x,.88,c.z+.18),e(t(1.05,2.4,.62,.1),`#f3dfbd`,c.x,3.45,c.z-.45),e(t(1.25,.16,.76,.06),l[0],c.x,2.5,c.z-.4));let u=ux(-1.36,1.36,0,1.12,.95);s.push(e(new wf(u,{depth:1,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:24}),`#e0b98a`,c.x,.98,c.z-.1));for(let n=0;n<=14;n++){let r=Math.PI*n/14;s.push(e(t(.27,.2,.16,.04),l[n%3],c.x-Math.cos(r)*1.26,1.1+Math.sin(r)*1,c.z+.93,{r:[0,0,Math.PI/2+Math.PI/2-r+Math.PI/2]}))}let d=ux(-.8,.8,0,.62,.3);s.push(e(new wf(d,{depth:.05,bevelEnabled:!1,curveSegments:12}),`#6d4632`,c.x,.08,c.z+.79));for(let[t,n]of[[-.5,.2],[-.24,.2],[.02,.2],[.28,.2],[.52,.2],[-.37,.41],[-.11,.41],[.15,.41],[.41,.41]])s.push(e(r(.12,.12,.2,14),`#8a5634`,c.x+t,n,c.z+.88,{r:[Math.PI/2,0,0]}),e(r(.09,.09,.21,14),`#e2b27c`,c.x+t,n,c.z+.885,{r:[Math.PI/2,0,0]}));let f=new H(new np(ux(-1.12,1.12,0,.94,.8),24),this.fire);f.position.set(c.x,1.01,c.z+.945),a.add(f);let p=[`#ffb84a`,`#ffe28f`].map(e=>new wc({color:e}));for(let e=0;e<9;e++){let t=new H(yC,p[e%2]);t.position.set(c.x-.88+e*.22,1.02,c.z+.955+e%2*.01),a.add(t),this.flames.push(t)}this.addPick({t:`oven`},[3.4,2.4,1.6],c.x,1.2,c.z+.2),bC.forEach((e,t)=>{this.addPick({t:`oven`,i:t},[.72,1.7,.3],c.x+e,1.75,c.z+1.2);let n=new pa,r=new pa,i=(e,t,n,i)=>{let a=new H(new tp(t,n),new wc({color:e,depthTest:!1,transparent:!0}));return a.renderOrder=i,r.add(a),a};n.position.set(c.x+e,1.02,c.z+1.08),r.position.set(c.x+e,2.3,c.z+1.1),i(`#4a2d24`,.62,.15,6);let o=i(`#ffb03a`,1,.1,7),s=this.check();s.position.set(c.x+e,2.3,c.z+1.1),a.add(n,r),this.mouths.push({items:n,gauge:r,bar:o,mark:s,id:``})});let m=pC;for(let n of[-.78,.78])for(let r of[-.36,.36])s.push(e(t(.09,2.3,.09,.03),o,m.x+n,1.15,m.z+r));for(let n=0;n<4;n++){let r=.38+n*.5,o=new pa,c=this.check(.34);s.push(e(t(1.64,.06,.8,.025),`#c98a55`,m.x,r,m.z),e(i(1.4,.66,.03,.1,.01),`#9aa1aa`,m.x,r+.03,m.z)),o.position.set(m.x,r+.06,m.z),c.position.set(m.x+.66,r+.3,m.z+.5),a.add(o),this.racks.push({items:o,mark:c,id:``}),this.addPick({t:`dough`,i:n},[1.7,.5,.95],m.x,r+.22,m.z)}s.push(e(t(1.8,.1,.95,.04),o,m.x,2.33,m.z));let h=mC;s.push(e(i(1.05,.95,.5,.22,.05),`#5fa08c`,h.x,0,h.z),e(t(.3,1.5,.3,.09),`#5fa08c`,h.x,1.1,h.z-.36),e(t(.42,.36,.95,.14),`#74b8a2`,h.x,1.9,h.z-.06),e(new ep([[0,0],[.3,.02],[.48,.34],[.52,.56],[.47,.56],[.42,.34],[0,.1]].map(e=>new R(e[0],e[1])).reverse(),28),`#e4e8ec`,h.x,.52,h.z+.06),e(r(.4,.36,.05,24),`#fbf3df`,h.x,.92,h.z+.06),e(n(.05,10),`#ffd23f`,h.x+.13,1.95,h.z+.42)),this.whisk.add(Y([e(r(.035,.035,.62,10),`#b9c1c8`,0,.3,0),e(new ap(.17,.035,8,18,Math.PI*1.5),`#b9c1c8`,.06,0,0)])),this.whisk.position.set(h.x,1.12,h.z+.08),a.add(this.whisk);let g=hC;s.push(e(t(1.66,.12,1,.05),`#e2b27c`,g.x,.9,g.z),e(t(1.5,.08,.8,.03),o,g.x,.3,g.z),...[-.7,.7].flatMap(n=>[-.38,.38].map(r=>e(t(.11,.86,.11,.04),o,g.x+n,.43,g.z+r))),e(r(.5,.5,.012,24),`#fffaf0`,g.x,.965,g.z+.12),e(r(.07,.07,.5,14),`#c98a55`,g.x+.45,1.03,g.z-.3,{r:[0,.3,Math.PI/2]}),e(n(.24,18),`#f6ead0`,g.x-.4,.5,g.z,{s:[1,.95,.8]}),e(n(.22,18),`#f6ead0`,g.x+.2,.5,g.z,{s:[1,.95,.8]}),e(r(.16,.13,.22,18),`#e07a52`,g.x-.55,1.07,g.z-.25)),this.ball=new H(new ip(.27,24,16),pw),this.ball.castShadow=!0,this.ball.visible=!1,a.add(this.ball),this.addPick({t:`mix`},[2.9,2,1.2],-3.95,1,h.z+.05);for(let[r,i,a]of[[2.15,-4.45,1],[2.75,-4.5,.9]])s.push(e(t(.55*a,.8*a,.42,.15),`#f2e2c0`,r,.4*a,i),e(t(.34*a,.26,.03,.04),`#c9694a`,r,.42*a,i+.215),e(n(.13,12),`#e6d2a8`,r,.84*a,i,{s:[1.3,.7,1]}));s.push(e(r(.5,.38,.55,22),`#c98a55`,_C.x,.28,_C.z),e(new ap(.5,.05,8,26),o,_C.x,.55,_C.z,{r:[Math.PI/2,0,0]}),e(r(.45,.45,.02,22),`#8a5634`,_C.x,.5,_C.z));for(let e=0;e<6;e++){let t=new H(yx.b_pao,sx);t.scale.setScalar(1.7),t.position.set(_C.x-.22+e%3*.22,.53+(e>2?.12:0),_C.z+(e%2?.14:-.1)),t.rotation.y=e,a.add(t),this.leftovers.push(t)}let _=this.sign(.95,.24,`Pão de ontem`,`#8a4f2c`);_.position.set(_C.x,.27,_C.z+.52),a.add(_),this.addPick({t:`old`},[1.2,1.1,1.2],_C.x,.5,_C.z),a.add(Y(s)),this.bell.add(Y([e(r(.03,.03,.5,8),`#6b5648`,0,-.2,0),e(new ep([[0,.42],[.12,.4],[.19,.28],[.22,.12],[.32,0],[.28,-.02],[0,.05]].map(e=>new R(e[0],e[1])).reverse(),26),`#ffc53d`,0,-.8,0),e(n(.07,12),`#c9812a`,0,-.83,0),e(r(.012,.012,.5,6),`#fff3dc`,0,-1.1,0),e(n(.055,10),`#e0523f`,0,-1.36,0)])),this.bell.position.set(vC.x,3.55,vC.z),a.add(this.bell),this.addPick({t:`bell`},[.95,1.6,.9],vC.x,2.7,vC.z)}check(e=.5){let t=new _c(g7(`✓`,`#3fa868`,`#fff`));return t.material.depthTest=!1,t.renderOrder=8,t.scale.setScalar(e),t.visible=!1,this.scene.add(t),t}counter(){let{part:e,box:t,cyl:n,slab:r}=nx,i=this.scene,a=`#a9683a`,o=`#fff3dc`,s=`#3d7d6b`,c=SC(0)-.55,l=SC(xC.length-1)+.55,u=3.6,d=[e(t(u-c,.24,.9,.08),s,(c+u)/2,.13,-1),e(t(u-c+.06,.05,.94,.022),o,(c+u)/2,.26,-1),e(t(u-l,.52,.86,.08),s,(l+u)/2,.5,-1),e(t(u-l+.14,.09,1.06,.04),`#d99b63`,(l+u)/2,.8,-1),e(t(l-c+.06,.06,.34,.025),`#d99b63`,(c+l)/2,.93,-1.3),e(t(l-c,.025,.5,.01),`#fbe6c0`,(c+l)/2,.57,-1),e(t(l-c,.64,.05,.02),a,(c+l)/2,.6,-1.42)];for(let n=0;n<=xC.length;n++)d.push(e(t(.04,.68,.055,.018),a,c+.05+n*1,.61,-.5800000000000001));d.push(e(t(u-c,.2,.95,.04),`#b98352`,(c+u)/2,.1,-1.88)),d.push(e(t(l-c,.045,.065,.02),a,(c+l)/2,.94,-.5800000000000001)),d.push(e(r(.44,.4,.14,.1,.04),`#e07a52`,1.02,.84,-1),e(n(.03,.03,.14,10),o,1.02,1.02,-1.08),e(t(.4,.23,.09,.045),`#e07a52`,1.02,1.17,-1.1));let f=fC;d.push(e(t(.86,.46,.34,.1),`#d9483c`,f.x,1.1,-.88),e(t(.92,.18,.62,.08),`#ee5f50`,f.x,1.38,-1),e(r(.86,.5,.06,.1,.02),`#b8322c`,f.x,.84,-1.12),...[-.2,.2].map(t=>e(n(.05,.065,.09,14),`#cfd6dc`,f.x+t,1.26,-1.2)),e(t(.5,.16,.03,.04),o,f.x,1.12,-.7));for(let t=0;t<4;t++)d.push(e(n(.07,.055,.09,14),`#fffaf0`,2.36+t%2*.02,.89+t*.07,-1.15));i.add(Y(d));let p=new H(new tp(l-c,.66),new wc({color:`#eafaff`,transparent:!0,opacity:.16,depthWrite:!1}));p.position.set((c+l)/2,.61,-.5700000000000001),i.add(p),this.cup=new H(yx.d_cafe,sx),this.cup.scale.setScalar(1.5),this.cup.position.set(f.x,.9,-1.2),this.cup.visible=!1,i.add(this.cup),xC.forEach((e,t)=>{let n=new El(yx[e.id],sx,12),r=this.sign(.92,.23,e.name,`#fffaf0`,`#8a4f2c`);n.position.set(SC(t),0,-1),n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,r.position.set(SC(t),.13,-.54),i.add(n,r),this.cases.push({id:e.id,name:r,items:n,n:-1,puff:0}),this.addPick({t:`case`,id:e.id},[.98,1.2,1],SC(t),.65,-1)})}salon(){let{part:e,box:t,ball:n,cyl:r}=nx,i=this.scene,a=`#fff3dc`,o=`#8a4f2c`,s=[],c=9.6,l=8.3,u=-.9499999999999997,d=E5(`taco`);d.repeat.set(10/2.6,l/2.6);let f=new H(new du(10,.2,8.4),ox({map:d}));f.position.set(9.7,-.1,u),f.receiveShadow=!0,i.add(f);let p=ox({color:`#f6d9a8`}),m=new fd([[tC,-.2],[nC,-.2],[nC,aC],[tC,aC]].map(e=>new R(e[0],e[1]))),h=(t,n,r,i,a)=>{m.holes.push(ux(t,n,r,i,a));let c=ux(t-.12,n+.12,r-.12,i+.12,a+.12);c.holes.push(ux(t,n,r-(r?0:.03),i,a)),s.push(e(new wf(c,{depth:.26,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:20}),o,0,0,-5.22))};h(4.86,6.14,0,2.85,.6);for(let[n,r]of[[7.65,1.02],[12.5,1.5]])h(n-r,n+r,1.3,3.65,.85),s.push(e(t(.07,2.3,.1,.03),a,n,2.45,rC),e(t(r*2,.07,.1,.03),a,n,2.55,rC),e(t(r*2+.4,.1,.4,.04),a,n,1.2,-4.8999999999999995));let g=new H(new wf(m,{depth:.2,bevelEnabled:!1,curveSegments:20}),p);g.position.z=-5.199999999999999,g.receiveShadow=!0,i.add(g);let _=new H(new du(.2,aC,l),p);_.position.set(14.7,aC/2,-.9999999999999998),_.receiveShadow=!0,i.add(_);let v=e=>{let t=T5(128,128,e=>{e.fillStyle=`#fdfaf0`,e.fillRect(0,0,128,128),e.strokeStyle=`#3f7fae`,e.lineWidth=6,e.fillStyle=`#5b9cc7`;for(let[t,n]of[[0,0],[128,0],[0,128],[128,128]])e.beginPath(),e.arc(t,n,42,0,7),e.stroke(),e.beginPath(),e.arc(t,n,18,0,7),e.fill();for(let t=0;t<4;t++)e.save(),e.translate(64,64),e.rotate(t*Math.PI/2),e.beginPath(),e.ellipse(0,-21,9,18,0,0,7),e.fill(),e.restore();e.fillStyle=`#f2b43c`,e.beginPath(),e.arc(64,64,8,0,7),e.fill(),e.strokeStyle=`#d9d2c2`,e.lineWidth=3,e.strokeRect(0,0,128,128)});return t.wrapS=t.wrapT=w,t.repeat.set(e,2),ox({map:t})};for(let[e,t]of[[10.43,8.34]]){let n=new H(new tp(t,1),v(Math.round(t*2)));n.position.set(e,.55,-4.975),n.receiveShadow=!0,i.add(n)}let y=new H(new tp(l,1),v(17));y.rotation.y=-Math.PI/2,y.position.set(14.59,.55,u),y.receiveShadow=!0,i.add(y),s.push(e(t(8.34,.09,.16,.04),o,10.43,1.08,-4.96),e(t(.16,.09,l,.04),o,14.54,1.08,u),e(t(10.3,.18,.36,.08),`#c9694a`,c,4.74,rC),e(t(.36,.18,8.5,.08),`#c9694a`,14.7,4.74,u),e(r(.17,.17,aC,16),a,14.7,aC/2,iC),e(n(.21,16),`#c9694a`,14.7,4.82,iC),e(t(10.2,.3,.4,.14),o,c,-.13,3.3200000000000003)),s.push(e(t(1.7,.08,.36,.03),o,9.95,1.75,-4.819999999999999),...[-.62,.62].map(n=>e(t(.07,.26,.26,.03),o,9.95+n,1.6,-4.88))),s.push(e(r(.02,.02,.5,8),o,9.5,2.04,-4.8),e(new ap(.1,.014,8,20),o,9.63,2.26,-4.8,{r:[Math.PI/2,0,0]}),e(new hu(.1,.24,18),`#c9a071`,9.63,2.14,-4.8,{r:[Math.PI,0,0]}),e(r(.08,.1,.16,18),`#5fa08c`,9.63,1.87,-4.8),e(r(.12,.12,.3,20),`#c9483c`,10.05,1.94,-4.819999999999999),e(r(.125,.125,.05,20),`#ffc53d`,10.05,2.1,-4.819999999999999));for(let t=0;t<3;t++)s.push(e(r(.075,.055,.1,16),[`#e07a52`,`#fffaf0`,`#7fc0b0`][t],10.36+t*.17,1.85,-4.8));for(let[r,i,c]of[[-3.6,2.6,`#e07a52`],[-2.7,2.9,`#5fa08c`],[.6,2.7,`#5b9cc7`]])s.push(e(t(.08,.8,.62,.03),o,14.58,i,r),e(t(.09,.62,.46,.02),a,14.57,i,r),e(n(.14,14),c,14.52,i,r,{s:[.2,1,1]}));s.push(e(t(.3,.2,.04,.03),`#fffaf0`,10.85,.72,-4.949999999999999),e(t(.04,.2,.3,.03),`#fffaf0`,14.56,.72,-1.2));let b=(t,i,a,o=1)=>{s.push(e(r(.012,.012,aC-i,6),`#6b5648`,t,i+(aC-i)/2,a),e(r(.2*o,.13*o,.24*o,16),`#c9694a`,t,i,a));for(let r=0;r<14;r++){let c=r*2.4,l=(.16+r%3*.12)*o;s.push(e(n(.2*o,10),[`#4d9c58`,`#6cb868`,`#3f8a50`][r%3],t+Math.cos(c)*l,i+(.18-r%3*.17)*o,a+Math.sin(c)*l,{s:[.5,.26,1.25],r:[.9,-c+Math.PI/2,0]}))}};b(10.35,3.15,-2,1.1),b(11.65,3.3,-2,1.1),b(14.1,3.3,-4.5,.9),b(6.45,3.4,-4.55,.8),i.add(Y(s));let x=l5(.95);x.position.set(14.15,0,-4.6),i.add(x);let S=[],C=[];for(let t of[7.6,9.95,12.5])S.push(e(r(.02,.02,1.2,8),`#6b5648`,t,4.7,-3),e(r(.07,.34,.28,24),`#3d6b5c`,t,4.05,-3)),C.push(e(n(.14,14),`#fff0b8`,t,3.92,-3));let T=Y(S),E=Y(C);T.castShadow=E.castShadow=!1,E.material=new wc({color:`#fff0b8`}),i.add(T,E);let D=T5(512,256,e=>{e.lineCap=e.lineJoin=`round`;let t=(t,n)=>{for(let[r,i,a]of[[15,t,34],[9,t,14],[4,`#fff8f0`,0]])e.lineWidth=r,e.strokeStyle=i,e.shadowColor=t,e.shadowBlur=a,e.beginPath(),n(),e.stroke()};t(`#ff6f8f`,()=>{e.moveTo(60,110),e.lineTo(72,186),e.quadraticCurveTo(78,206,104,206),e.lineTo(136,206),e.quadraticCurveTo(162,206,168,186),e.lineTo(180,110),e.closePath(),e.moveTo(177,128),e.quadraticCurveTo(222,128,210,158),e.quadraticCurveTo(202,176,171,172)}),t(`#ffc861`,()=>{for(let t of[96,124,152])e.moveTo(t,90),e.quadraticCurveTo(t-14,74,t,60),e.quadraticCurveTo(t+12,46,t,32)}),e.font=`700 118px "Baloo 2"`,e.textBaseline=`middle`;for(let[t,n,r]of[[13,`#54d6c2`,30],[8,`#54d6c2`,12],[3,`#f3fffc`,0]])e.lineWidth=t,e.strokeStyle=n,e.shadowColor=`#54d6c2`,e.shadowBlur=r,e.strokeText(`café`,246,150)});this.neon=new wc({map:D,transparent:!0,depthWrite:!1});let O=new H(new tp(2,1),this.neon);O.position.set(9.98,3,-4.9399999999999995),i.add(O),wC.forEach((a,s)=>{let c=[`janela`,`balcao`,`tomada`,`verde`,`janela`,`tomada`][s],l={janela:`#5b9cc7`,balcao:`#e07a52`,tomada:`#e9b13f`,verde:`#4f9d6a`}[c],u=[e(r(.48,.48,.06,28),`#c98a55`,0,.72,0),e(r(.49,.49,.03,28),o,0,.69,0),e(r(.05,.07,.68,12),`#4a4038`,0,.35,0),e(r(.24,.27,.05,20),`#4a4038`,0,.03,0)];for(let n of[-1,1])u.push(e(r(.26,.26,.1,22),l,n*.68,.34,0),e(r(.05,.05,.3,10),`#4a4038`,n*.68,.15,0),e(r(.2,.22,.04,18),`#4a4038`,n*.68,.02,0),e(t(.08,.44,.44,.04),l,n*.95,.62,0));if(c===`tomada`)u.push(e(r(.09,.11,.03,16),`#4a4038`,0,.77,-.28),e(r(.014,.014,.34,8),`#4a4038`,0,.93,-.28),e(r(.06,.15,.14,18),`#ffd766`,0,1.12,-.28));else if(c===`verde`){u.push(e(r(.09,.07,.12,16),`#c9694a`,0,.81,-.2));for(let t=0;t<6;t++)u.push(e(n(.075,10),t%2?`#6cb868`:`#4d9c58`,Math.cos(t)*.07,.93+t%3*.04,-.2+Math.sin(t)*.06))}else u.push(e(r(.04,.05,.13,12),`#fffaf0`,0,.81,-.26),e(n(.065,10),c===`janela`?`#ff8fa5`:`#ffc53d`,0,.93,-.26));let d=Y(u);d.position.copy(a),i.add(d);let f=new pa,p=new H(new pu(.62,32),new wc({color:`#fffaf0`,transparent:!0,opacity:.45})),m=new _c(this.plus);p.rotation.x=-Math.PI/2,p.position.y=.04,m.scale.setScalar(.38),m.position.y=.4,f.add(p,m),f.position.copy(a),i.add(f),this.tables.push({mesh:d,pad:f}),this.addPick({t:`table`,i:s},[2,.85,1.1],a.x,.42,a.z);for(let e of[0,1]){let t=tw(s*2+e);this.addPick({t:`table`,i:s},[1.15,2.1,.5],t.x,1.4,t.z),this.people.push(this.picks.at(-1))}})}puff(e,t,n,r){let i=this.puffs.find(e=>e.t>=e.life);i&&(i.t=0,i.life=r,i.v.copy(t),i.size=n,i.s.position.copy(e),i.s.visible=!0)}smoke(e){for(let t of this.puffs){if(t.t>=t.life){t.s.visible=!1;continue}t.t+=e;let n=Math.min(1,t.t/t.life);t.s.position.addScaledVector(t.v,e),t.s.scale.setScalar(t.size*(.5+n)),t.s.material.opacity=Math.sin(n*Math.PI)*.5}}add(e){return this.hero.has(e.key)?!1:this.hero.full?(this.ev.toast(`Calma, uma coisa de cada vez`),!1):(X.tap(),this.hero.add(e),!0)}chain(e){this.hero.tasks.splice(1,0,e)}raw(e,t=1){let n=new pa;for(let r=0;r<6;r++){let i=new H(yx[e],m2(e).old?sx:pw);i.position.set(-.27+r%3*.27,.02,r<3?.13:-.13),i.scale.setScalar(t),n.add(i)}return n}tray(e,t){if(!t)return this.meal([e,e,e,e,e,e],!0);let n=this.raw(e,1.05);return n.add(uw.clone()),n}planned=[];blocked(e){return t3(this.s,e,this.planned)}dough(e){let t=this.blocked(e);if(t)return X.no(),this.ev.toast(t===`ontem`?`Falta pão de ontem para essa receita`:`A estante de massas está cheia`,`bad`),!1;let n=++this.count,r=!!m2(e).old,i=this.hero.person,a={key:`estante`+n,to:Z(pC.x+.35,-3.2),face:Math.PI,wait:.25,reach:Z(pC.x,-3.9,1.4),mark:Z(pC.x,-3.6,2.7),run:()=>{this.planned.splice(this.planned.indexOf(e),1),i.carry(null),this.turn=!0,n3(this.s,e)>=0&&(this.batches++,X.pop(2),this.ev.save())}},o=!1,s={key:`modelar`+n,to:Z(hC.x,-3.2),face:Math.PI,wait:.05,every:1.15,reach:Z(hC.x,-3.85,1.15),mark:Z(hC.x,-3.6,1.9),run:()=>o?(this.ball.visible=!1,i.carry(this.tray(e,!0)),X.pop(4),this.chain(a),!1):(o=!0,i.carry(null),r||(this.ball.visible=!0,this.ball.position.set(hC.x,1.1,hC.z+.25)),this.puff(Z(hC.x,-3.7,1.15),Z(0,.2,.3),.8,.9),!0)},c=this.add(r?s:{key:`bater`+n,to:Z(mC.x,-3.15),face:Math.PI,wait:1.35,reach:Z(mC.x+.2,-3.8,1.3),mark:Z(mC.x,-3.6,2.4),run:()=>{let e=new pa,t=new H(this.ball.geometry,pw);t.position.y=.16,e.add(t),i.carry(e),X.open(),this.chain(s)}});return c&&this.planned.push(e),c}get toOven(){return this.hero.tasks.filter(e=>e.key.startsWith(`enfornar`)||e.key.startsWith(`forno`)).length}bake(e){let t=this.s.bakery.dough[e];return!t||this.hero.has(`enfornar`+e)||this.lifted.has(e)?!1:this.s.bakery.ovens.filter(e=>!e).length<=this.toOven?(X.no(),this.ev.toast(this.s.bakery.ovens.some(e=>e&&e.left<=0)?`Forno cheio. Tire uma fornada pronta antes`:`Forno cheio. A massa espera sem problema`),!1):this.add({key:`enfornar`+e,to:Z(pC.x+.35,-3.2),face:Math.PI,wait:.2,reach:Z(pC.x,-3.9,.6+e*.5),mark:Z(pC.x,-3.6,.7+e*.5),run:()=>{this.lifted.add(e),this.hero.person.carry(this.tray(t.id,!0)),X.pop(2),this.chain({key:`forno`+e,to:Z(gC.x,-2.35),face:Math.PI,wait:.3,reach:Z(gC.x,-3,1.2),mark:Z(gC.x,-3,2.6),run:()=>{this.lifted.delete(e),this.hero.person.carry(null),this.turn=!0,r3(this.s,e)>=0&&(X.open(),this.ev.save())}})}})}room(e){let t=this.s.bakery,n=this.hero.tasks.filter(n=>n.key.startsWith(`tirar`)&&t.ovens[+n.key.slice(5)]?.id===e||n.key.startsWith(`descer`)&&t.dough[+n.key.slice(6)]?.id===e).length;return e3(this.s,e)+(n+1)*6<=12}toCounter(e,t){this.transit[e]=(this.transit[e]??0)+6,this.hero.person.carry(this.tray(e,!1)),X.pop(3),this.ev.save(),this.chain({key:`balcao`+ ++this.count,to:Z(CC(e),sC),face:0,wait:.3,mark:Z(CC(e),-1,1.7),run:()=>{this.transit[e]-=6,this.hero.person.carry(null),this.turn=!0,t&&c3(this.s,e),X.pop(6),this.ev.save()}})}store(e){let t=this.s.bakery.ovens[e],n=m2(t.id).name;this.s.bakery.dough.filter(e=>!e).length<=this.planned.length?(X.no(),this.ev.toast(`${n}: balcão e estante cheios. No forno continua quentinho`)):this.add({key:`guardar`+e,to:Z(gC.x+bC[e]*.6,-2.35),face:Math.PI,wait:.3,reach:Z(gC.x+bC[e],-3,1.15),mark:Z(gC.x+bC[e],-3,2.6),run:()=>{let n=o3(this.s,e);n<0||(this.lifted.add(n),this.hero.person.carry(this.tray(t.id,!1)),X.pop(3),this.ev.save(),this.chain({key:`estocar`+n,to:Z(pC.x+.35,-3.2),face:Math.PI,wait:.25,reach:Z(pC.x,-3.9,1.2),mark:Z(pC.x,-3.6,2.7),run:()=>{this.lifted.delete(n),this.hero.person.carry(null),this.turn=!0,X.pop(2)}}))}})&&this.ev.toast(`${n} já tem no balcão. Essa fornada vai para a estante`)}bring(e){let t=this.s.bakery.dough[e];this.room(t.id)?this.add({key:`descer`+e,to:Z(pC.x+.35,-3.2),face:Math.PI,wait:.2,reach:Z(pC.x,-3.9,.6+e*.5),mark:Z(pC.x,-3.6,.7+e*.5),run:()=>{let t=s3(this.s,e);t&&this.toCounter(t,!1)}}):(X.no(),this.ev.toast(`Ainda não cabe mais ${m2(t.id).name.toLowerCase()} no balcão`))}unload(e){this.add({key:`tirar`+e,to:Z(gC.x+bC[e]*.6,-2.35),face:Math.PI,wait:.3,reach:Z(gC.x+bC[e],-3,1.15),mark:Z(gC.x+bC[e],-3,2.6),run:()=>{let t=a3(this.s,e);t&&this.toCounter(t,!0)}})}ring(){this.open?this.toSpawn?this.s.bakery.news?this.add({key:`sino`,to:Z(vC.x-.45,-2.2),face:Math.PI/2,wait:.15,reach:Z(vC.x,vC.z,2.3),mark:Z(vC.x,vC.z,3.9),run:()=>{let e=f3(this.s,this.hour,this.rung++);if(e){this.ev.rang(),this.called+=e,this.nextCalled=.5,this.swing=1.8,this.turn=!0,X.ding(),this.ev.say({pos:Z(vC.x,vC.z)},`Saiu pão quentinho!`,``,3.1),this.ev.toast(`O cheirinho chamou ${e} ${e>1?`pessoas`:`pessoa`}${this.rung>2?`. A rua já veio bastante hoje`:``}`,`good`),this.ev.save();for(let e=0;e<22;e++)this.puff(Z(-4+Math.random()*8,-1.2,1.1+Math.random()*.5),Z(2.2+Math.random()*2.4,-.7-Math.random()*.9,.3),.55,2.2)}}}):(X.no(),this.ev.toast(`O sino é para quando chega pão quente no balcão`,`bad`)):(X.no(),this.ev.toast(`A rua já foi dormir. Amanhã tem mais`)):(X.no(),this.ev.toast(`Abra a padaria antes de tocar o sino`,`bad`))}hall=()=>this.guests.filter(e=>e.visit?.stage===`chegando`&&e.state===`queue`);chair=e=>e<this.s.bakery.tables?[e*2,e*2+1].find(e=>this.seats[e]===null)??-1:-1;tickets=()=>this.guests.flatMap(e=>e.visit?.stage===`pedido`?[{id:e.id,table:(e.seat>>1)+1,order:e.visit.order}]:[]);icon(e,t){let n=e.visit;if(n.icon?.removeFromParent(),n.icon=null,!t.length)return;let r=new pa;t.forEach((e,n)=>{let i=(n-(t.length-1)/2)*.56,a=new _c(g7(``,`#4f9d8a`,`#fff`));a.material.depthTest=!1,a.renderOrder=8,a.scale.setScalar(.64),a.position.x=i;let o=new H(yx[e],fw);o.renderOrder=9,o.scale.setScalar(2.5),o.position.set(i,-.13,.12),o.rotation.x=.35,r.add(a,o)}),this.scene.add(r),n.icon=r}seatNext(){let e=this.hall()[0];if(!e?.idle)return;let t=wC.map((e,t)=>this.chair(t)).filter(e=>e>=0),n=t.filter(e=>this.seats[e^1]===null),r=sw(n.length?n:t);r!==void 0&&(e.visit.stage=`sentando`,this.seats[r]=`ocupado`,e.seat=r,e.state=`seat`,e.path=[Z(6.2,lC),...mw(r)],this.hall().forEach((e,t)=>{e.path=[ew[t]]}))}table=e=>wC[e.seat>>1];place(e,t){let n=e.seat%2==0,r=tw(e.seat),i=this.meal(t.slice(0,4));this.meals[e.seat]?.removeFromParent(),i.position.set(r.x+(n?.44:-.44),.76,r.z+.05),i.scale.setScalar(.85),i.rotation.y=Math.PI/2,this.scene.add(i),this.meals[e.seat]=i}stock=e=>this.shown(e);serveOrder(e,t){let n=this.guests.find(t=>t.id===e),r=n?.visit,i=this.hero.person;if(!n||r?.stage!==`pedido`||!t.length)return!1;let a=t.filter(e=>m2(e).kind===`forno`),o=t.filter(e=>m2(e).kind===`copo`),s=a.find(e=>this.shown(e)<a.filter(t=>t===e).length);if(s)return X.no(),this.ev.toast(`${m2(s).name}: acabaram de levar o último`),!1;if(this.hero.full)return this.add({key:`cafe`+e});r.stage=`preparo`,this.icon(n,[]),n.missing=[...new Set(m6(r.order,t))];for(let e of a)d3(this.s,e)===`quente`&&r.hot++;let c=this.table(n),l=[];if(o.length&&l.push({key:`cafe`+e,to:Z(fC.x,sC),face:0,wait:.9,reach:Z(fC.x,-1.25,1.2),mark:Z(fC.x,-1,1.9),run:()=>{o.forEach(e=>p3(this.s,e)),X.pop(3),i.carry(this.meal(o))}}),a.length){let n=CC(a[0]);l.push({key:`quitute`+e,to:Z(n,sC),face:0,wait:.2,reach:Z(n,-1,.75),mark:Z(n,-1,1.7),run:()=>{i.carry(this.meal(t)),X.take()}})}return l.push({key:`levar`+e,to:Z(c.x,c.z+.85),face:Math.PI,wait:.2,reach:Z(c.x,c.z,.9),mark:Z(c.x,c.z,1.5),run:()=>{i.carry(null),this.turn=!0,this.place(n,t),X.pop(5),n.cart=[...t],r.stage=`comendo`,n.timer=9+Math.random()*4,n.missing.length||s4(this.s,`salao`),this.ev.tray(!n.missing.length),this.ev.say(n,n.missing.length?`Já está ótimo, obrigado!`:r.hot?`Pão quentinho, que delícia!`:`Era isso mesmo!`,n.missing.length?``:`good`)}}),l.slice(0,-1).forEach((e,t)=>{let n=e.run;e.run=()=>{n(),this.chain(l[t+1])}}),this.add(l[0])}payTable(e){let t=e.visit,n=m3(e.cart),r=d6(this.s,e.cart),i=_6(!e.missing.length)+t.hot*50+r;h3(this.s,e.cart),e.paid=!0,this.hotSold+=t.hot,this.cleaned++,s4(this.s,`mesa`),this.ev.sold(n,e.cart,t.hot,!0),this.ev.tip(i),X.cash(),this.ev.say({pos:this.table(e)},cw(n+i),`cash`,1.3),this.meals[e.seat]?.removeFromParent(),this.meals[e.seat]=null,this.seats[e.seat]=null,this.leave(e),r&&this.ev.say(e,sw([`Era isso que eu queria hoje!`,`Acertou no cardápio!`]),`good`)}stepVisit(e,t){let n=e.visit;n.icon&&n.icon.position.set(e.pos.x,2.1+Math.sin(performance.now()/260+e.id)*.05,e.pos.z),e.state===`eat`&&n.stage===`comendo`&&(e.timer-=t,e.person.reachAt=Math.floor(e.timer*1.1)%3==0?Z(e.pos.x+(e.seat%2?-.36:.36),e.pos.z+.1,1.02):null,e.timer<=0&&this.payTable(e))}stepHero(e){let t=this.hero,n=this.s.bakery;t.step(e),this.moves.length&&!n.helper?this.act(t,e):!n.helper&&(this.turn||!t.tasks.length)&&this.queue[0]?.idle?(this.turn=!1,t.rest(),this.serve()):t.work(e)||(n.helper?t.goHome(Z(-2.4,oC),0):t.goHome(uC,0))}stepBia(e){if(!this.s.bakery.helper)return;this.bia||(this.bia=new bS({skin:`#9b623e`,hair:`#2a1c18`,style:4,shirt:`#5fb3a0`,pants:`#35303f`,apron:!0},this.scene,uC),this.bia.router=hw,this.bia.speed=5,this.moves=[],this.moving=null,this.client=null,this.hero.person.carry(null));let t=this.bia;t.step(e),this.moves.length?this.act(t,e):this.queue[0]?.idle?t.pos.distanceTo(uC)<.2?this.serve():t.idle&&t.goTo(uC):t.idle&&(t.pos.distanceTo(uC)>.2?t.goTo(uC):t.face=0)}act(e,t){let n=this.moves[0];this.moving!==n&&(this.moving=n,e.path=n.path.filter(t=>t.distanceTo(e.pos)>.05)),e.idle&&(e.face=n.face,e.person.reachAt=n.reach??null,(n.wait-=t)>0||(e.person.reachAt=null,this.moves.shift(),this.moving=null,n.run?.()))}serve(){let e=this.queue[0],t=this.s.bakery.helper?this.bia:this.hero,{got:n,missing:r}=_3(this.s,e.wants,!e.regular,e.called);if(this.client=e,e.missing=r,e.regular&&this.ev.say(e,e.regular.text,``),!n.length){this.moves=[{path:[uC],face:0,wait:.5,run:()=>{this.ev.say(e,`Passo na próxima fornada!`,`bad`),this.nextInLine(),this.leave(e)}}];return}let i=n.filter(e=>m2(e).kind===`forno`),a=[...new Set(i)].sort((e,t)=>CC(t)-CC(e)),o=[],s=0;this.moves=[{path:[uC],face:0,wait:e.regular?.7:.15}];for(let e of a)this.moves.push({path:[Z(CC(e),sC)],face:0,wait:.2,reach:Z(CC(e),-1,.75),run:()=>{for(let t of i)t===e&&(d3(this.s,e)===`quente`&&s++,o.push(e));t.person.carry(this.meal(o.slice(0,6),o.length>3)),X.take()}});for(let e of n.filter(e=>m2(e).kind===`copo`))this.moves.push({path:[Z(fC.x,sC)],face:0,wait:.85,reach:Z(fC.x,-1.25,1.2),run:()=>{p3(this.s,e),o.push(e),X.pop(5)}});this.moves.push({path:[uC],face:0,wait:.3,reach:Z(dC.x,-.7,1.05),run:()=>{t.person.carry(null),e.cart=o,this.settle(e,s)}})}settle(e,t){let n=m3(e.cart),r=!!e.regular&&!e.missing.length,i=t*50+(r?200:0);h3(this.s,e.cart),e.paid=!0,this.hotSold+=t,X.cash(),this.ev.say({pos:Z(dC.x-.3,-1)},cw(n+i),`cash`,1.9),this.ev.sold(n,e.cart,t,!1),i&&this.ev.tip(i),this.nextInLine(),this.ev.say(e,r?f4[e.regular.who].thanks:e.missing.length?`Queria ${m2(e.missing[0]).name.toLowerCase()}, mas valeu!`:sw(t?lw.slice(0,2):lw),e.missing.length?`bad`:`good`),this.leave(e)}nextInLine(){this.client=null,this.queue.shift(),this.queue.forEach((e,t)=>{e.path=[ow(t)]})}toggle(){return this.open?(this.toSpawn=this.called=0,this.regulars=[],this.ev.toast(`Porta fechada. Falta atender quem já chegou`),X.tap(),!1):xC.some(e=>this.shown(e.id)>0)?(this.extra=u6(this.s),this.open=!0,this.cleaned=this.hotSold=this.rung=this.walkIns=0,this.next=.8,this.peak=!1,this.hour=Math.max(this.hour,5.7),X.bell(),this.toSpawn=this.total=b6(this.s),this.regulars=x3(this.s).map((e,t)=>({at:this.total-(t?Math.round(this.total*.45):1),r:e})),!0):(this.ev.toast(`Ponha uma fornada no balcão antes de abrir`,`bad`),X.no(),!1)}newDay(){this.hour=w4,this.batches=0}shown=e=>e3(this.s,e)-(this.transit[e]??0);spawn(e){let t=e?-1:this.regulars.findIndex(e=>e.at===this.toSpawn),n=t>=0?this.regulars.splice(t,1)[0].r:null;if(this.guests.push(new vw(this.scene,n?f4[n.who].look:p5(v4(this.s.day)?.crowd),n?[...n.wants]:g3(this.s,e),n,e)),!n&&!e&&(h6(this.walkIns++)||this.walkIns%5==1&&this.extra-->0)){let e=this.guests.at(-1);e.wants=[],e.path=[Z(5.5,-3.9)],e.visit={stage:`chegando`,order:[],hot:0,icon:null}}e?this.called--:this.toSpawn--}leave(e){e.state=`leave`,e.person.bag.visible=e.paid&&e.seat<0,e.person.sitting=!1,e.person.reachAt=null,e.visit?.icon&&this.icon(e,[]);let t=e.seat>=0?lC:1.5;e.path=[...e.seat>=0?mw(e.seat).slice(0,-1).reverse():[Z(e.pos.x,t)],Z(5.15,t),Z(5.5,-4.3),Z(gw.x,gw.z)]}meal(e,t=!1){let n=new pa;return n.add((t?uw:dw).clone()),e.forEach((e,r)=>{let i=new H(yx[e],sx);i.position.set(t?-.26+r%3*.26:-.15+r*.12,.03,t?r<3?.13:-.13:r%2?.06:-.03),i.scale.setScalar(t?1.15:.9),n.add(i)}),n}tap(e){if(!e)return;let t=this.s.bakery;if(e.t===`table`&&e.i<t.tables){let t=this.tickets().find(t=>t.table===e.i+1);if(t){X.tap(),this.ev.order(t.id);return}}if(e.t===`mix`||e.t===`old`)X.tap(),this.ev.sheet(`massa`);else if(e.t===`lift`||e.t===`menu`)X.tap(),this.ev.sheet(e.t===`lift`?`andares`:`festa`);else if(e.t===`bell`)this.ring();else if(e.t===`dough`){let n=t.dough[e.i];n?n.left>0?(X.tap(),this.ev.toast(`Essa massa ainda está crescendo`)):n.baked?this.bring(e.i):this.bake(e.i):(X.tap(),this.ev.sheet(`massa`))}else if(e.t===`oven`)this.useOven(e.i);else if(e.t===`case`){let n=t.ovens.findIndex((t,n)=>t?.id===e.id&&t.left<=0&&!this.hero.has(`tirar`+n)),r=t.dough.findIndex((t,n)=>t?.baked&&t.id===e.id&&!this.lifted.has(n)&&!this.hero.has(`descer`+n));n>=0&&this.room(e.id)?this.unload(n):r>=0&&this.room(e.id)?this.bring(r):(X.tap(),this.ev.sheet(t.menu.includes(e.id)?`massa`:`padaria`))}else e.t===`table`&&e.i>=t.tables&&(X.tap(),this.ev.sheet(`padaria`))}useOven(e){let t=this.s.bakery,n=t.ovens.flatMap((e,t)=>e&&e.left<=0&&!this.hero.has(`tirar`+t)&&!this.hero.has(`guardar`+t)?[t]:[]),r=[...n].sort((t,n)=>(n===e)-+(t===e)).find(e=>this.room(t.ovens[e].id)),i=t.dough.flatMap((e,t)=>e&&e.left<=0&&!e.baked&&!this.lifted.has(t)&&!this.hero.has(`enfornar`+t)?[t]:[]),a=t.ovens.filter(e=>!e).length-this.toOven;r===void 0?i.length&&a>0?i.slice(0,a).forEach(e=>this.bake(e)):n.length?this.store(n.includes(e)?e:n[0]):t.ovens.some(e=>e&&e.left>0)?(X.tap(),this.ev.toast(`Está assando. Falta pouquinho`)):t.dough.some(e=>e)?(X.tap(),this.ev.toast(`A massa ainda está crescendo na estante`)):(X.tap(),this.ev.sheet(`massa`)):this.unload(r)}toBake(){let e=this.s.bakery;return s6(this.s).filter(t=>m2(t).kind===`forno`&&this.shown(t)<=0&&!this.transit[t]&&!this.planned.includes(t)&&!e.dough.some(e=>e?.id===t)&&!e.ovens.some(e=>e?.id===t)&&!this.blocked(t))}get ready(){return xC.some(e=>this.shown(e.id)>0)}get needs(){let e=this.s.bakery;return this.tickets().length+e.ovens.filter((e,t)=>e&&e.left<=0&&this.room(e.id)&&!this.hero.has(`tirar`+t)).length+(e.ovens.includes(null)?e.dough.filter((e,t)=>e&&e.left<=0&&!e.baked&&!this.lifted.has(t)&&!this.hero.has(`enfornar`+t)).length:0)+(this.open&&!this.ready&&!e.ovens.some(e=>e)?1:0)}get held(){return this.calm&&(!this.ready||this.tickets().length+this.hall().length>2||this.queue.length>4)}focusHint(){this.hintX!==null&&(this.panX=this.hintX,this.pan(0,-this.panZ),X.tap())}hint(){let e=this.s.bakery,t=this.hero,n=(e,t)=>(this.hintX=e,t);this.hintX=null;let r=this.open&&!this.toSpawn;if(r&&!e.dough.some(e=>e)&&!e.ovens.some(e=>e))return``;if(this.open&&e.news&&!r&&!t.has(`sino`)){if(T4(this.hour))return n(vC.x,`A rua está cheia! Boa hora para o sino`);if(!this.rung)return n(vC.x,`Tem pão quentinho. O primeiro sino do dia chama mais gente`)}if(e.ovens.some((e,n)=>e&&e.left<=0&&this.room(e.id)&&!t.has(`tirar`+n)))return n(gC.x,`Fornada pronta! Toque no forno`);if(e.dough.some((e,n)=>e&&e.left<=0&&!e.baked&&!t.has(`enfornar`+n)&&!this.lifted.has(n))&&e.ovens.filter(e=>!e).length>this.toOven)return n(pC.x,`A massa cresceu. Toque nela para enfornar`);if(e.dough.some((e,n)=>e?.baked&&!this.lifted.has(n)&&!t.has(`descer`+n)&&this.room(e.id)))return n(pC.x,`Já cabe no balcão a fornada da estante`);let i=this.tickets()[0];if(i)return n(wC[i.table-1].x,`A mesa ${i.table} pediu. Toque nela para montar a bandeja`);let a=!this.planned.length&&!e.dough.some(e=>e)&&!e.ovens.some(e=>e),o=xC.some(e=>this.shown(e.id)>0);if(a&&!o)return n(mC.x,`Toque na masseira para fazer uma massa`);let s=this.toBake()[0];return s&&!r&&!e.dough.every(e=>e)?n(mC.x,`Falta ${m2(s).name.toLowerCase()}, que está no cardápio`):this.open?a?n(mC.x,`Que tal bater mais uma massa?`):this.hour>13&&this.hour<16?`Às 16h a rua enche. Guarde uma fornada no forno`:``:o?`Balcão pronto. Pode abrir`:``}update(e,t){let n=this.dayOn()?6+14*this.progress():w4+Math.min(1.3,this.batches*.3);(this.dayOn()||this.hour<6)&&(this.hour+=(n-this.hour)*Math.min(1,e*.35)),this.light(this.hour),u3(this.s,e,this.open?1:1.6)&&X.bell(),this.open&&(T4(this.hour)&&!this.peak&&this.toSpawn>0&&(this.peak=!0,this.ev.toast(`Fim de tarde: a rua encheu! Boa hora para o sino`,`good`)),this.toSpawn>0&&!this.held&&(this.next-=e)<=0&&(this.spawn(!1),this.next=(6+Math.random()*4)*(this.calm?1.4:1)),this.called>0&&(this.nextCalled-=e)<=0&&(this.guests.length<16&&this.spawn(!0),this.nextCalled=.35+Math.random()*.4));for(let t of[...this.guests])this.stepGuest(t,e),t.visit&&this.stepVisit(t,e);if(this.seatNext(),this.stepHero(e),this.stepBia(e),this.open&&!this.toSpawn&&!this.called&&!this.guests.length&&!this.hero.tasks.length){this.open=!1;let e=S3(this.s);this.ev.end(this.cleaned,this.hotSold,C3(this.s),e)}this.draw(e,t)}stepGuest(e,t){if(e.step(t),e.idle){if(e.state===`enter`&&e.visit){let t=this.hall().length;if(t>=ew.length)return;e.state=`queue`,e.path=[ew[t]]}else if(e.state===`enter`){if(this.queue.length>=rw)return;let t=ow(this.queue.length);e.state=`queue`,e.path=[Z(t.x,cC),t],this.queue.push(e)}else if(e.state===`queue`&&!e.visit)e.face=this.queue[0]===e?Math.PI:-Math.PI/2;else if(e.state===`seat`){e.state=`eat`,e.face=e.seat%2==0?Math.PI/2:-Math.PI/2,e.person.sitting=!0;let t=e.visit;t.stage=`pedido`,t.order=f6(this.s),this.icon(e,t.order),X.pop(2)}else e.state===`leave`&&(e.person.dispose(),this.guests.splice(this.guests.indexOf(e),1),this.ev.gone(e.cart.length,e.missing))}}draw(e,t){let n=this.s.bakery;for(let t of[this.hero,this.bia])if(t){let n=t.pos.z>-2.35&&t.pos.z<-1.4&&t.pos.x<3.75;t.person.base+=((n?.2:0)-t.person.base)*Math.min(1,e*12)}for(let t of this.cases){let r=n.menu.includes(t.id),i=Math.max(0,this.shown(t.id)),a=n.hot[t.id];if(t.name.visible=r,a&&i&&(t.puff-=e)<=0&&(t.puff=.5,this.puff(Z(t.items.position.x+(Math.random()-.5)*.6,-.95,1.2),Z(0,.05,.5),.5,1.6)),t.n!==i){t.n=t.items.count=i;for(let e=0;e<i;e++){let n=aw(e);t.items.setMatrixAt(e,this.m4.makeScale(nw,nw,nw).setPosition(n.x,n.y,n.z))}t.items.instanceMatrix.needsUpdate=!0}}this.racks.forEach((e,r)=>{let i=this.lifted.has(r)?null:n.dough[r],a=i?i.id+(i.baked?`*`:``):``;if(e.id!==a&&(e.id=a,e.items.clear(),i)){let t=this.raw(i.id);i.baked&&t.children.forEach(e=>{e.material=sx}),t.children.forEach(e=>{e.position.x*=1.55,e.position.z*=1.15}),e.items.add(t)}let o=i?1-i.left/11:0;e.items.children[0]?.children.forEach((e,n)=>{let r=.75+o*.85+(i.left>0?Math.sin(t*3+n)*.02:0);e.scale.set(r,r*(.7+o*.4),r)}),e.mark.visible=!!i&&i.left<=0&&(!i.baked||this.room(i.id))}),this.mouths.forEach((e,r)=>{let i=n.ovens[r];if(e.gauge.visible=!!i&&i.left>0,e.mark.visible=!!i&&i.left<=0,e.mark.position.y=2.32+Math.abs(Math.sin(t*4))*.12,i){let t=1-i.left/8;e.bar.scale.x=Math.max(.01,.56*t),e.bar.position.x=-.28+.28*t}if(e.id!==(i?.id??``)&&(e.id=i?.id??``,e.items.clear(),i)){let t=this.meal([i.id,i.id,i.id,i.id,i.id,i.id],!0);t.scale.setScalar(.76),e.items.add(t)}});let r=n.ovens.some(e=>e&&e.left>0),i=.85+Math.sin(t*9)*.08+Math.sin(t*23)*.05;this.fire.color.set(r?`#e2651f`:`#7a3520`),this.flames.forEach((e,n)=>{let i=(r?1.25:.42)*(n%2?.72:1);e.scale.set(r?1.25:.9,i*(.95+Math.sin(t*(6+n%4)+n*2)*.22),.1),e.rotation.z=Math.sin(t*3+n*1.7)*.1});let a=mr.clamp((7.4-this.hour)/2.2,0,1)+mr.clamp((this.hour-18)/2,0,1)*.4;this.lamp.intensity=9*a,this.outside.intensity=3+9*a,this.neon.opacity=.82+Math.sin(t*2.1)*.05+(Math.sin(t*31)>.985?-.25:0),this.hearth.intensity=(.6+2.6*a+(r?1.6:0))*i;let o=this.hero.idle?this.hero.tasks[0]?.key??``:``;o.startsWith(`bater`)&&(this.whisk.rotation.y+=e*14);let s=o.startsWith(`cafe`);this.ball.visible&&this.ball.scale.set(1.1+Math.sin(t*13)*.18,.72-Math.sin(t*13)*.16,1.1+Math.cos(t*13)*.12),this.leftovers.forEach((e,t)=>{e.visible=n.old>t*3}),this.swing=Math.max(0,this.swing-e),this.bell.rotation.z=Math.sin(t*14)*.5*Math.min(1,this.swing);let c=this.client&&this.moving?.wait!==void 0&&this.moving.path[0].x===fC.x&&(this.bia??this.hero).idle;if(this.cup.visible=!!c||s,this.tables.forEach((e,r)=>{e.mesh.visible=r<n.tables,e.pad.visible=r>=n.tables,e.pad.children[1].position.y=.4+Math.sin(t*2.4+r)*.04}),this.people.forEach((e,t)=>e.layers.set(this.guests.some(e=>e.seat===t&&e.visit?.stage===`pedido`)?0:31)),this.lift.step(e,this.guests.some(e=>e.pos.z<-3.7&&Math.abs(e.pos.x-5.5)<1)),!this.ipes&&fb(this.s)>=20){this.ipes=!0;let e=v7();e.position.y=-3.4,this.scene.add(e)}this.chalk(),this.smoke(e),this.hero.showTasks(t)}chalk(){let e=s6(this.s),t=e.join();t!==this.easelKey&&(this.easelKey=t,this.easel.map?.dispose(),this.easel.map=T5(384,448,t=>{t.fillStyle=`#3a4742`,t.fillRect(0,0,384,448),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffd98a`,t.font=`800 54px "Baloo 2"`,t.fillText(`Hoje tem`,192,56),t.fillStyle=`#fff6e6`,t.font=`700 44px "Baloo 2"`;let n=Math.min(80,330/e.length);e.forEach((e,r)=>t.fillText(m2(e).name,192,138+r*n,350))}),this.easel.needsUpdate=!0)}pan(e,t=0){this.panX=mr.clamp(this.panX+e,-4.9,12.2),this.panZ=mr.clamp(this.panZ+t,-1,1)}zoomBy(e){this.zoom=mr.clamp(this.zoom*e,.5,1.75)}camera(e,t,n,r){let i=mr.clamp(11.6/(.536*n/r),12.4,18)*this.zoom,a=.41+Math.max(0,this.zoom-1)*.1;t.set(this.panX,1.45,-1.7+this.panZ),e.set(this.panX,1.45+i*a,t.z+i*Math.sqrt(1-a*a))}hud(){this.ev.hud(this.hint(),this.s.bakery.news,this.tickets().length)}},bw=new z(p7.x,1.02,p7.z-.52),xw=new z(p7.x+.1,1.36,p7.z-1.1),Sw=class{scene;s;onChange;onDone;customer=null;items=[];scanned=[];phase=`scan`;method=`pix`;given=0;change=[];timer=0;constructor(e,t,n,r){this.scene=e,this.s=t,this.onChange=n,this.onDone=r}get due(){return t8(this.scanned)}get changeDue(){return this.given-this.due}get changeSum(){return this.change.reduce((e,t)=>e+t,0)}start(e){this.customer=e,this.scanned=[],this.change=[],this.phase=`scan`,e.person.basket.visible=!1;let t=Math.random();this.method=t<.45?`pix`:t<.7?`cartao`:`dinheiro`,this.items=e.cart.map((e,t)=>{let n=new H(yx[e],sx);return n.castShadow=!0,n.scale.setScalar(1.35),n.position.set(p7.x+(t%2?.19:-.19),.945,p7.z+.05+Math.floor(t/2)*.42),this.scene.add(n),{id:e,mesh:n,from:n.position.clone(),t:-1}}),this.onChange()}cancel(){this.items.forEach(e=>e.mesh.removeFromParent()),this.items=[],this.customer&&(this.customer.person.basket.visible=!0),this.customer=null,this.onChange()}tap(e,t,n){if(this.phase!==`scan`)return!1;let r=null,i=60;for(let a of this.items){if(a.t>=0)continue;let o=n(a.mesh.position.clone().setY(1.08)),s=Math.hypot(o.x-e,o.y-t);s<i&&(i=s,r=a)}return r&&this.scan(r),!!r}scanNext(){let e=this.items.find(e=>e.t<0);e&&this.scan(e)}scan(e){e.t=0,this.scanned.push(e.id),X.beep(),this.scanned.length===this.items.length&&(this.phase=`pay`,this.given=this.method===`dinheiro`?r8(this.due):0),this.onChange()}charge(){this.phase===`pay`&&this.method!==`dinheiro`&&(this.phase=`wait`,this.timer=1,X.tap(),this.onChange())}addChange(e){this.phase===`pay`&&(this.change.push(e),X.pop(this.change.length%8),this.onChange())}removeChange(e){this.change.splice(e,1),X.tap(),this.onChange()}confirmChange(){return this.changeSum===this.changeDue?(this.finish(),!0):(X.no(),!1)}finish(){let e=this.customer,t=this.due,n=n8(this.scanned)?100:0,r=i8(this.s,e.cart,n);X.cash(),s4(this.s,`caixa`),n&&s4(this.s,`gorjeta`),this.items.forEach(e=>e.mesh.removeFromParent()),this.items=[],this.customer=null,this.onDone(e,t,n,r),this.onChange()}update(e){for(let t of this.items){if(t.t<0||t.t>=1)continue;t.t=Math.min(1,t.t+e*2.6);let n=t.mesh;if(t.t<.4){let e=t.t/.4;n.position.lerpVectors(t.from,bw,e),n.position.y+=Math.sin(e*Math.PI)*.15}else{let e=(t.t-.4)/.6;n.position.lerpVectors(bw,xw,e),n.position.y+=Math.sin(e*Math.PI)*.45,n.rotation.x=e*2,n.scale.setScalar(1.35-e*.75)}t.t===1&&(n.visible=!1)}this.phase===`wait`&&this.customer&&(this.timer-=e)<=0&&this.finish()}},Cw=[{versao:`0.9.0`,data:`24/12/2026`,titulo:`As portas se abrem`,itens:[`O prédio da vó Filó: mercadinho no 1º andar e padaria com cafeteria no 2º, abertos no mesmo dia`,`A história da herança e os bilhetes da vó para quem está começando`,`Cardápio do dia, aposta do dia e trilha de vinte níveis`,`Menu principal, tela cheia e um lugar para mandar sua opinião`,`No Windows, o jogo passa a se atualizar sozinho`]}];function ww(e,t){let n=e.split(`.`).map(Number),r=t.split(`.`).map(Number);for(let e=0;e<3;e++)if((n[e]||0)!==(r[e]||0))return(n[e]||0)-(r[e]||0);return 0}var Tw=e=>Cw.filter(t=>!e||ww(t.versao,e)>0),Ew=`Tem de Tudo`,eT=[`Tem de`,`Tudo`],tT=`Um prédio, um negócio por andar`,nT=e=>e>=200?`R$ ${e/100}`:e===100?`R$ 1`:`50¢`,rT={5e3:`#e8b36a`,2e3:`#f1d06b`,1e3:`#e79a8d`,500:`#b9a3d6`,200:`#9cc4e4`,100:`#e2c46c`,50:`#d5d9dc`},iT=class{s;thumbs;act;sheet=null;root=document.getElementById(`ui`);bub=document.getElementById(`bubbles`);bubbles=[];hud;sheetEl;tillEl;toasts;tab=`licencas`;mural=`missoes`;ticket=0;loaded=[];cafeKey=``;hudKey=``;ghostEl=document.createElement(`img`);ghostId=null;confirmReset=!1;constructor(e,t,n){this.s=e,this.thumbs=t,this.act=n,this.root.innerHTML=`<div class="hud"></div><section class="till" hidden></section><section class="sheet" hidden role="dialog" aria-label="Painel"></section><div class="toasts" role="status"></div>`,[this.hud,this.tillEl,this.sheetEl,this.toasts]=[...this.root.children],this.ghostEl.className=`ghost`,this.ghostEl.alt=``,this.ghostEl.hidden=!0,this.root.append(this.ghostEl),this.root.addEventListener(`click`,e=>{let t=e.target.closest(`[data-a]`);t&&!t.disabled&&this.click(t.dataset.a,t.dataset.v??``)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&(this.sheet&&this.sheet.t!==`day`?this.close():this.sheet||this.act.esc())}),document.addEventListener(`fullscreenchange`,()=>{this.sheet?.t===`config`&&this.render()})}click(e,t){let n=this.sheet;(n?.t!==`day`||e===`next`)&&(e===`open`?(t===`equipe`?this.tab=`equipe`:t===`melhorias`&&this.tab===`equipe`&&(this.tab=`licencas`),this.open({t:t===`equipe`?`melhorias`:t})):e===`go`?(this.close(),this.act.go(t)):e===`floor`?this.floorTo(t):e===`board`?this.act.board(t):e===`buyplace`?this.act.buyPlace():e===`dough`?this.act.dough(t):e===`ring`?this.act.ring():e===`ticket`?this.openTicket(+t):e===`put`?this.put(t):e===`carry`?this.carry():e===`bet`?this.act.bet(+t):e===`crumbs`?this.act.crumbs():e===`recipe`?this.act.recipe(t):e===`upgrade`?this.act.upgrade(t):e===`focus`?this.act.focus():e===`close`?this.close():e===`tab`?(this.tab=t,this.render(),this.sheetEl.querySelector(`.body`).scrollTop=0):e===`order`?this.act.order(t):e===`licence`?this.act.licence(t):e===`hire`?this.act.hire(t):e===`decor`?this.act.decor(t):e===`fixture`&&n?.t===`slot`?this.act.fixture(n.slot,t):e===`assign`&&n?.t===`section`?this.act.assign(n.f,n.i,t||null):e===`fill`&&n?.t===`section`?this.act.fillAll(n.f,n.i):e===`deliver`?this.act.deliver(t):e===`claim`?this.act.claim(+t):e===`arrange`?(this.close(),this.act.arrange()):e===`arranged`?this.act.arranged():e===`undo`?this.act.undo():e===`tidy`?this.act.tidy():e===`goal`?this.act.goal():e===`mural`?(this.mural=t,this.render(),this.sheetEl.querySelector(`.body`).scrollTop=0):e===`dismiss`?this.act.dismiss(t):e===`day`?this.act.toggleDay():e===`next`?(this.close(),this.act.nextDay()):e===`till`?this.act.goTill():e===`untill`?this.act.leaveTill():e===`mute`?(this.act.mute(),this.render()):e===`music`?(this.act.music(),this.render()):e===`reset`?this.confirmReset?this.act.reset():(this.confirmReset=!0,this.render()):e===`play`?this.act.play():e===`novo`?this.started?(X.tap(),this.open({t:`novo`})):this.act.play():e===`apagar`?this.act.reset():e===`menu`?this.act.menu():e===`skipnotes`?this.act.skipNotes():e===`novidades`?(X.tap(),this.open({t:`novidades`,lista:Cw,nova:!1})):e===`tipo`?(this.rascunho.tipo=t,this.render()):e===`enviar`?this.opina():e===`atualizar`?l?.aplicar():e===`historia`?(X.tap(),this.close(),this.story(()=>{})):e===`full`?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>this.toast(`Este aparelho não deixou abrir em tela cheia`,`bad`)):e===`sair`?window.close():this.tillClick(e,t))}tillClick=()=>{};rascunho={tipo:y[0],mensagem:``,contato:``};enviando=!1;async opina(){let e=this.rascunho;if(this.enviando)return;if(e.mensagem.trim().length<3){X.no(),this.toast(`Escreva sua mensagem primeiro`,`bad`),this.sheetEl.querySelector(`textarea`)?.focus();return}this.enviando=!0,this.render();let t=await C({...e,dados:this.dados()});this.enviando=!1,e.mensagem=``,X.level(),this.sheet?.t===`feedback`&&this.close(),this.toast(t?`Mensagem enviada. Obrigado por ajudar!`:`Sem internet agora. Guardei sua mensagem e mando depois`,`good`)}dados=()=>`v0.9.0, ${l?`Windows`:`web`}, dia ${this.s.day}, nível ${fb(this.s)}, tela ${innerWidth}x${innerHeight}`;news(e){let t=Tw(e);t.length&&this.open({t:`novidades`,lista:t,nova:!0})}aviso=null;updateReady(e){this.aviso=e,this.titleEl?this.showUpdate():this.toast(e.baixar?`Saiu a versão ${e.versao}. Baixe de novo na página do jogo`:`A versão ${e.versao} já está aqui. Ela entra quando você voltar ao menu`,`good`)}showUpdate(){if(!this.aviso||!this.titleEl||this.titleEl.querySelector(`.nova`))return;let e=document.createElement(this.aviso.baixar?`p`:`button`);e.className=`nova`,this.aviso.baixar||(e.dataset.a=`atualizar`),e.innerHTML=`${this.img(`i_estrela`)}<span><b>Versão ${this.aviso.versao}</b>${this.aviso.baixar?`Baixe de novo na página do jogo. Sua loja continua salva`:`Já baixou. Toque para atualizar agora`}</span>`,this.titleEl.querySelector(`.opts`).prepend(e)}story(e){let t=document.createElement(`section`),n=0;t.className=`story`,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-label`,`A história`);let r=()=>{let e=n===a.length-1;t.innerHTML=`<div class="page">${a[n].art}<p>${a[n].text}</p><div class="dots" aria-hidden="true">${a.map((e,t)=>`<i class="${t===n?`on`:``}"></i>`).join(``)}</div><div class="row2">${e?``:`<button class="btn" data-s="fim">Pular</button>`}<button class="btn go" data-s="mais">${e?`Pegar a chave`:`Continuar`}</button></div></div>`,t.querySelector(`[data-s=mais]`).focus({preventScroll:!0})};t.addEventListener(`click`,i=>{let o=i.target.closest(`[data-s]`)?.dataset.s;o&&(o===`fim`||++n>=a.length?(t.classList.add(`out`),setTimeout(()=>t.remove(),300),e()):(X.tap(),r()))}),r(),this.root.append(t)}noteEl=null;noteKey=``;coach(e,t=!1){let n=e?e.text+t:``;if(n!==this.noteKey&&(this.noteKey=n,this.noteEl?.remove(),this.noteEl=null,e)){let n=document.createElement(`div`);n.className=`bilhete`+(t?` in-till`:``),n.setAttribute(`role`,`status`),n.innerHTML=`${this.img(`v_filo`)}<div><b>Bilhete da vó Filó</b><span>${e.text}</span></div><button data-a="skipnotes">Pular dicas</button>`,this.root.append(n),this.noteEl=n}this.noteEl?.classList.toggle(`cafe`,!!this.hud.querySelector(`[data-a=ring]`));let r=e?.mark,i=r&&this.hud.querySelector([`day`,`till`,`ring`].includes(r)?`[data-a=${r}]`:`[data-v=${r}]`);this.hud.querySelectorAll(`.pulse`).forEach(e=>{e!==i&&e.classList.remove(`pulse`)}),i&&!i.classList.contains(`pulse`)&&i.classList.add(`pulse`)}started=!1;titleEl=null;title(e,t=!1){this.root.classList.toggle(`titled`,e),this.bub.hidden=e;let n=this.titleEl;if(this.titleEl=null,n&&(n.classList.add(`out`),setTimeout(()=>n.remove(),350)),!e)return;let r=this.s,i=navigator.userAgent.includes(`Electron`),a=document.createElement(`main`);this.started=t,a.className=`title`,a.innerHTML=`<div class="logo"><i></i><h1 aria-label="${Ew}">${eT.map(e=>`<span>${e}</span>`).join(``)}</h1><p>${tT}</p></div>
      <div class="opts"><button class="btn go big" data-a="play">${this.started?`Continuar<small>Dia ${r.day}, nível ${fb(r)}, ${p8(r.money)}</small>`:`Jogar`}</button>
      <div>${this.started?`<button class="btn" data-a="novo">Novo jogo</button>`:``}<button class="btn" data-a="open" data-v="config">Opções</button><button class="btn" data-a="open" data-v="feedback">Opinião</button><button class="btn" data-a="novidades">Novidades</button><button class="btn" data-a="open" data-v="creditos">Créditos</button>${i?`<button class="btn" data-a="sair">Sair</button>`:``}</div>
      ${d?``:`<p class="warn">Este navegador não deixa o jogo salvar aqui. Para guardar a loja, baixe a versão para Windows ou libere os cookies desta página.</p>`}</div><small class="ver">v0.9.0</small>`;let o=a.querySelectorAll(`.opts > div .btn`).length;a.style.setProperty(`--por`,o===4?`40%`:`30%`),this.root.append(a),this.titleEl=a,this.showUpdate()}open(e){this.sheet=e,this.confirmReset=!1,this.render();let t=this.sheetEl.querySelector(`.body`);t.scrollTop=0;let n=e.t===`trilha`&&t.querySelector(`.lvl.next`);n&&(t.scrollTop=n.offsetTop-t.offsetTop-90)}close(){this.sheet=null,this.render()}toast(e,t=``){let n=document.createElement(`div`);for(n.className=`toast `+t,n.textContent=e,this.toasts.append(n);this.toasts.children.length>3;)this.toasts.firstElementChild.remove();setTimeout(()=>n.remove(),2600)}levelUp(e){let t=i6(e),n=document.createElement(`button`);n.className=`levelup`,n.dataset.a=`open`,n.dataset.v=`trilha`,n.innerHTML=`${t[0]?this.pic(t[0]):this.img(`i_estrela`)}<div><b>Nível ${e}!</b><span>${t[0]?`${t[0].name}${t.length>1?` e mais ${t.length-1}`:``}. ${t.length>1?`Toque para ver`:t[0].text}`:`O bairro inteiro está orgulhoso`}</span></div>`,this.toasts.querySelector(`.levelup`)?.remove(),this.toasts.append(n),setTimeout(()=>n.remove(),5500)}pic=e=>e.icon?this.img(e.icon):`<i class="sw" style="background:${e.color}"></i>`;floors={};floorTo(e){e===this.s.place?this.close():e===`mercado`||e===`padaria`&&this.s.bakery.owned?(this.close(),this.act.go(e)):(X.tap(),this.open({t:`predio`,id:e}))}floorKey=()=>`${this.s.place}|${this.s.bakery.owned}|${this.floors.mercado}|${this.floors.padaria}`;floorNav(){let e=h2.findIndex(e=>e.id===this.s.place),t=h2[e],n=t=>{let n=h2[e+(t?-1:1)],r=n.id===`mercado`||n.id===`padaria`&&this.s.bakery.owned,i=r?this.floors[n.id]:n.id===`padaria`&&this.s.money>=C4.cost&&fb(this.s)>=C4.level?-1:0;return`<button class="go ${t?``:`down`} ${r?``:`shut`}" data-a="floor" data-v="${n.id}" aria-label="${t?`Subir`:`Descer`}: ${n.name}${i>0?`, ${i} esperando você`:``}"><svg viewBox="0 0 24 24"><path d="${t?`M12 20V5M5 12l7-7 7 7`:`M12 4v15M5 12l7 7 7-7`}"/></svg>${i?`<em>${i>0?i:`!`}</em>`:``}</button>`};return`<div class="floors">${n(!0)}<button class="now" data-a="open" data-v="andares" aria-label="Ver o prédio. Você está no andar ${t.floor}, ${t.name}"><b>${t.floor}</b><span>${t.id===`padaria`?`Padaria`:t.name}</span></button>${n(!1)}</div>`}bubble(e,t,n=``,r=1.85){this.bubbles.filter(t=>t.who===e).forEach(e=>{e.ttl=0});let i=document.createElement(`div`);i.className=`bubble `+n,i.textContent=t,n===`good`&&i.insertAdjacentHTML(`beforeend`,`<span class="stars">${`<img src="${this.thumbs.i_estrela}" alt="">`.repeat(5)}</span>`),this.bub.append(i),this.bubbles.push({el:i,who:e,ttl:2.8,h:r})}clearBubbles(){this.bubbles.forEach(e=>e.el.remove()),this.bubbles=[]}lift(e,t){let n=h2.find(t=>t.id===e),r=document.createElement(`div`);r.className=`fade lift`,r.innerHTML=`<b>${n.floor}<span>${n.name}</span></b>`,this.root.append(r),setTimeout(()=>{t(),r.classList.add(`out`),setTimeout(()=>r.remove(),320)},420)}updateBubbles(e,t){this.bubbles=this.bubbles.filter(n=>{if((n.ttl-=e)<=0)return n.el.remove(),!1;let r=t(n.who.pos.clone().setY(n.h));return n.el.style.transform=`translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px) translate(-50%, -100%)`,!0})}ghost(e,t=0,n=0){e!==this.ghostId&&(this.ghostId=e,this.ghostEl.hidden=!e,e&&(this.ghostEl.src=this.thumbs[e])),e&&(this.ghostEl.style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px) translate(-50%, -68%)`)}arrangeHud(e,t){let n=`arrumar|${e}|${t}`;n!==this.hudKey&&(this.hudKey=n,this.hud.innerHTML=`<div class="arr-tip">${e}</div>
      <div class="arr-bar"><button class="btn" data-a="undo" ${t?``:`disabled`}>Desfazer</button><button class="btn" data-a="tidy">Juntar iguais</button><button class="btn go" data-a="arranged">Pronto</button></div>`)}betCard=(e,t=!1)=>`<button class="goal bet ${e.state} ${t?`mini`:``}" data-a="open" data-v="festa"><img src="${this.thumbs.i_aposta}" alt=""><span><small>${{valendo:`Aposta do dia`,ganha:`Aposta ganha!`,perdida:`Não deu hoje`}[e.state]}${e.where?` · ${e.where}`:``}</small><b>${e.title}</b><i><u style="width:${Math.round(e.pct*100)}%"></u></i><small>${e.text}</small></span></button>`;openTicket(e){this.ticket!==e&&(this.ticket=e,this.loaded=[]),this.open({t:`cafe`})}current=()=>{let e=this.act.tickets();return e.find(e=>e.id===this.ticket)??e[0]};cafeState=()=>this.act.tickets().map(e=>`${e.id}:${e.order.map(e=>Math.min(3,this.act.stock(e)))}`).join(`|`);put(e){let t=this.current();if(!t)return this.render();m6(t.order,this.loaded).includes(e)?(this.loaded.push(e),X.pop(this.loaded.length+2),m6(t.order,this.loaded).length?this.render():this.carry()):(X.no(),this.toast(`${m2(e).name} não está neste pedido`))}carry(){let e=this.current();e&&this.act.serveOrder(e.id,this.loaded)?(this.loaded=[],this.close()):this.render()}shop(e){this.tab=e,this.open({t:`melhorias`})}updateHud(e,t,n,r,i,a,o){this.noteEl&&(r=``);let s=this.s,c=fb(s),l=Math.round((s.xp-db(c))/(db(c+1)-db(c))*100),u=c8(s).length+s.missions.filter(c4).length,d=n4(s),f=v4(s.day),p=[s.money,s.xp,s.day,e,t,e?u4(n):``,r,i,a.toFixed(1),s.boxes.length,s.orders.length,u,d?.text,d?.have,d?.ready,d?.tight,o?.text,o?.state,s.bet?.id,this.floorKey()].join(`|`);if(p===this.hudKey)return;this.hudKey=p;let m=e=>`<img src="${this.thumbs[e]}" alt="">`,h=(e,t,n,r,i,a=0)=>`<button class="big-btn ${e}" data-a="${t}" data-v="${n}">${m(r)}<b>${i}</b>${a?`<em>${a}</em>`:``}</button>`;this.hud.innerHTML=`
      <div class="top">
        <button class="round" data-a="open" data-v="config" aria-label="Opções"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
        <button class="card level" data-a="open" data-v="trilha" aria-label="Nível ${c}. Ver a trilha de níveis"><span class="lv" aria-label="Nível ${c}">${m(`i_estrela`)}<b>${c}</b></span><i><u style="width:${l}%"></u></i><span class="rate">${m(`i_estrela`)}${a.toFixed(1).replace(`.`,`,`)}</span></button>
        <div class="center"><div class="card day"><b>Dia ${s.day}</b><span>${e?u4(n):`fechada`}</span></div>
        ${i?``:`<button class="btn ${e?`main`:`go`}" data-a="day">${e?`Fechar`:`Abrir a loja`}</button>`}</div>
        <div class="card money">${m(`i_moeda`)}${p8(s.money)}</div>
      </div>
      ${i?``:`<div class="side">
        <button class="round" data-a="open" data-v="mural" aria-label="Mural: missões e pedidos${u?`, ${u} prontos`:``}">${m(`i_pedidos`)}${u?`<em>${u}</em>`:``}</button>
        <button class="round ${f?`today`:``}" data-a="open" data-v="festa" aria-label="Hoje no bairro: previsão e aposta">${m(`i_previsao`)}${!e&&!s.bet?`<em>!</em>`:``}</button>
        <button class="round" data-a="arrange" aria-label="Arrumar a loja">${m(`i_arrumar`)}</button>
        </div>${this.floorNav()}`}
      ${i?o?this.betCard(o,!0):``:o?this.betCard(o):d?`<button class="goal ${d.ready?`ready`:``}" data-a="goal">${m(d.icon)}<span><small>${d.ready?`Já dá para fazer!`:d.tight?`Quase! Guarde p/ estoque`:`Próxima meta`}</small><b>${d.text}</b><i><u style="width:${Math.round(d.have/d.need*100)}%"></u></i><small>${d.unit===`money`?`${p8(d.have)} de ${p8(d.need)}`:`${d.have} de ${d.need} pontos`}</small></span></button>`:``}
      ${r?`<button class="hint${i?` in-till`:``}" data-a="focus">${r}</button>`:``}
      ${i?``:`<nav><div class="tray">${h(`red`,`till`,``,`i_caixa`,`Caixa`,t)}${h(`yellow`,`open`,`atacado`,`i_atacado`,`Atacado`)}</div>
      <div class="tray">${h(`blue`,`open`,`equipe`,`i_equipe`,`Equipe`)}${h(`green`,`open`,`melhorias`,`i_melhorias`,`Melhorias`)}</div></nav>`}`}bakeryOpen=!1;placeHud(e){this.noteEl&&(e.hint=``);let t=this.s,n=fb(t),r=Math.round((t.xp-db(n))/(db(n+1)-db(n))*100);this.bakeryOpen=e.open,this.sheet?.t===`cafe`&&this.cafeKey!==this.cafeState()&&this.render();let i=c8(t).length+t.missions.filter(c4).length,a=t4(t),o=v4(t.day),s=[t.money,t.xp,t.day,e.open,(e.open,u4(e.hour)),e.hint,e.ready,e.cafes,i,a?.text,a?.have,a?.ready,e.bet?.text,e.bet?.state,t.bet?.id,this.floorKey()].join(`|`);if(s===this.hudKey)return;this.hudKey=s;let c=e=>`<img src="${this.thumbs[e]}" alt="">`;this.hud.innerHTML=`
      <div class="top">
        <button class="round" data-a="open" data-v="config" aria-label="Opções"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
        <button class="card level" data-a="open" data-v="trilha" aria-label="Nível ${n}. Ver a trilha de níveis"><span class="lv" aria-label="Nível ${n}">${c(`i_estrela`)}<b>${n}</b></span><i><u style="width:${r}%"></u></i></button>
        <div class="center"><div class="card day"><b>Dia ${t.day}</b><span>${u4(e.hour)}</span></div>
        <button class="btn ${e.open?`main`:`go`}" data-a="day">${e.open?`Fechar`:`Abrir a loja`}</button></div>
        <div class="card money">${c(`i_moeda`)}${p8(t.money)}</div>
      </div>
      <div class="side">
        <button class="round" data-a="open" data-v="mural" aria-label="Mural: missões e pedidos${i?`, ${i} prontos`:``}">${c(`i_pedidos`)}${i?`<em>${i}</em>`:``}</button>
        <button class="round ${o?`today`:``}" data-a="open" data-v="festa" aria-label="Hoje no bairro: previsão e aposta">${c(`i_previsao`)}${!e.open&&!t.bet?`<em>!</em>`:``}</button>
        </div>${this.floorNav()}
      ${e.bet?this.betCard(e.bet):a?`<button class="goal ${a.ready?`ready`:``}" data-a="goal">${c(a.icon)}<span><small>${a.ready?`Já dá para fazer!`:a.tight?`Quase! Guarde um pouco`:`Próxima meta`}</small><b>${a.text}</b><i><u style="width:${Math.round(a.have/a.need*100)}%"></u></i><small>${a.unit===`money`?`${p8(a.have)} de ${p8(a.need)}`:`${a.have} de ${a.need} pontos`}</small></span></button>`:``}
      ${e.hint?`<button class="hint cafe" data-a="focus">${e.hint}</button>`:``}
      <nav><div class="tray"><button class="big-btn red" data-a="open" data-v="massa">${c(`i_massa`)}<b>Massa</b></button><button class="big-btn blue" data-a="open" data-v="cafe" aria-label="Comandas das mesas${e.cafes?`, ${e.cafes} esperando`:``}">${c(`d_capu`)}<b>Mesas</b>${e.cafes?`<em>${e.cafes}</em>`:``}</button><button class="big-btn yellow ${e.ready&&e.open?T4(e.hour)?`call peak`:`call`:``}" data-a="ring" aria-label="Tocar o sino${e.ready?`, ${e.ready} quentinhos`:``}">${c(`i_sino`)}<b>Sino</b>${e.ready&&e.open?`<em>${e.ready}</em>`:``}</button></div>
      <div class="tray"><button class="big-btn green" data-a="open" data-v="padaria">${c(`i_melhorias`)}<b>Melhorias</b></button></div></nav>`}festaChips=e=>`<div class="chips">${[...e].sort((e,t)=>+this.s.licences.includes(t)-this.s.licences.includes(e)).map(e=>`<span class="${this.s.licences.includes(e)?``:`off`}">${this.img(e)}${d2(e).name}${this.s.licences.includes(e)?``:` (falta liberar)`}</span>`).join(``)}</div>`;img=e=>`<img src="${this.thumbs[e]}" alt="" width="56" height="56">`;price=(e,t,n,r=``)=>`<button class="buy" data-a="${t}" data-v="${n}" ${this.s.money<e?`disabled`:``}>${r}${p8(e)}</button>`;render(){let e=this.sheet,t=this.s,n=this.sheetEl;if(n.hidden=!e,!e)return;let r=n.querySelector(`.body`)?.scrollTop??0,i=``,a=``,o=``;if(e.t===`atacado`){i=`Atacado`;let e=u2.filter(e=>t.licences.includes(e.id)),n=e=>t.fixtures.reduce((t,n)=>t+n.sections.reduce((t,n)=>t+(n.product===e?n.qty:0),0),0);a=`<p class="note">Cada caixa traz 10 unidades e chega na hora, no estrado da loja.</p>`+e.map(e=>{let r=t.boxes.filter(t=>t===e.id).length*10;return`<div class="row">${this.img(e.id)}<div><b>${e.name}</b><span>${n(e.id)} à mostra, ${(t.stock[e.id]??0)+r} no estoque</span><span>vende a ${p8(e.price)} cada</span></div>${this.price(e.cost*10,`order`,e.id)}</div>`}).join(``)}else if(e.t===`mural`){i=`Mural`;let e=t.missions.filter(c4).length,n=c8(t).length;a=`<div class="tabs"><button data-a="mural" data-v="missoes" aria-pressed="${this.mural===`missoes`}">Missões${e?` (${e})`:``}</button><button data-a="mural" data-v="pedidos" aria-pressed="${this.mural===`pedidos`}">Pedidos${n?` (${n})`:``}</button></div>`,this.mural===`missoes`?a+=(t.missions.map((e,t)=>`<div class="row mission">${this.img(a4(e))}<div><b>${i4(e)}</b><i class="bar"><u style="width:${e.done/e.goal*100}%"></u></i><span>${e.done} de ${e.goal}</span></div><button class="buy" data-a="claim" data-v="${t}" ${c4(e)?``:`disabled`}>${p8(e.reward)}</button></div>`).join(``)||`<p class="note">Tudo feito por hoje!</p>`)+`<p class="note">Sem prazo. Cada missão concluída dá lugar a outra no dia seguinte.</p>`:a+=`<p class="note">Sem pressa: o pedido espera até você ter tudo. Sai do estoque e, se faltar, das prateleiras.</p>`+(t.orders.map(e=>{let n=h4(e),r=f4[n.who],i=(t.hearts[n.who]??0)%3;return`<article class="order"><div class="row">${this.img(`v_`+n.who)}<div><b>${r.name}</b><span>${n.text}</span><span class="hearts" aria-label="${i} de 3 para um presente">${[0,1,2].map(e=>`<i class="${e<i?`on`:``}">♥</i>`).join(``)}</span></div></div>
          <div class="chips">${Object.entries(n.items).map(([e,n])=>{let r=Math.min(n,o8(t,e));return`<span class="${r>=n?`ok`:``}">${this.img(e)}${d2(e).name} ${r}/${n}</span>`}).join(``)}</div>
          <div class="foot"><button class="link" data-a="dismiss" data-v="${e}">Dispensar</button><button class="buy" data-a="deliver" data-v="${e}" ${s8(t,n)?``:`disabled`}>Entregar por ${p8(l8(n))}</button></div></article>`}).join(``)||`<p class="note">O mural está vazio. Amanhã chegam pedidos novos.</p>`)+`<p class="note">A cada 3 corações, o vizinho manda uma caixa de presente.</p>`}else if(e.t===`festa`){let e=x4(t.day),{festa:n,days:r}=y4(t.day),o=this.act.busy();if(i=`Hoje no bairro`,a=`<div class="fore"><img src="${this.thumbs[r?`i_previsao`:`i_festa`]}" alt=""><div><b>${e.name}</b><p>${e.clue}</p><small>Movimento ${e.move<0?`fraco`:e.move>1?`forte`:`normal`}</small></div></div>`,r||(a+=this.festaChips(n.wants)+`<p class="note">No mercadinho, cada item desses rende ${p8(50)} a mais.</p>`),t.bakery.owned){let e=s6(t),n=n6(fb(t)),r=n=>`<div class="foods menu">${p2.filter(e=>e.kind===n&&t.bakery.menu.includes(e.id)).map(r=>`<button data-a="board" data-v="${r.id}" aria-pressed="${e.includes(r.id)}" ${o?`disabled`:``}>${this.img(r.id)}<span>${r.name}</span>${n===`forno`?`<small>${e3(t,r.id)} no balcão</small>`:``}</button>`).join(``)}</div>`,i=t=>`<span class="count">${e.filter(e=>m2(e).kind===t).length} de ${n[t]}</span>`;a+=o?`<h3>Cardápio do dia</h3><div class="chips">${e.map(e=>`<span>${this.img(e)}${m2(e).name}</span>`).join(``)}</div>`:`<h3>Cardápio do dia</h3><p class="note">É o que as mesas vão pedir. Acertar o gosto do dia traz mais gente e gorjeta.</p><p class="kind">${i(`copo`)}Bebida</p>${r(`copo`)}<p class="kind">${i(`forno`)}Quitutes</p>${r(`forno`)}`}a+=`<h3>Aposta do dia</h3><p class="note">${o?t.bet?`Valendo até o fim do dia.`:`A porta já abriu. Amanhã tem outra.`:`Escolha uma, se quiser. Se não der certo, você não perde nada.`}</p>`+ib(t).map((e,n)=>{let r=t.bet?.id===e.id&&t.bet.place===e.place,i=ob(t,e);return`<div class="row betrow ${r?`on`:``} ${o&&!r?`off`:``}"><div><small class="lv${n}">${w6[n]}${t.bakery.owned?` · ${e.place===`padaria`?`padaria`:`mercadinho`}`:``}</small><b>${nb(r?t.bet:e)}</b><span>Prêmio de ${p8(e.reward)}</span></div>${r?o?`<span class="lock ok">Valendo</span>`:`<button class="buy ok" data-a="bet" data-v="${n}" aria-pressed="true">Escolhida</button>`:o?``:i?`<button class="buy" data-a="bet" data-v="${n}">Apostar</button>`:`<span class="lock">Já gastou mais</span>`}</div>`}).join(``),r&&(a+=`<h3>${r===1?`Amanhã`:`Em ${r} dias`}: ${n.name}</h3><p class="note">${n.text}</p>${this.festaChips(n.wants)}`)}else if(e.t===`melhorias`){i=`Melhorias`;let e={licencas:`Produtos`,moveis:`Móveis`,equipe:`Equipe`,decor:`Decoração`},n=fb(t);if(a=`<div class="tabs">${Object.entries(e).map(([e,t])=>`<button data-a="tab" data-v="${e}" aria-pressed="${e===this.tab}">${t}</button>`).join(``)}</div>`,this.tab===`licencas`){let e=u2.filter(e=>!t.licences.includes(e.id));a+=e.length?e.map(e=>`<div class="row ${n<e.level?`off`:``}">${this.img(e.id)}<div><b>${e.name}</b><span>vai na ${g2[e.kind].name.toLowerCase()}, vende a ${p8(e.price)}</span></div>${n<e.level?`<span class="lock">Nível ${e.level}</span>`:this.price(e.licence,`licence`,e.id)}</div>`).join(``):`<p class="note">Você já vende de tudo por aqui.</p>`}else this.tab===`moveis`?a+=`<button class="btn go wide" data-a="arrange">Arrumar a loja</button><p class="note">${t.fixtures.length<b2.length?`Toque em um <b>+</b> azul no chão da loja para montar o móvel ali.`:`A loja está completa.`}</p>`+Object.keys(g2).map(e=>`<div class="row"><div><b>${g2[e].name}</b><span>${g2[e].desc}</span><span>${e===`banca`?`fica na frente, no meio da loja`:`fica na parede do fundo`}</span></div><span class="lock">${p8(yb(t,e))}</span></div>`).join(``):this.tab===`equipe`?a+=Object.keys(x2).map(e=>{let r=x2[e];return`<div class="row ${n<r.level?`off`:``}"><div><b>${r.name}</b><span>${r.desc}</span></div>${t.staff.includes(e)?`<span class="lock ok">Na equipe</span>`:n<r.level?`<span class="lock">Nível ${r.level}</span>`:this.price(r.cost,`hire`,e)}</div>`}).join(``):a+=S2.map(e=>{let r=t.owned.includes(e.id),i=e.group===`flags`||e.group===`lights`,a=e.group===`flags`||e.group===`lights`?t[e.group]:t[e.group]===e.id;return`<div class="row ${n<(e.level??1)?`off`:``}"><i class="sw" style="background:${e.color}"></i><div><b>${e.name}</b></div>${r?`<button class="buy alt" data-a="decor" data-v="${e.id}" ${a&&!i?`disabled`:``}>${a?i?`Tirar`:`Em uso`:`Usar`}</button>`:n<(e.level??1)?`<span class="lock">Nível ${e.level}</span>`:this.price(e.cost,`decor`,e.id)}</div>`}).join(``)}else if(e.t===`section`){let n=t.fixtures[e.f],r=n.sections[e.i];if(i=r.product?d2(r.product).name:`O que vai aqui?`,r.product){let e=t.stock[r.product]??0;a=`<div class="row">${this.img(r.product)}<div><b>${r.qty} de 10 no lugar</b><span>${e} no estoque</span></div><button class="buy alt" data-a="fill" ${!e||r.qty>=10?`disabled`:``}>Repor</button></div><p class="note">Trocar por:</p>`}a+=`<div class="grid">${u2.filter(e=>e.kind===n.kind&&t.licences.includes(e.id)&&e.id!==r.product).map(e=>`<button data-a="assign" data-v="${e.id}">${this.img(e.id)}<b>${e.name}</b><span>${t.stock[e.id]??0} no estoque</span></button>`).join(``)||`<p class="note">Nenhum produto liberado para ${g2[n.kind].name.toLowerCase()}. Veja em Melhorias.</p>`}</div>`,r.product&&(a+=`<button class="link" data-a="assign" data-v="">Esvaziar este espaço</button>`)}else if(e.t===`slot`)i=`Montar móvel`,a=Object.keys(g2).filter(t=>b2[e.slot].wall!==(t===`banca`)).map(e=>`<div class="row"><div><b>${g2[e].name}</b><span>${g2[e].desc}</span></div>${this.price(yb(t,e),`fixture`,e)}</div>`).join(``);else if(e.t===`massa`){i=`Que massa vamos fazer?`;let e=t.bakery,n=!e.dough.includes(null),r=e=>[...new Set(e)].map(t=>`${e.filter(e=>e===t).length}x ${m2(t).name.toLowerCase()}`).join(` e `);a=(this.bakeryOpen?``:`<p class="note"><b>Fregueses de hoje:</b> ${x3(t).map(e=>`${f4[e.who].name} (${r(e.wants)})`).join(`; `)}.</p>`)+(n?`<p class="note">A estante está cheia. Leve uma massa crescida ao forno.</p>`:``)+p2.filter(t=>t.kind===`forno`&&e.menu.includes(t.id)).map(n=>{let r=this.act.doughBlock(n.id),i=[e.dough.some(e=>e?.id===n.id&&!e.baked)&&`crescendo`,e.dough.some(e=>e?.id===n.id&&e.baked)&&`guardado na estante`,e.ovens.some(e=>e?.id===n.id)&&`no forno`].filter(Boolean).join(` e `);return`<div class="row">${this.img(n.id)}<div><b>${n.name}</b><span>${e3(t,n.id)} de 12 no balcão${i?`, mais ${i}`:``}</span><span>${n.old?`usa ${n.old} pães de ontem`:`rende 6`}, vende a ${p8(n.price)}</span></div>${r===`ontem`?`<span class="lock">Falta pão</span>`:`<button class="buy" data-a="dough" data-v="${n.id}" ${r?`disabled`:``}>Fazer ${p8(n.cost)}</button>`}</div>`}).join(``)+(e.old?`<div class="row"><div><b>${e.old} ${e.old>1?`pães`:`pão`} de ontem</b><span>Pode ralar e vender como farinha de rosca</span></div><button class="buy alt" data-a="crumbs">+ ${p8(e.old*60)}</button></div>`:``)}else if(e.t===`cafe`){let e=this.act.tickets(),n=this.current();if(this.cafeKey=this.cafeState(),i=n?`Pedido da mesa ${n.table}`:`Pedidos das mesas`,!n)a=`<p class="note center">Nenhuma mesa esperando agora.</p>`;else{this.ticket!==n.id&&(this.ticket=n.id,this.loaded=[]),e.length>1&&(a=`<div class="tabs">${e.map(e=>`<button data-a="ticket" data-v="${e.id}" aria-pressed="${e===n}">Mesa ${e.table}</button>`).join(``)}</div>`);let r=[...this.loaded],i=m6(n.order,this.loaded),s=e=>m2(e).kind===`copo`,c=i.filter(e=>!s(e)&&this.act.stock(e)<=0);a+=`<div class="order">${n.order.map(e=>{let t=r.indexOf(e),n=t>=0;return n&&r.splice(t,1),`<div class="${n?`ok`:``}">${this.img(e)}<b>${m2(e).name}</b></div>`}).join(``)}</div><p class="pick">Toque para pôr na bandeja</p><div class="foods">${p6(t,n.order,n.id).map(e=>`<button data-a="put" data-v="${e}" ${!s(e)&&this.act.stock(e)<=0?`disabled`:``}>${this.img(e)}<span>${m2(e).name}</span></button>`).join(``)}</div>`,c.length&&(a+=`<p class="note">${[...new Set(c)].map(e=>m2(e).name).join(` e `)} acabou no balcão. A mesa espera sem pressa a próxima fornada.</p>`),this.loaded.length&&i.length===c.length&&(o=`<button class="btn go wide" data-a="carry">${i.length?`Levar assim mesmo`:`Levar para a mesa`}</button>`)}}else if(e.t===`padaria`){i=`Melhorias`;let e=fb(t),n=(t,n,r,i)=>e<t?`<span class="lock">Nível ${t}</span>`:this.price(n,r,i);a=p2.filter(e=>!t.bakery.menu.includes(e.id)).map(t=>`<div class="row ${e<t.level?`off`:``}">${this.img(t.id)}<div><b>${t.name}</b><span>${t.kind===`forno`?t.old?`aproveita ${t.old} pães de ontem`:`sai do forno`:`servido no copo`}, vende a ${p8(t.price)}</span></div>${n(t.level,t.licence,`recipe`,t.id)}</div>`).join(``)+[`forno`,`mesa`,`bia`].map(r=>{let i=w3(t,r);return`<div class="row ${!i.done&&e<i.level?`off`:``}">${this.img(r===`forno`?`i_forno`:r===`bia`?`i_equipe`:`i_melhorias`)}<div><b>${i.name}</b><span>${i.desc}</span></div>${i.done?`<span class="lock ok">Pronto</span>`:n(i.level,i.cost,`upgrade`,r)}</div>`}).join(``)}else if(e.t===`predio`){let n=h2.find(t=>t.id===e.id),r=fb(t);i=n.name,a=n.id===`padaria`?`<p class="note">${n.text}</p><div class="chips">${[`b_pao`,`b_queijo`,`d_cafe`,`d_espresso`].map(e=>`<span>${this.img(e)}${m2(e).name}</span>`).join(``)}</div>
        <p class="note">Os andares abrem juntos, com o mesmo dinheiro e o mesmo nível. Suba e desça quando quiser: ninguém vai embora porque você estava no outro andar.</p>
        ${r<C4.level?`<p class="note"><b>Disponível no nível ${C4.level}.</b> Você está no nível ${r}.</p>`:`<div class="row"><div><b>Ficar com o ponto</b></div>${this.price(C4.cost,`buyplace`,`padaria`)}</div>`}`:`<p class="note">${n.text}</p><p class="note"><b>Em obras.</b> Este andar ainda vai abrir no prédio.</p>`}else if(e.t===`andares`)i=`O prédio`,a=`<div class="plan"><div class="roof"></div>${h2.map(e=>{let n=e.id===`mercado`||e.id===`padaria`&&t.bakery.owned,r=e.id===t.place,i=this.floors[e.id]??0;return`<div class="${r?`here`:``} ${n||e.id===`padaria`?``:`soon`} ${e.id===`bar`?`ground`:``}"><span class="n">${e.floor}</span><p><b>${e.name}</b><span>${r?`Você está aqui`:n?i?`${i} ${i>1?`coisas esperam`:`coisa espera`} por você`:`Tudo em ordem`:e.id===`padaria`?fb(t)<C4.level?`Disponível no nível ${C4.level}`:`À venda`:`Em obras`}</span></p>${r?``:`<button class="buy ${n?``:`alt`}" data-a="floor" data-v="${e.id}">${n?`Ir`:`Ver`}</button>`}</div>`}).join(``)}</div>`;else if(e.t===`trilha`){let e=fb(t);i=`Trilha de níveis`,a=`<p class="note">${e<20?`Faltam ${db(e+1)-t.xp} pontos para o nível ${e+1}. `:`Você chegou ao fim da trilha. Por enquanto! `}Atender, entregar pedidos e cumprir missões dão pontos.</p>`+Array.from({length:19},(e,t)=>t+2).map(t=>`<div class="lvl ${t===e+1?`next`:t>e?`later`:``}"><b>${t}</b><div>${i6(t).map(e=>`<div class="new">${this.pic(e)}<div><b>${e.name}</b><span>${e.text}</span></div></div>`).join(``)}</div></div>`).join(``)}else if(e.t===`config`)i=`Opções`,a=`<div class="row"><div><b>Música</b></div><button class="buy alt" data-a="music">${t.music?`Desligar`:`Ligar`}</button></div>
        <div class="row"><div><b>Efeitos sonoros</b></div><button class="buy alt" data-a="mute">${t.muted?`Ligar`:`Desligar`}</button></div>
        ${document.fullscreenEnabled?`<div class="row"><div><b>Tela cheia</b></div><button class="buy alt" data-a="full">${document.fullscreenElement?`Desligar`:`Ligar`}</button></div>`:``}
        <div class="row"><div><b>Dê sua opinião</b><span>Ideia, problema ou elogio</span></div><button class="buy alt" data-a="open" data-v="feedback">Escrever</button></div>
        <div class="row"><div><b>A história do prédio</b></div><button class="buy alt" data-a="historia">Rever</button></div>
        ${this.titleEl?``:`<div class="row"><div><b>Menu principal</b><span>A loja fica parada esperando você</span></div><button class="buy alt" data-a="menu">Voltar</button></div>`}
        ${this.titleEl?``:`<div class="row"><div><b>Começar de novo</b><span>${this.confirmReset?`Isso apaga a loja atual. Tem certeza?`:`O jogo salva sozinho`}</span></div><button class="buy ${this.confirmReset?`danger`:`alt`}" data-a="reset">${this.confirmReset?`Apagar tudo`:`Recomeçar`}</button></div>`}`;else if(e.t===`novo`)i=`Novo jogo`,a=`<p>Você já tem uma loja no dia ${t.day}, nível ${fb(t)}. Começar outra apaga essa, e não dá para voltar atrás.</p>`,o=`<button class="btn main wide" data-a="apagar">Apagar e começar outra</button><button class="btn wide" data-a="close">Ficar com a minha loja</button>`;else if(e.t===`feedback`){let e=this.rascunho;i=`Dê sua opinião`,a=`<div class="tipos" role="group" aria-label="Tipo de mensagem">${y.map(t=>`<button data-a="tipo" data-v="${t}" aria-pressed="${e.tipo===t}">${t}</button>`).join(``)}</div>
        <label class="campo">Sua mensagem<textarea data-campo="mensagem" maxlength="2000" rows="6" placeholder="${{Ideia:`O que deixaria o prédio mais gostoso?`,Problema:`O que aconteceu, e o que você estava fazendo?`,Elogio:`Do que você mais gostou?`}[e.tipo]}"></textarea></label>
        <label class="campo">Contato, se quiser resposta<input data-campo="contato" maxlength="120" autocomplete="off" placeholder="Opcional"></label>
        <p class="note">Junto vai só isto: ${this.dados()}.</p>`,o=`<button class="btn main wide" data-a="enviar" ${this.enviando?`disabled`:``}>${this.enviando?`Enviando…`:`Enviar`}</button>`}else if(e.t===`novidades`)i=e.nova?`O que há de novo`:`Novidades`,a=(e.nova?`<p class="note">O jogo foi atualizado. Sua loja continua igualzinha.</p>`:``)+e.lista.map(e=>`<section class="versao"><h3>${e.titulo}<small>v${e.versao}, ${e.data}</small></h3><ul>${e.itens.map(e=>`<li>${e}</li>`).join(``)}</ul></section>`).join(``),e.nova&&(o=`<button class="btn main wide" data-a="close">Vamos lá</button>`);else if(e.t===`creditos`)i=`Créditos`,a=`<p><b>${Ew}</b><br>Os personagens, a loja, a música e os sons são todos desenhados por código, sem imagens nem gravações prontas.</p><p class="note">Feito com Three.js (licença MIT) e a fonte Baloo 2, da Ek Type (licença OFL). As marcas nas prateleiras são inventadas.</p>`;else{let n=e.stats,r=n.rated?n.stars/n.rated:0;i=`Fim do dia ${t.day}`;let s=t.today,c=(e,t,n=!1)=>t?`<dt>${e}</dt><dd>${n?`− `:``}${p8(t)}</dd>`:``,l=n.sales+n.tips+n.bonus+s.extra-s.stock;if(a=`<div class="cupom"><b class="shop">${(n.floors?.length??1)>1?`MERCADINHO E PADARIA`:n.bakery?`PADARIA E CAFÉ`:`MERCADINHO`}</b><dl>${c(`Vendas do mercadinho`,n.market??0)}${n.bakery?c(`Padaria, no balcão`,n.sales-(n.market??0)-(n.salon??0))+c(`Padaria, nas mesas`,n.salon??0):``}${c(`Gorjetas`,n.tips)}${c(`Bônus da festa`,n.bonus)}${c(n.bet?.won?`Aposta, pedidos e missões`:`Pedidos e missões`,s.extra)}${c(`Compras no atacado`,s.stock-(s.baked??0),!0)}${c(`Ingredientes da padaria`,s.baked??0,!0)}</dl>
        <div class="total"><span>${l<0?`Saldo do dia`:`Lucro do dia`}</span><b>${l<0?`− `:``}${p8(Math.abs(l))}</b></div>
        ${l<0?`<p class="note">Hoje você comprou mais do que vendeu, e tudo bem: a mercadoria continua na loja para os próximos dias.</p>`:``}${s.invest?`<p class="note">Fora da conta: ${p8(s.invest)} investidos em melhorias.</p>`:``}</div>
        <dl><dt>Clientes atendidos</dt><dd>${n.served}${n.record?` <em class="rec">Recorde!</em>`:``}</dd><dt>Avaliação</dt><dd>${n.rated?r.toFixed(1).replace(`.`,`,`)+` de 5`:`sem visitas`}</dd>${n.bakery?`<dt>Vendidos quentinhos</dt><dd>${n.hot??0}</dd><dt>Bandejas completas</dt><dd>${n.trays} de ${n.tables??0}</dd>`:``}</dl>
        ${n.missing.length?`<p class="note">Procuraram e não acharam:</p><div class="chips">${n.missing.map(e=>`<span>${this.img(e)}${(d2(e)??m2(e)).name}</span>`).join(``)}</div>`:``}
        ${n.left?`<p class="note">${n.left>1?`Sobraram ${n.left} pães`:`Sobrou 1 pão`}. Amanhã dá para fazer torrada ou farinha de rosca.</p>`:``}
        ${e.help?`<p class="note">O caixa ficou no osso, então o pessoal do atacado fiou R$ 40,00 para você se reerguer.</p>`:``}`,n.bet&&(a=`<div class="result ${n.bet.won?`won`:``}"><img src="${this.thumbs.i_aposta}" alt=""><div><b>${n.bet.won?`Aposta ganha: + ${p8(n.bet.reward)}`:`A aposta não deu desta vez`}</b><span>${n.bet.text}</span></div></div>`+a),n.wanted?.length&&(a+=`<p class="note"><b>${x4(t.day).name}:</b> o bairro procurava mais</p><div class="chips">${n.wanted.map(e=>`<span class="${n.missing.includes(e)?``:`ok`}">${this.img(e)}${cb(e)}</span>`).join(``)}</div>`),n.board?.length){let e=n.board.filter(e=>x4(t.day).bakery.includes(e)).length;a+=`<p class="note"><b>Cardápio do dia:</b> ${e?`${e} de ${n.board.length} no gosto do bairro${e?`, e ${Math.min(3,e)} ${e>1?`pessoas vieram`:`pessoa veio`} por causa ${e>1?`deles`:`dele`}`:``}`:`hoje o bairro queria outra coisa. Amanhã tem outra pista`}</p><div class="chips">${n.board.map(e=>`<span class="${x4(t.day).bakery.includes(e)?`ok`:``}">${this.img(e)}${m2(e).name}</span>`).join(``)}</div>`}n.ups?.length&&(a=n.ups.map(e=>`<div class="result won">${this.img(`i_estrela`)}<div><b>Você chegou ao nível ${e}!</b><span>${i6(e).map(e=>e.name).join(`, `)}</span></div></div>`).join(``)+a);let u=y4(t.day+1);if(u.days){let e=x4(t.day+1);a+=`<p class="note"><b>Amanhã: ${e.name.toLowerCase()}.</b> ${e.clue}</p>`}u.days||(a+=`<p class="note"><b>Amanhã: ${u.festa.name}!</b> Capriche no estoque de:</p>${this.festaChips(u.festa.wants)}`),o=`<button class="btn main wide" data-a="next">Começar o dia ${t.day+1}</button>`}n.innerHTML=`<header><h2>${i}</h2>${e.t===`day`?``:`<button class="round" data-a="close" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`}</header><div class="body">${a}</div>${o?`<footer>${o}</footer>`:``}`,n.querySelector(`.body`).scrollTop=r,n.querySelectorAll(`[data-campo]`).forEach(e=>{let t=e.dataset.campo;e.value=this.rascunho[t],e.oninput=()=>{this.rascunho[t]=e.value}})}renderTill(e,t){let n=this.tillEl,r;if(n.hidden=!e,e){if(!t.customer)r=`<p class="note center">Ninguém no caixa agora.<br>Quem chegar aparece aqui sozinho.</p>`;else{let e=new Map;t.scanned.forEach(t=>e.set(t,(e.get(t)??0)+1)),r=`<ul>${[...e].map(([e,t])=>`<li><span>${t} ${d2(e).name}</span><span>${p8(d2(e).price*t)}</span></li>`).join(``)}</ul><div class="total"><span>Total</span><b>${p8(t.due)}</b></div>`,t.phase===`scan`?r+=`<p class="note">Toque nos itens da esteira. Pesados primeiro e frágeis por último rendem gorjeta.</p>`:t.method===`pix`?r+=`<div class="pay"><b>Vai pagar no Pix</b>${t.phase===`wait`?`<div class="qr">${aT}</div>`:``}<button class="btn main wide" data-a="charge" ${t.phase===`wait`?`disabled`:``}>${t.phase===`wait`?`Esperando o Pix cair…`:`Mostrar QR Code`}</button></div>`:t.method===`cartao`?r+=`<div class="pay"><b>Vai pagar no cartão</b><button class="btn main wide" data-a="charge" ${t.phase===`wait`?`disabled`:``}>${t.phase===`wait`?`Processando…`:`Passar na maquininha`}</button></div>`:r+=`<div class="pay"><div class="total"><span>Recebido em dinheiro</span><b>${p8(t.given)}</b></div>
        <div class="total due"><span>Troco</span><b>${p8(t.changeSum)} de ${p8(t.changeDue)}</b></div>
        <div class="given">${t.change.map((e,t)=>`<button style="--c:${rT[e]}" class="${e<=100?`coin`:`bill`}" data-a="unchange" data-v="${t}" aria-label="Tirar ${nT(e)}">${nT(e)}</button>`).join(``)}</div>
        <div class="cash">${[5e3,2e3,1e3,500,200,100,50].map(e=>`<button style="--c:${rT[e]}" class="${e<=100?`coin`:`bill`}" data-a="change" data-v="${e}">${nT(e)}</button>`).join(``)}</div>
        <button class="btn main wide" data-a="give" ${t.changeSum===t.changeDue?``:`disabled`}>${t.changeDue?`Entregar troco`:`Dinheiro certinho, fechar venda`}</button></div>`}n.innerHTML=`<header><h2>Caixa</h2><button class="link" data-a="untill">Voltar para a loja</button></header>${r}`}}},aT=(()=>{let e=``,t=(e,t)=>`<path d="M${e} ${t}h7v7h-7z"/><path fill="#fff" d="M${e+1} ${t+1}h5v5h-5z"/><path d="M${e+2} ${t+2}h3v3h-3z"/>`;for(let t=0;t<21;t++)for(let n=0;n<21;n++)n<8&&t<8||n>12&&t<8||n<8&&t>12||(n*7+t*13+n*t*3)%5<2&&(e+=`<path d="M${n} ${t}h1v1h-1z"/>`);return`<svg viewBox="-1 -1 23 23" fill="#1f3a93">${e}${t(0,0)}${t(14,0)}${t(0,14)}</svg>`})(),oT=`mercadinho-save`,sT=`mercadinho-versao`;await Promise.all([500,600,700,800].map(e=>document.fonts.load(`${e} 20px "Baloo 2"`))),function(){for(let[e,t]of Object.entries(tx)){let n=x8[e];W.save(),W.translate(n%b8*y8,Math.floor(n/b8)*y8),W.beginPath(),W.rect(0,0,y8,y8),W.clip(),t(),W.restore()}C8.needsUpdate=!0}();var cT=function(e){try{let t=JSON.parse(e??`null`);if(t?.v!==1)return null;t.owned.includes(`taco`)||(t.owned.push(`taco`),t.floor===`caquinho`&&(t.floor=`taco`));for(let e of t.fixtures)for(;e.sections.length<g2[e.kind].sections;)e.sections.push({product:null,qty:0});t.music??=!t.muted;let n=!t.orders,r={...ub(),...t};t.tuto||(r.tuto={mercado:99,padaria:t.bakery?.owned?99:0}),r.orders=r.orders.filter(e=>h4(e)),r.missions=r.missions.filter(e=>e.id!==`ponto`),r.bakery={...S4(),...t.bakery},r.place===`padaria`&&r.bakery.owned||(r.place=`mercado`);for(let e of[`b_torrada`,`d_espresso`])r.bakery.menu.includes(e)||r.bakery.menu.push(e);return r.bet?.day===r.day&&nb(r.bet)||(r.bet=null),n&&(r.orders=[],a8(r)),r}catch{return null}}(f(oT)),Q=cT??ub(),lT=!!h(`jogar`),uT=!0,dT=!!cT;uT||(Q.tuto={mercado:99,padaria:99}),tS(Q.muted),nS(Q.music);var fT=document.getElementById(`scene`),pT=new c2({canvas:fT,antialias:!0});pT.shadowMap.enabled=!0;var mT=new Em(30,1,.5,80),hT=new _7,gT=!1,_T=!1,vT=!1,yT=!1,bT=!1,xT=()=>({sales:0,served:0,tips:0,bonus:0,stars:0,rated:0,missing:[],unhappy:0,kinds:[],bags:0,run:0,streak:0,bells:0,trays:0,early:!1}),ST=xT(),CT=xT(),wT=[],TT=8,ET=1;function eE(){bT||!dT&&uT||p(oT,f8(Q,nE.carts))}function tE(e,t=``){e?(X.pop(4),t&&$.toast(t,`good`),hT.sync(Q),eE()):X.no(),$.render()}var $=new iT(Q,Cx(),{order:e=>tE(function(e,t){return!e.licences.includes(t)||!pb(e,d2(t).cost*10,`stock`)?!1:(e.boxes.push(t),!0)}(Q,e),`Chegou: ${d2(e).name}`),licence:e=>tE(function(e,t){let n=d2(t);return e.licences.includes(t)||fb(e)<n.level||!pb(e,n.licence)?!1:(e.licences.push(t),!0)}(Q,e),`${d2(e).name} liberado no atacado`),hire:e=>{tE(Eb(Q,e)),e===`cashier`&&mD()},decor:e=>tE(e8(Q,e)),fixture:(e,t)=>{let n=bb(Q,e,t);n&&($.sheet=null),tE(n,`Móvel montado`)},assign:(e,t,n)=>{let r=hb(Q,Q.fixtures[e],t,n);r&&n&&($.sheet=null),tE(r),r&&n&&Q.stock[n]>0&&wE(e,t)},fillAll:(e,t)=>{wE(e,t),$.close()},toggleDay:()=>{$.sheet?.t!==`day`&&!SE()&&pE()},bet:e=>{gT||(function(e,t){let n=ib(e)[t];return!n||!ob(e,n)?!1:(e.bet=e.bet?.id===n.id&&e.bet.place===n.place?null:n,!0)}(Q,e)?(X.pop(4),eE()):X.no(),$.render())},busy:()=>gT,board:e=>{!gT&&Q.bakery.owned&&(c6(Q,e)?(X.pop(4),eE()):X.no(),$.render())},goTill:uE,leaveTill:dE,focus:()=>{aD?fO?fD(fO):oD?.focusHint():fO?fD(fO):yT?yT=!1:dO?(X.tap(),$.mural=`pedidos`,$.open({t:`mural`})):uO&&mO(uO.x)},mute:()=>{Q.muted=!Q.muted,tS(Q.muted),eE()},music:()=>{Q.music=!Q.music,nS(Q.music),eE()},deliver:e=>{let t=u8(Q,e);t?(X.cash(),nE.visit(t.who),hT.sync(Q),eE(),$.toast(t.gift?`${t.who.name} mandou um presente: 1 caixa de ${d2(t.gift).name}`:`Pedido entregue: + ${p8(t.reward)}`,`good`),aE(),$.render()):X.no()},claim:e=>{let t=l4(Q,e);t?(X.cash(),$.toast(`Missão cumprida: + ${p8(t)}`,`good`),aE(),eE(),$.render()):X.no()},goal:()=>{if(aD&&aD===oD){X.tap(),$.open({t:`padaria`});return}let e=n4(Q);if(e?.step){if(X.tap(),e.unit===`xp`)$.mural=`missoes`,$.open({t:`mural`});else if(`place`in e.step)$.open({t:`predio`,id:`padaria`});else if(`fixture`in e.step){let t=E2(Q,e.step.fixture);mO(b2[t].x),$.open({t:`slot`,slot:t})}else $.shop(`staff`in e.step?`equipe`:`licencas`)}},arrange:()=>{_T?(X.no(),$.toast(`Feche a loja para arrumar os móveis com calma`,`bad`)):(dE(),X.tap(),nE.pause(!0),rD.clear(),nO.enter())},arranged:()=>{nO.exit(),nE.pause(!1),X.level()},undo:()=>nO.undo(),tidy:()=>nO.auto(),go:e=>fD(e),buyPlace:()=>{var e;gT?(X.no(),$.toast(`Feche a loja antes de abrir um andar novo`,`bad`)):!((e=Q).bakery.owned||fb(e)<C4.level||!pb(e,C4.cost))&&(e.bakery.owned=!0,1)?(X.level(),eE(),sD(),fD(`padaria`,()=>$.toast(`O 2º andar é seu! Faça o pão antes de abrir a loja`,`good`))):X.no()},dough:e=>{oD?.dough(e),$.render()},doughBlock:e=>oD.blocked(e),tickets:()=>oD?.open?oD.tickets():[],serveOrder:(e,t)=>!!oD?.serveOrder(e,t),stock:e=>oD?.stock(e)??0,ring:()=>oD?.ring(),crumbs:()=>{var e=Q,t=e.bakery.old*60;let n=(e.bakery.old=0,e.money+=t,e.today.extra+=t,t);X.cash(),$.toast(`Farinha de rosca vendida: + ${p8(n)}`,`good`),eE(),$.render()},recipe:e=>tE(E3(Q,e),`Receita nova no caderno`),upgrade:e=>tE(T3(Q,e),e===`bia`?`Bia entrou para a equipe`:`Ficou uma beleza!`),dismiss:e=>{(function(e,t){e.orders=e.orders.filter(e=>e!==t),e.doneOrders.push(t)})(Q,e),X.tap(),eE(),$.render()},nextDay:()=>{(function(e){e.day++,e.bet=null,e.today={stock:0,invest:0,extra:0},a8(e),o4(e)})(Q),ST=xT(),CT=xT(),TT=8,oD?.newDay(),hT.sync(Q),eE(),oE(),hE()},reset:()=>{bT=!0,m(oT),h(`jogar`,`1`),location.reload()},play:cD,skipNotes:()=>{Q.tuto[aD?`padaria`:`mercado`]=99,X.tap(),eE()},menu:()=>{dD||nO.on||(dE(),$.close(),eE(),iO=null,rD.rest(),uT=!0,rS(!1),$.title(!0,!0))},esc:()=>{uT||nO.on||dD||(vT?dE():(X.tap(),$.open({t:`config`})))}}),nE=new wS(hT.scene,Q,{say:(e,t,n)=>aD||$.bubble(e,t,n?`good`:`bad`),items:()=>hT.syncItems(Q),bell:()=>{X.bell(),hT.dog.greet()},take:()=>X.take(),gone:e=>rE(ST,e.cart.length,e.missing)});function rE(e,t,n){n.length&&e.unhappy++,e.rated++,e.stars+=t?Math.max(1,5-n.length):1;for(let t of n)e.missing.includes(t)||e.missing.push(t)}function iE(e,t,n,r){ST.sales+=t,ST.tips+=n,ST.bonus+=r,ST.served++,gE(ST,e.cart),vT&&(ST.run=n?ST.run+1:0),n&&ST.bags++,ST.streak=Math.max(ST.streak,ST.run),aD||$.bubble({pos:p7},`+ ${p8(t+n+r)}`,`cash`,1.9),e.paid=!0,nE.leave(e),aE(),eE()}function aE(){let e=sE;if(!((sE=fb(Q))<=e)){eS(!1),X.level();for(let t=e+1;t<=sE;t++)cE.push(t),$.levelUp(t);hT.sync(Q)}}function oE(){let e=v4(Q.day);iS(e?.id===`junina`),e&&$.toast(`Hoje é ${e.name.toLowerCase()}!`,`good`)}var sE=fb(Q),cE=[],lE=new Sw(hT.scene,Q,()=>$.renderTill(vT,lE),iE);$.tillClick=(e,t)=>{e===`charge`?lE.charge():e===`change`?lE.addChange(+t):e===`unchange`?lE.removeChange(+t):e===`give`&&lE.confirmChange()};function uE(){vT=!0,yT=!1,$.close(),X.tap(),$.renderTill(!0,lE)}function dE(){vT&&(vT=yT=!1,lE.cancel(),X.tap())}var fE=-1e9;function pE(){if(gT){nE.toSpawn=0,hT.setOpen(!1),oD?.open?oD.toggle():(X.tap(),$.toast(`Porta fechada. Falta atender quem já entrou`));return}let e=Q.fixtures.some(e=>e.sections.some(e=>e.qty>0)),t=[...e?[`mercado`]:[],...oD?.ready?[`padaria`]:[]];t.length?oD&&t.length<2&&performance.now()-fE>6e3?(fE=performance.now(),X.no(),$.toast(e?`A padaria está sem nada no balcão. Toque de novo para abrir só o mercadinho`:`O mercadinho está vazio. Toque de novo para abrir só a padaria`,`bad`)):(fE=-1e9,wT=t,gT=!0,ST=xT(),CT=xT(),ET=1,rS(!0),X.bell(),t.includes(`mercado`)&&(_T=!0,hT.setOpen(!0),ET=v6(Q),nE.open(ET)),t.includes(`padaria`)&&oD.toggle()):($.toast(oD?`Ponha algum produto ou uma fornada à mostra antes de abrir`:`Coloque algum produto à mostra antes de abrir`,`bad`),X.no())}function mE(){if(!gT)return;if(_T||oD?.open){$.sheet||$.toast(_T?`A padaria já fechou. Falta o mercadinho`:`O mercadinho já fechou. Falta a padaria`);return}gT=!1,rS(!1),eS(!1);let e=Q.bet?sb(Q,_E(Q.bet.place)):null,t=[ST,CT],n=e=>ST[e]+CT[e];vE=`valendo`;let r=Q.best>0&&ST.served>Q.best||Q.bakery.best>0&&CT.served>Q.bakery.best;Q.best=Math.max(Q.best,ST.served),Q.bakery.best=Math.max(Q.bakery.best,CT.served),e?.won&&aE();let i=d8(Q),a={...CT,sales:n(`sales`),served:n(`served`),tips:n(`tips`),bonus:n(`bonus`),stars:n(`stars`),rated:n(`rated`),unhappy:n(`unhappy`),bags:n(`bags`),bells:n(`bells`),trays:n(`trays`),streak:ST.streak,run:ST.run,early:ST.early,missing:t.flatMap(e=>e.missing),kinds:t.flatMap(e=>e.kinds),bet:e,record:r,ups:cE,floors:wT,market:ST.sales,bakery:wT.includes(`padaria`),wanted:[...wT.includes(`mercado`)?x6(Q):[],...wT.includes(`padaria`)?S6(Q):[]],board:wT.includes(`padaria`)?s6(Q):[]};cE=[],eE(),X.level(),$.open({t:`day`,stats:a,help:i})}function hE(){gT||Q.day<2||Q.briefed===String(Q.day)||(Q.briefed=String(Q.day),eE(),$.open({t:`festa`}))}function gE(e,t){for(let n of t)e.kinds.includes(n)||e.kinds.push(n)}var _E=e=>e===`mercado`?{...ST,hot:0,rest:0,spent:ab(Q)}:{...CT,hot:CT.hot??0,rest:CT.rest??S3(Q),spent:0},vE=`valendo`,yE={mercado:`Mercadinho`,padaria:`Padaria`};function bE(){if(!Q.bet)return null;let e=rb(Q.bet,_E(Q.bet.place));return e.state!==vE&&(vE=e.state,e.state===`ganha`?(X.level(),$.toast(`Aposta ganha! O prêmio sai no fim do dia`,`good`)):e.state===`perdida`&&$.toast(`A aposta não deu hoje, mas você não perde nada`)),{title:nb(Q.bet),where:Q.bakery.owned?yE[Q.bet.place]:``,...e}}var xE=-1e9;function SE(){return!gT||!((oD?.toSpawn??0)+nE.toSpawn)?!1:Q.bet&&vE===`valendo`&&performance.now()-xE>5e3?(xE=performance.now(),X.no(),$.toast(`Fechar agora perde a aposta. Toque de novo para fechar`,`bad`),!0):(ST.early=CT.early=!0,!1)}var CE=e=>$.toast(Q.boxes.includes(e)?`Tem ${d2(e).name.toLowerCase()} nas caixas do estrado`:`Sem ${d2(e).name.toLowerCase()} no estoque. Peça no Atacado`,`bad`);function wE(e,t,n=!1){let r=Q.fixtures[e],i=r.sections[t],a=b2[r.slot];if(!i.product||i.qty>=10||rD.has(`repor${e}.${t}`))return!1;if(!(Q.stock[i.product]>0))return n||(CE(i.product),X.no()),!1;let o=Ex(r.kind,t).add(new z(a.x,0,a.z)),s=rD.add({key:`repor${e}.${t}`,to:new z(a.x+(t%2?.3:-.3),0,a.standZ+(a.wall?.12:-.12)),face:a.wall?Math.PI:0,wait:.12,every:.09,carry:nD,reach:()=>o.clone().add(e5(r.kind,Math.min(9,i.qty))),mark:o.clone().add(new z(0,.22,.35)),run:()=>(mb(Q,i)&&(X.pop(i.qty),hT.syncItems(Q)),i.product&&i.qty<10&&Q.stock[i.product]>0?!0:(eE(),!1))});return s?X.tap():n||$.toast(`Calma, uma coisa de cada vez`),s}var TE=0;function EE(){!rD.has(`caixas`)&&(TE=0,rD.full)?$.toast(`Calma, uma coisa de cada vez`):TE>=Q.boxes.length||(TE++,X.tap(),rD.add({key:`caixas`,to:new z(h7.x,0,h7.z+1.15),face:Math.PI,wait:.2,every:.35,reach:new z(h7.x,.75,h7.z+.4),mark:new z(h7.x,1.35,h7.z+.5),run:()=>{let e=function(e,t){let[n]=e.boxes.splice(t,1);return n?(e.stock[n]=(e.stock[n]??0)+10,s4(e,`abrir`),n):null}(Q,Q.boxes.length-1);return TE--,e&&(X.open(),$.toast(`10 × ${d2(e).name} no estoque`,`good`),hT.sync(Q),eE()),TE>0&&Q.boxes.length?!0:(TE=0,!1)}}))}var eD=new z(-5.7,0,-1.3),tD=new z(.15,0,.6),nD=s5(),rD=new TS(hT.scene,Q.staff.includes(`cashier`)?tD:eD,12);function iD(e){let t=Q.staff.includes(`cashier`),n=vT&&!yT&&!t;if(rD.step(e,!t&&rD.idle&&lE.phase===`wait`&&!rD.tasks.length),n)rD.rest();else if(rD.work(e)){nE.heroAt=rD.tasks[0]?.key??``;return}nE.heroAt=``,t?rD.goHome(tD,0):rD.goHome(eD,Math.PI/2)}var aD=null,oD=null;function sD(){if(oD||!Q.bakery.owned)return;let e=()=>aD===oD;oD=new yw(Q,{toast:(t,n)=>{e()&&$.toast(t,n)},say:(t,n,r,i)=>{e()&&$.bubble(t,n,r,i)},save:eE,rang:()=>{CT.bells++},sold:(e,t,n,r)=>{CT.sales+=e,r&&(CT.salon=(CT.salon??0)+e),CT.served++,CT.hot=(CT.hot??0)+n,gE(CT,t),aE(),eE()},tip:e=>{Q.money+=e,CT.tips+=e,eE()},gone:(e,t)=>rE(CT,e,t),sheet:e=>$.open({t:e}),order:e=>$.openTicket(e),tray:e=>{CT.trays+=+e},hud:(e,t,n)=>$.placeHud({open:gT,hour:oD.hour,hint:e,ready:oD.open?t:0,cafes:n,bet:gT?bE():null}),end:(e,t,n,r)=>{Object.assign(CT,{tables:e,hot:t,left:n,rest:r}),mE()}},e=>hT.street(e)),oD.dayOn=()=>gT,oD.progress=()=>1-(nE.toSpawn+oD.toSpawn)/Math.max(1,(wT.includes(`mercado`)?ET:0)+(wT.includes(`padaria`)?oD.total:0))}function cD(){if(!uT||dD)return;let e=()=>{uT=!1,dT=!0,$.title(!1),rS(gT),eE(),gT||(oE(),hE())};X.bell(),$.close(),Q.tuto.mercado<0?(dD=!0,$.title(!1),$.story(()=>{dD=!1,Q.tuto.mercado=0,e(),X.bell()})):aD?(dD=!0,$.lift(Q.place,()=>{dD=!1,e(),wD()})):e()}function lD(){let e=aD?`padaria`:`mercado`,t=c[e];if(Q.tuto[e]>=t.length||nO.on||dD){$.coach(null);return}let n={s:Q,open:gT,till:vT,served:ST.served,sheet:$.sheet?.t??``,bells:CT.bells,trays:CT.trays,low:Q.fixtures.reduce((e,t)=>e+t.sections.filter(e=>e.product&&e.qty<=5&&Q.stock[e.product]>0).length,0)},r=Math.max(0,Q.tuto[e]);for(;r<t.length&&t[r].done?.(n);)r++,X.pop(5);r!==Q.tuto[e]&&(Q.tuto[e]=r>=t.length?99:r,eE());let i=t[r];$.coach(i&&!$.sheet&&(i.when?.(n)??!0)?i:null,vT)}function uD(e){sD(),Q.place=e,aD=e===`padaria`?oD:null,$.clearBubbles(),wD(),eE()}var dD=!1;function fD(e,t){dD||nO.on||$.sheet?.t===`day`||(e===Q.place?t?.():(dE(),X.lift(),$.close(),iO=null,dD=!0,$.lift(e,()=>{dD=!1,uD(e),t?.()})))}var pD=null;function mD(){!pD&&Q.staff.includes(`cashier`)&&((pD=new b5({skin:`#c98a5c`,hair:`#8d8d95`,style:2,shirt:`#ee6c9b`,pants:`#4a4a55`,apron:!0})).root.position.copy(eD),pD.root.rotation.y=Math.PI/2,hT.scene.add(pD.root))}mD();var hD=new z(-.7,0,0),gD=1,_D=14,vD=!1,yD=new z,bD=new z,xD=new z;function SD(){let e=innerWidth,t=innerHeight;pT.setPixelRatio(Math.min(devicePixelRatio,2)),pT.setSize(e,t,!1),mT.aspect=e/t,mT.updateProjectionMatrix(),_D=mr.clamp(11.6/(.536*mT.aspect),11.9,18),mT.aspect<1&&!vD&&(hD.x=3)}addEventListener(`resize`,SD),SD();function CD(){if(uT){let e=innerWidth<=640,t=e?15:12.5,n=1.2+Math.sin(performance.now()/9e3)*2.6-(e?0:3);bD.set(n,e?1.1:1.9,-1.7),yD.set(n+.8,bD.y+t*.3,-1.7+t*.95);return}if(aD){aD.camera(yD,bD,innerWidth,innerHeight);return}let e=innerWidth<=640;if(vT&&!yT){let t=e?13:innerHeight<=460?8.2:9.4,n=e?.52:.4;bD.set(p7.x+(e?.12:2.8),e?.3:1.05,p7.z+(e?.9:0)),yD.set(bD.x,bD.y+t*n,bD.z+t*Math.sqrt(1-n*n));return}let t=_D*gD,n=.36+Math.max(0,gD-1)*.1;bD.set(hD.x,1.62,-1.7+hD.z),yD.set(hD.x,1.62+t*n,-1.7+hD.z+t*Math.sqrt(1-n*n)),vT&&e&&(bD.y-=1.5,yD.y-=1.5*.6)}function wD(){CD(),mT.position.copy(yD),xD.copy(bD),mT.lookAt(xD)}var TD=new z,ED=e=>(TD.copy(e).project(mT),{x:(TD.x+1)/2*innerWidth,y:(1-TD.y)/2*innerHeight}),eO=new Sh;function tO(e,t){return eO.setFromCamera(new R(e/innerWidth*2-1,1-t/innerHeight*2),mT),eO.intersectObjects(aD?aD.picks:hT.picks,!1)[0]?.object.userData.pick??null}var nO=new lS(Q,hT,$,ED,function(e,t,n){eO.setFromCamera(new R(e/innerWidth*2-1,1-t/innerHeight*2),mT);let{origin:r,direction:i}=eO.ray;return r.x+i.x*(n-r.z)/i.z},e=>cO(e,0),eE);addEventListener(`keydown`,e=>{e.key===`Escape`&&nO.on&&(nO.exit(),nE.pause(!1))});var rO=new Map,iO=null,aO=0;fT.addEventListener(`pointerdown`,e=>{if(fT.setPointerCapture(e.pointerId),rO.set(e.pointerId,{x:e.clientX,y:e.clientY}),$.sheet&&$.sheet.t!==`day`)$.close(),iO=null;else if(!uT){if(aD){if(rO.size===2){let[e,t]=[...rO.values()];aO=Math.hypot(e.x-t.x,e.y-t.y),iO=null;return}iO={x:e.clientX,y:e.clientY,t:0,pick:tO(e.clientX,e.clientY),mode:`wait`}}else if(nO.on&&rO.size===1&&nO.down(e.clientX,e.clientY))iO=null;else if(nO.on&&rO.size===2&&nO.letGo(),vT&&lE.tap(e.clientX,e.clientY,ED))iO=null;else if(rO.size===2){let[e,t]=[...rO.values()];aO=Math.hypot(e.x-t.x,e.y-t.y),iO=null}else iO={x:e.clientX,y:e.clientY,t:0,pick:tO(e.clientX,e.clientY),mode:`wait`}}}),fT.addEventListener(`pointermove`,e=>{if(uT){fT.style.cursor=``;return}let t=rO.get(e.pointerId);if(!t){e.pointerType===`mouse`&&(fT.style.cursor=tO(e.clientX,e.clientY)?`pointer`:``);return}let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,nO.dragging)nO.move(e.clientX,e.clientY);else if(rO.size===2&&aO){let[e,t]=[...rO.values()],n=Math.hypot(e.x-t.x,e.y-t.y);aD?aD.zoomBy(aO/n):sO(gD*aO/n),aO=n}else if(iO){if(iO.mode===`fill`){let t=tO(e.clientX,e.clientY);t?.type===`section`&&Q.fixtures[t.f].sections[t.i].product&&!rD.has(`repor${t.f}.${t.i}`)&&wE(t.f,t.i,!0)}else if(iO.mode===`wait`&&Math.hypot(e.clientX-iO.x,e.clientY-iO.y)>9&&(iO.mode=`drag`),aD){if(iO.mode===`drag`){let e=.536*mT.position.distanceTo(xD)/innerHeight;aD.pan(-n*e,-r*e*1.5)}}else if(iO.mode===`drag`){let e=.536*_D*gD/innerHeight;cO(-n*e,-r*e*1.5)}}});var oO=e=>{rO.delete(e.pointerId),aO=0,aD?(iO?.mode===`wait`&&e.type===`pointerup`&&aD.tap(iO.pick),iO=null):(nO.dragging&&(e.type===`pointerup`?nO.up():nO.letGo()),iO?.mode===`wait`&&e.type===`pointerup`&&lO(iO.pick),iO=null)};fT.addEventListener(`pointerup`,oO),fT.addEventListener(`pointercancel`,oO),fT.addEventListener(`contextmenu`,e=>e.preventDefault()),fT.addEventListener(`wheel`,e=>{e.preventDefault(),uT||(aD?aD.zoomBy(Math.exp(e.deltaY*.001)):sO(gD*Math.exp(e.deltaY*.001)))},{passive:!1});function sO(e){gD=mr.clamp(e,.5,1.75),cO(0,0)}function cO(e,t){vT&&!yT&&(yT=!0,hD.x=bD.x,hD.z=0),hD.x=mr.clamp(hD.x+e,s7+2.4,c7-2.4),hD.z=mr.clamp(hD.z+t,-1,1),vD=!0}function lO(e){e&&!nO.on&&(vT&&e.type===`till`?yT=!1:vT&&e.type===`slot`||(vT&&e.type===`section`?Q.fixtures[e.f].sections[e.i].product&&wE(e.f,e.i)&&cO(0,0):e.type===`section`||e.type===`slot`?(X.tap(),$.open(e.type===`slot`?{t:`slot`,slot:e.slot}:{t:`section`,f:e.f,i:e.i})):e.type===`till`?uE():e.type===`lift`?(X.tap(),$.open({t:`andares`})):e.type===`cat`?(X.cat(),hT.petCat(),$.bubble({pos:new z(-4.02,0,-4.7)},`Rrrrr… rrrrr…`,``,1.9)):e.type===`dog`?(X.dog(),s4(Q,`carinho`),eE(),$.bubble({pos:hT.dog.root.position},hT.dog.pet()?`Zzz… hã? Au!`:[`Au au!`,`Caramelo aprovou o carinho`][Math.floor(Math.random()*2)],``,.95)):Q.boxes.length?(EE(),vT&&cO(0,0)):vT||(X.tap(),$.open({t:`atacado`}))))}var uO=null,dO=!1,fO=``,pO=()=>(gT&&_T&&!Q.staff.includes(`cashier`)?nE.queue.filter(e=>e.idle).length:0)+(!Q.staff.includes(`stocker`)&&Q.fixtures.some(e=>e.sections.some(e=>e.product&&!e.qty&&Q.stock[e.product]>0))?1:0);function mO(e){cO(0,0),cO(e-hD.x,-hD.z)}function hO(){if(uO=null,dO=!1,fO=``,!vT&&nE.front&&!Q.staff.includes(`cashier`))return uO=new z(p7.x+.1,2,p7.z),`Tem gente no caixa. Toque no balcão`;if(Q.boxes.length&&!rD.has(`caixas`))return uO=new z(h7.x,1+Math.min(2,Math.floor((Q.boxes.length-1)/3))*.46,h7.z+.3),vT?`Tem caixa para abrir. Dar uma olhada`:`Chegou mercadoria. Toque nas caixas`;let e=e=>{for(let t of Q.fixtures)if(t.sections.some(e)){let e=b2[t.slot];return uO=new z(e.x,e.wall?3.35:1.85,e.z+.3),!0}return!1};if(!rD.tasks.some(e=>e.key.startsWith(`repor`))&&e(e=>!!e.product&&e.qty<=5&&Q.stock[e.product]>0))return vT?`Prateleira esvaziando. Dar uma olhada`:`Segure um espaço para repor`;if(vT)return``;if(e(e=>!!e.product&&!e.qty))return uO=null,`Falta estoque. Peça no Atacado`;if(!gT&&oD&&!oD.ready)return fO=`padaria`,`Falta o pão no 2º andar. Vamos subir?`;let t=gT?void 0:c8(Q)[0];return t?(dO=!0,`Dá para entregar o pedido de ${f4[t.who].name}`):gT?``:`Tudo pronto. Pode abrir a loja`}var gO=0;function _O(e){if(oD)TT=oD.hour;else if(_T||$.sheet?.t===`day`){let t=_T?8+12*(1-nE.toSpawn/ET):20;TT+=(t-TT)*Math.min(1,e*.5)}let t=_T&&d4(TT)&&nE.toSpawn>0;if(t&&!nE.rush&&!oD&&$.toast(`Chegou o movimento do fim da tarde!`,`good`),nE.rush=t,hT.setTime(gT?TT:Math.max(TT,7.6)),nE.update(e,_T),hT.dog.update(e,nE.list.map(e=>e.pos)),hT.near=nE.list.map(e=>e.pos),vT&&!lE.customer&&nE.front&&lE.start(nE.front),!vT&&Q.staff.includes(`cashier`)&&nE.front){if((gO+=e)>1+nE.front.cart.length*.7){gO=0;let e=nE.front,t=i8(Q,e.cart);X.cash(),iE(e,t8(e.cart),0,t)}}else gO=0;lE.update(e),_T&&!nE.toSpawn&&!nE.list.length&&(_T=!1,dE(),hT.setOpen(!1),mE()),pD?.animate(e,!1,gO>0||lE.phase===`wait`),iD(e),iO&&!nO.on&&iO.pick?.type===`section`&&iO.mode!==`drag`&&(iO.t+=e,iO.mode===`wait`&&iO.t>.22&&Q.fixtures[iO.pick.f].sections[iO.pick.i].product&&(iO.mode=`fill`,wE(iO.pick.f,iO.pick.i)&&vT&&cO(0,0)))}var vO=new lh;pT.setAnimationLoop(e=>{vO.update(e);let t=Math.min(vO.getDelta(),.05);if(uT){hT.setTime(15.5),hT.dog.update(t,[]),rD.step(t,!1),hT.update(t,e/1e3),hT.point(null),CD();let n=1-Math.exp(-t*3);mT.position.lerp(yD,n),xD.lerp(bD,n),mT.lookAt(xD),pT.render(hT.scene,mT);return}nE.calm=!!aD,nE.upstairs=!!oD?.open,eS(!!aD),_O(t),oD&&(oD.calm=!aD,eS(!aD),oD.update(t,e/1e3)),eS(!1),aD||(nO.update(t),hT.update(t,e/1e3),rD.showTasks(e/1e3)),$.floors={mercado:pO(),padaria:oD?gT?oD.needs:+!oD.ready:0},CD();let n=1-Math.exp(-t*(iO?.mode===`drag`?22:6));if(mT.position.lerp(yD,n),xD.lerp(bD,n),mT.lookAt(xD),pT.render(aD?aD.scene:hT.scene,mT),$.updateBubbles(t,ED),lD(),aD){fO=``,aD.hud();return}if(nO.on){hT.point(null),$.arrangeHud(nO.tip,nO.canUndo);return}let r=hO();hT.point(uO),$.updateHud(gT,nE.queue.length,TT,yT?`Voltar ao balcão`:r,vT,ST.rated?ST.stars/ST.rated:5,gT?bE():null)}),addEventListener(`visibilitychange`,()=>{document.hidden&&eE()}),hT.sync(Q),sD(),uD(Q.place),uT?(rD.pos.set(2.3,0,.7),rD.face=0,lT?cD():$.title(!0,dT),wD()):(dT=!0,eE(),oE(),hE()),uT&&!lT&&dT&&f(sT)!==`0.9.0`&&$.news(f(sT)),p(sT,`0.9.0`),l?.aoAtualizar(e=>$.updateReady(e)),l?.pronto(),async function(){let e=S();for(;e.length;){try{await x(e[0])}catch{return}e.shift(),e.length?p(v,JSON.stringify(e)):m(v)}}();