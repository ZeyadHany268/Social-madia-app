var e=[`TopLeft`,`TopRight`,`BottomRight`,`BottomLeft`];function t(t,n,r){let i=t.borderRadius;if(i&&!i.includes(`%`)&&!i.includes(` `)&&!i.includes(`/`))return Math.min(parseFloat(i)||0,n/2,r/2);let a=t.borderTopLeftRadius;return!a.includes(`%`)&&!a.includes(` `)&&a===t.borderTopRightRadius&&a===t.borderBottomRightRadius&&a===t.borderBottomLeftRadius?Math.min(parseFloat(a)||0,n/2,r/2):e.map(e=>{let[i=`0`,a=i]=t[`border${e}Radius`].split(` `);return{x:Math.max(0,o(i,n)),y:Math.max(0,o(a,r))}})}var n=e=>typeof e==`number`?e>0:e.some(e=>e.x>0&&e.y>0),r=(e,t)=>typeof e==`number`?Math.max(0,e-t):e.map(e=>({x:Math.max(0,e.x-t),y:Math.max(0,e.y-t)})),i=e=>!!e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function a(e,t){let n=[],r=0,i=0;for(let a=0;a<e.length;a++){let o=e[a];o===`(`?r++:o===`)`?r--:o===t&&r===0&&(n.push(e.slice(i,a)),i=a+1)}return n.push(e.slice(i)),n.map(e=>e.trim()).filter(Boolean)}var o=(e,t)=>e.endsWith(`%`)?t*parseFloat(e)/100:parseFloat(e)||0;function s(e,t){if(!e)return t/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return n?t*Number(n[1])/100+(n[2]===`-`?-1:1)*Number(n[3]):/^-?[\d.]/.test(e)?o(e,t):e===`left`||e===`top`?0:e===`right`||e===`bottom`?t:t/2}function c(e,t,n){let[r,i,o,c]=a(e,` `);return c?[r===`right`?t-s(i,t):s(i,t),o===`bottom`?n-s(c,n):s(c,n)]:((r===`top`||r===`bottom`||i===`left`||i===`right`)&&([r,i]=[i,r]),[s(r,t),s(i,n)])}var l=new WeakMap;function u(e,t=``){let n=l.get(e);if(n&&n.key===t)return n.ok;let r=!1;try{let t=document.createElement(`canvas`);t.width=t.height=1;let n=t.getContext(`2d`,{willReadFrequently:!0});n&&(n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),r=!0)}catch{}return l.set(e,{key:t,ok:r}),r}var d=new WeakMap;function f(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let n=d.get(e);if(!n){let t=n=new Set;d.set(e,t),e.addEventListener(`load`,()=>{d.delete(e),t.forEach(e=>e())},{once:!0})}return n.add(t),!1}var p=e=>{try{let t=new URL(e,location.href);return t.protocol===`data:`||t.protocol===`blob:`||t.origin===location.origin}catch{return!1}},m=new Map;function h(e){let t=m.get(e);return t||(m.size>200&&m.clear(),t=new Image,p(e)||(t.crossOrigin=`anonymous`),t.decoding=`async`,t.src=e,m.set(e,t)),t}function g(e,t,r,i,a,o,s){let l=s.objectFit,u=a.w,d=a.h;if(l!==`fill`){let e=Math.min(a.w/r,a.h/i),t=l===`cover`?Math.max(a.w/r,a.h/i):l===`none`?1:l===`scale-down`?Math.min(1,e):e;u=r*t,d=i*t}let[f,p]=c(s.objectPosition,a.w-u,a.h-d),m=n(o)||u>a.w+.5||d>a.h+.5;m&&(e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o),e.clip()),e.drawImage(t,a.x+f,a.y+p,u,d),m&&e.restore()}var _=new WeakMap,v=!1;function y(e,t,n,r,i,a){if(v)return;let o=`${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`,s=_.get(t);if(!s||s.key!==o){let e=t.cloneNode(!0),i=[t,...t.querySelectorAll(`*`)],a=[e,...e.querySelectorAll(`*`)];i.forEach((e,t)=>{let n=getComputedStyle(e),r=a[t];r.removeAttribute(`class`),r.style.fill=n.fill,r.style.stroke=n.stroke,r.style.animation=`none`}),e.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`),e.setAttribute(`width`,String(r.w)),e.setAttribute(`height`,String(r.h)),e.style.color=n;let c=new Image;c.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`,s={key:o,image:c},_.set(t,s)}f(s.image,i)&&(u(s.image)?e.drawImage(s.image,r.x,r.y,r.w,r.h):v=!0)}function b(e,t){let n=[];for(let r of e){let e=a(r,` `),i=[];for(;e.length&&/^-?[\d.]+(%|px)$/.test(e[e.length-1]);)i.unshift(e.pop());if(!e.length)continue;let o=e.join(` `).replace(/currentcolor/gi,t);i.length||n.push({color:o,at:null,px:!1});for(let e of i)n.push({color:o,at:parseFloat(e),px:e.endsWith(`px`)})}return n.length>1?n:null}function x(e,t){let n=/^url\((['"]?)(.*)\1\)$/.exec(e);if(n)return{kind:`url`,src:n[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let i=!!r[1],o=a(r[3],`,`),s=o[0]??``,c=s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,``).trim(),l=c===``&&s!==``;if(r[2]===`linear`){let e=Math.PI,n=``,r=l;if(/^to\s/.test(c)){let t=/top/.test(c)?`t`:/bottom/.test(c)?`b`:``,i=/left/.test(c)?`l`:/right/.test(c)?`r`:``;t&&i?n=t+i:e={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[t||i]??Math.PI,r=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(c)){let t=parseFloat(c);e=c.endsWith(`turn`)?t*Math.PI*2:c.endsWith(`grad`)?t*Math.PI/200:c.endsWith(`rad`)?t:t*Math.PI/180,r=!0}let a=b(r?o.slice(1):o,t);return a&&{kind:`linear`,repeating:i,stops:a,angle:e,corner:n}}let u=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(c),[d=``,f=`center`]=u?c.split(/\s*\bat\s+/):[],p=d.match(/-?[\d.]+(px|%)/g)??[],m=b(u?o.slice(1):o,t);return m&&{kind:`radial`,repeating:i,stops:m,circle:/circle/.test(d)||p.length===1,extent:/(closest|farthest)-(side|corner)/.exec(d)?.[0]??`farthest-corner`,size:p,at:f}}var S=new Map;function C(e){let t=e.backgroundImage,n=/currentcolor/i.test(t)?`${t}|${e.color}`:t,r=S.get(n);return r||(S.size>300&&S.clear(),r=a(t,`,`).map(t=>x(t,e.color)),S.set(n,r)),r}function w(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return n?`${n[1]} / 0)`:e}function T(e,t,n,r=1){let a=e.map(e=>e.at===null?null:e.px?e.at/Math.max(t,1e-6):e.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let e=1;e<a.length;e++){if(a[e]===null){let t=e;for(;a[t]===null;)t++;let n=a[e-1],r=Math.max(a[t],n);for(let i=e;i<t;i++)a[i]=n+(r-n)*(i-e+1)/(t-e+1)}a[e]=Math.max(a[e],a[e-1])}let o=[];e.forEach((t,n)=>{let r=a[n],s=e[n-1],c=e[n+1],l=!i(t.color),u=l&&!!s&&i(s.color),d=l&&!!c&&i(c.color);u&&o.push([r,w(s.color)]),d&&o.push([r,w(c.color)]),!u&&!d&&o.push([r,t.color])});let s=o[0][0],c=o[o.length-1][0],l=c-s;if(n&&l>1e-4){let e=Math.floor(-s/l),t=Math.ceil((r-s)/l)-e;if(t>200)return null;let n=o;o=[];for(let r=e;r<e+t;r++)for(let[e,t]of n)o.push([e+r*l,t]);s+=e*l,c=s+t*l}let u=Math.max(c-s,.02/Math.max(t,1e-6));return{from:s,to:s+u,stops:o.map(([e,t])=>[Math.min(1,Math.max(0,(e-s)/u)),t])}}function E(e,t,n,r){if(t.kind===`linear`){let i=t.angle;if(t.corner){let e=Math.atan2(r,n);i={tr:e,br:Math.PI-e,bl:Math.PI+e,tl:-e}[t.corner]??e}let a=Math.sin(i),o=Math.cos(i),s=Math.abs(n*a)+Math.abs(r*o),c=T(t.stops,s,t.repeating);if(!c)return;let l=e=>n/2+a*s*(e-.5),u=e=>r/2-o*s*(e-.5),d=e.createLinearGradient(l(c.from),u(c.from),l(c.to),u(c.to));for(let[e,t]of c.stops)d.addColorStop(e,t);e.fillStyle=d,e.fillRect(0,0,n,r);return}let[i,a]=c(t.at,n,r),s=[Math.abs(i),Math.abs(n-i)],l=[Math.abs(a),Math.abs(r-a)],u=t.extent.startsWith(`closest`)?Math.min:Math.max,d=u(...s),f=u(...l);if(t.size.length?(d=o(t.size[0],n),f=t.size[1]?o(t.size[1],r):d):t.circle?d=f=t.extent.endsWith(`corner`)?Math.hypot(d,f):u(d,f):t.extent.endsWith(`corner`)&&(d*=Math.SQRT2,f*=Math.SQRT2),d<.01||f<.01)return;let p=T(t.stops,d,t.repeating,Math.hypot(Math.max(...s)/d,Math.max(...l)/f));if(!p)return;let m=Math.max(0,d*p.from),h=e.createRadialGradient(0,0,m,0,0,Math.max(d*p.to,m+.001));for(let[e,t]of p.stops)h.addColorStop(e,t);e.save(),e.translate(i,a),e.scale(1,f/d),e.fillStyle=h,e.fillRect(-i,-a*d/f,n,r*d/f),e.restore()}function D(e,t,n,r,i){let s=C(t),l=a(t.backgroundSize,`,`),d=a(t.backgroundPosition,`,`),p=a(t.backgroundRepeat,`,`);for(let t=s.length-1;t>=0;t--){let m=s[t];if(!m)continue;let g=null,_=n.w,v=n.h;if(m.kind===`url`){if(g=h(m.src),!f(g,i)||!u(g))continue;_=g.naturalWidth,v=g.naturalHeight}let y=l[t%l.length]??`auto`;if(y===`cover`||y===`contain`){let e=(y===`cover`?Math.max:Math.min)(n.w/_,n.h/v);_*=e,v*=e}else{let[e=`auto`,t=`auto`]=a(y,` `),r=_/v;e!==`auto`&&(_=o(e,n.w)),t!==`auto`&&(v=o(t,n.h)),g&&e!==`auto`&&t===`auto`&&(v=_/r),g&&e===`auto`&&t!==`auto`&&(_=v*r)}if(!(_>=.5&&v>=.5))continue;let[b,x]=c(d[t%d.length]??`0% 0%`,n.w-_,n.h-v),S=p[t%p.length]??`repeat`,[C,w=C]=S.split(` `),T=S!==`repeat-y`&&C!==`no-repeat`,D=S!==`repeat-x`&&w!==`no-repeat`,O=n.x+b,k=n.y+x,ee=T?Math.floor((r.x-O)/_):0,te=T?Math.floor((r.x+r.w-O-.01)/_):0,A=D?Math.floor((r.y-k)/v):0,j=D?Math.floor((r.y+r.h-k-.01)/v):0;if(!((te-ee+1)*(j-A+1)>400))try{for(let t=A;t<=j;t++)for(let n=ee;n<=te;n++)e.save(),e.translate(O+n*_,k+t*v),g?e.drawImage(g,0,0,_,v):E(e,m,_,v),e.restore()}catch{e.restore()}}}function O(e,t,n,r,i,a,o,s){let c=t.textContent??``,l=c.replace(/\s+/g,` `).trim();if(!l)return;s.selectNodeContents(t);let u=[...s.getClientRects()].filter(e=>e.width>.5);if(!u.some(o))return;let d=n.textTransform;d===`uppercase`?l=l.toLocaleUpperCase(a):d===`lowercase`?l=l.toLocaleLowerCase(a):d===`capitalize`&&(l=l.replace(/(^|\s)(\S)/g,(e,t,n)=>t+n.toUpperCase()));let f=n.direction===`rtl`;e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,`letterSpacing`in e&&(e.letterSpacing=n.letterSpacing===`normal`?`0px`:n.letterSpacing),e.direction=f?`rtl`:`ltr`,e.textAlign=`left`,e.fillStyle=n.color,e.textBaseline=`alphabetic`;let p=e.measureText(`Hgİş`),m=p.fontBoundingBoxAscent,h=p.fontBoundingBoxDescent,g=e.measureText(` `).width,_=l.split(` `),v=0;u.forEach((t,n)=>{let a=``;if(n===u.length-1)a=_.slice(v).join(` `);else for(;v<_.length;){let n=a?`${a} ${_[v]}`:_[v];if(a&&e.measureText(n).width>t.width+1)break;a=n,v++}if(!a||!o(t))return;let s=n===0&&!f&&/^\s/.test(c)&&t.width-e.measureText(a).width>g*.5?g:0,l=t.top-i+(t.height-(m+h))/2+m;e.fillText(a,t.left-r+s,l)})}var k;function ee(e,t,n,r){let i=e.getTransform(),a=i.a,o=i.d,s=Math.max(0,Math.floor(t.x*a+i.e)),c=Math.max(0,Math.floor(t.y*o+i.f)),l=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*a+i.e))-s,u=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*o+i.f))-c;if(l<1||u<1)return;let d=Math.ceil(r*a*3);k??=document.createElement(`canvas`),k.width=l+2*d,k.height=u+2*d;let f=k.getContext(`2d`);f&&(f.imageSmoothingEnabled=!1,f.drawImage(e.canvas,s,c,l,u,d,d,l,u),f.drawImage(k,d,d,1,u,0,d,d,u),f.drawImage(k,d+l-1,d,1,u,d+l,d,d,u),f.drawImage(k,0,d,l+2*d,1,0,0,l+2*d,d),f.drawImage(k,0,d+u-1,l+2*d,1,0,d+u,l+2*d,d),e.save(),e.beginPath(),e.roundRect(t.x,t.y,t.w,t.h,n),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(s,c,l,u),e.filter=`blur(${r*a}px)`,e.drawImage(k,s-d,c-d),e.restore())}function te(e,t){let n=e.maskImage||e.webkitMaskImage;if(!n||n===`none`||!n.includes(`gradient(`)||a(n,`,`).length!==1)return null;let r=e.maskSize||`auto`,i=e.maskPosition||`0% 0%`;if(r!==`auto`&&r!==`auto auto`||!/^(0%|0px) (0%|0px)$/.test(i))return null;let o=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n)?t.w:t.h,s=n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(e,t,n,r)=>`${o*Number(t)/100+(n===`-`?-1:1)*Number(r)}px`);if(s.includes(`calc(`))return null;let c=x(s,e.color);return c&&c.kind!==`url`?c:null}var A=[],j=0;function ne(e,t,n,r){let i=e.getTransform(),a=Math.max(0,Math.floor(t.x*i.a+i.e)),o=Math.max(0,Math.floor(t.y*i.d+i.f)),s=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*i.a+i.e))-a,c=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*i.d+i.f))-o;if(s<1||c<1)return;let l=A[j]??=[document.createElement(`canvas`),document.createElement(`canvas`)],[u,d]=l.map(e=>(e.width=s,e.height=c,e.getContext(`2d`)));if(!u||!d)return void r();u.drawImage(e.canvas,a,o,s,c,0,0,s,c),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),j++;try{r()}finally{j--,e.restore()}d.drawImage(e.canvas,a,o,s,c,0,0,s,c);try{for(let[e,r]of[[u,`destination-out`],[d,`destination-in`]])e.globalCompositeOperation=r,e.setTransform(i.a,0,0,i.d,i.e-a+t.x*i.a,i.f-o+t.y*i.d),E(e,n,t.w,t.h),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation=`source-over`}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter=`none`,e.clearRect(a,o,s,c),e.drawImage(l[0],a,o),e.globalCompositeOperation=`lighter`,e.drawImage(l[1],a,o),e.restore()}function re(e,t){let n=e.position!==`static`,r=(n||t)&&e.zIndex!==`auto`&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[n||e.opacity!==`1`||e.transform!==`none`||e.filter!==`none`||e.isolation===`isolate`||(e.backdropFilter||`none`)!==`none`?2:1,0]}function M(e,t){if(!e||e===`none`)return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(n){let e=new Path2D;return e.addPath(new Path2D(n[1]),new DOMMatrix().translate(t.x,t.y)),e}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[i,a=``]=r[1].split(/\s+round\s+/),o=(e,t)=>e.endsWith(`%`)?parseFloat(e)/100*t:parseFloat(e)||0,s=i.trim().split(/\s+/),c=o(s[0],t.h),l=o(s[1]??s[0],t.w),u=o(s[2]??s[0],t.h),d=o(s[3]??s[1]??s[0],t.w),f=Math.max(0,t.w-d-l),p=Math.max(0,t.h-c-u),m=new Path2D;return m.roundRect(t.x+d,t.y+c,f,p,Math.min(a?o(a.trim().split(/\s+/)[0],Math.min(f,p)):0,f/2,p/2)),m}var ie=[`Top`,`Right`,`Bottom`,`Left`],N=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],P=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1,ae;function oe(e){if(ae?.of===e)return ae.is;let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return ae={of:e,is:t},t}function se(e,a,o){let{origin:s,region:c,pinnedIn:l,skip:d,onStale:p,cacheKey:m=document.documentElement.className,found:_}=o,v=s.left,b=s.top,x=[],S=e=>!c||e.right>c.left&&e.left<c.right&&e.bottom>c.top&&e.top<c.bottom,C=oe(document.documentElement.lang),w=document.createRange(),T=(t,n,r=!1,i=getComputedStyle(t),o)=>{if(d?.(t))return;let s=i.display;if(s===`none`||i.visibility===`hidden`)return;let c=n*Number(i.opacity);if(c<.01)return;let l=r||t===a?``:i.position;if(l===`fixed`||l===`sticky`){x.push({element:t,opacity:n}),_?.pinned.push(t);return}let u=()=>{let n=/flex|grid/.test(s),r=[];if(i.contentVisibility===`hidden`)return;let a=t instanceof HTMLDetailsElement&&!t.open?t.querySelector(`:scope > summary`):void 0;for(let e of t.childNodes){if(a!==void 0&&e!==a)continue;if(!(e instanceof Element)){r.push({node:e,childStyle:null,layer:1,z:0});continue}let t=getComputedStyle(e),i,o=t.position;if(o!==`fixed`&&o!==`sticky`&&t.display!==`contents`&&(i=e.getBoundingClientRect(),P(i)||!S(i)))continue;let[s,c]=re(t,n);r.push({node:e,childStyle:t,layer:s,z:c,rect:i})}r.sort((e,t)=>e.layer-t.layer||e.z-t.z);for(let{node:t,childStyle:n,rect:a}of r)n?T(t,c,!1,n,a):t.nodeType===Node.TEXT_NODE&&(e.globalAlpha=c,O(e,t,i,v,b,C,S,w))};if(s===`contents`){u();return}let f=o??t.getBoundingClientRect();if(P(f)||!S(f))return;if(_){if(r)_.touched=!0;else if(!_.loose){let e=t.style;_.loose=i.animationName!==`none`||i.backgroundImage!==`none`&&i.backgroundAttachment.includes(`fixed`)||!!e&&!!(e.transform||e.translate||e.rotate||e.scale)}}let p={x:f.left-v,y:f.top-b,w:f.width,h:f.height},m=M(i.clipPath,p);m&&(e.save(),e.clip(m));try{let n=te(i,p);n?ne(e,p,n,()=>k(t,i,f,p,c,u,s===`inline`)):k(t,i,f,p,c,u,s===`inline`)}finally{m&&e.restore()}},E=(t,a,o)=>{let s=t.backgroundClip!==`text`,l=s?t.backgroundColor:``;if(s&&i(l)&&(e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o()),e.fillStyle=l,e.fill()),s&&t.backgroundImage!==`none`){let n={...a};c&&(n.x=Math.max(a.x,c.left-v),n.y=Math.max(a.y,c.top-b),n.w=Math.min(a.x+a.w,c.right-v)-n.x,n.h=Math.min(a.y+a.h,c.bottom-b)-n.y);let r=t.backgroundAttachment.includes(`fixed`)?{x:-v,y:-b,w:innerWidth,h:innerHeight}:a;e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,o()),e.clip(),D(e,t,r,n,p),e.restore()}if(t.borderWidth!==`0px`){let s=ie.map(e=>({width:parseFloat(t[`border${e}Width`])||0,line:t[`border${e}Style`],color:t[`border${e}Color`]})),[c,l,u,d]=s.map(e=>e.width),f=s.every(e=>e.width===c&&e.line===s[0].line&&e.color===s[0].color),p=[[a.x,a.y],[a.x+a.w,a.y],[a.x+a.w,a.y+a.h],[a.x,a.y+a.h]],m=[[a.x+d,a.y+c],[a.x+a.w-l,a.y+c],[a.x+a.w-l,a.y+a.h-u],[a.x+d,a.y+a.h-u]];s.forEach(({width:t,line:s,color:c},l)=>{if(!(!(t>0)||s===`none`||!i(c)||f&&l>0)){if(e.save(),e.beginPath(),f)e.roundRect(a.x+t/2,a.y+t/2,a.w-t,a.h-t,r(o(),t/2));else{let[t,r,i,s]=[p[l],p[(l+1)%4],m[(l+1)%4],m[l]];n(o())&&(e.roundRect(a.x,a.y,a.w,a.h,o()),e.clip(),e.beginPath());for(let[n,a]of[N(t,s),N(r,i),N(i,r),N(s,t)])e.lineTo(n,a);e.clip(),e.beginPath();let c=[(t[0]+s[0])/2,(t[1]+s[1])/2],u=[(r[0]+i[0])/2,(r[1]+i[1])/2];e.moveTo(...N(c,u)),e.lineTo(...N(u,c))}e.lineWidth=t,e.strokeStyle=c,e.setLineDash(s===`dashed`?[4,3]:[]),e.stroke(),e.restore()}})}},k=(n,r,i,o,s,c,l)=>{let d,_=()=>d??=t(r,i.width,i.height),x=/blur\(([\d.]+)px\)/.exec(r.backdropFilter);x&&ee(e,o,_(),Number(x[1])),e.globalAlpha=s;let S=l?n.getClientRects():void 0;if(S&&S.length>1){let n=(r.boxDecorationBreak||r.getPropertyValue(`-webkit-box-decoration-break`))===`clone`,i=r.direction===`rtl`,a=0;for(let e of S)a+=e.width;let o=0;for(let s of S){let c={x:s.left-v,y:s.top-b,w:s.width,h:s.height};e.save(),e.beginPath(),e.rect(c.x,c.y,c.w,c.h),e.clip(),n||(c.x-=i?a-o-s.width:o,c.w=a),o+=s.width;let l;E(r,c,()=>l??=t(r,c.w,c.h)),e.restore()}}else E(r,o,_);if(n instanceof SVGSVGElement){y(e,n,r.color,o,p,m);return}if(n instanceof HTMLCanvasElement){n.width&&n.height&&u(n)&&e.drawImage(n,o.x,o.y,o.w,o.h);return}if(n instanceof HTMLImageElement){let t=n.currentSrc||n.src;if(!t)return;let i=n.complete&&n.naturalWidth&&u(n,t)?n:h(t);f(i,p)&&u(i,t)&&g(e,i,i.naturalWidth,i.naturalHeight,o,_(),r);return}if(n instanceof HTMLVideoElement){n.readyState>=2&&n.videoWidth&&u(n,n.currentSrc)&&g(e,n,n.videoWidth,n.videoHeight,o,_(),r);return}let C=n!==a&&r.overflow!==`visible`&&n!==document.body&&n!==document.documentElement;C&&(e.save(),e.beginPath(),e.roundRect(o.x,o.y,o.w,o.h,_()),e.clip()),c(),C&&e.restore()};T(a,1);for(let e=0;e<x.length;e++){if(l){let t=x[e].element.getBoundingClientRect();if(!(t.right>l.left&&t.left<l.right&&t.bottom>l.top&&t.top<l.bottom))continue}T(x[e].element,x[e].opacity,!0)}e.globalAlpha=1}function ce(e,t,{omega:n,zeta:r},i){let a=e.x-t;if(r>.9995){let r=e.v+n*a,o=Math.exp(-n*i);e.x=t+(a+r*i)*o,e.v=(e.v-n*r*i)*o}else{let o=n*Math.sqrt(1-r*r),s=(e.v+r*n*a)/o,c=Math.exp(-r*n*i),l=Math.cos(o*i),u=Math.sin(o*i),d=(a*l+s*u)*c;e.x=t+d,e.v=c*o*(s*l-a*u)-r*n*d}let o=Math.max(1,Math.abs(t)),s=Math.abs(e.x-t)<5e-4*o&&Math.abs(e.v)<.005*o;return s&&(e.x=t,e.v=0),!s}var F={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},I={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},L={...F,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},R={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},z={...F,stack:3.5,hold:.5};({...L}),z.stack,z.hold;var B={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},V={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},le={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function ue(e){return le.on?Math.min(Math.max(le.reach*e,le.reachMin),Math.max(le.reachMin,le.reachMax)):0}var de=new WeakSet;function fe(e,t,n=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*n/t+1)):0}var H=(e,t,n)=>e+(t-e)*n,U=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),pe=(e,t,n)=>{let r=U((n-e)/(t-e));return r*r*(3-2*r)},me=e=>!!e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function he(e){for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(me(e))return e}return getComputedStyle(document.documentElement).colorScheme.includes(`dark`)?`black`:`white`}var ge=[`uDrops[0]`,`uDrops[1]`,`uDrops[2]`,`uDrops[3]`],_e=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ve=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ye=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function be(){let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let n=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},r=n(t.VERTEX_SHADER,_e),i=n(t.FRAGMENT_SHADER,ye),a=t.createProgram();if(!r||!i||!a)return null;if(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){for(let e of[r,i])t.getShaderParameter(e,t.COMPILE_STATUS)||console.warn(`[liquid-glass] shader failed to compile`,t.getShaderInfoLog(e));return null}t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let o=t.getAttribLocation(a,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0);let s=()=>{let e=document.createElement(`canvas`);return{canvas:e,ctx:e.getContext(`2d`)}},c=e=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e?t.LINEAR_MIPMAP_LINEAR:t.LINEAR)},l=e=>{let n=t.createTexture();return t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),c(e),e&&t.generateMipmap(t.TEXTURE_2D),n},u=s(),d=(e,n,r,i)=>e.tex&&e.w===n&&e.h===r?(t.bindTexture(t.TEXTURE_2D,e.tex),!1):(e.tex&&t.deleteTexture(e.tex),e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),c(i),t.texStorage2D(t.TEXTURE_2D,i?Math.floor(Math.log2(Math.max(n,r)))+1:1,t.RGBA8,n,r),e.w=n,e.h=r,!0),f=(e,n,r,i)=>{let a=n.width,o=n.height;if(d(e,a,o,r)&&(i=null),i&&u.ctx){let e=Math.min(a,Math.max(u.canvas.width,i.w)),r=Math.min(o,Math.max(u.canvas.height,i.h));(u.canvas.width!==e||u.canvas.height!==r)&&(u.canvas.width=e,u.canvas.height=r),i={x:Math.min(i.x,a-e),y:Math.min(i.y,o-r),w:e,h:r};let s=u.ctx;s.globalCompositeOperation=`copy`,s.imageSmoothingEnabled=!1,s.drawImage(n,i.x,i.y,i.w,i.h,0,0,i.w,i.h),t.texSubImage2D(t.TEXTURE_2D,0,i.x,o-i.y-i.h,t.RGBA,t.UNSIGNED_BYTE,u.canvas)}else i=null,t.texSubImage2D(t.TEXTURE_2D,0,0,0,t.RGBA,t.UNSIGNED_BYTE,n);return r&&t.generateMipmap(t.TEXTURE_2D),i??null},p=s(),m=s();if(!p.ctx||!m.ctx)return null;let h=new Map,g=0,_=(e,t)=>{let n=s();return n.canvas.width=e,n.canvas.height=t,n},v=(e,t,n,r)=>{let i=`${e}x${t}|${n}x${r}`,a=h.get(i);if(!a){if(h.size>=12){let e=``,t=1/0;for(let[n,r]of h)r.used<t&&([e,t]=[n,r.used]);let n=h.get(e);for(let e of n?[n.back,n.front]:[])e&&(e.canvas.width=e.canvas.height=0);h.delete(e)}h.set(i,a={back:_(e,t),front:null,used:0})}return n&&!a.front&&(a.front=_(n,r)),a.used=++g,a},y={most:2},b=(e,t)=>{let n=e.refraction;if(!n||e.blob?.material||U(n.blurMix??1)<1)return 0;let r=Math.max(0,n.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return r>0?U(Math.floor(Math.log2(r*.8)-.5),0,y.most):0},x=new Map,S=s();if(!S.ctx)return null;let C=[],w=new Map,T=.5,E=new Set,D=.25,O=document.createElement(`canvas`),k=O.getContext(`2d`,{willReadFrequently:!0}),ee=e=>{if(!k)return null;let t=Math.max(1,Math.round(e.width*D)),n=Math.max(1,Math.round(e.height*D));return(O.width<t||O.height<n)&&(O.width=Math.max(O.width,t),O.height=Math.max(O.height,n)),k.globalCompositeOperation=`copy`,k.imageSmoothingQuality=`high`,k.drawImage(e,0,0,e.width,e.height,0,0,t,n),k.getImageData(0,0,t,n).data},te=(e,t)=>{if(e.length!==t.length)return!0;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-t[n])>2)return!0;return!1},A,j=()=>{if(A!==void 0)return A;A=null;let e=n(t.FRAGMENT_SHADER,ve),i=t.createProgram(),s=t.createFramebuffer();return!e||!i||!s||(t.attachShader(i,r),t.attachShader(i,e),t.bindAttribLocation(i,o,`a`),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))?null:(t.useProgram(i),t.uniform1i(t.getUniformLocation(i,`uWas`),4),t.uniform1i(t.getUniformLocation(i,`uNext`),5),t.useProgram(a),A={program:i,at:t.getUniformLocation(i,`uMix`),fbo:s,sure:!1})},ne=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},re=(e,n,r,i)=>{let o=j();if(!o)return ne(e);if(t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,e.was.tex),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,e.next.tex),t.activeTexture(t.TEXTURE2),d(e.pic,e.w,e.h,!0),t.bindFramebuffer(t.FRAMEBUFFER,o.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.pic.tex,0),!o.sure&&(o.sure=!0,t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE))return t.bindFramebuffer(t.FRAMEBUFFER,null),A=null,ne(e);t.viewport(0,0,e.w,e.h),t.useProgram(o.program),t.uniform4f(o.at,e.dx,e.dy,n,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(a),t.viewport(0,0,r,i),t.generateMipmap(t.TEXTURE_2D)},M=!1,ie=!1,N={back:l(!0),front:l(!1)};t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,N.front),t.activeTexture(t.TEXTURE0);let P={reach:48,after:600};t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(t.getUniformLocation(a,`uBack`),0),t.uniform1i(t.getUniformLocation(a,`uFront`),1),t.uniform1i(t.getUniformLocation(a,`uAround`),2);let ae={area:15e4,sigma:5,texel:2.5,most:3};t.uniform1i(t.getUniformLocation(a,`uFrostPic`),3);let oe=t.getUniformLocation(a,`uFrostPass`),se=0,z={tex:null,fbo:null,w:0,h:0,broken:!1},me=(e,n)=>{if(z.broken)return!1;if(z.tex&&z.w>=e&&z.h>=n)return!0;let r=Math.max(z.w,e),i=Math.max(z.h,n);return z.tex&&t.deleteTexture(z.tex),z.tex=t.createTexture(),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,z.tex),c(!1),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,r,i),z.fbo??=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,z.fbo),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,z.tex,0),z.broken=t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),z.w=r,z.h=i,!z.broken},he=new Map,be=e=>(he.has(e)||he.set(e,t.getUniformLocation(a,e)),he.get(e)??null),Se=[],W=[],Ce=[],G=(e,t,n,r,i)=>{W.push(e),Ce.push(n===void 0?1:r===void 0?2:i===void 0?3:4),Se.push(t,n??0,r??0,i??0)},we=new Map,Te=()=>{for(let e=0;e<W.length;e++){let n=e*4,r=Se[n],i=Se[n+1],a=Se[n+2],o=Se[n+3],s=we.get(W[e]);if(s&&s[0]===r&&s[1]===i&&s[2]===a&&s[3]===o)continue;s?[s[0],s[1],s[2],s[3]]=[r,i,a,o]:we.set(W[e],s=[r,i,a,o]);let c=be(W[e]);Ce[e]===1?t.uniform1f(c,r):Ce[e]===2?t.uniform2f(c,r,i):Ce[e]===3?t.uniform3f(c,r,i,a):t.uniform4f(c,r,i,a,o)}},Ee=new WeakMap,K=new Set,q=window.matchMedia(`(prefers-reduced-motion: reduce)`),J=!1,De=document.createElement(`canvas`);De.width=De.height=1;let Y=De.getContext(`2d`,{willReadFrequently:!0}),Oe=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ke=new Map,Ae=e=>{if(!Y)return[1,1,1,1];let t=Oe.test(e)&&!/currentcolor/i.test(e),n=t?ke.get(e):void 0;if(n)return[n[0],n[1],n[2],n[3]];let r=document.createElement(`span`);r.style.color=e,document.body.appendChild(r);let i=getComputedStyle(r).color;r.remove(),Y.clearRect(0,0,1,1),Y.fillStyle=i,Y.fillRect(0,0,1,1);let[a,o,s,c]=Y.getImageData(0,0,1,1).data;return t&&(ke.size>400&&ke.clear(),ke.set(e,[a/255,o/255,s/255,c/255])),[a/255,o/255,s/255,c/255]},X={x:0,y:0,active:!1,moved:!1,mix:0},Z={x:0,y:0,over:null,id:-1},je=new Map,Me=!1,Ne=e=>e.canvas.parentElement,Pe=e=>!!e.blob&&Math.abs(Z.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(Z.y-(e.sy+e.blob.y))<=e.blob.hy,Fe=(e,t)=>{if((Math.abs(Z.x-t.sx)>t.hx||Math.abs(Z.y-t.sy)>t.hy)&&!Pe(t))return!1;if(t.free)return!0;let n=Ne(e);return!!n&&Z.over instanceof Node&&n.contains(Z.over)&&!n.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)},Ie=e=>{let t=Ne(e);for(let[n,r]of je){let i=Ne(n);if(n!==e&&!r.free&&n.visible&&t&&i&&i!==t&&t.contains(i)&&Fe(n,r))return!1}return!0},Le=(e,t,n)=>{let r=je.get(e);if(!r)return!1;let i=r.press||r.key,a=B.on&&i?B.press:0;if(n){let e=r.glow.x!==a;return r.glow.x=a,r.glow.v=0,e}return ce(r.glow,a,i?{omega:2*Math.PI/Math.max(B.rise,.01),zeta:U(1-B.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(B.fade,.01),zeta:1},t)},Re=`:is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])`,ze=new Map,Be=(e,t=!1)=>{if(t)return{...Be(e),...R};if(e<=0)return F;if(e>=1)return L;let n={...F};for(let t of Object.keys(n))n[t]=H(F[t],L[t],e);return n},Q=(e,t,n,r,i,a=!1,o=!1)=>{let s=Ne(e);if(!s)return null;let c=ze.get(e);c||ze.set(e,c={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let l=s.getBoundingClientRect();c.glow.x<.08&&(c.spread.x=c.spread.v=0),c.x=t===void 0?0:U(t-(l.left+l.width/2),-l.width/2,l.width/2),c.y=n===void 0?0:U(n-(l.top+l.height/2),-l.height/2,l.height/2),c.choice=!!r,c.halo=a,c.brief=o,c.height=(r??i??s).offsetHeight,c.small=r?0:1-pe(2,2.4,(i??s).offsetWidth/Math.max(c.height,1));let u=Be(c.small,c.brief);return c.level=Math.min(Math.max(c.glow.x,0)+(r?u.select:1),u.stack),c.hold=u.hold,$(),c},Ve=(e,t,n)=>{let r=ze.get(e);if(!r)return!1;if(n){let e=r.glow.x!==0;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,e}let i=r.by!==-1||r.key||r.hold>0,a=r.hold>0;r.hold=Math.max(0,r.hold-t);let o=Be(r.small,r.brief),s=ce(r.glow,i?r.level:0,{omega:i?o.riseSpeed:o.fadeSpeed,zeta:1},t),c=ce(r.spread,i||r.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},t);return a||s||c&&r.glow.x>.004},He=e=>{let t=ze.get(e);if(!t||t.glow.x<=.004)return;let n=Be(t.small,t.brief),r=Math.max(.5,e.grow??1),i=U(t.spread.x),a=t.choice?n.selectReach+n.selectSpread*i:n.reach+n.spread*i;return{x:t.x/r,y:t.y/r,r:t.height*a,amount:Math.max(0,t.glow.x)*n.amount,blob:1,halo:t.halo?{around:`body`,amount:n.halo}:void 0}},Ue=new Map,We=e=>{let t=Ue.get(e);return t||Ue.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:``,scaled:``}),t},Ge=(e,t)=>{let n=e.getBoundingClientRect();return{x:n.left+n.width/2-t.x.x,y:n.top+n.height/2-t.y.x}},Ke=(e,t)=>{t.by=null,e.held=!1},qe=(e,t,n)=>{let r=Ue.get(e);if(!r&&e.grow===void 0)return!1;let i=Ne(e);if(!i)return!1;let a=r??We(e);a.by&&(e.pull!==!0||!V.on)&&Ke(e,a);let o=1,s=1,c=!1;if(n)a.x.x=a.x.v=a.y.x=a.y.v=a.driftX=a.driftY=0;else if(a.by||a.x.x!==0||a.y.x!==0||a.x.v!==0||a.y.v!==0||a.driftX!==0||a.driftY!==0){let e=Math.max(i.offsetWidth,1),n=Math.max(i.offsetHeight,1),r=Math.max(e,n),l=r<=V.smallUntil,u=0,d=0,f=a.by;if(f){let o=Ge(i,a),s=l?f.nowX-f.x-(o.x-f.cx):f.nowX-U(f.nowX,o.x-e/2,o.x+e/2),c=l?f.nowY-f.y-(o.y-f.cy):f.nowY-U(f.nowY,o.y-n/2,o.y+n/2),p=l?V.smallReach+V.smallReachPerPx*r:Math.min(V.reachMax,V.reach+V.reachPerPx*r);u=fe(s,p,V.resistance),d=fe(c,p,V.resistance),t>0&&(a.driftX+=((o.x-f.lastX)/t-a.driftX)*Math.min(1,t*V.driftIn),a.driftY+=((o.y-f.lastY)/t-a.driftY)*Math.min(1,t*V.driftIn)),f.lastX=o.x,f.lastY=o.y}else a.driftX=Math.abs(a.driftX)<1?0:a.driftX*Math.exp(-t*V.driftOut),a.driftY=Math.abs(a.driftY)<1?0:a.driftY*Math.exp(-t*V.driftOut);let p=f?{omega:2*Math.PI/(V.follow+V.followPerPx*f.size),zeta:1}:{omega:2*Math.PI/V.release,zeta:1-V.releaseBounce},m=ce(a.x,u,p,t),h=ce(a.y,d,p,t),g=l?V.smallStretchMax:V.stretchMax,_=(e,t,n)=>Math.min(g,V.stretch*Math.abs(e.x)/t+V.stretchPerSpeed*Math.abs(e.v)+V.stretchPerDrift*Math.abs(n)),v=_(a.x,e,a.driftX),y=_(a.y,n,a.driftY);o=(1+v)/Math.sqrt(1+y),s=(1+y)/Math.sqrt(1+v),c=!!f||m||h||a.driftX!==0||a.driftY!==0}let l=Math.abs(a.x.x)>.01||Math.abs(a.y.x)>.01,u=`${a.x.x.toFixed(3)}px`,d=`${a.y.x.toFixed(3)}px`,f=l?a.own?`calc(${a.own[0]} + ${u}) calc(${a.own[1]??`0px`} + ${d})`:`${u} ${d}`:``,p=e.grow??1,m=Math.abs(o-1)<1e-4&&Math.abs(s-1)<1e-4,h=m?p===1?``:p.toFixed(4):`${(p*o).toFixed(5)} ${(p*s).toFixed(5)}`;(f!==a.moved||h!==a.scaled)&&(c=!0),f!==a.moved&&(i.style.translate=a.moved=f),h!==a.scaled&&(i.style.scale=a.scaled=h);let g=e.pulled??={x:0,y:0,sx:1,sy:1};return g.x=l?a.x.x:0,g.y=l?a.y.x:0,g.sx=m?1:o,g.sy=m?1:s,c},Je=e=>{let t=X.x-e.screenX,n=X.y-e.screenY,r=Math.hypot(t,n),i=e.cursorLight?X.mix:0;return{aim:i>0&&r>.5?Math.round(360/Math.PI*Math.atan2(n,t))*Math.PI/360:-Math.PI/2,mix:i}},Ye=(e,t)=>{let n=B.on&&t.pointerLight!==!1?U(e.glow.x):0;if(n<=0)return null;let r=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],i=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),a=U(B.size*2*i,B.sizeMin,Math.max(B.sizeMin,B.sizeMax));return[e.x,e.y,a,n*U(H(B.strengthDark,B.strength,pe(.25,.6,r)))]},Xe=Array.from({length:4},(e,t)=>[`uNear`,`uNearShape`,`uNearTint`,`uNearLine`,`uNearLook`,`uNearShade`,`uNearMirror`,`uNearGlow`,`uNearLight`].map(e=>`${e}[${t}]`)),Ze=Array.from({length:4},(e,t)=>`uNearPair[${t}]`),Qe=Xe[0].length*4+2,$e=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*U((1-e.refraction.frost)/.4):0,et=e=>{let t=e.reflection?U(e.reflection.height*I.reach,I.reachMin,Math.max(I.reachMin,I.reachMax)):0;return{deep:Math.max(.01,I.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:$e(e)>0&&e.reflection?t:0,soft:Math.max(0,I.soft)*t}},tt=new Map,nt=new Set,rt=!1,it=(e,t)=>{let n=Ne(e);if(!n||!t||t.width<2||t.height<2)return null;let r=t.scale&&t.scale>0?t.scale:1,i=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),a=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:n,g:r,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*r,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*r,hy:Math.max(t.hy,.5*t.unit)*r,r:i*r,fr:Math.min(Math.max(i,a),Math.max(0,Math.min(t.hx,t.hy)-.5))*r,rest:120*t.unit*r,du:t.unit*r}},at=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,ot=(e,t,n,r,i)=>{let a=1/e.du,o=t.m,s=o.refraction,c=o.border?Math.max(0,o.borderWidth??1):0,l=o.border??o.color;i.push((t.x-e.sx)*a,(t.y-e.sy)*a,t.hx*a,t.hy*a),i.push(t.r*a,t.fr*a,Math.max(n*a,.001),Math.max(o.bevel,2)*t.du*a),i.push(o.color[0],o.color[1],o.color[2],s?U(s.frost):0),i.push(l[0],l[1],l[2],c>0?U(o.borderAlpha??1):0),i.push((s?.refract??0)*t.du*a,+!!s,c*t.g*a,Je(o).aim),i.push(o.shadow*o.strength,o.shadowSoftness*t.du*a,o.shadowOffset*t.du*a,t.du*a);let u=et(o),d=$e(e.m);i.push(u.deep*t.g*a,u.reach*t.g*a,u.soft*t.g*a,d>0?$e(o)/d:0);let f=o.glow??He(t.v);f?i.push((t.sx+f.x*t.g-e.sx)*a,(t.sy+f.y*t.g-e.sy)*a,f.r*t.g*a,Math.max(0,f.amount)):i.push(0,0,1,0);let p=je.get(t.v),m=p?Ye(p,o):null;m?i.push((t.sx+m[0]*t.g-e.sx)*a,(t.sy+m[1]*t.g-e.sy)*a,m[2]*t.g*a,m[3]):i.push(0,0,1,0);let[h,g]=[at(e.host),at(t.host)];i.push((h===g?e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING:g>h)?1:0,r)},st=e=>{let t=[],n=new Set;for(let r of K){if(r.button!==!0||!r.visible)continue;n.add(r);let i=e.get(r);i===void 0&&e.set(r,i=r.lens(!1));let a=it(r,i);a&&t.push(a)}nt=n;let r=new Set,i=new Set,a=new Set;for(let e of t){let n=[];for(let r of t){if(r===e||e.host.contains(r.host)||r.host.contains(e.host))continue;let t=ue(Math.min(e.rest,r.rest));if(t<=0)continue;let i=Math.max(Math.abs(r.x-e.x)-e.hx-r.hx,Math.abs(r.y-e.y)-e.hy-r.hy),a=t*(1-pe(.5,1,i/t));a>.05&&n.push({b:r,gap:i,k:a,join:(1-pe(t/4,t/2,i))*U(le.light)})}n.sort((e,t)=>e.gap-t.gap);let o=[],s=[];for(let{b:t,k:r,join:i}of n.slice(0,4))ot(e,t,r,i,o),s.push(t.host);let c=tt.get(e.v);((c?.length??0)!==o.length||o.some((e,t)=>e!==c[t]))&&r.add(e.v),o.length?(tt.set(e.v,o),a.add(e.v)):tt.delete(e.v);let l=e.v.near??[];(l.length!==s.length||s.some(e=>!l.includes(e)))&&(e.v.near=s.length?s:void 0,i.add(e.v))}for(let e of[...tt.keys()])a.has(e)||(tt.delete(e),r.add(e));return{changed:r,regrouped:i}},ct={grain:32,most:.85},lt=(e,t,n,r,i,a)=>{let o=t.refraction;if(!o?.part||a||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&le.on&&tt.get(e)?.length)return null;let s=t.unit,c=o.magnify>=0?1:1/(1+o.magnify),l=Math.max(t.hx,s/2)+2,u=Math.max(t.hy,s/2)+2,d=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*s,f=Math.max(o.blurCenter,o.blurEdge)+Math.log2(Math.max(s*n/2.27,.001)),p=2**(Math.ceil(Math.max(f,0))+2)+4,m=(e,t,r)=>{let i=Math.max(0,Math.floor(U(e*n,0,r)-p)),a=Math.min(r,Math.ceil(U(t*n,0,r)+p)),o=Math.min(r,Math.ceil((a-i)/ct.grain)*ct.grain);return[Math.max(0,Math.min(i,r-o)),o]},[h,g]=m(t.cx+Math.min(0,c*(t.bodyX-l))-d,t.cx+Math.max(0,c*(t.bodyX+l))+d,r),[_,v]=m(t.cy-c*u-d,t.cy+c*u+d,i);return g*v<ct.most*r*i?{x:h,y:_,w:g,h:v}:null},ut=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,dt={pad:3,most:.85},ft=(e,t,n,r,i,a)=>{if(i||a||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let o=e.unit,s=Math.max(e.hx/o,.5),c=Math.max(e.hy/o,.5),l=s,u=c,d=c;if(e.shadow*e.strength>0){let t=e.shadowSoftness,n=e.shadowOffset;if(!(t>0)||!Number.isFinite(n))return null;l=s+1.5*t,u=c+Math.max(0,t-n,1.5*t-1.6*n),d=c+Math.max(0,t+n,1.5*t+1.6*n)}let f=o*t,p=(e.cx+e.bodyX)/o,m=e.cy/o,h=Math.max(0,Math.floor((p-l)*f)-dt.pad),g=Math.min(n,Math.ceil((p+l)*f)+dt.pad),_=Math.max(0,Math.floor((m-u)*f)-dt.pad),v=Math.min(r,Math.ceil((m+d)*f)+dt.pad);return g>h&&v>_&&(g-h)*(v-_)<dt.most*n*r?{x:h,y:_,w:g-h,h:v-_}:null},pt=(n,r,i,a,o=!1,s=!1)=>{let c=a===void 0?n.lens(r):a,l=Ee.get(n);if(l||Ee.set(n,l={sent:[],box:``}),!c||c.width<2||c.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),l.sent.length=0;return}let u=`${c.left}|${c.top}|${c.width}|${c.height}`;if(u!==l.box){l.box=u;let e=n.canvas.style;e.left=`${c.left}px`,e.top=`${c.top}px`,e.width=`${c.width}px`,e.height=`${c.height}px`}let d=Math.min(window.devicePixelRatio||1,2),p=Math.max(2,Math.round(c.width*d)),h=Math.max(2,Math.round(c.height*d));(n.canvas.width!==p||n.canvas.height!==h)&&(n.canvas.width=p,n.canvas.height=h,l.sent.length=0);let g=c.unit,_=c.refraction,y=!0,D,O,k=!!_&&_.paint.length>1,A=b(c,d),ie=_?.part?lt(n,c,d,p,h,A):null;if(_){D=x.get(n),D||x.set(n,D={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let e=performance.now(),t=D.w===p&&D.h===h&&D.skip===A,r=ut(D.held,ie);X.active&&Math.abs(X.x-c.screenX)<=c.width/2+P.reach&&Math.abs(X.y-c.screenY)<=c.height/2+P.reach&&(D.near=e);let a=s&&e-D.near>P.after;if(y=!i&&t&&r&&(o||a||e-D.at<120),!y){let n=A?Math.max(2,Math.ceil(p/2**A)):p,i=A?Math.max(2,Math.ceil(h/2**A)):h,a=v(n,i,k?p:0,k?h:0);a.back.ctx.setTransform(1,0,0,1,0,0),a.back.ctx.clearRect(0,0,n,i),A?a.back.ctx.setTransform(n/c.width,0,0,i/c.height,0,0):a.back.ctx.setTransform(d,0,0,d,0,0),k&&a.front&&(a.front.ctx.setTransform(1,0,0,1,0,0),a.front.ctx.clearRect(0,0,p,h),a.front.ctx.setTransform(d,0,0,d,0,0)),y=_.paint(a.back.ctx,(a.front??m).ctx)===!1&&t&&r,y||(O=a,D.w=p,D.h=h,D.skip=A,D.at=e)}}Se.length=W.length=Ce.length=0;let ce=_?U((1-_.frost)/.4):0,F=c.strength*Math.max(0,c.tune?.mirror??1)*ce,L=F>.001?c.reflection:void 0;if(r&&c.reflection&&!L){let e=w.get(n);e&&(e.due=!0)}let R,V=!1,ue,de=-1;if(L){let e=w.get(n);e||(I.fade>0&&j(),w.set(n,e={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),ue=e;let t=e,a=U(L.height*I.reach,I.reachMin,Math.max(I.reachMin,I.reachMax)),o=Math.max(2,Math.ceil((c.width+2*a)*T)),s=Math.max(2,Math.ceil((c.height+2*a)*T)),l=performance.now();if((r||L.live&&i||e.w!==o||e.h!==s||e.reach!==a)&&(e.due=!0),!(e.due&&e.w&&n.around===`moving`&&!L.live)){if(e.due&&e.w&&M&&!L.live&&l-e.at<2e3)e.busy=!0;else if(e.due&&e.w&&l-e.at<400)e.timer||(e.timer=window.setTimeout(()=>{t.timer=0,w.get(n)===t&&(n.repaint=!0,$())},400-(l-e.at)));else if(e.due){e.due=!1,(S.canvas.width!==o||S.canvas.height!==s)&&(S.canvas.width=o,S.canvas.height=s);let t=S.ctx;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,o,s),t.setTransform(T,0,0,T,a*T,a*T),L.paint(t,a),R=e,e.since&&l-e.since>=e.over&&ne(e);let n=Math.max(0,L.live?Math.min(I.fade,400):I.fade),r=e.pic.tex!==null&&e.w===o&&e.h===s&&e.reach===a,i=n>0?ee(S.canvas):null;r&&i&&e.glance&&te(i,e.glance)&&j()?(V=!0,e.since=l,e.over=n,e.even=!!L.live,e.dx=(c.left-e.left)*T/o,e.dy=-(c.top-e.top)*T/s):r||(e.since=0),e.glance=i,e.w=o,e.h=s,e.at=l,e.left=c.left,e.top=c.top,e.reach=a,C.push(e),y=!1}}if(e.since){y=!1;let t=(l-e.since)/e.over;de=t>=1?1:e.even?t:.5-.5*Math.cos(Math.PI*t),t<1&&E.add(n)}G(`uAroundBox`,(e.left-c.left-e.reach)/g,(e.top-c.top-e.reach)/g,e.w/T/g,e.h/T/g),G(`uAroundScale`,T*g),G(`uReach`,a/g)}else G(`uAroundBox`,0,0,1,1),G(`uAroundScale`,1),G(`uReach`,0);G(`uTextured`,+!!_),G(`uRefract`,_?.refract??0),G(`uMag`,_?.magnify??0),G(`uDisp`,_?.dispersion??0),G(`uBlurCenter`,_?.blurCenter??0),G(`uBlurEdge`,_?.blurEdge??0),G(`uBlurShift`,Math.log2(Math.max(g*d/2.27,.001))),G(`uFrost`,_?.frost??0),G(`uBackSkip`,A),G(`uFrostBlur`,Math.max(0,_?.blur??0)/g),G(`uFrostMix`,U(_?.blurMix??1));let fe=Math.max(0,_?.radial??0);G(`uRadial`,fe*window.innerWidth/g,fe*window.innerHeight/g);let H=_?.bezel&&_.bezel.depth>0?_.bezel:void 0;G(`uBezel`,H?H.depth/g:0,H?H.bend/g:0,H?U(H.zoom??1,.25,8):1,H?Math.max(0,H.split??0):0),G(`uBezelShine`,H?U(H.shine??0):0),G(`uCssPx`,1/g),G(`uSize`,p,h),G(`uRoom`,Math.max(0,c.room?.x??0)*d,Math.max(0,c.room?.top??0)*d),G(`uUnit`,g*d),G(`uDevicePx`,1/(g*d)),G(`uCenter`,c.cx/g,c.cy/g),G(`uHalf`,Math.max(c.hx/g,.5),Math.max(c.hy/g,.5));let pe=Math.max(0,Math.min(c.radius,c.hx-.5,c.hy-.5)/g);G(`uRadius`,pe);let he=_?H?H.depth/g:c.band??0:0;G(`uBand`,he);let _e=e=>Math.min(Math.max(e,he),Math.max(0,(Math.min(c.hx,c.hy)-.5)/g));G(`uFieldRadius`,_e(pe));let[ve,ye,be,xe]=c.corners?c.corners.map(e=>Math.max(0,Math.min(e,c.hx-.5,c.hy-.5)/g)):[pe,pe,pe,pe];G(`uCorners`,ve,ye,be,xe),G(`uFieldCorners`,_e(ve),_e(ye),_e(be),_e(xe)),G(`uBodyX`,c.bodyX/g),G(`uDrop`,(c.droplet?.x??0)/g,(c.droplet?.r??0)/g,(c.droplet?.k??0)/g);let we=c.droplets,K=we?Math.min(ge.length,we.length):0;G(`uDropCount`,K);for(let e=0;e<K;e++)G(ge[e],we[e].x/g,we[e].y/g,we[e].r/g,we[e].k/g);let q=c.blob;G(`uBlob`,(q?.x??0)/g,(q?.y??0)/g,(q?.hx??0)/g,(q?.hy??0)/g),G(`uBlobShape`,(q?.r??0)/g,(q?.k??0)/g),G(`uBlobNeck`,(q?.neck?.x??0)/g,(q?.neck?.w??0)/g),G(`uBlobFade`,q?.fade?.amount??0,q?.fade?.reach??.5);let J=q?.material;G(`uBlobMat`,U(J?.frost??0),Math.max(0,J?.blur??0)/g,Math.max(.05,J?.bendCurve??1.6),.35*Math.max(.05,J?.bendDepth??1)),G(`uBlobLine`,Math.max(0,J?.borderWidth??0)/g,U(J?.borderAlpha??0),+!!J,U(J?.borderShade??1));let De=J?.color??c.color;G(`uBlobLook`,De[0],De[1],De[2],Math.max(0,J?.saturation??c.tune?.saturation??1)),G(`uBevel`,Math.max(c.bevel,2));let Y=c.tune??{};G(`uRim`,.55*c.strength*(Y.rim??1)),G(`uCaustic`,.08*c.strength*(Y.caustic??1)),G(`uInner`,.1*c.strength*(Y.inner??1)),G(`uTopRefl`,.3*c.strength*(Y.reflection??1)),G(`uTopBase`,.02*c.strength*(Y.reflection??1)),G(`uRimWidth`,Math.max(.05,Y.rimWidth??1)),G(`uFresnel`,.02*(Y.fresnel??1));let Oe=c.reflection?U(c.reflection.height*I.reach,I.reachMin,Math.max(I.reachMin,I.reachMax)):0,ke=Math.max(.01,I.depth)*Math.max(1,Math.min(c.hx,c.hy,Oe||1/0))/g;G(`uMirror`,U(I.line)*F,I.band*F,ke,U(I.dim)),G(`uSoft`,Math.max(0,I.soft)*Oe/g);let Ae=Math.max(I.near+I.mid+I.far,.001);G(`uSeen`,I.near/Ae,I.mid/Ae,I.far/Ae,Math.max(0,I.gain)),G(`uBounce`,Math.max(0,I.bounce),U(I.tint)*ce),G(`uFall`,Math.max(.05,I.fall)),G(`uUnder`,Math.max(0,I.under),Math.max(I.under+.001,I.underFull)),G(`uBendCurve`,Math.max(.05,Y.bendCurve??1.6)),G(`uEdgeBand`,.35*Math.max(.05,Y.bendDepth??1)),G(`uSaturation`,Math.max(0,Y.saturation??1)),G(`uFrostEdge`,Math.max(.05,Y.frostEdge??1)),G(`uShadow`,c.shadow*c.strength),G(`uShadowSoft`,c.shadowSoftness),G(`uShadowOffset`,c.shadowOffset),G(`uShadowFlush`,+!!c.shadowFlush),G(`uSurface`,...c.surface),G(`uColor`,...c.color),G(`uEdgeClear`,c.edgeClear),G(`uBorder`,...c.border??c.color);let Le=c.outline&&c.outline.alpha>0?Math.max(0,c.outline.width):0;G(`uBorderWidth`,c.border?(Math.max(0,c.borderWidth??1)+Le)/g:0),G(`uOutline`,...c.outline?.color??c.color,Le?U(c.outline.alpha):0),G(`uOutlineWidth`,Le/g),G(`uBorderAlpha`,U(c.borderAlpha??1));let{aim:Re,mix:ze}=Je(c);G(`uLightDir`,Math.cos(Re),Math.sin(Re)),G(`uLightMix`,ze);let Be=c.glow??He(n);G(`uGlow`,(Be?.x??0)/g,(Be?.y??0)/g,(Be?.r??0)/g,Math.max(0,Be?.amount??0)),G(`uGlowHalo`,Be?.halo?Be.halo.around===`blob`&&q?2:1:0,U(Be?.halo?.amount??0)),G(`uGlowBlob`,U(Be?.blob??1));let Q=je.get(n),Ve=c.lightOf&&c.lightOf!==n?je.get(c.lightOf):void 0;if(Ve)Q={...Ve,x:Ve.x+Ve.sx-Ve.bodyX-c.screenX,y:Ve.y+Ve.sy-c.screenY};else if(B.on&&c.pointerLight!==!1){if(!Q){let e=Ne(n);Q={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!e&&getComputedStyle(e).pointerEvents===`none`,sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},je.set(n,Q)}Q.sx=c.screenX+c.bodyX,Q.sy=c.screenY,Q.hx=c.hx,Q.hy=c.hy,Q.bodyX=c.bodyX,Q.blob=q?{x:q.x,y:q.y,hx:q.hx,hy:q.hy}:null;let e=Q.press||Z.id!==-1&&Fe(n,Q)&&Ie(n);e!==Q.press&&(Me=!0,e&&(Q.x=Z.x-c.screenX,Q.y=Z.y-c.screenY,Q.onBlob=Pe(Q)&&(Math.abs(Z.x-Q.sx)>Q.hx||Math.abs(Z.y-Q.sy)>Q.hy))),Q.press=e}let Ue=Q?Ye(Q,c):null;Ue?G(`uLight`,Ue[0]/g,Ue[1]/g,Ue[2]/g,Ue[3]):G(`uLight`,0,0,1,0);let We=n.button===!0&&le.on?tt.get(n):void 0,Ge=We?Math.min(4,We.length/Qe):0;G(`uNearCount`,Ge),Ge&&G(`uNearFade`,Math.max(.01,le.lightFade));for(let e=0;e<Ge;e++){let t=Xe[e];for(let n=0;n<t.length;n++){let r=e*Qe+n*4;G(t[n],We[r],We[r+1],We[r+2],We[r+3])}G(Ze[e],We[e*Qe+Qe-2],We[e*Qe+Qe-1])}if(y&&l.sent.length===Se.length&&Se.every((e,t)=>e===l.sent[t]))return;l.sent=Se.slice(),(e.width<p||e.height<h)&&(e.width=Math.max(e.width,p),e.height=Math.max(e.height,h)),t.viewport(0,0,p,h),t.activeTexture(t.TEXTURE0),D&&O?D.held=f(D.back,O.back.canvas,!0,ie):t.bindTexture(t.TEXTURE_2D,D?.back.tex??N.back),t.activeTexture(t.TEXTURE1),D&&O?.front&&k?f(D.front,O.front.canvas,!1):t.bindTexture(t.TEXTURE_2D,k&&D?.front.tex||N.front),R&&V?([R.pic,R.was]=[R.was,R.pic],t.activeTexture(t.TEXTURE5),f(R.next,S.canvas,!0)):R&&(t.activeTexture(R.since?t.TEXTURE5:t.TEXTURE2),f(R.since?R.next:R.pic,S.canvas,!0)),ue?.since&&(de>=1?ne(ue):re(ue,de,p,h)),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ue?.pic.tex||N.back),Te();let Ke=_&&!q?.material?Math.max(0,_.blur??0)*Math.min(1,Math.max(.05,Y.frostEdge??1))*d:0,qe=Ke>=ae.sigma&&4*c.hx*c.hy*d*d>=ae.area?Math.min(ae.most,Math.floor(Ke/ae.texel)):0,$e=qe>=2?Math.ceil(p/qe)+1:0,et=qe>=2?Math.ceil(h/qe)+1:0;if(qe>=2&&me($e,et)){let e=1/(qe*z.w),n=1/(qe*z.h);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,N.front),t.bindFramebuffer(t.FRAMEBUFFER,z.fbo),t.invalidateFramebuffer(t.FRAMEBUFFER,[t.COLOR_ATTACHMENT0]),t.viewport(0,0,$e,et),t.uniform4f(oe,1,qe,e,n),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,p,h),t.bindTexture(t.TEXTURE_2D,z.tex),t.uniform4f(oe,2,qe,e,n),se=2}else se&&=(t.uniform4f(oe,0,1,0,0),0);let nt=ft(c,d,p,h,Ge,!!Be?.halo);nt&&(t.enable(t.SCISSOR_TEST),t.scissor(nt.x,h-nt.y-nt.h,nt.w,nt.h)),t.drawArrays(t.TRIANGLES,0,3),n.ctx.clearRect(0,0,p,h),nt?(t.disable(t.SCISSOR_TEST),n.ctx.drawImage(e,nt.x,e.height-h+nt.y,nt.w,nt.h,nt.x,nt.y,nt.w,nt.h)):n.ctx.drawImage(e,0,e.height-h,p,h,0,0,p,h),n.drawn?.()},mt=new Set,ht=e=>{let t=!1;for(let n of[...mt])n(e)?t=!0:mt.delete(n);return t},gt=!1,_t=0,vt=e=>{let t=_t?Math.min((e-_t)/1e3,1/30):1/60;_t=e,gt=ht(t),gt?requestAnimationFrame(vt):_t=0},yt=()=>{!gt&&mt.size&&(gt=!0,requestAnimationFrame(vt))},bt=0,xt=0,St=e=>{if(bt=0,J)return;let t=xt?Math.min((e-xt)/1e3,1/30):1/60;xt=e;let n=q.matches,r=X.active&&!n?1:0,i=X.mix;X.mix+=(r-X.mix)*Math.min(1,t*6),Math.abs(X.mix-r)<.002&&(X.mix=r);let a=X.moved||X.mix!==i;X.moved=!1;let o=X.mix!==r;M=ie||o,ht(t)&&(o=M=!0);let s=le.on;if(!s&&tt.size){for(let e of tt.keys())e.near=void 0,e.dirty=!0;tt.clear()}let c=[],l=!1,u=!1,d=rt;rt=!1;for(let e of K){let r=e.step(t,n),i=qe(e,t,n),f=r||i,p=Le(e,t,n),m=Ve(e,t,n),h=p||m;(f||h)&&(o=M=!0);let g=s&&e.button===!0;g&&e.visible!==nt.has(e)&&(d=!0);let _=E.delete(e);if(!e.visible)continue;let v=e.repaint===!0;if(e.around===`changed`){let t=w.get(e);t&&l?u=!0:(e.around=void 0,t&&(l=_=t.due=!0))}if(f||h||e.dirty||v||a||_){let t=!(f||h||e.dirty||v||a),n=e.dirty;e.dirty=!1,e.repaint=!1;let r=!(f||h||n||v);g?c.push({v:e,refresh:n,repaint:f||n||v,kept:t,lightOnly:r}):pt(e,n,f||n||v,void 0,t,r)}}if(s&&(c.length||d)){let e=new Map;for(let t of c)e.set(t.v,t.v.lens(t.refresh));let{changed:t,regrouped:n}=st(e);for(let r of c)pt(r.v,r.refresh,r.repaint||n.has(r.v),e.get(r.v),r.kept,r.lightOnly&&!t.has(r.v)&&!n.has(r.v));for(let r of t)r.visible&&!c.some(e=>e.v===r)&&pt(r,!1,n.has(r),e.get(r))}if(Me&&(o=!0),Me=!1,o)for(let e of C)e.busy=!0;if(C.length=0,ie=o,o)$();else{bt||(xt=0);let e=!1;for(let[t,n]of w)n.busy&&(n.busy=!1,n.due=!0,n.at=0,t.repaint=!0,e=!0);e&&$()}(E.size||u)&&$()},$=()=>{!bt&&!J&&(bt=requestAnimationFrame(St))},Ct=()=>{for(let e of K)e.dirty=!0;$()},wt={at:0,timer:0,boxes:new Set,beside:new Set},Tt=()=>{let e=120-(performance.now()-wt.at);if(e>1){wt.timer=window.setTimeout(Tt,e);return}wt.timer=0,wt.boxes.clear();let t=!1;for(let e of wt.beside)K.has(e)&&(e.around=`changed`,t=!0);wt.beside.clear(),t&&$()};window.addEventListener(`scroll`,e=>{let t=e.target instanceof Element?e.target:null;if(t&&w.size){if(!wt.boxes.has(t)){wt.boxes.add(t);let e;for(let[n,r]of w){if(!n.visible||!r.w||wt.beside.has(n)||t.contains(n.canvas))continue;e??=t.getBoundingClientRect();let i=n.canvas.getBoundingClientRect();e.right>i.left-r.reach&&e.left<i.right+r.reach&&e.bottom>i.top-r.reach&&e.top<i.bottom+r.reach&&(wt.beside.add(n),n.around=`moving`)}}wt.at=e.timeStamp,wt.timer||=window.setTimeout(Tt,120)}},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(X.x=e.clientX,X.y=e.clientY,X.active=!0,X.moved=!0,$())},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{X.active=!1,X.moved=!0,$()}),window.addEventListener(`pointerdown`,e=>{if(!V.on||e.button!==0||q.matches||!(e.target instanceof Node)||de.has(e))return;let t=null,n=null;for(let r of K){let i=Ne(r);if(r.pull===!0&&i&&i.contains(e.target)&&!i.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(Ue.get(r)?.by)return;(!n||n.contains(i))&&(t=r,n=i)}}if(!t||!n)return;let r=We(t);if(!r.moved){let e=getComputedStyle(n).translate;r.own=!e||e===`none`?null:e.split(` `)}let i=Ge(n,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:i.x,cy:i.y,lastX:i.x,lastY:i.y,size:Math.max(n.offsetWidth,n.offsetHeight)},r.driftX=r.driftY=0,t.held=!0,$()},{passive:!0,capture:!0}),window.addEventListener(`pointermove`,e=>{for(let t of Ue.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,$())},{passive:!0,capture:!0});let Et=e=>{for(let[t,n]of Ue)n.by?.id===e.pointerId&&(Ke(t,n),$())};window.addEventListener(`pointerup`,Et,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,Et,{passive:!0,capture:!0});let Dt=()=>{X.moved=!0,$()};window.addEventListener(`pointermove`,e=>{B.on&&e.pointerId===Z.id&&(Z.x=e.clientX,Z.y=e.clientY,Z.over=e.target,Dt())},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{B.on&&e.button===0&&!de.has(e)&&(Z.x=e.clientX,Z.y=e.clientY,Z.over=e.target,Z.id=e.pointerId,Dt())},{passive:!0,capture:!0});let Ot=e=>{if(e.pointerId===Z.id){Z.id=-1;for(let e of je.values())e.press=!1;Dt()}};window.addEventListener(`pointerup`,Ot,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,Ot,{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,e=>{if(e.button!==0||de.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(Re):null,n=t&&!t.matches(`[data-disabled], [aria-disabled="true"]`)?t:null,r=null,i=null;for(let t of K){let a=Ne(t);a&&!a.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&((t.button===!0?!(t.pressArea??a).contains(e.target):!n||t.choices===!1||!t.visible||!a.contains(n))||(!i||i.contains(a))&&(r=t,i=a))}let a=r&&Q(r,e.clientX,e.clientY,r.button===!0?void 0:n??void 0);a&&(a.by=e.pointerId)},{passive:!0,capture:!0});let kt=e=>{for(let t of ze.values())t.by===e.pointerId&&(t.by=-1,$())};window.addEventListener(`pointerup`,kt,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,kt,{passive:!0,capture:!0});let At=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&e.repeat)return;if(!t){for(let e of ze.values())e.key=!1;return $()}let n=document.activeElement;if(!n)return;let r=n.closest(Re),i=r&&!r.matches(`[data-disabled], [aria-disabled="true"]`)?r:null,a=null,o=null;for(let e of K){let t=Ne(e);if(t&&!t.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)){if(e.button===!0){if(!n.contains(e.canvas))continue;let t=Q(e);t&&(t.key=!0)}else i&&e.choices!==!1&&e.visible&&t.contains(i)&&(!o||o.contains(t))&&(a=e,o=t)}}if(a&&i){let e=i.getBoundingClientRect(),t=Q(a,e.left+e.width/2,e.top+e.height/2,i);t&&(t.key=!0)}$()};window.addEventListener(`keydown`,At,!0),window.addEventListener(`keyup`,At,!0),window.addEventListener(`focusout`,()=>{for(let e of ze.values())e.key=!1;$()},!0);let jt=e=>{if(e.key!==` `&&e.key!==`Enter`)return;let t=e.type===`keydown`;if(t&&(!B.on||e.repeat))return;let n=document.activeElement;for(let[e,r]of je){let i=t&&!r.free&&!!n&&n.contains(e.canvas);i&&!r.key&&!r.press&&(r.x=r.bodyX,r.y=0),r.key=i}$()};return window.addEventListener(`keydown`,jt,!0),window.addEventListener(`keyup`,jt,!0),window.addEventListener(`focusout`,()=>{for(let e of je.values())e.key=!1;$()},!0),new MutationObserver(Ct).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`data-theme`,`style`]}),new MutationObserver(Ct).observe(document.body,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,Ct),window.addEventListener(`resize`,Ct,{passive:!0}),e.addEventListener(`webglcontextlost`,()=>{J=!0;for(let e of K)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of Ue){let n=Ne(e);e.held=!1,n&&t.moved&&(n.style.translate=``),n&&t.scaled&&(n.style.scale=``)}Ue.clear(),yt(),xe=void 0}),{add:e=>{K.add(e),rt=!0,$()},remove:e=>{K.delete(e),je.delete(e),ze.delete(e),e.button===!0&&(rt=!0,$()),tt.delete(e),nt.delete(e),e.near=void 0;let n=Ue.get(e);if(n){Ue.delete(e),e.held=!1;let t=Ne(e);t&&n.moved&&(t.style.translate=``),t&&n.scaled&&(t.style.scale=``)}let r=w.get(e);r&&(w.delete(e),E.delete(e),clearTimeout(r.timer),t.deleteTexture(r.pic.tex),t.deleteTexture(r.was.tex),t.deleteTexture(r.next.tex));let i=x.get(e);i&&(x.delete(e),t.deleteTexture(i.back.tex),t.deleteTexture(i.front.tex))},wake:$,light:(e,t)=>{e.button===!0||t?.press?Q(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):Q(e,void 0,void 0,t?.on??Ne(e)??void 0,void 0,!1,t?.brief)},lit:e=>(ze.get(e)?.glow.x??0)>.004||(je.get(e)?.glow.x??0)>.004,drive:e=>(mt.add(e),J?yt():$(),()=>void mt.delete(e)),resolveColor:Ae}}var xe;function Se(){return typeof window>`u`?null:(xe===void 0&&(xe=be()),xe)}var W={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Ce=120,G=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,we=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Te=.19;function Ee(e,t,n,r){let i=r=>r*e*Math.exp(-r/n)+t*Math.exp(-2*r/n);if(e*n/Math.E+t*Math.exp(-96/n)<Te)return 0;if(i(r)>=Te)return r;let a=Math.min(n,r);if(i(a)<Te)return a;let o=r;for(let e=0;e<24;e++){let e=(a+o)/2;i(e)>=Te?a=e:o=e}return o}var K;function q(){if(K!==void 0)return K;K=null;let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement(`canvas`),r=n.getContext(`2d`);if(!t||!r)return null;let i=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},a=i(t.VERTEX_SHADER,G),o=i(t.FRAGMENT_SHADER,we),s=t.createProgram();if(!a||!o||!s)return null;if(t.attachShader(s,a),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){for(let e of[a,o])t.getShaderParameter(e,t.COMPILE_STATUS)||console.warn(`[liquid-glass] gather shader failed to compile`,t.getShaderInfoLog(e));return null}t.useProgram(s),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let c=t.getAttribLocation(s,`aPos`);t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(s,`uPage`),0);let l={};for(let e of[`uRes`,`uDpr`,`uO`,`uSpan`,`uReach`,`uScale`,`uGather`,`uHaze`,`uFront`,`uWidth`,`uRing`,`uLean`,`uWave`,`uSplit`,`uKeep`,`uKeepR`,`uKeepSoft`])l[e]=t.getUniformLocation(s,e);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-glass-gather`,``),e.style.cssText=`position:fixed;z-index:2147482999;pointer-events:none;margin:0`,e.addEventListener(`webglcontextlost`,()=>{J?.end(),K=null}),K={canvas:e,gl:t,at:l,tex:null,tw:0,th:0,picture:n,ctx:r},K}var J=null;function De(e,t,n,r){if(!Y())return null;let i=Se(),a=q();if(!i||!a)return null;let{canvas:o,gl:s,at:c,picture:l,ctx:u}=a,d=Math.max(120,t.span??W.span),f=d*W.reach,p=Math.max(0,Math.floor(e.x-f)),m=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-f)),h=Math.min(innerWidth,Math.ceil(e.x+f)),g=Math.min(innerHeight,Math.ceil(e.y+f)),_=h-p,v=g-m;if(_<8||v<8)return null;let y=Math.min(2,devicePixelRatio||1),b=J?.gather??0;J?.end();let x=e=>e.hasAttribute(`data-glass-skip`)||!!t.skip?.(e),S=!1,C=()=>{S=!1,u.setTransform(y,0,0,y,0,0),u.fillStyle=he(document.body),u.fillRect(0,0,_,v),se(u,document.body,{origin:{left:p,top:m},region:{left:p,top:m,right:h,bottom:g},skip:x,onStale:()=>void(S=!0)}),s.texSubImage2D(s.TEXTURE_2D,0,0,0,s.RGBA,s.UNSIGNED_BYTE,l),s.generateMipmap(s.TEXTURE_2D)},w=()=>document.getAnimations().some(e=>{if(e.playState!==`running`)return!1;let t=e.effect?.target;if(!t)return!1;for(let e=t;e;e=e.parentElement)if(x(e))return!1;let n=t.getBoundingClientRect();return n.width>0&&n.height>0&&n.right>p&&n.left<h&&n.bottom>m&&n.top<g});l.width=Math.round(_*y),l.height=Math.round(v*y),o.width=l.width,o.height=l.height,o.style.left=`${p}px`,o.style.top=`${m}px`,o.style.width=`${_}px`,o.style.height=`${v}px`,s.viewport(0,0,o.width,o.height),s.activeTexture(s.TEXTURE0),!a.tex||a.tw!==l.width||a.th!==l.height?(a.tex&&s.deleteTexture(a.tex),a.tex=s.createTexture(),s.bindTexture(s.TEXTURE_2D,a.tex),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texStorage2D(s.TEXTURE_2D,Math.floor(Math.log2(Math.max(l.width,l.height)))+1,s.RGBA8,l.width,l.height),a.tw=l.width,a.th=l.height):s.bindTexture(s.TEXTURE_2D,a.tex),C();let T=performance.now(),E=U(d/600,.25,1),D=.5*f/Math.sqrt(W.tight);s.uniform2f(c.uRes,_,v),s.uniform1f(c.uDpr,y),s.uniform2f(c.uO,e.x-p,e.y-m),s.uniform1f(c.uSpan,d),s.uniform1f(c.uReach,f),s.uniform1f(c.uScale,E),s.uniform1f(c.uWidth,D);let O=W.pull,k=W.falloff*d,ee=(t.haze??W.haze)*E;s.uniform2f(c.uLean,O,W.falloff),s.uniform4f(c.uWave,t.haze??W.haze,W.crest,W.trough,W.wake),s.uniform1f(c.uSplit,W.split);let te=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,A=Math.max(0,t.soft??0),j=``,ne=()=>{let e=t.keep?.getBoundingClientRect(),n=e?`${e.left},${e.top},${e.width},${e.height}`:``;if(!e||n===j)return;j=n,s.uniform4f(c.uKeep,e.left+e.width/2-p,e.top+e.height/2-m,e.width/2,e.height/2),s.uniform1f(c.uKeepR,Math.min(e.width/2,e.height/2,te));let r=t.keep instanceof HTMLElement&&t.keep.offsetWidth?e.width/t.keep.offsetWidth:1;s.uniform1f(c.uKeepSoft,A*r)};s.uniform4f(c.uKeep,0,0,0,0),s.uniform1f(c.uKeepR,0),s.uniform1f(c.uKeepSoft,0),ne();let re=performance.now(),M=!1,ie=()=>{},N=()=>{M||(M=!0,ie(),removeEventListener(`scroll`,P,{capture:!0}),removeEventListener(`resize`,N),o.remove(),J===ae&&(J=null))},P=()=>{r?.()||N()},ae={end:N,gather:b};J=ae;let oe=!0;return addEventListener(`scroll`,P,{capture:!0,passive:!0}),addEventListener(`resize`,N),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),document.body.appendChild(o),ie=i.drive(()=>{if(M)return!1;let i=performance.now();r?.()||(S?C():i-T>=Ce&&(T=i,w()&&C())),t.keep?.isConnected&&!r?.()&&ne();let a=n(i-re,b,f);if(!a)return N(),!1;ae.gather=a.gather;let l=a.ring>0?f:Ee(Math.abs(a.gather)*O,Math.abs(a.haze)*ee,k,f);if(l<=0)return oe||(oe=!0,s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT)),!0;oe=!1,s.uniform1f(c.uGather,a.gather),s.uniform1f(c.uHaze,a.haze),s.uniform1f(c.uFront,a.front),s.uniform1f(c.uRing,a.ring),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);let u=Math.max(0,Math.floor((e.x-p-l-1)*y)),d=Math.min(o.width,Math.ceil((e.x-p+l+1)*y)),h=Math.max(0,Math.floor((e.y-m-l-1)*y)),g=Math.min(o.height,Math.ceil((e.y-m+l+1)*y)),_=d-u<o.width||g-h<o.height;return _&&(s.enable(s.SCISSOR_TEST),s.scissor(u,o.height-g,Math.max(0,d-u),Math.max(0,g-h))),s.drawArrays(s.TRIANGLES,0,3),_&&s.disable(s.SCISSOR_TEST),!0}),{end:N,canvas:o}}function Y(){return typeof window>`u`||document.hidden||matchMedia(`(prefers-reduced-motion: reduce)`).matches?!1:!!Se()&&!!q()}var Oe=2;function ke(e,t={}){let n=0,r=0,i=0,a=0,o=!1,s=De(e,t,(e,t,o)=>({gather:n,haze:r,front:i*o,ring:a}),()=>o);return s&&{lean:(e,t=e)=>{n=U(e,0,Oe),r=U(t)},ripple:(e,t)=>{i=U(e),a=U(t,0,Oe)},still:()=>void(o=!0),end:s.end,canvas:s.canvas}}var Ae={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},X={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function Z(e){for(let t in Ae)if(Ae[t]===e)return X[t];return e}var je={colour:.6,blur:.35,trail:.5};function Me(e){let t={...e};return t.strength*=je.colour,t.rimStrength*=je.colour,t.hairlineOpacity*=je.colour,t.gatherGlow*=je.colour,t.blur*=je.blur,t.blurBehind*=je.trail,(e.palette===Ae.mono||e.palette===X.mono)&&(t.hairlineOpacity=0),t.palette=Z(e.palette),t}function Ne(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Ae.colorful};return e===`center`?{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Ae.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}:t}function Pe(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function Fe(e,t,n,r){let i=(e,t,n)=>{let r=1-e;return 3*r*r*e*t+3*r*e*e*n+e*e*e};return a=>{if(a<=0)return 0;if(a>=1)return 1;let o=0,s=1;for(let t=0;t<24;t++){let t=(o+s)/2;i(t,e,n)<a?o=t:s=t}return i((o+s)/2,t,r)}}var Ie=Fe(.22,1,.36,1),Le=[.22,1,.36,1],Re=Ie;function ze(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,i=e.easeY2??1;return t===.22&&n===1&&r===.36&&i===1?Ie:((t!==Le[0]||n!==Le[1]||r!==Le[2]||i!==Le[3])&&(Le=[t,n,r,i],Re=Fe(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),i)),Re)}var Be=Fe(.42,0,.58,1),Q=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function Ve(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var He=1.4,Ue=.22,We=.5,Ge=100,Ke=.45,qe=.2,Je=.55;function Ye(e,t,n,r,i,a,o){let s=Pe(i),c=Math.min(Math.max(e,0),1)*s,l=c-i.anticipation,u=Q(0,Math.max(i.anticipation,.001),c),d=Math.min(Math.max(l/i.travel,0),1),f=ze(i)(d),p=i.type===`center`,m=i.type===`horizontal`,h=p?1:He,g=t.x+t.w/2,_=t.y+t.h/2,v=Math.min(t.w,t.h)/2,y=m?t.h:t.w,b=p?0:Math.max(0,y/2-v),x=m?Math.PI/2:0,S=Math.cos(x),C=Math.sin(x),w=0;if(!p&&a){let e=m?a.y-_:a.x-g;w=Math.min(Math.max(e/Math.max(y/2,1),-1),1)}let T=w*y/2*i.orientation,E=w*i.orientation*Ke,D=x+E,O=Q(0,.45,f),k=Math.cos(D),ee=Math.sin(D),te=0;for(let e=0;e<4;e++){let t=(e&1?n:0)-g-T*S,i=(e&2?r:0)-_-T*C;te=Math.max(te,Math.hypot((k*t+ee*i)*h,-ee*t+k*i))}let A=te+(i.swell+60)*h,j=1-Q(qe,Je,d),ne=v+Math.max(i.launchGap,0),re=l<0?ne+i.inhale*(1-u):ne+(A+Ge-ne)*f,M=Math.min(We*Math.max(i.gatherGlow,0),1),ie=v-i.rimSoftness,N=te+(i.rimSoftness+i.swell)*h,P=o??Ve(),ae=Q(0,.1,f);return P.ox=g+T*ae*S,P.oy=_+T*ae*C,P.tilt=x+E*ae,P.spine=b*(1-O),P.radius=re,P.moved=f,P.squash=1+(h-1)*Q(0,.5,f),P.time=c,P.energy=Q(0,.05,d)*j,P.swell=i.swell*Q(0,.3,f),P.width=n,P.height=r,P.gravity=i.pull*u*(1-Q(0,Ue,l)),P.glow=l<0?M*u:(M+(1-M)*Q(0,.07,d))*j,P.clearRadius=ie+(N-ie)*Be((l-i.linger)/Math.max(i.rimFade,.01)),P.hairClearRadius=ie+(N-ie)*Be((l-i.linger-i.hairlineLinger)/Math.max(i.hairlineFade,.01)),P.rim=i.rimStrength*Q(0,.1,d)*(1-Q(.9,1,c/s)),P.sparkle=Q(0,Math.max(i.anticipation,.001)*.35,c),P.flying=Math.max(l,0),P.launched=l>0,P.hasCleared=re>A,P.ring=p,P.sideways=m,P.hold=p?v:0,P}var Xe=new Float32Array(21),Ze=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function Qe(e,t,n,r,i){let a=4*(Math.max(t/2-r,0)+Math.max(n/2-r,0)+.5*Math.PI*r),o=Xe;for(let t=0;t<7;t++){let n=Ze(t,12.9898,1.3),r=Ze(t,78.233,4.1),s=Ze(t,39.425,2.7),c=a*(t+.35*n)/7+e*(-22+44*r)*(1+2*i),l=a/7*(.2+.25*s),u=(.25+.3*i)*Math.sin(e*(1.1+1.2*n)*(1+i)+t*2.4);o[t*3]=c,o[t*3+1]=l,o[t*3+2]=(.2+2.6*r)*(1+u)}return o}var $e=.22,et=.3,tt=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function nt(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,i=e=>r*e%1,a=i(.5497004779);t.push({index:r,column:(i(.7548776662)*2-1)*.92,heading:i(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(i(.8191725134)),drift:15+50*i(.6710436067),sway:3+11*i(.4142135624),swayRate:2.5+3.5*i(.7320508076),twinkleRate:8+12*i(.2360679775),phase:i(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*i(.6457513111)),size:e.particleSize*(.55+.45*a*a),brightness:.3+.7*i(.6055512755),hop:.16+.14*i(.1231056256),hopOffset:i(.472135955)})}return t}function rt(e,t,n,r,i={x:0,y:0,a:0}){let a=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),o=e.brightness*(.7+.3*a),s=Math.min(Math.max(r.particleSpread,0),1),c=n.x+n.w/2,l=n.y+n.h/2;if(!t.launched){let a=t.time/e.hop+e.hopOffset,s=Math.floor(a),u=a-s,d=Q(0,.25,u)*(1-Q(.55,1,u)),f=1-Q(r.anticipation*.75,r.anticipation,t.time),p=t.sparkle*d*f*o*r.gatherDots;if(t.ring){let t=tt(e.index,s,1)*2*Math.PI,a=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,o=a+Math.max(r.particleReach-a,0)*tt(e.index,s,2)-r.particleFlight*u*u;return i.x=c+Math.cos(t)*o,i.y=l+Math.sin(t)*o,i.a=p,i}let m=(t.sideways?n.h:n.w)/2,h=(t.sideways?n.w:n.h)/2,g=(tt(e.index,s,1)*2-1)*(m+24),_=r.particleGap+r.particleFlight,v=_+Math.max(r.particleReach-_,0)*tt(e.index,s,2),y=Math.min(n.w,n.h)/2,b=h+v,x=Math.min(Math.max(g,-m+y),m-y),S=t.sideways?c+b:c+g,C=t.sideways?l+g:l-b,w=(t.sideways?c+h:c+x)-S,T=(t.sideways?l+x:l-h)-C,E=Math.max(Math.hypot(w,T),1),D=r.particleFlight*u*u;return i.x=S+w/E*D,i.y=C+T/E*D,i.a=p,i}let u=(1-Q(e.life*.55,e.life,t.flying))*o,d=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let r=Math.min(n.w,n.h)/2,a=r+((t.radius-r)*e.pace+e.drift*t.flying)*s,o=Math.cos(e.heading),c=Math.sin(e.heading);return i.x=t.ox+o*a-c*d,i.y=t.oy+c*a+o*d,i.a=u,i}let f=Math.min(n.w,n.h)/2,p=1+$e*t.moved*e.pace*s,m=e.column*(t.sideways?n.h:n.w)/2*p+d,h=(f+(t.radius-f)*e.pace*s)*(1-et*e.column*e.column)+e.drift*t.flying*s,g=Math.cos(t.tilt),_=Math.sin(t.tilt);return i.x=t.ox+g*m+_*h,i.y=t.oy+_*m-g*h,i.a=u,i}function it(e){let t=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},[n,r,i]=[t(e[0]),t(e[1]),t(e[2])],a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*i),o=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*i),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*i);return[.2104542553*a+.793617785*o-.0040720468*s,1.9779984951*a-2.428592205*o+.4505937099*s,.0259040371*a+.7827717662*o-.808675766*s]}var at=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ot=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,st=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,ct=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,lt=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,ut=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function dt(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`${t===e.VERTEX_SHADER?`vertex`:`fragment`} shader: ${e.isContextLost()?`context lost`:e.getShaderInfoLog(r)}`);return r}function ft(e,t,n){let r=e.createProgram();if(e.attachShader(r,dt(e,e.VERTEX_SHADER,t)),e.attachShader(r,dt(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,`aPos`),e.bindAttribLocation(r,0,`aDot`),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||`link`);let i=new Map;return{p:r,loc:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}var pt=[`uC0`,`uC1`,`uC2`,`uR0`,`uR1`,`uR2`],mt=7;function ht(e){let t=e;return{w:t.naturalWidth||t.videoWidth||t.displayWidth||t.width||1,h:t.naturalHeight||t.videoHeight||t.displayHeight||t.height||1}}var gt=class{gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;canvas;constructor(e,t={}){this.canvas=e,this.alpha=!!t.alpha;let n=e.getContext(`webgl2`,{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!n,this.gl=n,!n){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=ft(n,at,ct),this.blur=ft(n,at,ot),this.copy=ft(n,at,st),this.dot=ft(n,lt,ut),this.quad=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW),this.dots=n.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,t,n,r=!1){let i=this.gl,a=i.createTexture();return i.bindTexture(i.TEXTURE_2D,a),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n?i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n):i.texImage2D(i.TEXTURE_2D,0,i.RGBA,e,t,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),r&&i.generateMipmap(i.TEXTURE_2D),a}target(e,t){let n=this.gl,r=this.texture(e,t),i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),{tex:r,fb:i,w:e,h:t}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let t=this.gl;t.useProgram(e.p),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}blurred(e,t,n,r,i){let a=this.gl,o=r*(t/this.sizePt.w),s=Math.max(1,Math.round(o/5)),c=Math.max(1,Math.round(t/s)),l=Math.max(1,Math.round(n/s)),u=i;(!u||u.w!==c||u.h!==l)&&(this.drop(u),u=this.target(c,l));let d=this.scratch(c,l);a.viewport(0,0,c,l),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e),a.useProgram(this.copy.p),a.uniform1i(this.copy.loc(`uTex`),0),a.uniform1f(this.copy.loc(`uLod`),Math.log2(s)),this.quadDraw(this.copy);let f=o/s;return a.useProgram(this.blur.p),a.uniform1i(this.blur.loc(`uTex`),0),a.uniform1f(this.blur.loc(`uSigma`),Math.max(f,.01)),a.bindFramebuffer(a.FRAMEBUFFER,d.fb),a.bindTexture(a.TEXTURE_2D,u.tex),a.uniform2f(this.blur.loc(`uStep`),1/c,0),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.bindTexture(a.TEXTURE_2D,d.tex),a.uniform2f(this.blur.loc(`uStep`),0,1/l),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,null),u}scratches=new Map;scratch(e,t){let n=`${e}x${t}`,r=this.scratches.get(n);return r||(r=this.target(e,t),this.scratches.set(n,r)),r}setScreen(e,t,n,r,i=`content`){if(!this.ok)return;let a=this.gl,{w:o,h:s}=ht(e);this.sizePt.w=t,this.sizePt.h=n;let c=this.screens[i];c&&(c.w!==o||c.h!==s)&&(this.dropScreen(c),c=null),c?(a.bindTexture(a.TEXTURE_2D,c.sharp),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,e),a.generateMipmap(a.TEXTURE_2D)):c={sharp:this.texture(o,s,e,!0),near:null,far:null,w:o,h:s},c.near=this.blurred(c.sharp,c.w,c.h,mt,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(r,mt),c.far),this.screens[i]=c,this.farBlur=r}setSize(e,t){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(t,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,t,n,r){if(!this.ok)return;let i=this.screens[e];if(!i)return;let{w:a,h:o}=ht(t);if(n<0||r<0||n+a>i.w||r+o>i.h)return;let s=this.gl;s.bindTexture(s.TEXTURE_2D,i.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texSubImage2D(s.TEXTURE_2D,0,n,r,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)}reblur(e){if(!this.ok)return;let t=this.screens[e];t&&(t.near=this.blurred(t.sharp,t.w,t.h,mt,t.near),t.far=this.blurred(t.sharp,t.w,t.h,Math.max(this.farBlur,mt),t.far))}setBlur(e){if(this.ok&&e!==this.farBlur){this.farBlur=e;for(let t of[this.screens.content,this.screens.revealed])t&&(t.far=this.blurred(t.sharp,t.w,t.h,Math.max(e,mt),t.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,t,n,r,i={}){if(!this.ok)return;let a=this.screens.content;if(!a&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let o=i.same?a:this.screens.revealed??a,s=this.gl,c=this.canvas.width,l=this.canvas.height;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,c,l),s.disable(s.BLEND);let u=this.main;s.useProgram(u.p);let d=a?null:this.blankTexture();for(let e=0;e<6;e++){let t=e<3?a:o,n=t?e%3==0?t.sharp:e%3==1?t.near.tex:t.far.tex:d;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,n),s.uniform1i(u.loc(pt[e]),e)}s.uniform2f(u.loc(`uSize`),this.sizePt.w,this.sizePt.h),s.uniform2f(u.loc(`uPx`),c,l);let f=!!e;if(s.uniform1i(u.loc(`uLive`),+!!f),!e){s.uniform1i(u.loc(`uRevealed`),0),this.quadDraw(u);return}let p=a?Math.min(Math.max(i.gain??1,0),1):0,m=e.energy*p,h=e.gravity*p,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=m,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=h,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=+!!e.ring,g[16]=e.hold,g[17]=+!!e.launched,g[18]=e.hairClearRadius,s.uniform1fv(u.loc(`uF`),g);let _=m>0;s.uniform1i(u.loc(`uContent`),+!e.hasCleared),s.uniform1i(u.loc(`uRevealed`),+!!e.launched),s.uniform1i(u.loc(`uLens`),_||h>0?1:0),s.uniform1i(u.loc(`uSame`),i.same||o===a?1:0),s.uniform1i(u.loc(`uRound`),+!!i.round),s.uniform1f(u.loc(`uFloor`),Math.min(Math.max(i.floor??+!this.alpha,0),1)),s.uniform1f(u.loc(`uRelease`),Math.max(i.release??0,0)),s.uniform1f(u.loc(`uAmplitude`),t.amplitude),s.uniform1f(u.loc(`uLensWidth`),t.lensWidth),s.uniform1f(u.loc(`uAberration`),t.aberration),s.uniform1f(u.loc(`uBlur`),_?Math.max(t.blur,mt):0),s.uniform1f(u.loc(`uBlurAhead`),t.blurAhead),s.uniform1f(u.loc(`uBlurBehind`),t.blurBehind),s.uniform1f(u.loc(`uNear`),mt);let v=Math.min(t.palette.colors.length,9);if(this.palKey!==t.palette){this.palKey=t.palette;for(let e=0;e<v;e++)this.pal.set(it(t.palette.colors[e]),e*3);this.ahead.set(it(t.palette.ahead)),this.behind.set(it(t.palette.behind))}if(s.uniform3fv(u.loc(`uPal`),this.pal),s.uniform1i(u.loc(`uPalCount`),Math.max(v,1)),s.uniform3fv(u.loc(`uAhead`),this.ahead),s.uniform3fv(u.loc(`uBehind`),this.behind),s.uniform1f(u.loc(`uLead`),t.lead),s.uniform1f(u.loc(`uTail`),t.tail),s.uniform1f(u.loc(`uStrength`),t.strength),s.uniform1f(u.loc(`uRimWidth`),t.rimWidth),s.uniform1f(u.loc(`uRimSoftness`),t.rimSoftness),s.uniform1f(u.loc(`uCorner`),t.cornerRadius),s.uniform1f(u.loc(`uUneven`),t.rimUnevenness),s.uniform1f(u.loc(`uPulse`),t.rimPulse),s.uniform1f(u.loc(`uHairW`),t.hairlineWidth),s.uniform1f(u.loc(`uHairO`),t.hairlineOpacity),s.uniform1f(u.loc(`uHairWhite`),t.hairlineWhite),s.uniform1f(u.loc(`uLight`),+!!i.light),s.uniform3fv(u.loc(`uLumps`),n),this.quadDraw(u),r&&r.count>0){let e=this.dot;s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.useProgram(e.p),s.uniform2f(e.loc(`uSize`),this.sizePt.w,this.sizePt.h);let n=c/this.sizePt.w;s.uniform1f(e.loc(`uScale`),n),s.uniform1f(e.loc(`uLight`),+!!i.light),s.uniform1f(e.loc(`uPoint`),Math.ceil((t.particleSize+1)*n)+2),s.bindBuffer(s.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(s.bufferData(s.ARRAY_BUFFER,r.data.byteLength,s.DYNAMIC_DRAW),this.dotsSize=r.data.length),s.bufferSubData(s.ARRAY_BUFFER,0,r.data,0,r.count*3),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,3,s.FLOAT,!1,0,0),s.drawArrays(s.POINTS,0,r.count),s.disable(s.BLEND)}}prime(e,t,n,r,i={}){if(!this.ok)return;let a=this.gl;a.enable(a.SCISSOR_TEST),a.scissor(0,0,1,1),this.render(e,t,n,r,i),a.disable(a.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let e of this.scratches.values())this.drop(e);this.scratches.clear();for(let t of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(t.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}},_t=[`top`,`bottom`,`left`,`right`,`center`],vt={look:`wave`,wave:{},letGo:240,from:`top`,colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},yt=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,bt=200,xt=[`pointerdown`,`wheel`,`keydown`],St=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,$=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,Ct;function wt(){if(Ct!==void 0)return Ct;Ct=null;let e=document.createElement(`canvas`),t=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!t)return null;let n=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},r=n(t.VERTEX_SHADER,St),i=n(t.FRAGMENT_SHADER,$),a=t.createProgram();if(!r||!i||!a)return null;if(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return console.warn(`[sweep] the band shader failed to compile`,t.getShaderInfoLog(i)),null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let o=t.getAttribLocation(a,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0);let s={};for(let e of`uRes.uTime.uProgress.uAlpha.uTight.uTravel.uHue.uBrightness.uSwell.uCurve.uCenter.uFrom.uOrigin.uEdge.uWake.uLine.uDots.uDpr.uLinger.uUnder.uUnderR.uUnderA.uDusk.uTones.uStops.uC0.uC1.uC2.uC3.uPalA.uPalB.uPalC.uPalD`.split(`.`))s[e]=t.getUniformLocation(a,e);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`,e.addEventListener(`webglcontextlost`,()=>{e.remove(),Ct=void 0}),Tt(),Ct={canvas:e,gl:t,at:s,hue:Math.random()*.4,born:performance.now()},Ct}function Tt(){if(document.querySelector(`style[data-sweep-css]`))return;let e=document.createElement(`style`);e.setAttribute(`data-sweep-css`,``),e.textContent=yt,document.head.appendChild(e)}function Et(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute(`data-glass-gather`)&&!n.hasAttribute(`data-sweep-band`)){let t=getComputedStyle(n),i=t.getPropertyValue(`view-transition-name`);i&&i!==`none`&&(n.setAttribute(`data-sweep-unnamed`,``),e.add(n)),r=t.display!==`none`}n=r?t.nextNode():Dt(t)}}function Dt(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function Ot(e){for(let t of e)t.removeAttribute(`data-sweep-unnamed`);e.clear()}var kt,At=334836,jt=9e6,Mt={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Nt(){if(kt!==void 0)return kt;kt=null;let e=document.createElement(`canvas`),t=new gt(e,{alpha:!0});if(!t.ok)return null;e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`;let n=()=>{let e=document.createElement(`canvas`);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none`,e},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener(`webglcontextlost`,()=>{e.remove();for(let e of r.pictures)e.remove();kt=void 0}),Tt();try{let e=document.createElement(`style`);e.setAttribute(`data-sweep-cut`,``),document.head.appendChild(e);let t=e.sheet;t&&(t.insertRule(`html[data-sweep]::view-transition-old(root) {}`,0),t.insertRule(`html[data-sweep]::view-transition-new(sweep-lean) {}`,1),r.cut=[t.cssRules[0],t.cssRules[1]])}catch{}return kt=r,r}var Pt=e=>{let[t,n,r]=Ht(e);return[t*255,n*255,r*255]},Ft=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function It(e,t){if(e){let[t,n,r,i]=[0,1,2,3].map(t=>Pt(e[t%e.length]));return{colors:[n,r,t,i,n,Ft(r,i,.5),Ft(n,t,.5)],ahead:i,behind:t}}let n=e=>[0,1,2].map(n=>U(t.a[n]+t.b[n]*Math.cos(2*Math.PI*(t.c[n]*e+t.d[n])))*255);return{colors:[0,1,2,3,4,5,6].map(e=>n(e/7)),ahead:Ft(n(.2),[255,255,255],.45),behind:Ft(n(.7),[0,0,0],.3)}}var Lt=null;function Rt(e){if(!Lt){let e=document.createElement(`canvas`);e.width=e.height=1,Lt=e.getContext(`2d`,{willReadFrequently:!0})}if(!Lt)return!1;Lt.clearRect(0,0,1,1),Lt.fillStyle=e,Lt.fillRect(0,0,1,1);let[t,n,r]=Lt.getImageData(0,0,1,1).data,i=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*i(t)+.7152*i(n)+.0722*i(r)>.3}function zt({point:e,keep:t,under:n,span:r,above:i,work:a,change:o,S:s,from:c,colors:l,taken:u,engine:d,w:f}){Kt=!0;let p=t instanceof HTMLElement?t:null,m=p?.contains(document.activeElement)?document.activeElement:null;p&&(p.inert=!0);let h=()=>{p&&p.inert&&(p.inert=!1,m?.isConnected&&document.activeElement===document.body&&m.focus({preventScroll:!0}))},{canvas:g,renderer:_,pictures:v}=f,y=document.documentElement,b=innerWidth,x=innerHeight,S=u?.lean.canvas.isConnected?u:null,C=!S,w=S?S.lean:C?null:Jt(e,r,t,i),T=S?.gather??0,E=S?.haze??0,D=Xt(t,e,s.sink,T),O=()=>s.beat>0?Ut(s.beat):void 0,k=c===`center`,ee=k?`center`:c===`left`||c===`right`?`horizontal`:`vertical`,te=c===`right`,A=c===`top`,j=U(Math.sqrt(b*x/At),.6,2.2),ne=b/j,re=x/j,M=Ne(ee),ie=M;for(let[e,t]of Object.entries({...k&&!C?Mt:null,...s.wave}))typeof t==`number`&&Number.isFinite(t)&&(ie[e]=t);M.palette=It(l,s.palette),M.cornerRadius=0,M.hairlineWidth/=Math.sqrt(j),M.particleSize/=Math.sqrt(j);let N=Rt(he(document.body)),P=N?Me(M):M,ae=Pe(P),oe=nt(P),ce={data:new Float32Array(oe.length*3),count:0},F=Ve(),I={x:0,y:0,a:0},L=k&&n?.isConnected?n.getBoundingClientRect():null,R=te?b-e.x:e.x,z=A?x-e.y:e.y,B;if(k)B=L&&L.width>0?{x:L.left,y:L.top,w:L.width,h:L.height}:{x:R-29*j,y:z-29*j,w:58*j,h:58*j};else if(ee===`horizontal`){let e=x-48*j;B={x:-20*j,y:(x-e)/2,w:40*j,h:e}}else{let e=b-48*j;B={x:(b-e)/2,y:x-20*j,w:e,h:40*j}}let V={x:B.x/j,y:B.y/j,w:B.w/j,h:B.h/j},le=Math.min(2,devicePixelRatio||1,Math.sqrt(jt/(b*x))),ue=Math.max(1,Math.round(b*le)),de=Math.max(1,Math.round(x*le)),fe=e=>e.hasAttribute(`data-glass-skip`)||e===t,H=(e,t)=>{let n=v[e];n.isConnected||document.body.appendChild(n),(n.width!==ue||n.height!==de)&&(n.width=ue,n.height=de);let r=n.getContext(`2d`);return r?(r.setTransform(te?-le:le,0,0,A?-le:le,te?ue:0,A?de:0),r.globalAlpha=1,r.fillStyle=he(document.body),r.fillRect(0,0,b,x),se(r,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:b,bottom:x},skip:fe}),_.setScreen(n,ne,re,P.blur,t),!0):!1};g.width=ue,g.height=de,g.style.width=`${b}px`,g.style.height=`${x}px`,g.style.transform=te||A?`scale(${te?-1:1}, ${A?-1:1})`:``,_.clear();let pe=(e=0,t=0)=>{let n=F.radius-60;if(n<=0)return`none`;let r=[],i=(n,i)=>r.push(`${(n-e).toFixed(1)}px ${(i-t).toFixed(1)}px`);for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])i(e*b,t*x);let a=Math.cos(F.tilt),o=Math.sin(F.tilt);for(let e=0;e<=56;e++){let t=e/56*Math.PI*2,r=((Math.cos(t)>=0?F.spine:-F.spine)+n*Math.cos(t))/F.squash,s=n*Math.sin(t),c=(F.ox+a*r-o*s)*j,l=(F.oy+o*r+a*s)*j;i(te?b-c:c,A?x-l:l)}return`polygon(evenodd, ${r.join(`, `)})`},me=60+P.swell+12,ge=`waiting`,_e=performance.now(),ve=0,ye=0,be=0,xe=1,Se={gather:T,haze:E},W=!1,Ce=null,G=null,we=new Set,Te=()=>{for(let e of f.cut??[])e.style.clipPath=``},Ee=()=>{let e=!!Ce&&!F.hasCleared;Ce?.skipTransition(),w?.end(),w=null,h(),e&&W&&(W=!1,H(1,`content`))},K=e=>{Ee(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&Wt(e)},q=()=>{Ce=null,G?.cancel(),G=null,Te();for(let e of xt)removeEventListener(e,K,!0);y.removeAttribute(`data-sweep`),Ot(we),t?.removeAttribute(`data-sweep-kept`),ge===`run`&&Ee()},J=()=>{be=performance.now(),xe=Se.gather,ge=`run`},De=e=>e.catch(()=>{}).then(()=>{Ee(),W=!1,H(0,`content`),requestAnimationFrame(J)}),Y=()=>{ge=`turn`,w?.still(),H(0,`content`),document.body.appendChild(g),Et(we),y.setAttribute(`data-sweep`,``),L&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{e=Promise.resolve().then(o),n=!await Promise.race([e.then(()=>!0,()=>!0),Ut(bt).then(()=>!1)]),n||(W=H(1,`revealed`),Et(we))});Ce=r,r.finished.catch(()=>{}).then(q),r.ready.then(()=>{if(n){r.skipTransition(),De(e);return}if(L)try{G=y.animate({opacity:[1,0]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`}),G.pause()}catch{}for(let e of xt)addEventListener(e,K,{capture:!0,passive:!0});J()},()=>void De(e))},Oe=()=>{w?.end(),w=null,D.end(),Ce?.skipTransition(),Te(),_.lost||_.clear(),g.remove(),Kt=!1,h()};Promise.all([a,Ut(C?0:s.gather)]).then(O).then(()=>{ve=performance.now(),ye=Se.gather,ge=`snap`},Oe);let ke=L?Math.max(...[L.left,L.right].flatMap(e=>[L.top,L.bottom].map(t=>Math.hypot(e-(L.left+L.width/2),t-(L.top+L.height/2))))):0;return d.drive(()=>{if(!Kt)return!1;let e=performance.now(),{gather:t,haze:n}=Se;if(C&&ge===`snap`)return Y(),!0;if(C&&ge===`waiting`)return!0;if(ge===`waiting`||ge===`snap`){let r=U((e-_e)/(s.gather+s.beat));if(t=T+Math.max(0,s.hold-T)*Bt(r)*r,n=E,ge===`snap`){let r=Math.max(s.strike,ye),i=r>0?s.snap*(1-ye/r):0,a=i>0?U((e-ve)/i):1;if(t=ye+(r-ye)*Vt(a),n=E+(1-E)*Bt(a),a>=1)return Se={gather:t,haze:n},w?.lean(t,n),D.to(t),Y(),!0}}else if(ge===`run`){if(_.lost)return Oe(),!1;let r=e-be,i=U(r/(ae*1e3)),a=Math.max(0,1-Math.max(0,r-P.anticipation*1e3)/Math.max(1,s.letGo))**2;if(t=xe*a,n=Math.min(1,xe)*a,i>=1)return Oe(),!1;if(Ye(i,V,ne,re,P,null,F),Ce){if(F.hasCleared)Ee();else if(f.cut){f.cut[0].style.clipPath=pe();let e=w?.canvas.getBoundingClientRect();f.cut[1].style.clipPath=e?pe(e.left,e.top):``}G&&(G.currentTime=Bt(U((F.radius*j-ke-24)/(.3*x)))*1e3)}let o=0;for(let e of oe)rt(e,F,V,P,I),!(I.a<=.002)&&(ce.data[o*3]=I.x,ce.data[o*3+1]=I.y,ce.data[o*3+2]=Math.floor(e.size*10)+Math.min(I.a,.999),o++);ce.count=o,_.setSize(ne,re),_.setBlur(P.blur),_.render(F,P,Qe(i*ae,ne,re,0,P.rimPulse),ce,{floor:0,gain:1,round:!0,same:!W,light:N,release:W?me:0})}return Se={gather:t,haze:n},w?.lean(t,n),D.to(t),!0}),!0}var Bt=e=>e*e*(3-2*e),Vt=e=>1-(1-e)**3,Ht=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Ut=e=>new Promise(t=>setTimeout(t,e));function Wt(e){let t=t=>{if(r(),t.target!==document.documentElement)return;let n=document.elementFromPoint(e.clientX,e.clientY);n instanceof HTMLElement&&n!==document.documentElement&&(t.stopImmediatePropagation(),n.closest(`a[href], button, input, select, textarea, summary, [tabindex]`)?.focus({preventScroll:!0}),n.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener(`click`,t,!0)};addEventListener(`click`,t,!0)}function Gt({zone:e,along:t,lag:n,center:r,sideways:i,far:a}){let o=n+e,s=Math.ceil((o+e+1.5*t)/4),c=s*4,l=document.createElement(`canvas`);l.width=i?s:96,l.height=i?96:s;let u=l.getContext(`2d`);if(!u)return null;let d=u.createImageData(l.width,l.height);for(let t=0;t<96;t++){let c=U(((t+.5)/96-r)/.5,-1,1),u=o-n*c*c;for(let n=0;n<s;n++){let r=U(((n+.5)*4-u+e)/(2*e)),o=a?s-1-n:n;d.data[(i?t*l.width+o:o*l.width+t)*4+3]=Math.round(255*r*r*(3-2*r))}}u.putImageData(d,0,0);let f=l.toDataURL(`image/png`),p=new Image;return p.src=f,p.decode?.().catch(()=>{}),{url:f,length:c,crest:o,read:p}}var Kt=!1,qt=()=>typeof document<`u`&&!document.hidden&&typeof document.startViewTransition==`function`&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches,Jt=(e,t,n,r)=>ke(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,soft:Yt(n),above:r,skip:n&&(e=>e===n)}),Yt=e=>{if(!e?.hasAttribute(`data-sweep-keep`))return 0;let t=getComputedStyle(e);return Math.max(0,Math.min(parseFloat(t.paddingTop),parseFloat(t.paddingRight),parseFloat(t.paddingBottom),parseFloat(t.paddingLeft))||0)};function Xt(e,t,n,r){let i=n>0&&e instanceof HTMLElement?e:null;if(!i)return{to:e=>{},end:()=>{}};let a=i.getBoundingClientRect(),o={origin:i.style.transformOrigin,transform:i.style.transform};return i.style.transformOrigin=`${t.x-a.left}px ${t.y-a.top}px`,{to:e=>void(i.style.transform=`scale(${(1/(1+n*W.pull*Math.max(0,e-r))).toFixed(4)})`),end:()=>{i.style.transformOrigin=o.origin,i.style.transform=o.transform}}}var Zt=null;function Qt({at:e,keep:t,under:n=t,span:r,above:i,tune:a,work:o,change:s,...c}){let l={...vt,...a},u=c.from??l.from,d=c.colors===void 0?l.colors:c.colors,f=Zt;Zt=null;let p=qt()&&!Kt?Se():null,m=p&&l.look===`wave`?Nt():null;if(p&&m)return zt({point:e,keep:t,under:n,span:r,above:i,work:o,change:s,S:l,from:u,colors:d?.length?d:null,taken:f,engine:p,w:m});let h=p&&wt();if(!p||!h)return f?.lean.end(),!1;Kt=!0;let g=t instanceof HTMLElement?t:null,_=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let{canvas:v,gl:y,at:b}=h,x=document.documentElement,S=innerWidth,C=innerHeight,w=Math.min(2,devicePixelRatio||1),T=f?.lean.canvas.isConnected?f:null,E=T?T.lean:Jt(e,r,t,i),D=T?.gather??0,O=T?.haze??0,k=Xt(t,e,l.sink,D),ee=()=>l.beat>0?Ut(l.beat):void 0,te=d?.length?d:null,A=u===`center`,j=u===`left`||u===`right`,ne=u===`bottom`||u===`right`,re=l.wake>0&&!!te,M=Math.max(.2,l.linger),ie=re?M:Math.max(.2,Math.sqrt(4.6/l.tight)),N=Math.hypot(Math.max(e.x,S-e.x),Math.max(e.y,C-e.y))/C,P=A?{start:0,end:N+ie}:{start:-.2,end:1+ie+l.curve},ae=U(j?e.y/C:e.x/S),oe=(e,t)=>{let n=ne?1-t:t;return j?[n*S,e*C]:[e*S,n*C]},se=(t,n=0,r=0)=>{let i=P.start+(P.end-P.start)*t,a=[],o=(e,t)=>a.push(`${(e-n).toFixed(1)}px ${(t-r).toFixed(1)}px`);if(A){for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])o(e*S,t*C);for(let t=0;t<=48;t++){let n=t/48*Math.PI*2;o(e.x+Math.cos(n)*i*C,e.y+Math.sin(n)*i*C)}return`polygon(evenodd, ${a.join(`, `)})`}for(let e=0;e<=32;e++){let t=-.02+1.04*e/32,n=U((t-ae)/.5,-1,1);o(...oe(t,i-l.curve*n*n))}return o(...oe(1.02,i+3)),o(...oe(-.02,i+3)),`polygon(${a.join(`, `)})`},ce=j?S:C,F=A?0:Math.max(0,l.soft)*.5*ce/Math.sqrt(l.tight),I=F>0?Gt({zone:F,along:ce,lag:l.curve*ce,center:ae,sideways:j,far:ne}):null,L=((A?N:1+l.curve+F/ce)-P.start)/(P.end-P.start);v.width=Math.round(S*w),v.height=Math.round(C*w),v.style.width=`${S}px`,v.style.height=`${C}px`,y.viewport(0,0,v.width,v.height),y.uniform2f(b.uRes,v.width,v.height),y.uniform1f(b.uTight,l.tight),y.uniform2f(b.uTravel,P.start,P.end),y.uniform1f(b.uHue,h.hue),y.uniform1f(b.uBrightness,x.getAttribute(`data-theme`)===`dark`?l.dim:l.brightness),y.uniform1f(b.uSwell,l.swell),y.uniform1f(b.uCurve,l.curve),y.uniform1f(b.uCenter,ae),y.uniform1f(b.uFrom,_t.indexOf(u)),y.uniform2f(b.uOrigin,e.x*w,e.y*w),y.uniform1f(b.uEdge,l.edge*w),y.uniform1f(b.uTones,l.tones),y.uniform1f(b.uWake,l.wake*w),y.uniform1f(b.uLine,Math.max(.5,l.line)*w),y.uniform1f(b.uDots,l.dots),y.uniform1f(b.uDpr,w),y.uniform1f(b.uLinger,M);let R=A&&n?n.getBoundingClientRect():null,z=()=>{let e=n?.isConnected?n.getBoundingClientRect():null;if(!n||!e||e.width<=0)return;let t=Math.min(e.width/2,e.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);y.uniform4f(b.uUnder,(e.left+e.width/2)*w,(e.top+e.height/2)*w,e.width/2*w,e.height/2*w),y.uniform1f(b.uUnderR,t*w)};y.uniform4f(b.uUnder,0,0,0,0),R&&z();let B=R?Math.max(Math.hypot(R.left-e.x,R.top-e.y),Math.hypot(R.right-e.x,R.top-e.y),Math.hypot(R.left-e.x,R.bottom-e.y),Math.hypot(R.right-e.x,R.bottom-e.y)):0,V=[(B+24)/(P.end*C),(B+24)/(P.end*C)+.3/P.end].map(e=>U(e,0,.98)),le=e=>1-Bt(U((e-V[0])/Math.max(.001,V[1]-V[0])));if(y.uniform1f(b.uStops,+!!te),te)for(let e=0;e<4;e++)y.uniform3f(b[`uC${e}`],...Ht(te[e%te.length]));let{a:ue,b:de,c:fe,d:H}=l.palette;y.uniform3f(b.uPalA,ue[0],ue[1],ue[2]),y.uniform3f(b.uPalB,de[0],de[1],de[2]),y.uniform3f(b.uPalC,fe[0],fe[1],fe[2]),y.uniform3f(b.uPalD,H[0],H[1],H[2]),y.clearColor(0,0,0,0),y.clear(y.COLOR_BUFFER_BIT),document.body.appendChild(v);let pe=l.hold>=l.strike,me=`waiting`,he=performance.now(),ge=0,_e=0,ve=0,ye=1,be=1,xe={gather:D,haze:O,progress:0,strength:0},Ce=null,G=[],we=new Set,Te=()=>{Ce?.skipTransition(),E?.end(),E=null},Ee=e=>{Te(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&Wt(e)},K=()=>{Ce=null;for(let e of G)e.cancel();G=[];for(let e of xt)removeEventListener(e,Ee,!0);x.removeAttribute(`data-sweep`),Ot(we),t?.removeAttribute(`data-sweep-kept`),me===`run`&&Te()},q=()=>{ve=performance.now(),ye=xe.strength,be=xe.gather,me=`run`},J=()=>{me=`turn`,E?.still(),Et(we),x.setAttribute(`data-sweep`,``),R&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{e=Promise.resolve().then(s),n=!await Promise.race([e.then(()=>!0,()=>!0),Ut(bt).then(()=>!1)]),n||Et(we)});Ce=r,r.finished.catch(()=>{}).then(K),r.ready.then(()=>{if(n){r.skipTransition(),e.catch(()=>{}).then(()=>{Te(),requestAnimationFrame(q)});return}let t=(e,t=0,n=0)=>{try{let r=x.animate({clipPath:[se(0,t,n),se(1,t,n)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});r.pause(),G.push(r)}catch{}},i=(e,t=0,n=0)=>{if(!I)return!1;try{let r=e=>{let r=(P.start+(P.end-P.start)*e)*ce-I.crest,i=ne?ce-r-I.length:r;return j?`${(i-t).toFixed(1)}px ${-n}px`:`${-t}px ${(i-n).toFixed(1)}px`},i=j?`${I.length}px ${C}px`:`${S}px ${I.length}px`,a=`url("${I.url}")`,o=x.animate({maskImage:[a,a],maskSize:[i,i],maskRepeat:[`no-repeat`,`no-repeat`],maskPosition:[r(0),r(1)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});return o.pause(),G.push(o),!0}catch{return!1}},a=(e,n=0,r=0)=>void(i(e,n,r)||t(e,n,r));a(`::view-transition-old(root)`);let o=E?.canvas.getBoundingClientRect();if(o&&a(`::view-transition-new(sweep-lean)`,o.left,o.top),R)try{let e=x.animate({opacity:[1,1,0,0],offset:[0,V[0],V[1],1]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`});e.pause(),G.push(e)}catch{}for(let e of xt)addEventListener(e,Ee,{capture:!0,passive:!0});q()},()=>e.catch(()=>{}).then(()=>{Te(),q()}))},De=()=>{E?.end(),E=null,k.end(),Ce?.skipTransition(),v.remove(),Kt=!1,g&&(g.inert=!1,_?.isConnected&&document.activeElement===document.body&&_.focus({preventScroll:!0}))};return Promise.all([o,Ut(l.gather)]).then(ee).then(()=>{ge=performance.now(),_e=xe.gather,me=`snap`},De),p.drive(()=>{if(!Kt)return!1;let e=performance.now(),{gather:t,haze:n,progress:r,strength:i}=xe,a={along:0,ring:0};if(me===`waiting`||me===`snap`){let a=U((e-he)/(l.gather+l.beat));if(t=D+Math.max(0,l.hold-D)*Bt(a)*a,n=pe?Math.max(O,Math.min(1,t)):O,i=(pe?1:.55)*Bt(a),r=l.peek*Bt(a),me===`snap`){let r=Math.max(l.strike,_e),a=r>0?l.snap*(1-_e/r):0,o=a>0?U((e-ge)/a):1;t=_e+(r-_e)*Vt(o),n=O+(1-O)*Bt(o),i=Math.max(i,Bt(o)),o>=1&&J()}}else if(me===`run`){let o=e-ve,s=U(o/l.run),c=Math.max(0,1-o/l.release)**2;t=be*c,n=Math.min(1,be)*c;let u=l.rippleRun>0?U(o/l.rippleRun):1;a={along:W.peek+(1-W.peek)*(1-(1-u)**2.4),ring:l.ripple*(1-u)**1.2*Bt(U(o/l.ramp))},r=l.peek+(1-l.peek)*(1-(1-s)**2.4),i=(re?1-Bt(U((s-.7)/.3)):(1-s)**1.2)*(ye+(1-ye)*Bt(U(o/l.ramp)));for(let e of G)e.currentTime=U(r)*1e3;if(Ce&&r>=L&&Te(),s>=1)return De(),!1}return xe={gather:t,haze:n,progress:r,strength:i},E?.lean(t,n),k.to(t),E?.ripple(a.along,a.ring),y.uniform1f(b.uTime,(e-h.born)/1e3),y.uniform1f(b.uProgress,r),y.uniform1f(b.uAlpha,U(i*l.alpha,0,1.5)),y.uniform1f(b.uUnderA,me===`run`?le(r):1),y.uniform1f(b.uDusk,U(l.dusk)*U(t)),R&&z(),y.clear(y.COLOR_BUFFER_BIT),y.drawArrays(y.TRIANGLE_STRIP,0,4),!0}),!0}export{Qt as sweepPage};