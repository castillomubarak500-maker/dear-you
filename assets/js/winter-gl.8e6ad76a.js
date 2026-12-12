var WinterGL=(()=>{var Nl=Object.defineProperty;var Jf=Object.getOwnPropertyDescriptor;var $f=Object.getOwnPropertyNames;var Qf=Object.prototype.hasOwnProperty;var em=(i,e)=>{for(var t in e)Nl(i,t,{get:e[t],enumerable:!0})},tm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of $f(e))!Qf.call(i,r)&&r!==t&&Nl(i,r,{get:()=>e[r],enumerable:!(n=Jf(e,r))||n.enumerable});return i};var nm=i=>tm(Nl({},"__esModule",{value:!0}),i);var Wv={};em(Wv,{CardHost:()=>bl,ClearScreen:()=>Cl,ColorPicker:()=>Ll,FileSave:()=>Pl,GiftFlow:()=>Rl,Tree:()=>Ms,ViewportLayout:()=>Dl,createCard:()=>Ml});var Rt=Object.freeze({treeParticles:76500,lowerCanopyParticles:29800,upperCanopyParticles:17800,groundParticles:14600,garlandParticles:2480,garlandTurns:5.85,garlandStreams:7,garlandFlowSpeed:.052,rotationSpeed:.087,dustColor:[.49,.67,.88],silverColor:[.84,.93,1],whiteColor:[.98,.99,1],champagneColor:[1,.86,.66],festiveRed:[1,.21,.29],festiveGold:[1,.75,.31],bloomThreshold:.2,bloomStrength:1.53,maxRenderHeight:1080,phases:{firstTouch:.78,secondTouch:1.62,ribbonStart:1.62,ribbonEnd:6.8,crown:7.25,decor:7.38,title:8.05}}),sn=2*Math.PI,qi=2.54,_s=1.29,xs=.84,ou=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),ys=(i,e,t)=>i+(e-i)*t;function ci(i,e,t){let n=ou((t-i)/(e-i));return n*n*(3-2*n)}function Sr(i){let e=i>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function im(i,e=0,t=0){let n=Sr(181224),r=i+e+t,s=new Float32Array(r*10),a=[];for(let o=0;o<13;o++){let l=.018+o*.071,c=Math.round(19-o*1.12);for(let h=0;h<c;h++){let p=(h+(n()-.5)*.73)*sn/c+o*1.41,d=l+(n()-.5)*.034,f=_s*(1-l)**xs*(.86+.17*n());a.push({tip:d,radius:f,angle:p,bend:.1+.09*n()})}}for(let o=0;o<r;o++){let l=o>=i,c=o>=i+e,h=!l&&n()<.82,p,d,f;if(h){let V=a[Math.floor(n()*a.length)],T=.24+.76*n()**.73,D=V.radius*T,F=V.radius*(.7-T*.56),X=(n()+n()-1)*F*.52,j=(n()+n()-1)*F*.092,ee=V.angle+(1-T)*.22*Math.sin(V.angle*3);p=Math.cos(ee)*D-Math.sin(ee)*X,f=Math.sin(ee)*D+Math.cos(ee)*X;let re=.02*Math.pow(T,5);d=qi*(V.tip+V.bend*(1-T)**1.6+re)+j}else if(l){let V=n(),T=c?.49+.464*(1-(1-V)**.69):.012+.55*V**.82,D=n()*sn,F=_s*(1-T)**xs,X=n()<.65?.64+.3*n()**.84:.2+.57*Math.sqrt(n()),j=.976+.023*Math.sin(D*9+T*49),ee=F*X*j;p=Math.cos(D)*ee,f=Math.sin(D)*ee,d=T*qi}else{let V=n()<.3?n():1-n()**.65,T=n()*sn,D=.75+.307*n()**.72,F=1+.055*Math.sin(V*26*Math.PI+Math.sin(T*3)*.8),X=_s*(1-V)**xs*D*F;p=Math.cos(T)*X,f=Math.sin(T)*X,d=qi*V}let u=n()*sn;o%3===0&&(u=Math.floor(u/sn*3)*sn/3+(n()+n()-1)*.73);let x=l?.32+1.36*n()**.82:.38+1.96*n()**.88,v=Math.cos(u)*x,_=-.021+Math.sin(u*2)*.087+.4*n()**2.2,m=Math.sin(u)*x,g=n(),y=!l&&g<.012,b=y&&n()<.09,M=g>.987&&h,S=h&&g>.92&&g<.945,A=y?b?7:2+n()*2.2:.91+n()**1.9*1.52,E=c?.88:h||l?1:.79,N=y?.65+n()*.39:(.19+n()**1.48*.6)*E,k=n(),H=0;y&&(H=b?2:1),M&&(H=3),S&&(H=g<.933?4:5),s.set([p,d,f,v,_,m,M?11+A*8.3:S?1.6+A*.88:A*(c?.93:1),M?.025+.08*N:S?.52+.43*k:N,k,H],o*10)}return s}function rm(){let e=new Float32Array(4324);for(let t=0;t<=1080;t++)e.set([t/1080,-1,t/1080,1],t*4);return e}function sm(i,e){let t=Sr(401827),n=66,r=new Float32Array((i+e*n)*4);for(let s=0;s<i;s++){let a=(t()+t()-1)*1.12,o=s%3===0?2:0;r.set([t(),a,t(),o],s*4)}for(let s=0;s<e;s++){let a=(s+.13*Math.sin(s*9.1))/e,o=s%3===1?4:3;for(let l=0;l<n;l++){let c=l===0?0:.0015+.036*t()**1.42;r.set([a,c,t(),o],(i+s*n+l)*4)}}return r}var kl=`
  const float TAU=6.28318530718,TREE_HEIGHT=2.54,TREE_RADIUS=1.29,TREE_TAPER=.84;
  uniform float uTime,uRotation,uPixels,uBrightness,uRibbonWidth,uGain;
  uniform mat4 uMVP;uniform vec2 uViewYaw;uniform float uShape,uTreeScale,uQuality;
  vec3 turn(vec3 position,float angle){float cs=cos(angle),sn=sin(angle);return vec3(position.x*cs-position.z*sn,position.y,position.z*cs+position.x*sn);}
  float viewDepth(vec3 position){return position.z*uViewYaw.x+position.x*uViewYaw.y;}
  vec3 project(vec3 position){
    if(uShape>.5&&uShape<1.5)position.xz*=.91+.09*cos(position.y*31.);
    if(uShape>1.5)position.xz*=.76;
    vec3 world=vec3(position.x,-position.z,position.y)*((9.5-.88)/2.54)*uTreeScale+vec3(0.,0.,.88);
    vec4 clip=uMVP*vec4(world,1.);return vec3(clip.xy/clip.w,1./clip.w);
  }
`,su=`#version 300 es
  precision highp float;
  in vec3 vColor;
  in float vKind;
  out vec4 outputColor;

  void main() {
    vec2 offset = abs(gl_PointCoord * 2.0 - 1.0);
    float distance2 = dot(offset, offset);
    float core = exp(-2.85 * distance2) * (1.0 - smoothstep(.47, 1.0, distance2));
    if (vKind > 1.5 && vKind < 2.5) {
      float arms = exp(-min(offset.x, offset.y) * 19.0) * exp(-max(offset.x, offset.y) * 2.35);
      core = exp(-8.0 * distance2) + arms * .72 * (1.0 - smoothstep(.64, 1.0, max(offset.x, offset.y)));
    }
    outputColor = vec4(vColor * core, 1.0);
  }
`,am=`#version 300 es
  precision highp float;
  layout(location = 0) in vec3 aPosition;
  layout(location = 1) in vec3 aOrigin;
  layout(location = 2) in vec4 aStyle;
  uniform float uGrowth;
  uniform vec3 uDust;
  uniform vec3 uSilver;
  uniform vec3 uWhite;
  uniform vec3 uFestiveRed;
  uniform vec3 uFestiveGold;
  out vec3 vColor;
  out float vKind;
  ${kl}

  void main() {
    float seed = aStyle.z;
    float height = clamp(aPosition.y / TREE_HEIGHT, 0.0, 1.0);
    vec3 target = turn(aPosition, uRotation);
    target.xz *= 1.0 + .007 * sin(uTime * .93 + target.y * 3.1);
    float gather = 1.0;
    float opening = 1.0;
    vec3 position = target;
    if (uGrowth < 1.15) {
      float wake = uGrowth - height + (seed - .5) * .056;
      opening = smoothstep(-.029, .066, wake);
      gather = smoothstep(-.034, .096, wake);
      vec3 scattered = turn(aOrigin, uTime * .69 - gather);
      vec3 approach = target;
      approach.xz = target.xz * (1.06 + .12 * seed) + scattered.xz * .092;
      approach.y -= .043 + .138 * seed;
      position = mix(approach, target, gather);
      position.y += sin(gather * 3.14159265) * (.019 + .069 * seed);
    }
    vec3 p = project(position);
    gl_Position = vec4(p.xy, 0.0, 1.0);

    float depth = viewDepth(target);
    float nearSide = smoothstep(-1.05, .96, depth);
    float edge = .64 + .36 * smoothstep(-.18, .21, depth);
    float breathing = .93 + .07 * sin(uTime * 1.13 + target.y * 1.85);
    float flicker = .60 + .40 * pow(.5 + .5 * sin(seed * 127.0 + uTime * (1.22 + 4.5 * seed)), 2.0);
    float festive = step(3.5, aStyle.w);
    float mist = step(2.5, aStyle.w) - festive;
    float bulb = step(.5, aStyle.w) - step(2.5, aStyle.w);
    float sparkle = pow(.5 + .5 * sin(seed * 352.0 + uTime * (2.25 + 4.6 * seed)), 7.0);
    float light = aStyle.y * mix(.49 + .59 * nearSide, .57 + .43 * edge, bulb)
      * (.55 + .45 * gather) * mix(flicker, .39 + .91 * sparkle, bulb)
      * opening * breathing;
    float folds = sin(aPosition.y * 18.0 + 1.7 * sin(aPosition.x * 11.0 + aPosition.z * 8.0))
      * sin(aPosition.z * 7.0 + aPosition.x * 8.0 - aPosition.y * 12.0);
    float frost = smoothstep(.16, .82, folds);
    light *= mix(1.0 + .50 * frost, (.57 + .65 * frost) * gather, mist);
    light *= 1.0 + .145 * (1.0 - smoothstep(.16, .60, height)) * gather;
    float colorMix = clamp(seed * .63 + nearSide * .38, 0.0, 1.0);
    vec3 silver = mix(uDust, uSilver, colorMix);
    vec3 accent = mix(uFestiveRed, uFestiveGold, step(4.5, aStyle.w));
    float accentOn = festive * smoothstep(.66, 1.11, uGrowth);
    vColor = mix(mix(silver, uWhite, bulb), accent, accentOn) * light;
    vKind = aStyle.w;
    float pixelSize=aStyle.x*uPixels*p.z*mix(1.07,.91+.28*sparkle,bulb);
    vColor*=uBrightness*min(1.,pow(pixelSize/uQuality,2.));gl_PointSize=max(uQuality,pixelSize);
  }
`,lu=`
  uniform float uTurns;
  uniform float uLaunchLift;

  vec3 garland(float along, float across) {
    float h = mix(.009, .994, along);
    float angle = along * TAU * uTurns + 1.11 + uRotation * .87;
    float bend = 1.0 + .027 * sin(along * 39.0) + .013 * sin(angle * 3.0 - along * 12.0);
    float radius = (TREE_RADIUS * pow(1.0 - h, TREE_TAPER) + mix(.185, .016, along)) * bend;
    radius += across * mix(.021, .004, along);
    float halfWidth = (.0065 + .026 * pow(1.0 - along, .76))*uRibbonWidth;
    float lift = (sin(angle + .77) * .038 + cos(along * 21.0) * .035) * (1.0 - along);
    float jump = uLaunchLift * sin(3.14159265 * clamp(along / .164, 0.0, 1.0));
    return vec3(cos(angle) * radius, TREE_HEIGHT * h + lift + jump + halfWidth * across, sin(angle) * radius);
  }

  vec3 beadLine(float along, float across) {
    float h = mix(.034, .981, along);
    float angle = along * TAU * 8.50 - .84 + uRotation;
    float scallop = pow(.5 + .5 * cos(angle * 3.0 + 1.30), 1.5);
    float radius = (TREE_RADIUS * pow(1.0 - h, TREE_TAPER) + .016) * (1.0 + .057 * sin(angle * 4.0));
    float y = TREE_HEIGHT * h - (.100 * scallop - .016 * across) * (1.0 - h);
    return vec3(cos(angle) * radius, y, sin(angle) * radius);
  }

  float frontLight(vec3 position, float along) {
    float radius = length(position.xz);
    float nearSide = viewDepth(position) / max(radius, .03);
    return mix(.30 + .70 * smoothstep(-.55, .59, nearSide), .88, smoothstep(.91, 1.0, along));
  }
`,om=`#version 300 es
  precision highp float;
  layout(location = 0) in vec2 aRibbon;
  out float vAlong;
  out float vAcross;
  out float vNear;
  ${kl}
  ${lu}

  void main() {
    vec3 position = garland(aRibbon.x, aRibbon.y);
    gl_Position = vec4(project(position).xy, 0.0, 1.0);
    vAlong = aRibbon.x;
    vAcross = aRibbon.y;
    vNear = frontLight(position, aRibbon.x);
  }
`,lm=`#version 300 es
  precision highp float;
  in float vAlong;
  in float vAcross;
  in float vNear;
  uniform float uTime;
  uniform float uLit;
  uniform vec3 uDust;
  uniform vec3 uSilver;
  uniform vec3 uWhite;
  uniform float uGain;
  out vec4 outputColor;

  void main() {
    float reveal = smoothstep(0.0, .009, uLit - vAlong);
    float tip = exp(-pow((uLit - vAlong) * 44.0, 2.0)) * (1.0 - smoothstep(.97, 1.02, uLit));
    float crest = vAcross + .12 + .045 * sin(vAlong * 219.0 - uTime * 2.4);
    float core = exp(-29.0 * crest * crest) * 1.04;
    float fabric = exp(-5.3 * pow(vAcross - .10, 2.0)) * .15;
    float flow = pow(.5 + .5 * cos(vAlong * 108.0 - uTime * 6.9 + sin(vAlong * 94.0)), 9.0);
    float taper = smoothstep(0.0, .019, vAlong) * (1.0 - .52 * smoothstep(.975, 1.0, vAlong));
    float light = (core + fabric) * (.88 + .13 * flow + .49 * tip)
      * vNear * reveal * taper * (1.0 - smoothstep(.73, 1.0, abs(vAcross)));
    vec3 color = mix(uSilver, uWhite, clamp(core, 0.0, 1.0));
    outputColor = vec4(mix(uDust, color, .72 + .26 * core) * light*uGain, 1.0);
  }
`,cm=`#version 300 es
  precision highp float;
  layout(location = 0) in vec4 aStyle;
  uniform float uLit;
  uniform float uFlowSpeed;
  uniform vec3 uSilver;
  uniform vec3 uWhite;
  uniform vec3 uChampagne;
  out vec3 vColor;
  out float vKind;
  ${kl}
  ${lu}

  float visiblePart(float along) {
    return smoothstep(0.0, .019, uLit - along) * smoothstep(.003, .036, along)
      * (1.0 - smoothstep(.960, .999, along));
  }

  void drawStream() {
    float delay = aStyle.y;
    float seed = aStyle.z;
    float head = 1.0 - step(.0004, delay);
    float life = 1.0 - smoothstep(.004, .037, delay);
    float along = fract(aStyle.x + uFlowSpeed * uTime) - delay;
    float flutter = sin(seed * 125.0 + uTime * (3.0 + 3.0 * seed));
    float across = -.10 + flutter * (.05 + 11.0 * delay);
    vec3 position = garland(clamp(along, 0.0, 1.0), across);
    vec3 p = project(position);
    gl_Position = vec4(p.xy, 0.0, 1.0);
    float light = mix((.35 + .49 * seed) * life, 1.43 + .14 * flutter, head);
    vec3 tone = mix(vec3(.59, .88, 1.0), uChampagne * vec3(1.0, .93, .72), step(3.5, aStyle.w));
    float depth = mix(.22, 1.0, frontLight(position, along));
    vColor = mix(tone, uWhite, head * .23) * light * visiblePart(along) * depth;
    vKind = 0.0;
    float pixelSize=uPixels*p.z*mix(.93+2.*seed*life,10.7+.70*flutter,head);
    vColor*=uGain*min(1.,pow(pixelSize/uQuality,2.));gl_PointSize=max(uQuality,pixelSize);
  }

  void main() {
    if (aStyle.w > 2.5) {
      drawStream();
      return;
    }
    float seed = aStyle.z;
    float beads = step(1.5, aStyle.w);
    float along = fract(aStyle.x + uTime * (.021 + .023 * seed) * (1.0 - beads));
    float across = aStyle.y + .09 * sin(seed * 70.0 + uTime * 2.0);
    vec3 position = beads > .5 ? beadLine(along, across) : garland(along, across);
    vec3 p = project(position);
    gl_Position = vec4(p.xy, 0.0, 1.0);
    float glimmer = pow(.5 + .5 * sin(seed * 137.0 + uTime * 2.35 + along * 12.0), 3.6);
    float pixelSize=uPixels*p.z*(.80+1.48*seed);gl_PointSize=max(uQuality,pixelSize);
    vec3 color = mix(uSilver, uChampagne, beads * (.48 + .47 * seed));
    float light = mix(.10 + .29 * glimmer, .35 + .46 * glimmer, beads);
    vColor = color * light * visiblePart(along) * frontLight(position, along)*uGain*min(1.,pow(pixelSize/uQuality,2.));
    vKind = 0.0;
  }
`,vs=(9.5-.88)/qi,Ti=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255);function cu(i,e){let t=Ti(i),n=Ti(e);return t.map((r,s)=>Math.pow(r/Math.max(.01,n[s]),1.7))}var au=i=>i[0]*.2126+i[1]*.7152+i[2]*.0722;function Fl(i){let e=Math.max(...i),t=Math.min(...i),n=e-t,r=(e+t)/2,s=0;return n&&(s=e===i[0]?((i[1]-i[2])/n+6)%6:e===i[1]?(i[2]-i[0])/n+2:(i[0]-i[1])/n+4),[s/6,n?n/(1-Math.abs(2*r-1)):0,r]}function hm(i,e,t){let n=e*Math.min(t,1-t),r=s=>{let a=(s+i*12)%12;return t-n*Math.max(-1,Math.min(a-3,9-a,1))};return[r(0),r(8),r(4)]}function Bl(i,e,t,n){let r=Fl(Ti(e)),s=Fl(Ti(t)),a=r[0]-s[0];if(Math.abs(a)<1e-5)return n;let o=au(n);if(r[1]<.005)return[o,o,o];let l=Fl(i),c=hm((l[0]+a+1)%1,Math.max(l[1],r[1]),l[2]),h=o/Math.max(1e-4,au(c));return c.map(p=>p*h)}function Ol(i,e){return"#"+Bl(Ti(i),e,"#d6edff",Ti(i)).map(t=>Math.max(0,Math.min(255,Math.round(t*255))).toString(16).padStart(2,"0")).join("")}function hu(i){let e=[],t=[],n=[];function r(y,b){let M=i.createProgram();for(let[S,A]of[[i.VERTEX_SHADER,y],[i.FRAGMENT_SHADER,b]]){let E=i.createShader(S);if(i.shaderSource(E,A.trimStart()),i.compileShader(E),!i.getShaderParameter(E,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(E));i.attachShader(M,E),i.deleteShader(E)}if(i.linkProgram(M),!i.getProgramParameter(M,i.LINK_STATUS))throw Error(i.getProgramInfoLog(M));return e.push(M),{p:M,u:new Map}}function s(y,b){return y.u.has(b)||y.u.set(b,i.getUniformLocation(y.p,b)),y.u.get(b)}let a=(y,b,M)=>i.uniform1f(s(y,b),M),o=(y,b,M)=>i.uniform3fv(s(y,b),M);function l(y,b){let M=i.createBuffer(),S=i.createVertexArray();t.push(M),n.push(S),i.bindVertexArray(S),i.bindBuffer(i.ARRAY_BUFFER,M),i.bufferData(i.ARRAY_BUFFER,y,i.DYNAMIC_DRAW);let A=b.reduce((N,k)=>N+k,0),E=0;return b.forEach((N,k)=>{i.enableVertexAttribArray(k),i.vertexAttribPointer(k,N,i.FLOAT,!1,A*4,E*4),E+=N}),i.bindVertexArray(null),{buffer:M,vao:S,count:y.length/A}}let c=r(am,su),h=r(om,lm),p=r(cm,su),d=l(new Float32Array,[3,3,4]),f=l(rm(),[2]),u=l(sm(Rt.garlandParticles,Rt.garlandStreams),[4]),x="",v=null;function _(y){let b=.45+y.ornaments/80,M=b.toFixed(3);if(M===x)return;x=M;let S=im(Math.round(Rt.treeParticles*b),Math.round(Rt.lowerCanopyParticles*b),Math.round(Rt.upperCanopyParticles*b));d.count=S.length/10,i.bindBuffer(i.ARRAY_BUFFER,d.buffer),i.bufferData(i.ARRAY_BUFFER,S,i.DYNAMIC_DRAW)}function m({mvp:y,pixelScale:b,pixelDensity:M,time:S,stage:A,style:E,yaw:N}){_(E);let k=Ti(E.bodyColor),H=Ti(E.light),V=Bl(Rt.dustColor,E.bodyColor,"#d6edff",k.map((re,J)=>re*Rt.dustColor[J]/Rt.silverColor[J])),T=cu(E.ribbonColor,"#d6edff"),D=E.ribbon?E.ribbonGlow/75*E.brightness/100*3.2:0;v={dust:V,silver:k,highlight:H};for(let re of[c,h,p])i.useProgram(re.p),a(re,"uQuality",M);let F=S+12,X=A>=7.6?1.2:ys(-.05,1.2,ci(4,7.6,A)),j=A>=8.9?1.1:ys(-.02,1.1,ci(6.3,8.9,A));function ee(re,J){i.useProgram(re.p),i.uniformMatrix4fv(s(re,"uMVP"),!1,y),i.uniform2f(s(re,"uViewYaw"),Math.cos(N+Math.PI/2),Math.sin(N+Math.PI/2)),a(re,"uTime",F),a(re,"uRotation",12*Rt.rotationSpeed),a(re,"uTreeScale",E.treeScale/100),a(re,"uPixels",b*vs/225*E.pointSize/72*E.treeScale/100),a(re,"uBrightness",E.brightness/100*2.6),a(re,"uRibbonWidth",E.ribbonWidth/70),a(re,"uShape",E.shape==="fir"?1:E.shape==="spiral"?2:0),a(re,"uGain",D);let Q=J?T:[1,1,1];o(re,"uDust",J?Bl(Rt.dustColor,E.ribbonColor,"#d6edff",Rt.dustColor.map((se,fe)=>se*Q[fe])):V),o(re,"uSilver",J?Rt.silverColor.map((se,fe)=>se*Q[fe]):k),o(re,"uWhite",J?Rt.whiteColor.map((se,fe)=>se*Q[fe]):H),o(re,"uChampagne",Rt.champagneColor.map((se,fe)=>se*Q[fe])),a(re,"uLit",j),a(re,"uTurns",E.ribbonLoops),a(re,"uLaunchLift",0)}A>3.8&&(ee(c,!1),a(c,"uGrowth",X),o(c,"uFestiveRed",Rt.festiveRed),o(c,"uFestiveGold",Rt.festiveGold),i.bindVertexArray(d.vao),i.drawArrays(i.POINTS,0,d.count)),D>0&&j>-.02&&(ee(h,!0),i.bindVertexArray(f.vao),i.drawArrays(i.TRIANGLE_STRIP,0,f.count),ee(p,!0),i.bindVertexArray(u.vao),i.drawArrays(i.POINTS,0,u.count))}function g(){for(let y of e)i.deleteProgram(y);for(let y of t)i.deleteBuffer(y);for(let y of n)i.deleteVertexArray(y)}return{draw:m,update:_,dispose:g,stats:()=>({bodyPalette:v,bodyPoints:d.count,garlandPoints:u.count,source:"\u5723\u8BDE\u6811\u4EE3\u7801.html"})}}function uu(i,e,t,n){let r=1;function s(u,x,v,_,m,g={}){let y=n(),b=y.treeScale/100;if(y.shape==="fir"){let S=.91+.09*Math.cos(v*31);x*=S,_*=S}else y.shape==="spiral"&&(x*=.76,_*=.76);let M=i(x*vs*b,-_*vs*b,.88+v*vs*b);return g.x=M.x,g.y=M.y,g.scale=M.scale*vs*b/225,g}function a(u,x){let v=Sr(48151),_=document.createElement("canvas");_.width=_.height=384;let m=_.getContext("2d");m.translate(192,192),m.scale(3,3);let g=33,y=Array.from({length:10},(V,T)=>{let D=-Math.PI/2+T*Math.PI/5,F=T%2===0?g:g*.43;return[F*Math.cos(D),F*Math.sin(D)]}),b=["#c2d7e4","#f2fcff","#96b3c7","#d7e6ee","#809caf","#c2d7e3","#93b0c4","#edf8ff","#afc7d7","#f3fbff"],M=["#324654","#8ba2b2","#415766","#8098a6","#344650","#718c9e","#324656","#6e889a","#496473","#78909c"],S=new Path2D;y.forEach(([V,T],D)=>{D===0?S.moveTo(V,T):S.lineTo(V,T)}),S.closePath(),m.save(),m.clip(S),y.forEach(([V,T],D)=>{let[F,X]=y[(D+1)%10],j=m.createLinearGradient(-V*.15,-T*.15,V,T);j.addColorStop(0,M[D]),j.addColorStop(.55,b[D]),j.addColorStop(.8,M[D]),j.addColorStop(1,b[D]),m.beginPath(),m.moveTo(0,0),m.lineTo(V*1.02,T*1.02),m.lineTo(F*1.02,X*1.02),m.closePath(),m.fillStyle=j,m.fill(),m.strokeStyle="rgba(182,209,228,.18)",m.lineWidth=.47,m.stroke();for(let ee=1;ee<=12;ee++){let re=ee/13;m.beginPath(),m.moveTo(V*re,T*re),m.quadraticCurveTo((V+F)*re*.43,(T+X)*re*.43,F*re,X*re),m.strokeStyle=D%2===0?"rgba(245,252,255,.22)":"rgba(20,42,59,.26)",m.lineWidth=ee%3===0?.45:.25,m.stroke()}});for(let V=0;V<1430;V++){let T=(v()-.5)*2*g,D=(v()-.5)*2*g,F=v(),X=.17+v()**1.75*1.2;m.strokeStyle=F>.27?`rgba(232,247,255,${F*.59})`:"rgba(11,35,52,.34)",m.lineWidth=.37,m.beginPath(),m.moveTo(T,D),m.lineTo(T+X*.65,D-X*.6),m.stroke()}m.restore(),m.strokeStyle="rgba(227,243,252,.7)",m.lineWidth=.72,m.stroke(S),m.save(),m.scale(.89,.89),m.setLineDash([.7,1.8]),m.strokeStyle="rgba(232,250,255,.62)",m.lineWidth=.52,m.stroke(S),m.restore(),y.forEach(([V,T],D)=>{if(D%2!==0)return;let F=m.createLinearGradient(0,0,V,T);F.addColorStop(0,"rgba(226,245,255,.81)"),F.addColorStop(.5,"rgba(227,243,255,.15)"),F.addColorStop(1,"rgba(238,250,255,.67)"),m.strokeStyle=F,m.lineWidth=.7,m.beginPath(),m.moveTo(0,0),m.lineTo(V*.985,T*.985),m.stroke()});let A=document.createElement("canvas");A.width=A.height=768;let E=A.getContext("2d");E.translate(384,384),E.scale(2,2);let N=E.createRadialGradient(0,0,2,0,0,117);N.addColorStop(0,"rgba(202,241,255,.52)"),N.addColorStop(.16,"rgba(150,219,255,.30)"),N.addColorStop(.36,"rgba(91,172,245,.13)"),N.addColorStop(.64,"rgba(70,138,222,.052)"),N.addColorStop(1,"rgba(70,138,222,0)"),E.fillStyle=N,E.fillRect(-117,-117,234,234);let k=[[-.033,149,1.8,.83],[Math.PI-.033,128,1.6,.74],[-1.48,102,1.6,.78],[1.59,93,1.55,.64],[-.7,103,1.15,.69],[-2.38,106,1.27,.69],[.64,98,1,.62],[2.4,96,.97,.59],[-1.11,71,.69,.41],[2.9,85,.61,.47],[.3,86,.68,.45],[1.99,65,.69,.39]];for(let[V,T,D,F]of k){E.save(),E.rotate(V);let X=E.createLinearGradient(0,0,T,0);X.addColorStop(0,`rgba(145,205,255,${F*.36})`),X.addColorStop(.57,`rgba(101,172,249,${F*.13})`),X.addColorStop(1,"rgba(101,172,249,0)"),E.fillStyle=X,E.beginPath(),E.moveTo(0,-D*4.9),E.quadraticCurveTo(T*.37,-D*.4,T,0),E.quadraticCurveTo(T*.37,D*.4,0,D*4.9),E.closePath(),E.fill();let j=E.createLinearGradient(0,0,T,0);j.addColorStop(0,`rgba(250,255,255,${F})`),j.addColorStop(.26,`rgba(229,249,255,${F*.99})`),j.addColorStop(.58,`rgba(175,223,253,${F*.52})`),j.addColorStop(1,"rgba(148,201,248,0)"),E.fillStyle=j,E.beginPath(),E.moveTo(0,-D),E.quadraticCurveTo(T*.34,-D*.41,T,0),E.quadraticCurveTo(T*.34,D*.41,0,D),E.closePath(),E.fill(),E.restore()}let H=Array.from({length:15},()=>({angle:v()*sn,distance:37+v()*50,phase:v()*sn,size:.28+v()**1.8*.92}));for(let V of[_,A]){let T=V.getContext("2d"),D=T.getImageData(0,0,V.width,V.height),F=cu(u,"#d8f8ff");for(let X=0;X<D.data.length;X+=4)for(let j=0;j<3;j++)D.data[X+j]*=F[j];T.putImageData(D,0,0)}return function(T,D,F,X){let j=s(X,F.x,F.y,F.z),ee=j.scale*F.radius*225/g,re=ci(Rt.phases.ribbonEnd-.1,Rt.phases.crown+.45,D),J=.96+.04*Math.sin(D*1.73),Q=ou((F.light-.93)*2.15);T.save(),T.translate(j.x,j.y),T.scale(ee,ee);let se=(.64+.42*re+.115*Q)*J,fe=192*se;T.globalAlpha=r*Math.min(1,(.73+.2*re+.06*Q)*x/65),T.drawImage(A,-fe,-fe,fe*2,fe*2),T.fillStyle=u;for(let I of H){let R=(.5+.5*Math.sin(I.phase+D*1.7))**3,z=I.distance*se;T.globalAlpha=r*(R*(.32+.25*re)),T.beginPath(),T.arc(Math.cos(I.angle)*z,Math.sin(I.angle)*z,I.size,0,sn),T.fill()}T.save(),T.rotate(F.roll),T.scale(Math.cos(F.yaw),1),T.globalAlpha=r*.98,T.drawImage(_,-64,-64,128,128);let _e=T.createRadialGradient(0,0,0,0,0,14);_e.addColorStop(0,"rgba(255,255,255,.82)"),_e.addColorStop(.25,u==="#d8f8ff"?"rgba(232,253,255,.49)":u+"7d"),_e.addColorStop(1,u==="#d8f8ff"?"rgba(166,218,253,0)":u+"00"),T.globalAlpha=r*(.6+.24*re+.13*Q),T.fillStyle=_e,T.fillRect(-14,-14,28,28),T.restore(),T.restore()}}function o(u){let x=Sr(684231),v=96,_={highlight:"#ffcebc",light:"#ed4c53",middle:"#c12638",shade:"#52121e",edge:"#ba3745",cold:"#e5a4a3"},m={highlight:"#fff3c8",light:"#f4c565",middle:"#c78c31",shade:"#6b3e19",edge:"#dfb162",cold:"#fbe1a0"},g={highlight:"#f5faff",light:"#c9d8e4",middle:"#9eacbe",shade:"#42586b",edge:"#a7bdcb",cold:"#d6ecfa"};for(let E of Object.keys(g))g[E]=Ol(g[E],u);let y={highlight:"#cfecda",light:"#66aa82",middle:"#337653",shade:"#132d22",edge:"#569271",cold:"#a8c7ad"};function b(E,N,k="round",H=m){let V=document.createElement("canvas");V.width=V.height=v;let T=V.getContext("2d"),D=48,F=58,X=new Path2D;k==="drop"?(X.moveTo(48,31),X.bezierCurveTo(34,33,26,43,27,56),X.bezierCurveTo(28,70,36,82,48,92),X.bezierCurveTo(60,82,68,70,69,56),X.bezierCurveTo(70,43,62,33,48,31),X.closePath()):X.arc(D,F,27,0,sn),T.save(),T.clip(X);let j=T.createRadialGradient(39,44,3,51,60,37);j.addColorStop(0,E.highlight),j.addColorStop(N==="matte"?.19:.11,E.light),j.addColorStop(.53,E.middle),j.addColorStop(.79,E.shade),j.addColorStop(1,E.edge),T.fillStyle=j,T.fillRect(18,28,60,66);let ee=T.createLinearGradient(24,49,75,64);if(ee.addColorStop(0,"transparent"),ee.addColorStop(.28,E.cold),ee.addColorStop(.73,E.light),ee.addColorStop(1,"transparent"),T.fillStyle=ee,T.globalAlpha=N==="mirror"?.3:.15,T.beginPath(),T.moveTo(18,54),T.bezierCurveTo(34,60,56,55,78,47),T.lineTo(78,68),T.bezierCurveTo(54,69,36,72,18,60),T.closePath(),T.fill(),N==="etched"){T.strokeStyle=E.highlight,T.lineWidth=1.05;for(let J=-3;J<=3;J++)T.globalAlpha=.18+.1*(1-Math.abs(J)/3),T.beginPath(),T.moveTo(D+J*3,32),T.bezierCurveTo(D+J*9,49,D+J*7,73,D+J*1.7,92),T.stroke()}else if(N==="matte"){T.globalAlpha=.36;for(let J=0;J<155;J++){let Q=x();T.fillStyle=Q>.42?E.highlight:E.shade,T.fillRect(23+x()*50,32+x()*52,.8+Q*1.25,.8+Q)}}T.globalAlpha=N==="matte"?.36:.72,T.strokeStyle=E.highlight,T.lineWidth=N==="mirror"?2.7:1.7,T.lineCap="round",T.beginPath(),T.ellipse(43,55,19,16,-.81,3.22,4.74),T.stroke(),T.restore(),T.strokeStyle=E.edge,T.lineWidth=1.1,T.globalAlpha=.58,T.stroke(X),T.globalAlpha=1,T.strokeStyle=H.cold,T.lineWidth=1.65,T.beginPath(),T.ellipse(48,23,4,5.4,.12,0,sn),T.stroke();let re=T.createLinearGradient(39,28,56,28);return re.addColorStop(0,H.shade),re.addColorStop(.28,H.light),re.addColorStop(.49,H.highlight),re.addColorStop(.68,H.middle),re.addColorStop(1,H.shade),T.fillStyle=re,T.beginPath(),T.roundRect(40,26,16,9,[1,1,3,3]),T.fill(),V}let M={red:[b(_,"mirror"),b(_,"mirror","drop")],gold:[b(m,"etched"),b(m,"etched","drop")],silver:[b(g,"matte","round",g)],spruce:[b(y,"mirror")]},A=[[.1367,5.6655,.8929,14.91,"red",0],[.1376,1.2673,.931,16.29,"gold",0],[.1368,2.3838,.9176,15.4,"silver",0],[.1367,4.5321,.9038,17.35,"gold",0],[.2165,2.9806,.9492,14.78,"gold",0],[.2194,4.031,.8519,13.28,"red",0],[.2184,5.2446,.8898,14.47,"gold",0],[.2179,1.3954,.8999,14.8,"spruce",0],[.2938,5.38,.9307,15.52,"red",0],[.3428,.5584,.8577,14.4,"silver",0],[.3126,2.3733,.9449,10.56,"red",0],[.3126,3.4287,.8784,11.16,"gold",0],[.396,.7867,.9595,10.94,"gold",0],[.4017,2.5398,.8543,14.88,"red",0],[.3978,4.9931,.8962,15.18,"gold",0],[.4282,5.3887,.9345,14.16,"red",1],[.4949,3.1841,.9594,14.73,"red",0],[.4974,3.9886,.8873,11.32,"silver",0],[.5185,.5582,.9132,10.2,"red",0],[.4963,2.6139,.9558,12.68,"gold",1],[.5985,5.0683,.8751,12.31,"gold",0],[.5905,2.453,.8805,12.46,"spruce",0],[.593,3.0236,.872,11.51,"gold",0],[.6362,1.0704,.8508,10.54,"red",0],[.6756,3.1923,.9014,9.43,"gold",0],[.7144,5.8034,.9243,10.56,"red",0],[.7622,4.268,.9496,8.69,"gold",0],[.7509,5.4865,.8849,8.28,"red",1],[.7715,2.2933,.872,9.5,"silver",0],[.8452,1.1127,.9612,10.56,"spruce",0],[.8429,2.8316,.9377,8.45,"gold",1]].map(([E,N,k,H,V,T],D)=>({height:E,angle:N,radius:_s*(1-E)**xs*k,diameter:H,sprite:M[V][T]??M[V][0],start:Rt.phases.decor+.15+.7*E+.29*x(),phase:D*2.3999632,light:.76+.18*x(),front:0,screen:{}}));return function(N,k,H){if(k<Rt.phases.decor)return;let V=12*Rt.rotationSpeed,[T,D]=H.orientation;for(let F of A){let X=F.angle+V,j=Math.cos(X),ee=Math.sin(X),re=qi*F.height,J=F.radius*(1+.007*Math.sin(k*.93+re*3.1));F.front=ee*T+j*D,s(H,j*J,re,ee*J,16/9,F.screen)}A.sort((F,X)=>F.front-X.front);for(let F of A){let X=ci(F.start,F.start+.71,k),j=ci(-.12,.62,F.front),ee=X*j*F.light;if(ee<.015)continue;let{x:re,y:J,scale:Q}=F.screen,se=F.diameter*Q,fe=se*v/54,_e=Math.sin(k*1.27+F.phase)*.13+.045*Math.cos(F.angle+V);N.save(),N.globalAlpha=r*ee,N.translate(re,J),N.rotate(_e),N.strokeStyle="rgba(158, 193, 215, .61)",N.lineWidth=.63,N.beginPath(),N.moveTo(0,-se*.5),N.lineTo(0,1.1),N.stroke(),N.drawImage(F.sprite,-fe*.5,-fe*.24,fe,fe),N.restore()}}}function l(u){let _=Rt.phases.decor,m={halo:"#e8a258",line:"#ffdda3",shadow:"#21152b",grains:["#e7a261","#ffce86","#ffe7ad","#fff6d9"]},g={halo:"#7ebceb",line:"#def8ff",shadow:"#111f3b",grains:["#86bce7","#baecff","#dcf9ff","#f4ffff"]};for(let D of["halo","line","shadow"])g[D]=Ol(g[D],u);g.grains=g.grains.map(D=>Ol(D,u));function y(){let D=document.createElement("canvas");D.width=D.height=280;let F=D.getContext("2d");return F.scale(2,2),F.translate(140/2,140/2),F.lineCap=F.lineJoin="round",{canvas:D,context:F}}function b(D,F,X,j,ee=25){return Array.from({length:ee+1},(re,J)=>{let Q=J/ee,se=1-Q;return[0,1].map(fe=>D[fe]*se**3+3*F[fe]*se*se*Q+3*X[fe]*se*Q*Q+j[fe]*Q**3)})}function M(D,F,X,j,ee=0,re=sn){return Array.from({length:41},(J,Q)=>{let se=ys(ee,re,Q/40);return[D+X*Math.cos(se),F+j*Math.sin(se)]})}function S(D,F,X,j,ee=1,re=1){D.save(),D.beginPath(),D.moveTo(...F[0]);for(let J=1;J<F.length;J++)D.lineTo(...F[J]);D.strokeStyle=X.shadow,D.globalAlpha=r*(.49*ee),D.lineWidth=5.4,D.stroke(),D.strokeStyle=X.halo,D.globalAlpha=r*(.24*ee),D.lineWidth=6.1,D.stroke(),D.strokeStyle=X.line,D.globalAlpha=r*(.86*ee),D.lineWidth=2.15,D.stroke();for(let J=1;J<F.length;J++){let[Q,se]=F[J-1],[fe,_e]=F[J],I=Math.hypot(fe-Q,_e-se),R=Math.max(1,Math.round(I*.37*re));for(let z=0;z<R;z++){if(j()<.15)continue;let G=(z+j())/R,U=j()**2.6*2.65,B=j()*sn,w=ys(Q,fe,G)+Math.cos(B)*U,O=ys(se,_e,G)+Math.sin(B)*U,Y=j();D.globalAlpha=r*(ee*(.4+.59*Y)),D.fillStyle=X.grains[Math.floor(j()*X.grains.length)],D.beginPath(),D.arc(w,O,.74+Y**1.93*1.94,0,sn),D.fill()}}D.restore()}function A(D,F,X,j,ee,re){let J=D.createRadialGradient(F,X,0,F,X,ee);J.addColorStop(0,j.grains[3]),J.addColorStop(.29,j.grains[2]),J.addColorStop(1,`${j.halo}00`),D.save(),D.globalAlpha=r*re,D.fillStyle=J,D.fillRect(F-ee,X-ee,ee*2,ee*2),D.restore()}function E(D,F){let{canvas:X,context:j}=y(),ee=Sr(F),re=b([-7,-42],[-34,-43],[-23,3],[-D,28]),J=re.map(([Q,se])=>[-Q,se]);S(j,re,m,ee,.99),S(j,J,m,ee,.72),S(j,M(0,-49,5.4,6.8),m,ee,.85),S(j,b([-8,-41],[-5,-44],[5,-44],[8,-41],9),m,ee,.78);for(let Q of[-.59,-.25,.18,.59]){let se=b([Q*11,-39],[Q*38,-33],[Q*27,10],[Q*D,25]);S(j,se,m,ee,Q<0?.51:.36,.64)}return S(j,M(0,29.5,D,8.8,Math.PI,sn),m,ee,.61),S(j,M(0,29.5,D,9.7,0,Math.PI),m,ee,1),S(j,M(0,24.4,D-5,7.1,.14,Math.PI-.14),m,ee,.48),S(j,[[0,26],[1.9,42]],m,ee,.64),S(j,M(1.9,44.4,4.5,4.7),m,ee,.66),A(j,1.4,43.5,m,5.1,.82),A(j,-D+7,34,m,5,.73),A(j,-17,-36,m,4.4,.67),{canvas:X,span:D*2+3,attachY:140/2-55}}function N(D,F,X){let{canvas:j,context:ee}=y(),re=Sr(X),J=12+F*4,Q=Array.from({length:7},(se,fe)=>{let _e=fe*Math.PI/3;return[Math.sin(_e)*J,-Math.cos(_e)*J]});S(ee,Q,g,re,.85);for(let se=0;se<6;se++){let fe=se*Math.PI/3,_e=Math.cos(fe),I=Math.sin(fe),R=(B,w)=>[B*_e-w*I,B*I+w*_e],z=.72+.24*re();S(ee,[R(0,-J),R(0,-D+9)],g,re,z);for(let B of[-1,1]){let w=24+F*3;S(ee,[R(0,-w),R(B*(9+F*4),-w-9),R(B*(14+F),-w-10)],g,re,z*.81),S(ee,[R(0,-D+17),R(B*(8.8-F),-D+9),R(B*(11.8-F),-D+7)],g,re,z*.69)}S(ee,[R(0,-D+11),R(4,-D+4),R(0,-D-1),R(-4,-D+4),R(0,-D+11)],g,re,z*.82);let[G,U]=R(0,-D+1.3);A(ee,G,U,g,4.8+1.8*re(),.65+.3*re())}return{canvas:j,span:2*(D+3),attachY:140/2-D}}let k=[E(39,78253),E(43,64758),E(46,88151)],H=[N(51,.18,97240),N(54,.66,81852),N(56,1.1,22716)],T=[{h:.475,angle:.12,shell:.91,diameter:28,onset:.02,bell:!0,art:k[1]},{h:.681,angle:2.2,shell:.9,diameter:25.6,onset:.3,bell:!0,art:k[0]},{h:.339,angle:4.3,shell:.93,diameter:30.3,onset:.56,bell:!0,art:k[2]},{h:.827,angle:-.19,shell:.96,diameter:23.7,onset:.37,bell:!0,art:k[0]},{h:.577,angle:-.41,shell:.94,diameter:28,onset:.62,bell:!0,art:k[1]},{h:.371,angle:-.33,shell:.87,diameter:32.6,onset:.24,bell:!1,art:H[0]},{h:.574,angle:1.49,shell:.96,diameter:28.8,onset:.43,bell:!1,art:H[2]},{h:.763,angle:3.11,shell:.92,diameter:26.2,onset:.7,bell:!1,art:H[0]},{h:.521,angle:4.88,shell:.91,diameter:30.6,onset:.84,bell:!1,art:H[1]},{h:.71,angle:.36,shell:.9,diameter:26.8,onset:.53,bell:!1,art:H[2]},{h:.424,angle:1.72,shell:.94,diameter:31.1,onset:.68,bell:!1,art:H[0]},{h:.632,angle:4.05,shell:.96,diameter:28.5,onset:.77,bell:!1,art:H[1]},{h:.329,angle:1.24,shell:.93,diameter:29.2,onset:.23,bell:!0,art:k[1]},{h:.756,angle:1.49,shell:.93,diameter:25,onset:.51,bell:!0,art:k[0]},{h:.414,angle:3.58,shell:.9,diameter:27.5,onset:.72,bell:!0,art:k[2]},{h:.303,angle:.11,shell:.91,diameter:31.9,onset:.18,bell:!1,art:H[1]},{h:.502,angle:1.61,shell:.94,diameter:30,onset:.56,bell:!1,art:H[2]},{h:.635,angle:.19,shell:.91,diameter:28.8,onset:.35,bell:!1,art:H[0]},{h:.805,angle:.6,shell:.94,diameter:26.1,onset:.76,bell:!1,art:H[1]},{h:.69,angle:5.2,shell:.93,diameter:29.5,onset:.66,bell:!1,art:H[2]}].map((D,F)=>({...D,radius:_s*(1-D.h)**xs*D.shell,phase:F*2.3999632+.72,point:{}}));return function(F,X,j){if(X<_)return;let ee=12*Rt.rotationSpeed,[re,J]=j.orientation;for(let Q of T){let se=Q.angle+ee,fe=Math.cos(se),_e=Math.sin(se),I=qi*Q.h,R=Q.radius*(1+.007*Math.sin(X*.93+I*3.1));Q.front=_e*re+fe*J,s(j,fe*R,I,_e*R,16/9,Q.point)}T.sort((Q,se)=>Q.front-se.front);for(let Q of T){let se=X-_-Q.onset;if(se<=0)continue;let fe=ci(0,.57,se),_e=ci(-.46,.39,Q.front),I=.96+.04*Math.sin(X*1.24+Q.phase),R=fe*(.14+.86*_e)*I,{x:z,y:G,scale:U}=Q.point,B=Q.diameter*U*(.98+.09*fe),w=B/Q.art.span,O=140*w,Y=B*(Q.bell?.23:.2),oe=(.132+.044*(1-fe))*Math.sin(X*1.61+Q.phase)+.028*Math.cos(X*2.14-Q.phase);F.save(),F.globalAlpha=r*R,F.translate(z,G),F.rotate(oe),F.lineWidth=.62,F.strokeStyle=Q.bell?"rgba(245,218,161,.52)":"rgba(179,227,244,.52)",F.beginPath(),F.moveTo(0,-.6),F.lineTo(0,Y+.5),F.stroke(),F.scale((Q.bell?.91:.8)+.14*_e,1),F.drawImage(Q.art.canvas,-O/2,Y-Q.art.attachY*w,O,O);let Z=Math.max(0,Math.sin(X*1.01+Q.phase+.39))**6;F.globalAlpha=r*(R*Z*.73),F.fillStyle=Q.bell?"#fff0c3":"#effdff",F.beginPath(),F.arc(-B*.18,Y+B*(Q.bell?.46:.29),.7+.24*U,0,sn),F.fill(),F.restore()}}}let c,h,p="",d,f="";return function(x,v,_){let m=n();if(m.treeModel!=="spruce")return;m.bodyColor!==p&&(p=m.bodyColor,c=o(p),h=l(p));let g={orientation:[Math.cos(t().yaw+Math.PI/2),Math.sin(t().yaw+Math.PI/2)]};if(_>7.6&&(x.save(),r=ci(7.6,8.7,_),c(x,v+12,g),h(x,v+12,g),x.restore()),m.topper==="star"&&_>8.2){let y=m.topperColor+":"+m.topperGlow;y!==f&&(f=y,d=a(m.topperColor,m.topperGlow)),x.save(),r=ci(8.2,9.4,_),d(x,v+12,{x:0,y:qi,z:0,radius:.12*m.topperSize/75,light:1,roll:0,yaw:Math.sin(v*.33)*.1},g),x.restore()}}}var um={PARTICLE_VS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
uniform mat4 u_mvp;\r
uniform float u_time;
uniform float u_stage;
uniform float u_particle_time,u_galaxy_time,u_wind_offset,u_particle_depth,u_snow_view_angle;uniform float u_tree_scale,u_sample_scale;\r
uniform float u_pixel_scale;\r
in vec3 in_pos;\r
in vec3 in_color;\r
in float in_size;\r
in float in_phase;\r
in float in_kind;\r
in float in_speed;\r
out vec3 v_color;\r
out float v_phase;\r
out float v_speed;\r
flat out int v_kind;\r
void main() {\r
    int kind = int(in_kind + 0.5);\r
    float effectTime=(kind==4||kind==5||kind==12||kind==14)?u_particle_time:(kind==0||kind==6||kind==7||kind==13)?u_galaxy_time:u_time;
    vec3 p = in_pos;
    if(kind>=15&&kind<=17){
      p.z=mod(in_pos.z-u_particle_time*in_speed+47.,40.)-7.;
      p.y=mix(5.,in_pos.y,u_particle_depth);
      p.x+=sin(u_particle_time*.39+in_phase)*.40+u_wind_offset*(.65+fract(in_phase)*.55);
      p.x=mod(p.x+45.,90.)-45.;
      p.xy=mat2(cos(u_snow_view_angle),sin(u_snow_view_angle),-sin(u_snow_view_angle),cos(u_snow_view_angle))*p.xy;
      vec4 snowClip=u_mvp*vec4(p,1.);gl_Position=snowClip;
      float snowSize=in_size*u_pixel_scale/max(snowClip.w,.1);
      gl_PointSize=clamp(snowSize,(kind==15?1.1:kind==16?1.8:4.)*u_sample_scale,(kind==17?52.:24.)*u_sample_scale);
      v_color=in_color*smoothstep(2.9,4.,u_stage);v_phase=in_phase;v_speed=in_speed;v_kind=kind;return;
    }
    if(kind==18){
      float a=u_galaxy_time*.014;p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy;
      p.xy+=.025*vec2(sin(u_galaxy_time*.31+in_phase),cos(u_galaxy_time*.26+in_phase));
      vec4 groundClip=u_mvp*vec4(p,1.);gl_Position=groundClip;
      gl_PointSize=clamp(in_size*u_pixel_scale/max(groundClip.w,.1),1.2*u_sample_scale,12.*u_sample_scale);
      v_color=in_color*smoothstep(2.9,4.,u_stage);v_phase=in_phase;v_speed=in_speed;v_kind=kind;return;
    }\r
    if (kind == 5 || kind == 12) {\r
        p.z = mod(in_pos.z - effectTime * in_speed + 38.0, 29.0) - 4.0;\r
        p.x += sin(effectTime * 0.39 + in_phase) * 0.85;\r
        p.y += cos(effectTime * 0.28 + in_phase * 0.81) * 0.48;\r
    } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {\r
        float a = p.z<.40?u_galaxy_time*.014:effectTime*.065;\r
        p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;\r
        float taper = clamp((9.50 - p.z) / 2.5, 0.0, 1.0);\r
        p.xy += 0.012 * taper * vec2(sin(effectTime * 1.2 + in_phase),\r
                                     cos(effectTime * 1.1 + in_phase));\r
    } else if (kind == 0 || kind == 13 || kind == 14) {\r
        float a = u_galaxy_time * 0.014;\r
        p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;\r
        if (kind == 14) {\r
            p.z += .13*sin(effectTime*in_speed+in_phase);\r
            p.xy += .18*vec2(sin(effectTime*.19+in_phase),cos(effectTime*.17+in_phase));\r
        }\r
    }\r
    if(kind==4||kind==5||kind==12||kind==14){p.x+=u_wind_offset*(.65+fract(in_phase)*.55);p.y=mix(5.,p.y,u_particle_depth);p.xy=mat2(cos(u_snow_view_angle),sin(u_snow_view_angle),-sin(u_snow_view_angle),cos(u_snow_view_angle))*p.xy;}
    bool treePart=kind==1||kind==2||kind==3||kind==8||kind==11||(kind==10&&p.z>.5);
    float assembly=smoothstep(4.0+fract(in_phase)*.3,7.15+fract(in_phase)*.3,u_stage);
    if(treePart&&assembly<1.){float a=in_phase*5.+effectTime*.25;float r=4.+fract(in_phase*13.)*5.;p=mix(vec3(cos(a)*r,sin(a)*r,4.5+sin(in_phase)*.3),p,assembly);}
    if(treePart||kind==9){p.xy*=u_tree_scale;p.z=.88+(p.z-.88)*u_tree_scale;}
    vec4 clip = u_mvp * vec4(p, 1.0);\r
    gl_Position = clip;\r
    float sz = in_size * u_pixel_scale / max(clip.w, 0.1);if(treePart||kind==9)sz*=u_tree_scale;\r
    if (kind == 6) sz *= 1.0 + 0.11 * sin(effectTime * 3.4 + in_phase);\r
    if (kind == 0) sz *= 1.36;\r
    if (kind == 13) sz *= 1.15;\r
    if (kind == 1) sz *= 1.12;\r
    if (kind == 5) sz *= 1.25;\r
    // Reserve halo space around the star; its physical silhouette stays fixed.\r
    if (kind == 9) sz *= 1.6;\r
    float max_size = (kind == 9) ? 153.6 : ((kind == 6) ? 96.0 : ((kind == 12) ? 52.0 : ((kind == 5) ? 16.0 : ((kind == 13) ? 10.0 : ((kind == 11 || kind == 10) ? 24.0 : ((kind == 4 || kind == 7) ? 9.0 : 12.0))))));\r
    gl_PointSize = clamp(sz, 1.5*u_sample_scale, max_size*u_sample_scale);\r
    v_color = in_color;
    if(treePart)v_color*=smoothstep(3.2,4.2,u_stage);
    else if(kind!=9)v_color*=smoothstep(2.9,4.,u_stage);\r
    // Compare radial depth with the cone axis using the existing MVP.\r
    // The front glitters strongly; the far side remains softly visible.\r
    float axis_w = (u_mvp * vec4(0.0,0.0,p.z,1.0)).w;\r
    float facing = clamp((axis_w-clip.w)/max(length(p.xy),.05),-1.0,1.0);\r
    if (kind == 1 || kind == 2 || kind == 8) {\r
        v_color *= .48+.52*smoothstep(-.65,.65,facing);\r
    } else if (kind == 3 || kind == 11) {\r
        v_color *= .78+.22*smoothstep(-.65,.65,facing);\r
    }\r
    v_phase = in_phase;\r
    v_speed = in_speed;\r
    v_kind = kind;\r
}\r
\r
`,PARTICLE_FS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
uniform float u_time;
uniform float u_particle_time,u_galaxy_time;
uniform float u_stage,u_topper,u_topglow;uniform vec3 u_top_tint;\r
uniform float u_density_normalizer;\r
in vec3 v_color;\r
in float v_phase;\r
in float v_speed;\r
flat in int v_kind;\r
out vec4 frag;\r
// Unit five-point star: outer radius 0.83, inner/outer ratio 0.46.\r
// p uses an upward-positive Y coordinate. There is one point at the top.\r
float star5_sdf(vec2 p) {\r
    const vec2 v[10] = vec2[10](\r
        vec2(0.0, 1.0),\r
        vec2(0.27038122, 0.37214782),\r
        vec2(0.95105652, 0.30901699),\r
        vec2(0.43748599, -0.14214782),\r
        vec2(0.58778525, -0.80901699),\r
        vec2(0.0, -0.46),\r
        vec2(-0.58778525, -0.80901699),\r
        vec2(-0.43748599, -0.14214782),\r
        vec2(-0.95105652, 0.30901699),\r
        vec2(-0.27038122, 0.37214782)\r
    );\r
    p /= 0.83;\r
    float d2 = 100.0;\r
    bool inside = false;\r
    for (int i = 0; i < 10; ++i) {\r
        vec2 a = v[i];\r
        vec2 b = v[(i+1)%10];\r
        vec2 e = b-a;\r
        vec2 w = p-a;\r
        vec2 nearest = w-e*clamp(dot(w,e)/dot(e,e),0.0,1.0);\r
        d2 = min(d2,dot(nearest,nearest));\r
        if ((a.y > p.y) != (b.y > p.y)) {\r
            float crossing_x = a.x+(p.y-a.y)*(b.x-a.x)/(b.y-a.y);\r
            if (p.x < crossing_x) inside = !inside;\r
        }\r
    }\r
    return 0.83*sqrt(d2)*(inside ? -1.0 : 1.0);\r
}\r
\r
vec3 star5_emission(vec2 point_coord, float time) {\r
    // OpenGL's default point-coordinate origin is upper-left.\r
    vec2 p = vec2(point_coord.x,-point_coord.y)*1.6;\r
    float sd = star5_sdf(p);\r
    // Round the very sharp polygon corners by 0.006 sprite units.\r
    sd -= 0.006;\r
    float aa = max(fwidth(sd),0.006);\r
    float coverage = 1.0-smoothstep(-aa,aa,sd);\r
    float center = exp(-dot(p,p)*6.0);\r
    vec3 champagne = vec3(3.55,2.26,0.75);\r
    vec3 warm_white = vec3(9.5,8.6,6.8);\r
    vec3 body = mix(champagne,warm_white,center)*coverage;\r
    // Smooth outline haze, no random cloud and no extra four-ray cross.\r
    float halo = exp(-max(sd,0.0)*7.0)*(1.0-coverage)*0.32;\r
    vec3 glow = vec3(1.25,0.88,0.42)*halo;\r
    glow += vec3(1.0,.87,.55)*.12*exp(-dot(p,p)*3.0)*(1.0-coverage);\r
    glow *= 1.0-smoothstep(1.30,1.60,length(p));\r
    float pulse = 0.96+0.04*sin(time*1.7);\r
    return (body+glow)*pulse;\r
}\r
\r
void main() {
    float effectTime=(v_kind==4||v_kind==5||v_kind==12||v_kind==14)?u_particle_time:(v_kind==0||v_kind==6||v_kind==7||v_kind==13)?u_galaxy_time:u_time;\r
    vec2 p = gl_PointCoord*2.0-1.0;\r
    float rr = dot(p,p);
    if(v_kind>=15){
      if(rr>1.)discard;
      float flake;
      if(v_kind==18)flake=.72*exp(-rr*9.)+.015*exp(-rr*3.);
      else if(v_kind==15)flake=exp(-rr*7.5)*(1.-smoothstep(.65,1.,rr));
      else if(v_kind==17)flake=exp(-rr*3.1)*(1.-smoothstep(.62,1.,rr))*.42;
      else{
        float a=v_phase+u_particle_time*(.12+v_speed*.08);
        vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
        flake=.68*exp(-dot(q*vec2(.95,1.18),q*vec2(.95,1.18))*8.);
        flake+=.32*exp(-dot(q-vec2(.22,.08),q-vec2(.22,.08))*20.);
        flake+=.27*exp(-dot(q+vec2(.13,.20),q+vec2(.13,.20))*24.);
        flake*=1.-smoothstep(.65,1.,rr);
      }
      // Diffuse snow has stable brightness: no sparkle pulse or star rays.
      frag=vec4(v_color*flake,1.);return;
    }\r
    // Compute star derivatives over the full sprite before any circular cut.\r
    if (v_kind == 9) {\r
        vec3 emitted=star5_emission(p,effectTime);
        if(u_topper>1.5){vec2 q=vec2(p.x,-p.y)*1.55;q.y+=.17;float a=dot(q,q)-.72;float f=a*a*a-q.x*q.x*q.y*q.y*q.y;float aa=max(fwidth(f),.006);float cover=1.-smoothstep(-aa,aa,f);float center=exp(-dot(q,q)*3.);emitted=mix(vec3(3.55,2.26,.75),vec3(9.5,8.6,6.8),center)*cover+vec3(.3,.2,.12)*exp(-abs(f)*7.);}
        emitted*=u_top_tint*mix(.35,1.,u_topglow)*smoothstep(8.2,9.4,u_stage)*step(.5,u_topper);
        frag = vec4(emitted,1.0);\r
        return;\r
    }\r
    if (rr > 1.0) discard;\r
    float glow = 0.0;\r
    if (v_kind == 0) {\r
        glow = .68*exp(-rr*15.0)+.012*exp(-rr*3.0);\r
    } else if (v_kind == 1) {\r
        glow = .90*exp(-rr*14.0)+.035*exp(-rr*3.0);\r
    } else if (v_kind == 2) {\r
        glow = 1.10*exp(-rr*18.0)+.020*exp(-rr*3.0);\r
    } else if (v_kind == 3) {\r
        glow = .85*exp(-rr*13.0)+.020*exp(-rr*2.5);\r
    } else if (v_kind == 4) {\r
        glow = .90*exp(-rr*12.0)+.018*exp(-rr*3.0);\r
    } else if (v_kind == 5) {\r
        float a = v_phase*1.9;\r
        vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*p;\r
        float diamond = 1.0-smoothstep(.32,.63,abs(q.x)+.80*abs(q.y));\r
        float shape = fract(v_phase*3.34)>.82 ? diamond : exp(-rr*9.0);\r
        glow = .60*exp(-rr*10.0)+.18*shape;\r
    } else if (v_kind == 6) {\r
        glow = .95*exp(-rr*7.0)+.025*exp(-rr*2.0);\r
    } else if (v_kind == 7) {\r
        float cross = exp(-abs(p.x)*24.0)*exp(-abs(p.y)*2.8)\r
                    + exp(-abs(p.y)*24.0)*exp(-abs(p.x)*2.8);\r
        glow = 1.15*exp(-rr*25.0)+.075*cross;\r
    } else if (v_kind == 8) {\r
        glow = .70*exp(-rr*12.0)+.045*exp(-rr*2.8);\r
    } else if (v_kind == 10) {\r
        float rays = exp(-abs(p.x)*30.0)*exp(-abs(p.y)*2.4)\r
                   + exp(-abs(p.y)*30.0)*exp(-abs(p.x)*2.4);\r
        glow = .90*exp(-rr*35.0)+.20*rays;\r
    } else if (v_kind == 11) {\r
        glow = .95*exp(-rr*9.0)+.07*exp(-rr*2.7);\r
    } else if (v_kind == 12) {\r
        glow = .25*(1.0-smoothstep(.55,1.0,sqrt(rr)))+.18*exp(-rr*3.0);\r
    } else if (v_kind == 13) {\r
        glow = .95*exp(-rr*12.0)+.012*exp(-rr*2.5);\r
    } else if (v_kind == 14) {\r
        glow = .90*exp(-rr*12.0)+.015*exp(-rr*3.0);\r
    }\r
    float pulse = .84+.16*sin(effectTime*(1.5+v_speed)+v_phase*7.2);\r
    if (v_kind == 4) {\r
        pulse = .70+.30*pow(.5+.5*sin(effectTime*2.3+v_phase*6.8),3.0);\r
    } else if (v_kind == 10) {\r
        pulse = .35+.65*pow(.5+.5*sin(effectTime*(1.4+v_speed)+v_phase),5.0);\r
    } else if (v_kind == 11) {\r
        pulse = .80+.20*sin(effectTime*(1.1+v_speed)+v_phase);\r
    } else if (v_kind == 6 || v_kind == 12) {\r
        pulse = .95+.05*sin(effectTime*1.3+v_phase);\r
    }\r
    float gain = .46;\r
    if      (v_kind == 1) gain = .31;\r
    else if (v_kind == 2) gain = .36;\r
    else if (v_kind == 3) gain = .40;\r
    else if (v_kind == 4) gain = 1.05;\r
    else if (v_kind == 5) gain = .58;\r
    else if (v_kind == 6) gain = .75;\r
    else if (v_kind == 7) gain = .85;\r
    else if (v_kind == 8) gain = .30;\r
    else if (v_kind == 10) gain = 1.10;\r
    else if (v_kind == 11) gain = .78;\r
    else if (v_kind == 12) gain = .45;\r
    else if (v_kind == 13) gain = .70;\r
    else if (v_kind == 14) gain = .75;\r
    vec3 emission = v_color*glow;\r
    if (v_kind == 11) {\r
        emission += vec3(1.0,.94,.95)*.50*exp(-rr*40.0);\r
    }\r
    float normalization = v_kind == 6 ? 1.0 : u_density_normalizer;\r
    frag = vec4(emission*pulse*gain*normalization,1.0);\r
}\r
\r
`,RIBBON_VS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
uniform mat4 u_mvp;\r
uniform float u_time;uniform float u_tree_scale;\r
in vec3 in_pos;\r
in vec3 in_color;\r
in float in_edge;\r
in float in_progress;\r
out vec3 v_color;\r
out float v_edge, v_progress;\r
void main() {\r
    vec3 p = in_pos;\r
    float a = u_time * 0.065;\r
    p.xy = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xy;\r
    p.xy*=u_tree_scale;p.z=.88+(p.z-.88)*u_tree_scale;
    vec4 clip = u_mvp * vec4(p, 1.0);\r
    gl_Position = clip;\r
    v_edge = in_edge;\r
    float axis_w = (u_mvp * vec4(0.0,0.0,p.z,1.0)).w;\r
    float facing = clamp((axis_w-clip.w)/max(length(p.xy),.05),-1.0,1.0);\r
    v_color = in_color*(.48+.52*smoothstep(-.65,.65,facing));\r
    v_progress = in_progress;\r
}\r
\r
`,RIBBON_FS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
uniform float u_time;
uniform float u_stage,u_ribbon_gain;uniform vec3 u_ribbon_tint;\r
in vec3 v_color;\r
in float v_edge, v_progress;\r
out vec4 frag;\r
void main() {\r
    float center = pow(max(0.0, 1.0 - abs(v_edge)), .80);\r
    float shimmer = .84 + .16 * sin(v_progress * 200.0 - u_time * 1.6);\r
    float envelope = smoothstep(0.0, .018, v_progress) *\r
                     (1.0 - smoothstep(.97, 1.0, v_progress));\r
    float intensity = .045 * center * shimmer * envelope;\r
    float reveal=u_stage>=8.9?1.0:smoothstep(v_progress-.01,v_progress+.01,smoothstep(6.3,8.9,u_stage));
    intensity*=u_ribbon_gain*reveal;
    frag = vec4(v_color * u_ribbon_tint * intensity, intensity);\r
}\r
\r
`,QUAD_VS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
layout(location=0) in vec2 in_position;\r
out vec2 v_uv;\r
void main() {\r
    v_uv = in_position * 0.5 + 0.5;\r
    gl_Position = vec4(in_position, 0.0, 1.0);\r
}\r
\r
`,EXTRACT_FS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
uniform sampler2D u_scene;\r
uniform float u_threshold;\r
in vec2 v_uv;\r
out vec4 frag;\r
void main() {\r
    vec3 c = texture(u_scene, v_uv).rgb;\r
    frag = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);\r
}\r
\r
`,BLUR_FS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
uniform sampler2D u_tex;\r
uniform vec2 u_step;\r
in vec2 v_uv;\r
out vec4 frag;\r
void main() {\r
    vec3 c = texture(u_tex, v_uv).rgb * 0.2270270;\r
    c += texture(u_tex, v_uv + u_step * 1.3846154).rgb * 0.3162162;\r
    c += texture(u_tex, v_uv - u_step * 1.3846154).rgb * 0.3162162;\r
    c += texture(u_tex, v_uv + u_step * 3.2307692).rgb * 0.0702703;\r
    c += texture(u_tex, v_uv - u_step * 3.2307692).rgb * 0.0702703;\r
    frag = vec4(c, 1.0);\r
}\r
\r
`,COMPOSITE_FS:`#version 300 es\r
precision highp float;\r
precision highp int;\r
uniform sampler2D u_scene;\r
uniform sampler2D u_bloom;\r
uniform vec3 u_background,u_haze_tint;uniform float u_haze_strength;
uniform float u_bloom_strength;\r
uniform float u_exposure;\r
uniform float u_aspect;\r
in vec2 v_uv;\r
out vec4 frag;\r
void main() {\r
    vec3 hdr = texture(u_scene, v_uv).rgb\r
             + texture(u_bloom, v_uv).rgb * u_bloom_strength;\r
    vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);\r
    color = pow(color, vec3(1.05));\r
    vec2 uv = (v_uv - 0.5) * vec2(u_aspect, 1.0);\r
    vec3 sky = vec3(0.006, 0.004, 0.006)\r
             + vec3(0.013, 0.007, 0.004) * exp(-dot(uv, uv) * 1.3)*u_haze_tint*u_haze_strength;
    sky+=u_background-vec3(4./255.,3./255.,6./255.);\r
    vec2 floor_cloud = uv - vec2(0.0, -0.34);\r
    float haze = exp(-((floor_cloud.x*floor_cloud.x)/.21 +\r
                       (floor_cloud.y*floor_cloud.y)/.045));\r
    sky += vec3(.028,.015,.007) * haze*u_haze_tint*u_haze_strength;\r
    float vig = 1.0 - 0.25 * smoothstep(0.28, 1.32, length(uv));\r
    frag = vec4((color + sky) * vig, 1.0);\r
}\r
\r
`};function zl(i,e){let t={...e},n,r=.9,s,a,o=12,l=0,c=0,h=0,p={textContent:""},d=new Map,f=q=>(d.has(q)||d.set(q,{textContent:um[q]||"",value:"",setAttribute(){}}),d.get(q)),u,x,v,_,m,g,y,b,M,S,A,E,N,k=0,H=0,V,T,D,F=!1,X="medium",j=0,ee=0,re=-Math.PI/2,J=.43,Q=23,se=0,fe=!0,_e=0,I=!0,R=new Map,z=0,G=.44,U=.9,B=0,w={champagne:[[2.25,1.78,.93],[1.62,1.26,.63],[2.55,2.14,1.3]],pink:[[2.14,1.28,1.75],[1.72,.96,1.49]]},O=Math.PI*2,Y=9.5,oe=3.72,Z=.88,le=4.85,ae=matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:767px)").matches,de=()=>matchMedia("(max-width:767px)").matches&&i.clientHeight>i.clientWidth*1.1,Ae=()=>de()?23:31.45;Q=Ae();let Ce=de();X="medium",f("quality").value=X,f("hint").textContent=ae?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u4FDD\u5B58\u56FE\u7247":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u7A7A\u683C\u6682\u505C \xB7 S \u4FDD\u5B58\u622A\u56FE",f("toggle").textContent=fe?"\u275A\u275A":"\u25B6",f("toggle").setAttribute("aria-label",fe?"\u6682\u505C\u81EA\u52A8\u65CB\u8F6C":"\u7EE7\u7EED\u81EA\u52A8\u65CB\u8F6C");function Oe(q){error.style.display="flex",errorText.textContent=q,console.error(q)}let Be=(q,P,ne)=>Math.max(P,Math.min(ne,q)),Ze=(q,P,ne)=>q+(P-q)*ne,ke=q=>(q=Be(q,0,1),q*q*(3-2*q));class Le{constructor(P=2026){this.s=P|0,this.s||(this.s=1)}rand(){let P=this.s;return P^=P<<13,P^=P>>>17,P^=P<<5,this.s=P,(P>>>0)/4294967296}between(P,ne){return P+(ne-P)*this.rand()}int(P){return Math.floor(this.rand()*P)}gauss(){return Math.sqrt(-2*Math.log(Math.max(1e-9,this.rand())))*Math.cos(O*this.rand())}normal(P,ne){return P+ne*this.gauss()}pick(P,ne){let ce;if(ne){let ye=this.rand(),Ie=0;ce=P.length-1;for(let Ne=0;Ne<ne.length;Ne++)if(Ie+=ne[Ne],ye<Ie){ce=Ne;break}}else ce=this.int(P.length);let ge=this.between(.85,1.15);return P[ce].map(ye=>ye*ge)}}function We(q,P=0){let ne=Math.max(0,1-q);return[oe*Math.pow(ne,.9),O*le*q+.35+P,Z+(Y-Z)*q]}function rt(q){let P=Math.max(0,1-q);return Math.min((.32+.095*Math.pow(Math.sin(q*O*2.4+.6),2))*Math.sqrt(P),.72*(Y-Z)/.9*P)}let tt=1600,Pe=new Float64Array(tt+1),$e=0;function lt(){let q=We(0),P=[q[0]*Math.cos(q[1]),q[0]*Math.sin(q[1]),q[2]],ne=0;Pe[0]=0;for(let ce=1;ce<=tt;ce++){let[ge,ye,Ie]=We(ce/tt),Ne=[ge*Math.cos(ye),ge*Math.sin(ye),Ie];ne+=Math.hypot(Ne[0]-P[0],Ne[1]-P[1],Ne[2]-P[2]),Pe[ce]=ne,P=Ne}$e=ne}lt();function Vt(q,P=0,ne=1){let ce=Math.max(0,Math.floor(P*tt)),ge=Math.min(tt,Math.ceil(ne*tt)),ye=q.between(Pe[ce],Pe[ge]);for(;ce+1<ge;){let Ie=ce+ge>>1;Pe[Ie]<ye?ce=Ie:ge=Ie}return Be((ce+(ye-Pe[ce])/Math.max(1e-9,Pe[ge]-Pe[ce]))/tt,P,ne)}function Kt(q,P){let ne=ke((P-.78)/.17);return[q[0]*(1+.18*ne),q[1]*(1-.035*ne),q[2]*(1-.62*ne)]}function It(q){let P=new Le(2026),ne=new Le(8202026),ce=[];function ge(me,ve,be,Ue,Se,ze,st=0){ce.push(me,ve,be,Ue[0],Ue[1],Ue[2],Se,P.between(0,O),ze,st)}function ye(me){return Math.round(me*q)}let Ie=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],Ne=Ie.map(me=>Math.pow(me,.8)),De=Ne.reduce((me,ve)=>me+ve,0);function Ee(){let me=P.rand()*De;for(let ve=0;ve<Ie.length;ve++)if(me-=Ne[ve],me<=0)return ve;return Ie.length-1}for(let me=0;me<ye(84e3);me++){let ve=Ee(),be=Ie[ve],Ue=P.between(0,O),Se=be+.075*Math.sin(3*Ue+be*.8)+.04*Math.sin(7*Ue-be)+P.normal(0,.1+.007*be),ze=ve%4===2?P.pick(w.pink):P.pick(w.champagne,[.42,.3,.28]),st=.3+.7*Math.pow(.5+.5*Math.sin(Ue*3+be*.76),.65),Qe=Be((be-1)/4.3,.18,1),Ke=st*Qe*P.between(.4,1.1);ze=ze.map(kt=>kt*Ke);let Mt=ke((Se-10.5)/6.5);ze=ze.map(kt=>kt*(1-Mt)),Se+=.1*Math.pow(Math.max(0,Se-10),2),ge(Se*Math.cos(Ue),Se*Math.sin(Ue),P.normal(.02,.035),ze,P.between(.05,.104),0)}for(let me=0;me<ye(65e3);me++){let ve=Math.sqrt(P.between(4,275.56000000000006)),be=P.between(0,O),Ue=P.pick([[1.48,1.17,.62],[1.9,1.49,.82],[1.65,.91,1.38]],[.4,.33,.27]).map(ze=>ze*P.between(.16,.62)),Se=ke((ve-10.5)/6.5);Ue=Ue.map(ze=>ze*(1-Se)),ve+=.1*Math.pow(Math.max(0,ve-10),2),ge(ve*Math.cos(be),ve*Math.sin(be),P.normal(.01,.05),Ue,P.between(.044,.096),0)}for(let me=0;me<ye(3e4);me++){let ve=P.int(4),be=P.between(2.5,16),Ue=ve*Math.PI/2+be*.33+P.normal(0,.1),Se=ve===1?P.pick([[2.15,1.17,1.69],[1.85,1.13,1.63]]):P.pick([[2.1,1.68,.85],[2.55,2.08,1.16]]),ze=P.between(.18,.68)*(1-ke((be-10.5)/6.5));Se=Se.map(st=>st*ze),be+=.1*Math.pow(Math.max(0,be-10),2),ge(be*Math.cos(Ue),be*Math.sin(Ue),P.normal(.04,.035),Se,P.between(.05,.102),0)}for(let me=0;me<ye(5e3);me++){let ve=Math.sqrt(P.between(6.25,256)),be=P.between(0,O),Ue=P.pick([[3.65,2.95,1.65],[3.45,2.72,1.15],[3.65,2.12,2.83]],[.45,.29,.26]),Se=1-ke((ve-10.5)/6.5);Ue=Ue.map(ze=>ze*Se),ve+=.1*Math.pow(Math.max(0,ve-10),2),ge(ve*Math.cos(be),ve*Math.sin(be),P.between(.03,.12),Ue,P.between(.094,.21),7)}for(let me=0;me<ye(950);me++){let ve=Math.abs(P.normal(.2,.11)),be=P.between(0,O);ge(ve*Math.cos(be),ve*Math.sin(be),P.normal(.4,.18),P.pick([[2.95,2.06,.95],[3.2,2.5,1.3],[2.5,1.5,.62]]),P.between(.055,.11),7)}ge(0,0,.35,[1.12,.68,.26],1.45,6),ge(0,0,.39,[2.4,1.55,.72],.52,6);for(let me=0;me<ye(59e3);me++){let ve=Vt(P),[be,Ue,Se]=We(ve),ze=rt(ve),st=P.between(-1,1),Qe=st*ze,Ke=-.9*oe/(Y-Z)*Math.pow(Math.max(1-ve,1e-4),-.1);be+=Qe*Ke+P.normal(0,.04*Math.sqrt(1-ve)+.002),Se+=Qe+P.normal(0,.021*Math.sqrt(1-ve)+.001);let Mt=P.pick([[2.65,2.3,2.48],[2.4,1.88,2.17],[2.15,1.27,1.69],[2.8,2.58,2.69]],[.32,.3,.18,.2]),kt=(.18+.82*Math.pow(Math.max(0,1-st*st),.7))*(.4+.6*ke(ve/.12));Mt=Kt(Mt.map(fs=>fs*kt),ve),ge(be*Math.cos(Ue),be*Math.sin(Ue),Se,Mt,P.between(.055,.108),1)}for(let me=0;me<ye(21e3);me++){let ve=Vt(P),[be,Ue,Se]=We(ve),ze=rt(ve),st=[-.75,-.28,.33,.78][P.int(4)]+P.normal(0,.11);be-=st*ze*.38,be+=P.normal(0,.022*Math.sqrt(1-ve)+.001),Se+=st*ze+P.normal(0,.017*Math.sqrt(1-ve)+.001);let Qe=Kt(P.pick([[3.05,2.86,2.96],[2.8,2.46,2.69],[3.2,2.8,2.96]]).map(Ke=>Ke*(.4+.6*ke(ve/.12))),ve);ge(be*Math.cos(Ue),be*Math.sin(Ue),Se,Qe,P.between(.048,.092),2)}for(let me=0;me<ye(24e3);me++){let ve=Vt(P,0,.94),[be,Ue,Se]=We(ve),ze=Math.pow(P.rand(),.6),st=(.28+.42*(1-ve))*ze;be+=st*.2+P.normal(0,.12*Math.sqrt(1-ve)),Ue+=P.normal(0,.023),Se-=st+P.normal(0,.1*Math.sqrt(1-ve));let Qe=P.pick([[1.65,.76,1.29],[1.8,.98,1.44],[1.25,.77,1.4]]).map(Ke=>Ke*P.between(.24,.68));ge(be*Math.cos(Ue),be*Math.sin(Ue),Se,Qe,P.between(.042,.095),8)}for(let me=0;me<ye(2100);me++){let ve=Vt(P,.81,1),[be,Ue,Se]=We(ve,Math.PI),ze=rt(ve);Se+=P.between(-.5,.5)*ze,be+=P.normal(0,.014*Math.sqrt(1-ve));let st=P.pick([[3.35,2.73,1.25],[3.55,2.86,1.42]]).map(Qe=>Qe*.72*ke((ve-.81)/.075));ge(be*Math.cos(Ue),be*Math.sin(Ue),Se,st,P.between(.048,.087),2)}for(let me=0;me<ye(31e3);me++){let ve=Math.pow(P.rand(),1.25)*.96,[be,,Ue]=We(ve),Se=P.between(0,O),ze=be*Math.sqrt(P.between(.035,1)),st=P.pick([[1.6,.85,1.38],[1.9,1.04,1.55],[1.12,.78,1.32]]).map(Qe=>Qe*P.between(.24,.7));ge(ze*Math.cos(Se),ze*Math.sin(Se),Ue,st,P.between(.04,.096),3)}for(let me=0;me<ye(650);me++){let ve=Math.pow(P.rand(),1.45)*.93,[be,,Ue]=We(ve),Se=P.between(0,O),ze=be*Math.sqrt(P.between(.04,.96)),st=P.pick([[3.1,2.72,2.97],[3.45,3.14,3.27],[3.2,2.13,2.77],[3.2,2.63,1.6]],[.33,.31,.28,.08]),Qe=P.rand()<.055?P.between(.34,.44):P.between(.16,.33);ge(ze*Math.cos(Se),ze*Math.sin(Se),Ue,st,Qe,11,P.between(.15,.8))}for(let me=0;me<ye(150);me++){let ve=Math.pow(P.rand(),1.25)*.92,[be,,Ue]=We(ve);be*=P.between(.45,1.03);let Se=P.between(0,O);ge(be*Math.cos(Se),be*Math.sin(Se),Ue,P.pick([[3.7,3.2,3.5],[3.9,2.92,1.6],[3.8,2.3,3]]),P.between(.33,.6),10,P.between(.2,1.3))}for(let me=0;me<ye(130);me++){let ve=P.between(3.5,15),be=P.between(0,O);ge(ve*Math.cos(be),ve*Math.sin(be),P.between(.05,.18),P.pick([[3.2,2.61,1.48],[3.5,2.78,1.4],[3.5,1.92,2.8]],[.45,.3,.25]),P.between(.24,.48),10,P.between(.2,1.2))}ge(0,0,9.93,[1,1,1],1.62,9);for(let me=0;me<ye(12500);me++)ge(P.between(-45,45),P.between(-45,45),P.between(-7,33),P.pick([[1.9,1.52,.85],[2.3,1.97,1.28],[2.2,1.25,1.85]],[.43,.32,.25]).map(ve=>ve*P.between(.4,1.2)),P.between(.09,.216),4);for(let me=0;me<ye(2600);me++)ge(P.between(-18,18),P.between(-18,18),P.between(-4,27),P.pick([[2.65,2.2,1.3],[2.95,2.66,1.95],[2.8,1.75,2.4]],[.42,.32,.26]).map(ve=>ve*P.between(.62,1.28)),P.between(.1125,.275),5,P.between(.45,1.15));for(let me=0;me<ye(65);me++)ge(P.between(-16,16),P.between(-10,12),P.between(-3,20),P.pick([[.5,.4,.19],[.44,.34,.2],[.47,.23,.37]],[.42,.32,.26]),P.between(.5,1.12),12,P.between(.35,.85));for(let me=0;me<ye(11e3);me++){let ve=Math.sqrt(ne.between(14.44,272.25)),be=ne.between(0,O),Ue=ne.pick([[3.4,2.65,1.45],[3.55,3,1.85],[3.4,1.8,2.7]],[.44,.3,.26]).map(Se=>Se*ne.between(.65,1.1)*(1-ke((ve-10.5)/6.5)));ve+=.1*Math.pow(Math.max(0,ve-10),2),ge(ve*Math.cos(be),ve*Math.sin(be),ne.between(.025,.1),Ue,ne.between(.105,.22),13)}for(let me=0;me<ye(15e3);me++){let ve=Math.sqrt(ne.between(10.240000000000002,275.56000000000006)),be=ne.between(0,O),Ue=ne.pick([[1.85,1.46,.78],[2,1.64,1],[1.95,1.08,1.62]],[.44,.3,.26]).map(Se=>Se*ne.between(.2,.58)*(1-ke((ve-10.5)/6.5)));ve+=.1*Math.pow(Math.max(0,ve-10),2),ge(ve*Math.cos(be),ve*Math.sin(be),ne.normal(.025,.04),Ue,ne.between(.055,.11),0)}for(let me=0;me<ye(5e3);me++)ge(ne.between(-45,45),ne.between(-45,45),ne.between(-7,33),ne.pick([[2.2,1.8,1.14],[2.6,2.3,1.62],[2.4,1.5,2.1]],[.43,.32,.25]).map(ve=>ve*ne.between(.45,1.2)),ne.between(.09,.216),4);for(let me=0;me<ye(1040);me++)ge(ne.between(-18,18),ne.between(-18,18),ne.between(-4,27),ne.pick([[2.8,2.35,1.45],[3.05,2.75,2.05],[2.95,1.9,2.55]],[.42,.32,.26]).map(ve=>ve*ne.between(.62,1.28)),ne.between(.1125,.275),5,ne.between(.45,1.15));for(let me=0;me<ye(5e3);me++){let ve=Math.sqrt(ne.between(49,484)),be=ne.between(0,O),Ue=-Math.log(Math.max(1e-7,ne.rand()))+.08,Se=(1-ke((ve-10)/13))*Math.exp(-Ue*.13),ze=ne.pick([[2.8,2.2,1.28],[2.85,2.45,1.65],[2.65,1.5,2.2]],[.45,.3,.25]).map(st=>st*Se*ne.between(.3,.72));ge(ve*Math.cos(be),ve*Math.sin(be),Ue,ze,ne.between(.085,.205),14,ne.between(.2,.65))}return new Float32Array(ce)}function Jt(){let q=1e3,P=[],ne=[];for(let ce=0;ce<2;ce++){let ge=P.length/8;for(let ye=0;ye<q;ye++){let Ie=ye/(q-1),[Ne,De,Ee]=We(Ie,.018*ce*(1-Ie)),me=rt(Ie)*(ce===0?1:.65),ve=-.9*oe/(Y-Z)*Math.pow(Math.max(1-Ie,1e-4),-.1),be=Kt(ce===0?[1.05,.55,.79]:[.65,.47,.66],Ie);for(let Ue=-1;Ue<=1;Ue+=2){let Se=Ne+Ue*me*ve;P.push(Se*Math.cos(De),Se*Math.sin(De),Ee+Ue*me,...be,Ue,Ie)}}for(let ye=0;ye<q-1;ye++){let Ie=ge+ye*2;ne.push(Ie,Ie+1,Ie+2,Ie+2,Ie+1,Ie+3)}}return{v:new Float32Array(P),i:new Uint16Array(ne)}}function bn(q,P){let ne=u.createShader(q);if(u.shaderSource(ne,P.trimStart()),u.compileShader(ne),!u.getShaderParameter(ne,u.COMPILE_STATUS))throw new Error(u.getShaderInfoLog(ne));return ne}function W(q,P){let ne=u.createProgram(),ce=bn(u.VERTEX_SHADER,q),ge=bn(u.FRAGMENT_SHADER,P);if(u.attachShader(ne,ce),u.attachShader(ne,ge),u.linkProgram(ne),u.deleteShader(ce),u.deleteShader(ge),!u.getProgramParameter(ne,u.LINK_STATUS))throw new Error(u.getProgramInfoLog(ne));return ne}function Bt(q,P){return u.getUniformLocation(q,P)}function yt(q,P,ne){u.uniform1f(Bt(q,P),ne)}function _t(q,P,ne){u.uniform1i(Bt(q,P),ne)}function ji(q,P,ne,ce){u.uniform2f(Bt(q,P),ne,ce)}function gn(q,P,ne,ce,ge){let ye=u.createVertexArray();u.bindVertexArray(ye),u.bindBuffer(u.ARRAY_BUFFER,P);let Ie=0;for(let[Ne,De]of ce){let Ee=u.getAttribLocation(q,Ne);Ee!==-1&&(u.enableVertexAttribArray(Ee),u.vertexAttribPointer(Ee,De,u.FLOAT,!1,ne*4,Ie*4)),Ie+=De}return ge&&u.bindBuffer(u.ELEMENT_ARRAY_BUFFER,ge),u.bindVertexArray(null),ye}function Sn(q,P,ne){let ce=u.createTexture();u.bindTexture(u.TEXTURE_2D,ce),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.texImage2D(u.TEXTURE_2D,0,ne?u.RGBA16F:u.RGBA8,q,P,0,u.RGBA,ne?u.HALF_FLOAT:u.UNSIGNED_BYTE,null);let ge=u.createFramebuffer();if(u.bindFramebuffer(u.FRAMEBUFFER,ge),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,ce,0),u.checkFramebufferStatus(u.FRAMEBUFFER)!==u.FRAMEBUFFER_COMPLETE)throw u.deleteFramebuffer(ge),u.deleteTexture(ce),new Error("GPU framebuffer not supported");return{tex:ce,fbo:ge,w:q,h:P}}function vn(q){q&&(u.deleteFramebuffer(q.fbo),u.deleteTexture(q.tex))}function si(q,P){vn(V),vn(T),vn(D);let ne=!!u.getExtension("EXT_color_buffer_float");try{V=Sn(q,P,ne)}catch{V=Sn(q,P,!1),ne=!1}F=!1,T=D=null;try{T=Sn(Math.max(1,q>>1),Math.max(1,P>>1),ne),D=Sn(Math.max(1,q>>1),Math.max(1,P>>1),ne),F=!0}catch(ce){vn(T),vn(D),T=D=null,console.warn("Bloom disabled:",ce.message)}}function Cn(q){u.bindFramebuffer(u.FRAMEBUFFER,q?q.fbo:null),u.viewport(0,0,q?q.w:j,q?q.h:ee)}function _n(q,P){u.activeTexture(u.TEXTURE0+P),u.bindTexture(u.TEXTURE_2D,q.tex)}function Pn(q){u.useProgram(q),u.bindVertexArray(M),u.drawArrays(u.TRIANGLE_STRIP,0,4)}function ut(q,P){let ne=new Float32Array(16);for(let ce=0;ce<4;ce++)for(let ge=0;ge<4;ge++)for(let ye=0;ye<4;ye++)ne[ce*4+ge]+=q[ce*4+ye]*P[ye*4+ge];return ne}function In(q){Q=Ae()/(t.sceneZoom/100),J=t.sceneTilt/100;let P=Math.cos(J),ne=Math.sin(J),ce=Math.cos(re),ge=Math.sin(re),ye=de()?5.55:4.2,Ie=[Q*P*ce,Q*P*ge,ye+Q*ne],Ne=[-P*ce,-P*ge,-ne],De=Math.hypot(Ne[1],Ne[0]),Ee=[Ne[1]/De,-Ne[0]/De,0],me=[Ee[1]*Ne[2]-Ee[2]*Ne[1],Ee[2]*Ne[0]-Ee[0]*Ne[2],Ee[0]*Ne[1]-Ee[1]*Ne[0]],ve=(Mt,kt)=>Mt[0]*kt[0]+Mt[1]*kt[1]+Mt[2]*kt[2],be=[...Ee,-ve(Ee,Ie),...me,-ve(me,Ie),...Ne.map(Mt=>-Mt),ve(Ne,Ie),0,0,0,1],Ue=1/Math.tan(47*Math.PI/360),Se=.1,ze=180,st=[Ue/q,0,0,0,0,Ue,0,0,0,0,(ze+Se)/(Se-ze),2*Se*ze/(Se-ze),0,0,-1,0],Qe=ut(st,be),Ke=new Float32Array(16);for(let Mt=0;Mt<4;Mt++)for(let kt=0;kt<4;kt++)Ke[kt*4+Mt]=Qe[Mt*4+kt];return Ke}function $t(){if(u=i.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),!u)throw new Error("\u6B64\u6D4F\u89C8\u5668\u6216\u8BBE\u5907\u4E0D\u652F\u6301 WebGL 2\u3002\u8BF7\u5C1D\u8BD5\u66F4\u65B0\u6D4F\u89C8\u5668\u6216\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002");x=W(f("PARTICLE_VS").textContent,f("PARTICLE_FS").textContent),v=W(f("RIBBON_VS").textContent,f("RIBBON_FS").textContent),_=W(f("QUAD_VS").textContent,f("EXTRACT_FS").textContent),m=W(f("QUAD_VS").textContent,f("BLUR_FS").textContent),g=W(f("QUAD_VS").textContent,f("COMPOSITE_FS").textContent),N=u.createBuffer(),u.bindBuffer(u.ARRAY_BUFFER,N),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),u.STATIC_DRAW),M=gn(g,N,2,[["in_position",2]]);for(let P of[_,m,g])if(u.getAttribLocation(P,"in_position")!==u.getAttribLocation(g,"in_position"))throw new Error("Fullscreen shader attribute layout mismatch");S=u.createBuffer(),A=u.createBuffer(),E=u.createBuffer();let q=Jt();u.bindBuffer(u.ARRAY_BUFFER,A),u.bufferData(u.ARRAY_BUFFER,q.v,u.STATIC_DRAW),u.bindBuffer(u.ELEMENT_ARRAY_BUFFER,E),u.bufferData(u.ELEMENT_ARRAY_BUFFER,q.i,u.STATIC_DRAW),k=q.i.length,b=gn(v,A,8,[["in_pos",3],["in_color",3],["in_edge",1],["in_progress",1]],E),y=gn(x,S,10,[["in_pos",3],["in_color",3],["in_size",1],["in_phase",1],["in_kind",1],["in_speed",1]]),u.disable(u.DEPTH_TEST),u.useProgram(_),_t(_,"u_scene",0),yt(_,"u_threshold",.57),u.useProgram(m),_t(m,"u_tex",0),u.useProgram(g),_t(g,"u_scene",0),_t(g,"u_bloom",1),ai(),Kn()}function ai(){let P=1*(X==="low"?ae?.34:.47:X==="high"?ae?.8:1.3:ae?.57:.9);r=P;let ne=performance.now();p.textContent="\u751F\u6210\u7C92\u5B50\u4E2D\u2026",n=It(P);let ce=ie(n);H=ce.length/10,u.bindBuffer(u.ARRAY_BUFFER,S),u.bufferData(u.ARRAY_BUFFER,n.byteLength,u.DYNAMIC_DRAW),u.bufferSubData(u.ARRAY_BUFFER,0,ce),u.useProgram(x),yt(x,"u_density_normalizer",1/P),p.textContent=`${H.toLocaleString()} \u7C92\u5B50 \xB7 ${Math.round(performance.now()-ne)} ms`}function Ln(q,P){q=Math.max(1,Math.round(q)),P=Math.max(1,Math.round(P)),!(q===j&&P===ee)&&(i.width=q,i.height=P,j=q,ee=P,si(q,P))}function Kn(){let q=i.getBoundingClientRect(),P=Math.min(Math.max(devicePixelRatio||1,2),2.5),ne=3840,ce=Math.min(1,ne/Math.max(q.width*P,q.height*P));Ln(q.width*P*ce,q.height*P*ce)}let Wt=0,Xt,rn="",oi=0,li=0,En=0,C=[];function $(q){return[1,3,5].map(P=>parseInt(q.slice(P,P+2),16)/255)}function te(q,P){let ne=ye=>[1,3,5].map(Ie=>parseInt(ye.slice(Ie,Ie+2),16)),ce=ne(q),ge=ne(P);return ce.map((ye,Ie)=>Math.pow(ye/Math.max(1,ge[Ie]),1.7))}function he(){return te(t.topperColor,"#ffe7a5")}function ie(q){let P=new Float32Array(q.length+(Xt?.length||0)),ne=te(t.bodyColor,"#f5e8f3"),ce=te(t.light,"#e8b6d3"),ge=te(t.ribbonColor,"#eeb9d5"),ye=$(t.galaxyColor),Ie=$(t.particleColor);Wt=0,li=0,En=0,C=[];let Ne=0;for(let De=0;De<q.length;De+=10){let Ee=Math.round(q[De+8]),me=[4,5,12,14].includes(Ee),ve=[0,6,7,13].includes(Ee)||Ee===10&&q[De+2]<.5,be=Math.sin(q[De+7]*172.31)*.5+.5;if([1,2,3,8,10,11].includes(Ee)&&q[De+2]>.5||Ee===9&&(t.treeModel==="ribbon"||t.topper!=="heart")||me&&be>t.snow/100||ve&&(!t.galaxyVisible||be>t.galaxyDensity/100))continue;let Se=Ne;P.set(q.subarray(De,De+10),Se),Ne+=10;let ze=Ee;if([1,2,3,8,10,11].includes(ze)&&P[Se+2]>.5){Wt++;let Qe=ze===2?ge:ze===10||ze===11?ce:ne;for(let Ke=0;Ke<3;Ke++)P[Se+3+Ke]*=Qe[Ke]*t.brightness/100;P[Se+6]*=t.pointSize/72}if(ze===2)for(let Qe=0;Qe<3;Qe++)P[Se+3+Qe]*=t.ribbon?t.ribbonGlow/75:0;if(ze===9&&(P[Se+6]*=t.topperSize/95),ve){if(t.groundMode==="motes"){let Qe=te(t.galaxyColor,"#dce8ef");for(let Ke=0;Ke<3;Ke++)P[Se+3+Ke]*=Qe[Ke]}else{P[Se+8]=18;let Qe=.48+be*.72;for(let Ke=0;Ke<3;Ke++)P[Se+3+Ke]=ye[Ke]*Qe}En++}if(me&&t.particleMode==="motes"){P[Se+6]*=t.particleSize/100;let Qe=te(t.particleColor,"#eef4f8");for(let Ke=0;Ke<3;Ke++)P[Se+3+Ke]*=Qe[Ke]*t.particleOpacity/85;li++}if(me&&t.particleMode!=="motes"){let Qe=ze===5?16:ze===12?17:15,Ke=(Qe===15?.55+be*.5:Qe===16?1.15+be*.85:.7+be*.45)*t.particleOpacity/100;P[Se+8]=Qe,P[Se+6]*=t.particleSize/100,P[Se+9]=Qe===15?.45+be*.55:Qe===16?1+P[Se+9]*.8:1.6+P[Se+9]*.7;for(let Mt=0;Mt<3;Mt++)P[Se+3+Mt]=Ie[Mt]*Ke;li++,C.length<8&&C.push({x:P[Se],y:P[Se+1],z:P[Se+2],phase:P[Se+7],speed:P[Se+9],size:P[Se+6],kind:Qe})}}if(t.treeModel==="ribbon"&&Xt)for(let De=0;De<Xt.length;De+=10){let Ee=Ne;P.set(Xt.subarray(De,De+10),Ee),Ne+=10;let me=Math.round(P[Ee+8]);if(me===9){P[Ee+6]*=t.topperSize/95;continue}Wt++;let ve=me===2?ge:me===10||me===11?ce:ne;for(let be=0;be<3;be++)P[Ee+3+be]*=ve[be]*t.brightness/100;if(P[Ee+6]*=t.pointSize/72,me===2)for(let be=0;be<3;be++)P[Ee+3+be]*=t.ribbon?t.ribbonGlow/75:0}return P.subarray(0,Ne)}let xe=rt;rt=q=>xe(q)*t.ribbonWidth/70*(t.shape==="spiral"?.68:1);let Re=We;We=(q,P=0)=>{let ne=Re(q,P);return t.shape==="fir"&&(ne[0]*=.91+.09*Math.cos(q*O*le)**2),ne};function we(q){t={...q},a?.update(t);let P=JSON.stringify([t.shape,t.ornaments,t.ribbonLoops,t.ribbonWidth]);if(t.treeModel==="ribbon"&&P!==rn){rn=P,le=t.ribbonLoops,lt();let ne=It(r*(.45+t.ornaments/80)),ce=[];for(let ye=0;ye<ne.length;ye+=10){let Ie=Math.round(ne[ye+8]);if(Ie===9||[1,2,3,8,10,11].includes(Ie)&&ne[ye+2]>.5)for(let Ne=0;Ne<10;Ne++)ce.push(ne[ye+Ne])}Xt=new Float32Array(ce);let ge=Jt();u.bindBuffer(u.ARRAY_BUFFER,A),u.bufferData(u.ARRAY_BUFFER,ge.v,u.STATIC_DRAW)}if(n){let ne=ie(n);H=ne.length/10,u.bindBuffer(u.ARRAY_BUFFER,S),ne.byteLength>oi&&(oi=Math.max(n.byteLength,ne.byteLength),u.bufferData(u.ARRAY_BUFFER,oi,u.DYNAMIC_DRAW)),u.bufferSubData(u.ARRAY_BUFFER,0,ne)}}function Ve(){return C.map(q=>{let P=((q.z-l*q.speed+47)%40+40)%40-7,ne=((q.x+Math.sin(l*.39+q.phase)*.4+h*(.65+q.phase%1*.55)+45)%90+90)%90-45,ce=5+(q.y-5)*t.particleDepth/100,ge=re+Math.PI/2,ye=Ge(ne*Math.cos(ge)-ce*Math.sin(ge),ne*Math.sin(ge)+ce*Math.cos(ge),P);return{...q,worldZ:P,screenX:ye.x,screenY:ye.y,screenScale:ye.scale}})}function Ge(q,P,ne){let ce=s||In(j/ee),ge=ce[3]*q+ce[7]*P+ce[11]*ne+ce[15];return{x:(1+(ce[0]*q+ce[4]*P+ce[8]*ne+ce[12])/ge)*j/2,y:(1-(ce[1]*q+ce[5]*P+ce[9]*ne+ce[13])/ge)*ee/2,scale:ee*.5/Math.tan(47*Math.PI/360)/ge}}function je(){a?.dispose(),vn(V),vn(T),vn(D);for(let q of[S,A,E,N])u.deleteBuffer(q);for(let q of[x,v,_,m,g])u.deleteProgram(q);for(let q of[y,b,M])u.deleteVertexArray(q)}function Xe(q,P={}){se=q,l=P.particleTime??q,c=P.galaxyTime??q,h=P.windOffset??0,o=P.stage??12,re=-Math.PI/2+(P.angle||0)+(t.rotate?q*.065:0),P.width?Ln(P.width,P.height):Kn();let ne=ee/Math.max(1,i.clientHeight||ee);G=.44*t.glow/65,U=.9;let ce=In(j/ee);for(let ye=0;ye<16;ye+=4)ce[ye]+=.03*ce[ye+3];s=ce;let ge=ee*.5/Math.tan(47*Math.PI/360);u.enable(u.BLEND),u.blendFunc(u.ONE,u.ONE),Cn(V),u.clearColor(0,0,0,1),u.clear(u.COLOR_BUFFER_BIT),u.useProgram(x),u.uniformMatrix4fv(Bt(x,"u_mvp"),!1,ce),yt(x,"u_time",se),yt(x,"u_pixel_scale",ge),yt(x,"u_particle_time",l),yt(x,"u_galaxy_time",c),yt(x,"u_wind_offset",h),yt(x,"u_snow_view_angle",re+Math.PI/2),yt(x,"u_particle_depth",t.particleDepth/100),yt(x,"u_stage",o),yt(x,"u_tree_scale",t.treeScale/100),yt(x,"u_sample_scale",ne),yt(x,"u_topper",t.topper==="none"?0:t.topper==="heart"?2:1),yt(x,"u_topglow",t.topperGlow/65),u.uniform3fv(Bt(x,"u_top_tint"),he()),u.bindVertexArray(y),u.drawArrays(u.POINTS,0,H),t.treeModel==="ribbon"?(u.useProgram(v),u.uniformMatrix4fv(Bt(v,"u_mvp"),!1,ce),yt(v,"u_time",se),yt(v,"u_stage",o),yt(v,"u_tree_scale",t.treeScale/100),yt(v,"u_ribbon_gain",t.ribbon?t.ribbonGlow/75:0),u.uniform3fv(Bt(v,"u_ribbon_tint"),te(t.ribbonColor,"#eeb9d5")),u.bindVertexArray(b),u.drawElements(u.TRIANGLES,k,u.UNSIGNED_SHORT,0)):a.draw({mvp:ce,pixelScale:ge,pixelDensity:ne,time:se,stage:o,style:t,yaw:re}),u.disable(u.BLEND),F&&(Cn(T),u.clearColor(0,0,0,1),u.clear(u.COLOR_BUFFER_BIT),_n(V,0),Pn(_),Cn(D),_n(T,0),u.useProgram(m),ji(m,"u_step",2*ne/T.w,0),Pn(m),Cn(T),_n(D,0),u.useProgram(m),ji(m,"u_step",0,2*ne/T.h),Pn(m)),Cn(null),u.clearColor(0,0,0,1),u.clear(u.COLOR_BUFFER_BIT),_n(V,0),_n(F?T:V,1),u.useProgram(g),yt(g,"u_bloom_strength",F?G:0),yt(g,"u_exposure",U),yt(g,"u_aspect",j/ee),u.uniform3fv(Bt(g,"u_background"),$(t.sceneBackground)),u.uniform3fv(Bt(g,"u_haze_tint"),te(t.sceneHazeColor,"#6c3a21")),yt(g,"u_haze_strength",t.sceneHaze/100),Pn(g)}return le=4.85,lt(),$t(),oi=n.byteLength,a=hu(u),we(t),{render:Xe,resize:Kn,update:we,project:Ge,dimensions:()=>({width:j,height:ee}),view:()=>({yaw:re,pitch:J,distance:Q,targetZ:de()?5.55:4.2,mvp:s?Array.from(s):null}),stats:()=>({renderer:"WebGL2",implementation:"Pink-Gold-Christmas-Tree",treeSource:t.treeModel==="spruce"?"\u5723\u8BDE\u6811\u4EE3\u7801.html":"Pink-Gold-Christmas-Tree",treeModel:t.treeModel,treeScale:t.treeScale,bodyPalette:a.stats().bodyPalette,treeBounds:[Ge(0,0,.88),Ge(0,0,.88+8.62*t.treeScale/100)],pointCount:H+(t.treeModel==="spruce"?a.stats().bodyPoints:0),bodyPoints:t.treeModel==="spruce"?a.stats().bodyPoints:Wt,snowCount:li,groundSnowCount:En,snowSamples:Ve(),particleTime:l,galaxyTime:c,windOffset:h,quality:X,clock:se,hdr:V&&F,bloom:F,renderSize:{width:j,height:ee},bloomSize:T?{width:T.w,height:T.h}:null,distance:Q,pitch:J,camera:{yaw:re,pitch:J,distance:Q,targetZ:de()?5.55:4.2,mvp:s?Array.from(s):null}}),dispose:je}}var Ut=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),du=i=>1-Math.pow(1-Ut(i),3),Hl=i=>(i=Ut(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2),dm=i=>{i=Ut(i);let e=1.85;return 1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2)},pm=i=>{i=Ut(i);let e=7.5625,t=2.75;return i<1/t?e*i*i:i<2/t?e*(i-=1.5/t)*i+.75:i<2.5/t?e*(i-=2.25/t)*i+.9375:e*(i-=2.625/t)*i+.984375};function fm(i){let e=i|0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function pu(i){return i<=2.8?0:i<=6?4+(i-2.8)/3.2*3.15:i<=7?7.15+(i-6)*1.35:i<=8.2?8.5+(i-7)/1.2*3.5:12}var Ms=class{constructor(e,t,n,r){Object.assign(this,{canvas:e,readState:t,onProgress:n,onPhoto:r,elapsed:0,clock:0,particleClock:0,galaxyClock:0,windOffset:0,pointerWind:0,angle:0,started:!1,active:!0,dirty:!0,last:0,frames:0,images:[],hits:[],mouseX:.5,mouseY:.5,mouseVX:0,mouseVY:0,mouseActive:!1,firedStar:!1,firedOrns:new Set,bursts:[],embers:[],shockwaves:[]}),this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.engine=zl(e,t()),this.overlay=document.createElement("canvas"),this.overlay.setAttribute("aria-hidden","true"),Object.assign(this.overlay.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"}),e.parentElement.append(this.overlay),this.ctx=this.overlay.getContext("2d"),this.treeDecor=uu((a,o,l)=>this.engine.project(a,o,l),()=>this.engine.dimensions(),()=>this.engine.view(),t),this._initStageData(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e.parentElement);let s=(a,o)=>{let l=e.getBoundingClientRect();if(!l.width||!l.height)return;let c=Ut((a.clientX-l.left)/l.width,0,1),h=Ut((a.clientY-l.top)/l.height,0,1),p=(c-this.mouseX)/Math.max(.016,o),d=(h-this.mouseY)/Math.max(.016,o);this.mouseVX=Ut(this.mouseVX*.45+p*.55,-6,6),this.mouseVY=Ut(this.mouseVY*.45+d*.55,-6,6),this.mouseX=c,this.mouseY=h,this.mouseActive=!0};e.addEventListener("pointerdown",a=>{this.started&&(this.drag={x:a.clientX,y:a.clientY,angle:this.angle,moved:!1},s(a,.03),e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{let o=performance.now(),l=this.pointer?(o-this.pointer.t)/1e3:.03;if(s(a,l),!this.drag&&this.pointer){let p=(a.clientX-this.pointer.x)/Math.max(.016,l);this.pointerWind=WinterCore.clamp(this.pointerWind+p*.0022,-4.5,4.5,0)}if(this.pointer={x:a.clientX,t:o},!this.drag)return;let c=a.clientX-this.drag.x,h=a.clientY-this.drag.y;Math.hypot(c,h)>5&&(this.drag.moved=!0),this.angle=this.drag.angle-c*.006,this.dirty=!0}),e.addEventListener("pointerleave",()=>{this.pointer=null,this.mouseActive=!1}),e.addEventListener("pointerup",a=>{let o=this.drag;if(this.drag=null,!o||o.moved)return;let l=e.getBoundingClientRect(),c=this.overlay.width/l.width,h=this.overlay.height/l.height,p=(a.clientX-l.left)*c,d=(a.clientY-l.top)*h,f=this.hits.find(u=>Math.abs(u.x-p)<u.w*.6&&Math.abs(u.y-d)<u.h*.6);f&&this.onPhoto(f.index)}),e.addEventListener("pointercancel",()=>{this.drag=null,this.mouseActive=!1}),e.addEventListener("keydown",a=>{["ArrowLeft","ArrowRight"].includes(a.key)&&(a.preventDefault(),this.angle+=a.key==="ArrowLeft"?-.15:.15,this.dirty=!0),a.key==="Enter"&&this.images.length&&this.onPhoto(0)}),e.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.contextLost=!0}),e.addEventListener("webglcontextrestored",()=>{this.engine=zl(e,this.readState()),this.contextLost=!1,this.dirty=!0}),this.update(),this.resize(),requestAnimationFrame(a=>this.frame(a))}_initStageData(){let e=fm(20261208);this.buildParticles=[];for(let r=0;r<1900;r++){let s=Math.pow(e(),.8),o=3.68*Math.pow(1-s*.96,.88)*(.76+.24*Math.abs(Math.sin(s*Math.PI*8.5)))*(.32+.68*Math.sqrt(e())),l=e()*Math.PI*2,c=l+(2.2+e()*3)*(e()>.2?1:-1),h=6.2+e()*8.4,p=2.9+s*1.75+e()*.48;this.buildParticles.push({tx:Math.cos(l)*o,ty:Math.sin(l)*o,tz:.88+8.62*s,sx:Math.cos(c)*h,sy:Math.sin(c)*h,sz:.5+s*7.2+(e()-.35)*4.2,startT:p,dur:.8+e()*.42,size:1+e()*2.1,phase:e()*Math.PI*2,bright:e()>.82})}this.stageOrns=[];let t=["bauble","star","bauble","bell","bauble","diamond"],n=["#ffd97d","#ff7b89","#a8dcff","#f6b8de","#ffe8a8"];for(let r=0;r<14;r++){let s=.11+r/13*.74,a=3.55*Math.pow(1-s*.94,.89),o=r*2.39996+.4;this.stageOrns.push({idx:r,u:s,rad:a,a:o,popT:5.05+r*.135,kind:t[r%t.length],color:n[r%n.length],sway:e()*Math.PI*2})}this.interactiveSnow=Array.from({length:105},()=>({x:e(),y:e(),r:1.1+e()*2.9,vy:.024+e()*.048,vx:(e()-.5)*.012,phase:e()*Math.PI*2,alpha:.28+e()*.56,depth:.45+e()*.85}))}_spawnBurst(e,t,n,r){for(let s=0;s<n;s++){let a=Math.random()*Math.PI*2,o=70+Math.random()*240;this.bursts.push({x:e,y:t,vx:Math.cos(a)*o,vy:Math.sin(a)*o-70,life:.55+Math.random()*.55,maxLife:1.1,size:2+Math.random()*3.6,color:r[s%r.length]})}}ease(e){return e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)}update(){let e=this.readState(),t=JSON.stringify(WinterCore.treeStyle(e));t!==this.styleKey&&(this.styleKey=t,this.engine.update(e)),this.points={length:this.engine.stats().bodyPoints},this.dirty=!0}resize(){!this.canvas.clientWidth||!this.canvas.clientHeight||(this.engine.resize(),this.resizeOverlay(),this.dirty=!0)}resizeOverlay(){let{width:e,height:t}=this.engine.dimensions();(this.overlay.width!==e||this.overlay.height!==t)&&(this.overlay.width=e,this.overlay.height=t)}setImages(e){this.images=e,this.dirty=!0}start(e=!1){this.started=!0,this.elapsed=e?12:0,this.clock=this.particleClock=this.galaxyClock=this.windOffset=this.pointerWind=0,this.angle=0,this.firedStar=e,this.firedOrns=new Set(e?this.stageOrns.map(t=>t.idx):[]),this.bursts=[],this.embers=[],this.shockwaves=[],this.dirty=!0,this.onProgress(this.elapsed)}prepareIntro(){this.start(!1),this.started=!1,this.active=!0,this.resize(),this.render()}introPoint(e){let t=this.readState().treeScale/100,n=3.72*(1-e)**.9,r=e*Math.PI*2*2.9+.35;return this.engine.project(Math.cos(r)*n*t,Math.sin(r)*n*t,.88+8.62*e*t)}getIntroGuide(e=0){let t=this.introPoint(e),n=this.introPoint(Math.min(1,e+1e-4)),r=this.canvas.getBoundingClientRect(),s=this.engine.dimensions(),a=r.width/s.width,o=r.height/s.height,l=(n.x-t.x)*a,c=(n.y-t.y)*o,h=Math.hypot(l,c)||1;return{point:{x:r.left+t.x*a,y:r.top+t.y*o},tangent:{x:l/h,y:c/h}}}getIntroTip(){return this.getIntroGuide(this.ease((this.elapsed-1.1)/2.3)).point}seek(e,t){if(this.started=!0,this.elapsed=Math.max(0,Math.min(12,e)),this.elapsed>=7.1&&(this.firedStar=!0),Number.isFinite(t)){let n=this.readState();this.clock=t,this.particleClock=t*n.particleSpeed/100,this.galaxyClock=t*n.galaxySpeed/100,this.windOffset=t*n.particleWind/100,this.pointerWind=0}this.dirty=!0,this.onProgress(this.elapsed)}_drawStarShape(e,t,n,r,s){e.beginPath();for(let a=0;a<10;a++){let o=a*Math.PI/5-Math.PI/2,l=a%2?s:r;a?e.lineTo(t+Math.cos(o)*l,n+Math.sin(o)*l):e.moveTo(t+Math.cos(o)*l,n+Math.sin(o)*l)}e.closePath()}_drawGiftBox(e,t,n,r,s,a,o){if(o<=0)return;let l=pm(o),c=(1-l)*(-r*3.2),h=Math.min(1,o*2.4);e.save(),e.translate(t,n+c),e.scale(h,h),e.fillStyle=s,e.strokeStyle="rgba(20,14,26,.45)",e.lineWidth=Math.max(1,r*.045),e.beginPath(),e.roundRect(-r*.5,-r*.44,r,r*.88,Math.max(2,r*.11)),e.fill(),e.stroke(),e.fillStyle=a,e.fillRect(-r*.11,-r*.44,r*.22,r*.88),e.fillRect(-r*.5,-r*.1,r,r*.2),e.strokeStyle=a,e.lineWidth=Math.max(1.5,r*.085),e.beginPath(),e.ellipse(-r*.16,-r*.53,r*.16,r*.09,.38,0,Math.PI*2),e.ellipse(r*.16,-r*.53,r*.16,r*.09,-.38,0,Math.PI*2),e.stroke(),e.restore()}drawOverlay(e=0){this.resizeOverlay();let t=this.ctx,n=this.overlay.width,r=this.overlay.height,s=this.readState(),a=this.started?this.elapsed:0,o=s.treeScale/100,l=this.clock*.065,c=Math.cos(l),h=Math.sin(l),p=(m,g,y)=>this.engine.project((m*c-g*h)*o,(m*h+g*c)*o,.88+(y-.88)*o),d=this.engine.project(0,0,.35),f=this.engine.project(0,0,.88+8.98*o),u=Math.max(1,r/900);if(t.clearRect(0,0,n,r),this.hits=[],this.started&&a<1.05){let g=-24+Hl(a/.92)*(d.y+24),y=t.createRadialGradient(d.x,g,1,d.x,g,24*u);y.addColorStop(0,"#ffffff"),y.addColorStop(.42,"#ffe480"),y.addColorStop(1,"rgba(255,215,90,0)"),t.fillStyle=y,t.beginPath(),t.arc(d.x,g,24*u,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,235,160,.72)",t.lineWidth=2.6*u,t.beginPath(),t.moveTo(d.x,g),t.lineTo(d.x,g-54*u),t.stroke()}if(this.started&&a>=.72&&a<2.85)for(let m=0;m<2;m++){let g=Ut((a-(.74+m*.26))/1.25);if(g>0&&g<1){let y=42+g*Math.min(n,r)*.28,b=y*.2;t.save(),t.strokeStyle=m?"#fff4cc":s.light||"#ffe28a",t.shadowColor=s.light||"#ffd966",t.shadowBlur=12*u,t.globalAlpha=(1-g)*(m?.58:.82),t.lineWidth=(3-g*2)*u,t.beginPath(),t.ellipse(d.x,d.y,y,b,0,0,Math.PI*2),t.stroke(),t.restore()}}if(this.started&&a>=1.1&&a<4.15){let m=Hl((a-1.1)/2.3),g=1-Ut((a-3.35)/.8);if(m>0&&g>0){t.save(),t.strokeStyle="#ffe79e",t.shadowColor=s.ribbonColor||"#ffd86b",t.shadowBlur=14*u,t.lineWidth=Math.max(1.8,2.6*u),t.globalAlpha=g*.92,t.beginPath();let y=Math.floor(m*260);for(let M=0;M<=y;M++){let S=this.introPoint(M/260);M?t.lineTo(S.x,S.y):t.moveTo(S.x,S.y)}let b=this.introPoint(m);if(t.lineTo(b.x,b.y),t.stroke(),a<3.45){let M=t.createRadialGradient(b.x,b.y,1,b.x,b.y,20*u);M.addColorStop(0,"#ffffff"),M.addColorStop(.45,"#ffe68a"),M.addColorStop(1,"rgba(255,215,90,0)"),t.fillStyle=M,t.beginPath(),t.arc(b.x,b.y,20*u,0,Math.PI*2),t.fill(),e>0&&Math.random()<.85&&this.embers.push({x:b.x,y:b.y,vx:(Math.random()-.5)*60*u,vy:(16+Math.random()*38)*u,life:.48+Math.random()*.4,size:(1.5+Math.random()*2.3)*u})}t.restore()}}if(this.started&&a>=2.35&&a<6.75){let m=a>5.85?1-Ut((a-5.85)/.9):1;if(m>0){let g=s.bodyColor||"#e8f2ff",y=s.light||"#ffe48a",b=s.ribbonColor||"#d4ebff";t.save();for(let M=0;M<this.buildParticles.length;M++){let S=this.buildParticles[M],A=Ut((a-(S.startT-.45))/.45);if(A<=0)continue;let E=du((a-S.startT)/S.dur),N=p(S.sx+(S.tx-S.sx)*E,S.sy+(S.ty-S.sy)*E,S.sz+(S.tz-S.sz)*E),k=.62+.38*Math.sin(this.clock*3.2+S.phase),H=S.size*u*(E<1?1.35-.35*E:.85);t.fillStyle=S.bright?y:M%3===0?b:g,t.globalAlpha=A*m*k*(E<1?.88:.42),S.bright?(t.beginPath(),t.arc(N.x,N.y,H*.72,0,Math.PI*2),t.fill()):t.fillRect(N.x-H*.5,N.y-H*.5,H,H)}t.restore()}}if(this.treeDecor(t,this.clock,pu(a)),this.started&&a>=5&&a<7.05){let m=Hl((a-5)/2),g=this.introPoint(m),y=t.createRadialGradient(g.x,g.y,1,g.x,g.y,16*u);y.addColorStop(0,"#ffffff"),y.addColorStop(.5,s.ribbonColor||"#ffe49a"),y.addColorStop(1,"rgba(255,220,120,0)"),t.fillStyle=y,t.beginPath(),t.arc(g.x,g.y,16*u,0,Math.PI*2),t.fill()}if(this.started&&a>=5)for(let m of this.stageOrns){let g=Ut((a-m.popT)/.38);if(g<=0)continue;let y=p(Math.cos(m.a)*m.rad,Math.sin(m.a)*m.rad,.88+8.62*m.u);this.firedOrns.has(m.idx)||(this.firedOrns.add(m.idx),this._spawnBurst(y.x,y.y,8,["#fff6cc","#ffe07a",m.color]));let b=Math.max(0,dm(g)),M=Math.max(3.2,y.scale*.115*o)*b;t.save(),t.translate(y.x,y.y),t.rotate(Math.sin(this.clock*2.2+m.sway)*.12),t.globalAlpha=Math.min(.92,g*1.8),t.shadowColor=m.color,t.shadowBlur=8*u,t.fillStyle=m.color,m.kind==="star"?(this._drawStarShape(t,0,0,M*1.35,M*.58),t.fill()):m.kind==="bell"?(t.beginPath(),t.moveTo(-M*.75,M*.65),t.quadraticCurveTo(-M*.65,-M*.75,0,-M*.9),t.quadraticCurveTo(M*.65,-M*.75,M*.75,M*.65),t.closePath(),t.fill(),t.fillStyle="#fff6d6",t.beginPath(),t.arc(0,M*.75,M*.28,0,Math.PI*2),t.fill()):m.kind==="diamond"?(t.beginPath(),t.moveTo(0,-M*1.3),t.lineTo(M*.85,0),t.lineTo(0,M*1.3),t.lineTo(-M*.85,0),t.closePath(),t.fill()):(t.beginPath(),t.arc(0,0,M,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,.72)",t.beginPath(),t.arc(-M*.3,-M*.3,M*.28,0,Math.PI*2),t.fill()),t.restore()}if(this.started&&a>=7){this.firedStar||(this.firedStar=!0,this._spawnBurst(f.x,f.y,46,["#ffffff","#fff7c2","#ffe066",s.topperColor||"#ffd466"]),this.shockwaves.push({x:f.x,y:f.y,maxR:Math.min(n,r)*.24,life:.92,maxLife:.92,color:s.topperColor||"#ffe680"}));let m=Ut((a-7)/.65);if(m<1){let S=(1-m)*1.1,A=t.createRadialGradient(f.x,f.y,2,f.x,f.y,56*u*(.6+m*.8));A.addColorStop(0,`rgba(255,252,220,${S*.9})`),A.addColorStop(.45,`rgba(255,222,110,${S*.4})`),A.addColorStop(1,"rgba(255,222,110,0)"),t.fillStyle=A,t.beginPath(),t.arc(f.x,f.y,56*u*(.6+m*.8),0,Math.PI*2),t.fill()}let g=Math.max(16,Math.min(38,Math.min(n,r)*.042))*o,y=this.engine.project(-1.55*o,.4*o,.52),b=this.engine.project(-.75*o,1.15*o,.44),M=this.engine.project(1.38*o,.65*o,.48);this._drawGiftBox(t,y.x,y.y,g*1.08,"#d64545","#ffe48f",Ut((a-7.08)/.85)),this._drawGiftBox(t,b.x,b.y,g*.82,"#508fd4","#fff6e0",Ut((a-7.24)/.85)),this._drawGiftBox(t,M.x,M.y,g*.92,"#c9a050","#fff2cc",Ut((a-7.38)/.85))}let x=this.started?Ut((a-2.4)/1.6):.25;if(x>0&&s.snow!==0){t.save(),t.fillStyle="#ffffff";let m=this.mouseX*n,g=this.mouseY*r,y=Math.min(n,r)*.19;for(let b of this.interactiveSnow){if(e>0&&!this.paused){let M=(s.particleWind||0)*45e-5;if(b.y+=b.vy*e*b.depth*(s.particleSpeed?s.particleSpeed/100:1),b.x+=(b.vx+M+this.mouseVX*.026*b.depth+Math.sin(this.clock*.85+b.phase)*.008)*e,this.mouseActive){let S=b.x*n,A=b.y*r,E=S-m,N=A-g,k=Math.hypot(E,N);if(k>1&&k<y){let H=(1-k/y)*e*.22*b.depth;b.x+=E/k*H+this.mouseVX*.018*e,b.y+=N/k*H+this.mouseVY*.014*e}}b.y>1.03&&(b.y=-.03,b.x=Math.random()),b.y<-.04&&(b.y=1.02),b.x>1.03&&(b.x=-.03),b.x<-.03&&(b.x=1.03)}t.globalAlpha=b.alpha*x,t.beginPath(),t.arc(b.x*n,b.y*r,b.r*u*.75,0,Math.PI*2),t.fill()}t.restore()}for(let m=this.shockwaves.length-1;m>=0;m--){let g=this.shockwaves[m];if(e>0&&(g.life-=e),g.life<=0){this.shockwaves.splice(m,1);continue}let y=1-g.life/g.maxLife;t.save(),t.strokeStyle=g.color,t.globalAlpha=(1-y)*.78,t.lineWidth=(3.2*(1-y)+.6)*u,t.beginPath(),t.arc(g.x,g.y,g.maxR*du(y),0,Math.PI*2),t.stroke(),t.restore()}for(let m=this.embers.length-1;m>=0;m--){let g=this.embers[m];if(e>0&&(g.life-=e,g.x+=g.vx*e,g.y+=g.vy*e),g.life<=0){this.embers.splice(m,1);continue}t.globalAlpha=Ut(g.life*1.8),t.fillStyle="#ffeaa0",t.beginPath(),t.arc(g.x,g.y,g.size,0,Math.PI*2),t.fill()}for(let m=this.bursts.length-1;m>=0;m--){let g=this.bursts[m];if(e>0&&(g.life-=e,g.x+=g.vx*e,g.y+=g.vy*e,g.vy+=260*e*u),g.life<=0){this.bursts.splice(m,1);continue}t.globalAlpha=Ut(g.life/.42),t.fillStyle=g.color,t.beginPath(),t.arc(g.x,g.y,g.size*(g.life/g.maxLife+.32),0,Math.PI*2),t.fill()}if(t.globalAlpha=1,a<7.4)return;let v=this.ease((a-7.4)/.95),_=WinterCore.photoPositions(this.images.length);this.images.forEach((m,g)=>{if(!m)return;let y=_[g],b=y.x*2.7*o,M=y.z*2.7*o,S=.88+(y.y*2.4-.88)*o,A=this.engine.project(b*c+M*h,-b*h+M*c,S),E=A.scale*.85*o,N=E*1.2;t.save(),t.globalAlpha=v,t.translate(A.x,A.y),t.rotate(Math.sin(g+1)*.07),t.fillStyle="#eeebe5",t.fillRect(-E/2,-N/2,E,N);let k=Math.min(m.naturalWidth,m.naturalHeight);t.drawImage(m,(m.naturalWidth-k)/2,(m.naturalHeight-k)/2,k,k,-E*.44,-N*.44,E*.88,E*.88),t.restore(),this.hits.push({x:A.x,y:A.y,w:E,h:N,index:g})})}render(e={},t=0){let n=this.started?this.elapsed:0;this.engine.render(this.clock,{stage:pu(n),angle:this.angle,particleTime:this.particleClock,galaxyTime:this.galaxyClock,windOffset:this.windOffset,...e}),this.drawOverlay(t),this.frames++}draw(e,t,n,{elapsed:r=this.elapsed,clock:s=this.clock}={}){let a={elapsed:this.elapsed,clock:this.clock};try{this.elapsed=r,this.clock=s,this.render({width:t,height:n},0),e.drawImage(this.canvas,0,0,t,n),e.drawImage(this.overlay,0,0,t,n)}finally{Object.assign(this,a),this.resize(),this.render({},0)}}getStats(){return{...this.engine.stats(),frames:this.frames,contextLost:!!this.contextLost}}frame(e){let t=Math.min((e-(this.last||e))/1e3,.06);if(this.last=e,!document.hidden&&this.active&&!this.contextLost){if(this.mouseVX*=Math.exp(-t*4.5),this.mouseVY*=Math.exp(-t*4.5),this.started&&!this.paused){let n=this.readState();this.clock+=t,this.particleClock+=t*n.particleSpeed/100,this.galaxyClock+=t*n.galaxySpeed/100,this.windOffset+=t*(n.particleWind/100+this.pointerWind*.75),this.pointerWind*=Math.exp(-t*2.4),this.elapsed<12&&(this.elapsed=Math.min(12,this.elapsed+t*n.speed/100),this.onProgress(this.elapsed)),this.dirty=!0}this.dirty&&(!this.drawTime||e-this.drawTime>15)&&(this.render({},t),this.drawTime=e,this.dirty=!1)}requestAnimationFrame(n=>this.frame(n))}};var qu=0,Ac=1,Yu=2;var Rc=1,$r=2,ti=3,Bi=0,nn=1,ni=2,ki=0,ur=1,zi=2,Cc=3,Pc=4,Zu=5,Qr=100,Ku=101,Ju=102,$u=103,Qu=104,ed=200,td=201,nd=202,id=203,rd=204,sd=205,ad=206,od=207,ld=208,cd=209,hd=210,ud=211,dd=212,pd=213,fd=214,zo=0,Ho=1,Go=2,ra=3,Vo=4,Wo=5,Xo=6,jo=7,md=0,gd=1,vd=2,xi=0,_d=1,xd=2,yd=3,Md=4,bd=5,Sd=6,es=7;var Ic=300,dr=301,pr=302,qo=303,Yo=304,sa=306,Nn=1e3,Gr=1001,Ja=1002,Fn=1003,Ed=1004;var aa=1005;var Qn=1006,Zo=1007;var fr=1008;var yi=1009,Lc=1010,Dc=1011,ts=1012,Ko=1013,Hi=1014,ii=1015,ns=1016,Jo=1017,$o=1018,is=1020,Uc=35902,Td=1021,wd=1022,Zn=1023,Ad=1024,Rd=1025,Vr=1026,Qi=1027,Nc=1028,Qo=1029,Cd=1030,Fc=1031;var Oc=1033,el=33776,tl=33777,nl=33778,il=33779,Bc=35840,kc=35841,zc=35842,Hc=35843,Gc=36196,Vc=37492,Wc=37496,Xc=37808,jc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,Jc=37814,$c=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,rl=36492,sh=36494,ah=36495,Pd=36283,oh=36284,lh=36285,ch=36286;var Ds=2300,$a=2301,Ka=2302,gc=2400,vc=2401,_c=2402;var sl=3201;var Id=0,Ld=1,Mi="",xt="srgb",er="srgb-linear",Us="linear",gt="srgb";var $i=7680;var Dd=512,Ud=513,Nd=514,hh=515,Fd=516,Od=517,Bd=518,kd=519,Qa=35044,oa=35048;var uh="300 es",tr=2e3,Ns=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,zr=Math.PI/180,Wr=180/Math.PI;function $n(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(an[255&i]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[255&e]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[63&t|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[255&n]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function xc(i,e){return(i%e+e)%e}function Ps(i,e,t){return(1-t)*i+t*e}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:zr,RAD2DEG:Wr,generateUUID:$n,clamp:ct,euclideanModulo:xc,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Ps,damp:function(i,e,t,n){return Ps(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(xc(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(fu=i);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*zr},radToDeg:function(i){return i*Wr},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),p=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),u=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*u,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*u,o*c);break;case"ZYZ":i.set(l*u,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:mt,denormalize:Vn},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],f=n[5],u=n[8],x=r[0],v=r[3],_=r[6],m=r[1],g=r[4],y=r[7],b=r[2],M=r[5],S=r[8];return s[0]=a*x+o*m+l*b,s[3]=a*v+o*g+l*M,s[6]=a*_+o*y+l*S,s[1]=c*x+h*m+p*b,s[4]=c*v+h*g+p*M,s[7]=c*_+h*y+p*S,s[2]=d*x+f*m+u*b,s[5]=d*v+f*g+u*M,s[8]=d*_+f*y+u*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*s,f=c*s-a*l,u=t*p+n*d+r*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return e[0]=p*x,e[1]=(r*c-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new nt;function dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){let i=Fs("canvas");return i.style.display="block",i}var mu={};function mr(i){i in mu||(mu[i]=!0,console.warn(i))}function Hd(i,e,t){return new Promise((function(n,r){setTimeout((function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}),t)}))}function Gd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=1-e[14])}var gu=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===gt&&(r.r=mi(r.r),r.g=mi(r.g),r.b=mi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Us:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:gu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var ft=mm();function mi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Hr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Er,eo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Er===void 0&&(Er=Fs("canvas")),Er.width=e.width,Er.height=e.height;let n=Er.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Er}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*mi(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*mi(t[n]/255)):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,Os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Vl(r[a].image)):s.push(Vl(r[a]))}else s=Vl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vm=0,Yt=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=$n(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=Ic,Yt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],u=l[9],x=l[2],v=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-x)<.01&&Math.abs(u-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+x)<.1&&Math.abs(u+v)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,y=(f+1)/2,b=(_+1)/2,M=(h+d)/4,S=(p+x)/4,A=(u+v)/4;return g>y&&g>b?g<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(g),r=M/n,s=S/n):y>b?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=M/r,s=A/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=S/s,r=A/s),this.set(n,r,s,t),this}let m=Math.sqrt((v-u)*(v-u)+(p-x)*(p-x)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(v-u)/m,this.y=(p-x)/m,this.z=(d-h)/m,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Yt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Os(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends to{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bs=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],p=n[r+3],d=s[a+0],f=s[a+1],u=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=u,void(e[t+3]=x);if(p!==x||l!==d||c!==f||h!==u){let v=1-o,_=l*d+c*f+h*u+p*x,m=_>=0?1:-1,g=1-_*_;if(g>Number.EPSILON){let b=Math.sqrt(g),M=Math.atan2(b,_*m);v=Math.sin(v*M)/b,o=Math.sin(o*M)/b}let y=o*m;if(l=l*v+d*y,c=c*v+f*y,h=h*v+u*y,p=p*v+x*y,v===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=b,c*=b,h*=b,p*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],p=s[a],d=s[a+1],f=s[a+2],u=s[a+3];return e[t]=o*u+h*p+l*f-c*d,e[t+1]=l*u+h*d+c*p-o*f,e[t+2]=c*u+h*f+o*d-l*p,e[t+3]=h*u-o*p-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),p=o(s/2),d=l(n/2),f=l(r/2),u=l(s/2);switch(a){case"XYZ":this._x=d*h*p+c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p-d*f*u;break;case"YXZ":this._x=d*h*p+c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p+d*f*u;break;case"ZXY":this._x=d*h*p-c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p-d*f*u;break;case"ZYX":this._x=d*h*p-c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p+d*f*u;break;case"YZX":this._x=d*h*p+c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p-d*f*u;break;case"XZY":this._x=d*h*p-c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p+d*f*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=r*p+this._y*d,this._z=s*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),p=2*(s*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-s*p,this.z=r+l*p+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new L,_u=new Wn,Xn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(s,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ba.subVectors(this.max,bs),Tr.subVectors(e.a,bs),wr.subVectors(e.b,bs),Ar.subVectors(e.c,bs),wi.subVectors(wr,Tr),Ai.subVectors(Ar,wr),Yi.subVectors(Tr,Ar);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Yi.z,Yi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Yi.z,0,-Yi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Yi.y,Yi.x,0];return!!Xl(t,Tr,wr,Ar,ba)&&(t=[1,0,0,0,1,0,0,0,1],!!Xl(t,Tr,wr,Ar,ba)&&(Sa.crossVectors(wi,Ai),t=[Sa.x,Sa.y,Sa.z],Xl(t,Tr,wr,Ar,ba)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(zn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new L,new L,new L,new L,new L,new L,new L,new L],zn=new L,Ma=new Xn,Tr=new L,wr=new L,Ar=new L,wi=new L,Ai=new L,Yi=new L,bs=new L,ba=new L,Sa=new L,Zi=new L;function Xl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zi.fromArray(i,s);let o=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _m=new Xn,Ss=new L,jl=new L,jn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_m.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(jl)),this.expandByPoint(Ss.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new L,ql=new L,Ea=new L,Ri=new L,Yl=new L,Ta=new L,Zl=new L,Ui=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ql.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(ql);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ea),o=Ri.dot(this.direction),l=-Ri.dot(Ea),c=Ri.lengthSq(),h=Math.abs(1-a*a),p,d,f,u;if(h>0)if(p=a*l-o,d=a*o-l,u=s*h,p>=0)if(d>=-u)if(d<=u){let x=1/h;p*=x,d*=x,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=s,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d=-s,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d<=-u?(p=Math.max(0,-(-a*s+o)),d=p>0?-s:Math.min(Math.max(-s,-l),s),f=-p*p+d*(d+2*l)+c):d<=u?(p=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(p=Math.max(0,-(a*s+o)),d=p>0?s:Math.min(Math.max(-s,-l),s),f=-p*p+d*(d+2*l)+c);else d=a>0?-s:s,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(ql).addScaledVector(Ea,d),f}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),r=ui.dot(ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,r,s){Yl.subVectors(t,e),Ta.subVectors(n,e),Zl.crossVectors(Yl,Ta);let a,o=this.direction.dot(Zl);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ri.subVectors(this.origin,e);let l=a*this.direction.dot(Ta.crossVectors(Ri,Ta));if(l<0)return null;let c=a*this.direction.dot(Yl.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(Zl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,r,s,a,o,l,c,h,p,d,f,u,x,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,p,d,f,u,x,v)}set(e,t,n,r,s,a,o,l,c,h,p,d,f,u,x,v){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=p,_[14]=d,_[3]=f,_[7]=u,_[11]=x,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),a=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*p,u=o*h,x=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+u*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=u+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*p,u=c*h,x=c*p;t[0]=d+x*o,t[4]=u*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-u,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*p,u=c*h,x=c*p;t[0]=d-x*o,t[4]=-a*p,t[8]=u+f*o,t[1]=f+u*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*p,u=o*h,x=o*p;t[0]=l*h,t[4]=u*c-f,t[8]=d*c+x,t[1]=l*p,t[5]=x*c+d,t[9]=f*c-u,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,u=o*l,x=o*c;t[0]=l*h,t[4]=x-d*p,t[8]=u*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+u,t[10]=d-x*p}else if(e.order==="XZY"){let d=a*l,f=a*c,u=o*l,x=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+x,t[5]=a*h,t[9]=f*p-u,t[2]=u*p-f,t[6]=o*h,t[10]=x*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,ym)}lookAt(e,t,n){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ci.crossVectors(n,Tn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ci.crossVectors(n,Tn)),Ci.normalize(),wa.crossVectors(Tn,Ci),r[0]=Ci.x,r[4]=wa.x,r[8]=Tn.x,r[1]=Ci.y,r[5]=wa.y,r[9]=Tn.y,r[2]=Ci.z,r[6]=wa.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],f=n[13],u=n[2],x=n[6],v=n[10],_=n[14],m=n[3],g=n[7],y=n[11],b=n[15],M=r[0],S=r[4],A=r[8],E=r[12],N=r[1],k=r[5],H=r[9],V=r[13],T=r[2],D=r[6],F=r[10],X=r[14],j=r[3],ee=r[7],re=r[11],J=r[15];return s[0]=a*M+o*N+l*T+c*j,s[4]=a*S+o*k+l*D+c*ee,s[8]=a*A+o*H+l*F+c*re,s[12]=a*E+o*V+l*X+c*J,s[1]=h*M+p*N+d*T+f*j,s[5]=h*S+p*k+d*D+f*ee,s[9]=h*A+p*H+d*F+f*re,s[13]=h*E+p*V+d*X+f*J,s[2]=u*M+x*N+v*T+_*j,s[6]=u*S+x*k+v*D+_*ee,s[10]=u*A+x*H+v*F+_*re,s[14]=u*E+x*V+v*X+_*J,s[3]=m*M+g*N+y*T+b*j,s[7]=m*S+g*k+y*D+b*ee,s[11]=m*A+g*H+y*F+b*re,s[15]=m*E+g*V+y*X+b*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],f=e[14];return e[3]*(+s*l*p-r*c*p-s*o*d+n*c*d+r*o*f-n*l*f)+e[7]*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+e[11]*(+t*c*p-t*o*f-s*a*p+n*a*f+s*o*h-n*c*h)+e[15]*(-r*o*h-t*l*p+t*o*d+r*a*p-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],f=e[11],u=e[12],x=e[13],v=e[14],_=e[15],m=p*v*c-x*d*c+x*l*f-o*v*f-p*l*_+o*d*_,g=u*d*c-h*v*c-u*l*f+a*v*f+h*l*_-a*d*_,y=h*x*c-u*p*c+u*o*f-a*x*f-h*o*_+a*p*_,b=u*p*l-h*x*l-u*o*d+a*x*d+h*o*v-a*p*v,M=t*m+n*g+r*y+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=m*S,e[1]=(x*d*s-p*v*s-x*r*f+n*v*f+p*r*_-n*d*_)*S,e[2]=(o*v*s-x*l*s+x*r*c-n*v*c-o*r*_+n*l*_)*S,e[3]=(p*l*s-o*d*s-p*r*c+n*d*c+o*r*f-n*l*f)*S,e[4]=g*S,e[5]=(h*v*s-u*d*s+u*r*f-t*v*f-h*r*_+t*d*_)*S,e[6]=(u*l*s-a*v*s-u*r*c+t*v*c+a*r*_-t*l*_)*S,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*f+t*l*f)*S,e[8]=y*S,e[9]=(u*p*s-h*x*s-u*n*f+t*x*f+h*n*_-t*p*_)*S,e[10]=(a*x*s-u*o*s+u*n*c-t*x*c-a*n*_+t*o*_)*S,e[11]=(h*o*s-a*p*s-h*n*c+t*p*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(h*x*r-u*p*r+u*n*d-t*x*d-h*n*v+t*p*v)*S,e[14]=(u*o*r-a*x*r-u*n*l+t*x*l+a*n*v-t*o*v)*S,e[15]=(a*p*r-h*o*r+h*n*l-t*p*l-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,p=o+o,d=s*c,f=s*h,u=s*p,x=a*h,v=a*p,_=o*p,m=l*c,g=l*h,y=l*p,b=n.x,M=n.y,S=n.z;return r[0]=(1-(x+_))*b,r[1]=(f+y)*b,r[2]=(u-g)*b,r[3]=0,r[4]=(f-y)*M,r[5]=(1-(d+_))*M,r[6]=(v+m)*M,r[7]=0,r[8]=(u+g)*S,r[9]=(v-m)*S,r[10]=(1-(d+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Rr.set(r[0],r[1],r[2]).length(),a=Rr.set(r[4],r[5],r[6]).length(),o=Rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);let l=1/s,c=1/a,h=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=c,Hn.elements[5]*=c,Hn.elements[6]*=c,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),f,u;if(o===tr)f=-(a+s)/(a-s),u=-2*a*s/(a-s);else{if(o!==Ns)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),u=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),p=1/(a-s),d=(t+e)*c,f=(n+r)*h,u,x;if(o===tr)u=(a+s)*p,x=-2*p;else{if(o!==Ns)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);u=s*p,x=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new L,Hn=new at,xm=new L(0,0,0),ym=new L(1,1,1),Ci=new L,wa=new L,Tn=new L,xu=new at,yu=new Wn,qn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Mm=0,Mu=new L,Cr=new Wn,di=new at,Aa=new L,Es=new L,bm=new L,Sm=new Wn,bu=new L(1,0,0),Su=new L(0,1,0),Eu=new L(0,0,1),Tu={type:"added"},Em={type:"removed"},Pr={type:"childadded",child:null},Kl={type:"childremoved",child:null},Ft=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new qn,n=new Wn,r=new L(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new nt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Es,Aa,this.up):di.lookAt(Aa,Es,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(di),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),u=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ft.DEFAULT_UP=new L(0,1,0),Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new L,pi=new L,Jl=new L,fi=new L,Ir=new L,Lr=new L,wu=new L,$l=new L,Ql=new L,ec=new L,tc=new pt,nc=new pt,ic=new pt,Jn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gn.subVectors(e,t),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Gn.subVectors(r,t),pi.subVectors(n,t),Jl.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(pi),l=Gn.dot(Jl),c=pi.dot(pi),h=pi.dot(Jl),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,f=(c*l-o*h)*d,u=(a*h-o*l)*d;return s.set(1-f-u,u,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fi)!==null&&fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,n),ic.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tc,s.x),a.addScaledVector(nc,s.y),a.addScaledVector(ic,s.z),a}static isFrontFacing(e,t,n,r){return Gn.subVectors(n,t),pi.subVectors(e,t),Gn.cross(pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),.5*Gn.cross(pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ir.subVectors(r,n),Lr.subVectors(s,n),$l.subVectors(e,n);let l=Ir.dot($l),c=Lr.dot($l);if(l<=0&&c<=0)return t.copy(n);Ql.subVectors(e,r);let h=Ir.dot(Ql),p=Lr.dot(Ql);if(h>=0&&p<=h)return t.copy(r);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ir,a);ec.subVectors(e,s);let f=Ir.dot(ec),u=Lr.dot(ec);if(u>=0&&f<=u)return t.copy(s);let x=f*c-l*u;if(x<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Lr,o);let v=h*u-f*p;if(v<=0&&p-h>=0&&f-u>=0)return wu.subVectors(s,r),o=(p-h)/(p-h+(f-u)),t.copy(r).addScaledVector(wu,o);let _=1/(v+x+d);return a=x*_,o=d*_,t.copy(n).addScaledVector(Ir,a).addScaledVector(Lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=xc(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=rc(a,s,e+1/3),this.g=rc(a,s,e),this.b=rc(a,s,e-1/3)}return ft.toWorkingColorSpace(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return ft.fromWorkingColorSpace(on.copy(this),e),65536*Math.round(ct(255*on.r,0,255))+256*Math.round(ct(255*on.g,0,255))+Math.round(ct(255*on.b,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-n)/p+2;break;case s:l=(n-r)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=xt){ft.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Ra);let n=Ps(Pi.h,Ra.h,t),r=Ps(Pi.s,Ra.s,t),s=Ps(Pi.l,Ra.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new He;He.NAMES=Wd;var Tm=0,ei=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},e_=wm();function wm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var Nt=new L,Ca=new pe,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qa,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qa&&(e.usage=this.usage),e}};var ks=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Am=0,Dn=new at,sc=new Ft,Dr=new L,wn=new Xn,Ts=new Xn,qt=new L,vt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?zs:ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(wn.min,Ts.min),wn.expandByPoint(qt),qt.addVectors(wn.max,Ts.max),wn.expandByPoint(qt)):(wn.expandByPoint(Ts.min),wn.expandByPoint(Ts.max))}wn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(qt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),qt.add(Dr)),r=Math.max(r,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new L,l[A]=new L;let c=new L,h=new L,p=new L,d=new pe,f=new pe,u=new pe,x=new L,v=new L;function _(A,E,N){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),p.fromBufferAttribute(n,N),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,E),u.fromBufferAttribute(s,N),h.sub(c),p.sub(c),f.sub(d),u.sub(d);let k=1/(f.x*u.y-u.x*f.y);isFinite(k)&&(x.copy(h).multiplyScalar(u.y).addScaledVector(p,-f.y).multiplyScalar(k),v.copy(p).multiplyScalar(f.x).addScaledVector(h,-u.x).multiplyScalar(k),o[A].add(x),o[E].add(x),o[N].add(x),l[A].add(v),l[E].add(v),l[N].add(v))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let A=0,E=m.length;A<E;++A){let N=m[A],k=N.start;for(let H=k,V=k+N.count;H<V;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let g=new L,y=new L,b=new L,M=new L;function S(A){b.fromBufferAttribute(r,A),M.copy(b);let E=o[A];g.copy(E),g.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(M,E);let N=y.dot(l[A])<0?-1:1;a.setXYZW(A,g.x,g.y,g.z,N)}for(let A=0,E=m.length;A<E;++A){let N=m[A],k=N.start;for(let H=k,V=k+N.count;H<V;H+=3)S(e.getX(H+0)),S(e.getX(H+1)),S(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,p=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let u=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,u),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,v),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),f=0,u=0;for(let x=0,v=l.length;x<v;x++){f=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let _=0;_<h;_++)d[u++]=c[f++]}return new wt(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],p=s[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new at,Ki=new Ui,Pa=new jn,Ru=new L,Ia=new L,La=new L,Da=new L,ac=new L,Ua=new L,Cu=new L,Na=new L,ot=class extends Ft{constructor(e=new vt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ua.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],p=s[l];h!==0&&(ac.fromBufferAttribute(p,e),a?Ua.addScaledVector(ac,h):Ua.addScaledVector(ac.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),Pa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Pa,Ru)===null||Ki.origin.distanceToSquared(Ru)>(e.far-e.near)**2))return;Au.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(Au),n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ki)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,x=d.length;u<x;u++){let v=d[u],_=a[v.materialIndex];for(let m=Math.max(v.start,f.start),g=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));m<g;m+=3)r=Fa(this,_,e,n,c,h,p,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=v.materialIndex,t.push(r))}else for(let u=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);u<x;u+=3)r=Fa(this,a,e,n,c,h,p,o.getX(u),o.getX(u+1),o.getX(u+2)),r&&(r.faceIndex=Math.floor(u/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let u=0,x=d.length;u<x;u++){let v=d[u],_=a[v.materialIndex];for(let m=Math.max(v.start,f.start),g=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));m<g;m+=3)r=Fa(this,_,e,n,c,h,p,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=v.materialIndex,t.push(r))}else for(let u=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);u<x;u+=3)r=Fa(this,a,e,n,c,h,p,u,u+1,u+2),r&&(r.faceIndex=Math.floor(u/3),t.push(r))}};function Fa(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=(function(p,d,f,u,x,v,_,m){let g;if(g=d.side===1?u.intersectTriangle(_,v,x,!0,m):u.intersectTriangle(x,v,_,d.side===0,m),g===null)return null;Na.copy(m),Na.applyMatrix4(p.matrixWorld);let y=f.ray.origin.distanceTo(Na);return y<f.near||y>f.far?null:{distance:y,point:Na.clone(),object:p}})(i,e,t,n,Ia,La,Da,Cu);if(h){let p=new L;Jn.getBarycoord(Cu,Ia,La,Da,p),r&&(h.uv=Jn.getInterpolatedAttribute(r,o,l,c,p,new pe)),s&&(h.uv1=Jn.getInterpolatedAttribute(s,o,l,c,p,new pe)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,l,c,p,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Jn.getNormal(Ia,La,Da,d.normal),h.face=d,h.barycoord=p}return h}var ln=class i extends vt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,f=0;function u(x,v,_,m,g,y,b,M,S,A,E){let N=y/S,k=b/A,H=y/2,V=b/2,T=M/2,D=S+1,F=A+1,X=0,j=0,ee=new L;for(let re=0;re<F;re++){let J=re*k-V;for(let Q=0;Q<D;Q++){let se=Q*N-H;ee[x]=se*m,ee[v]=J*g,ee[_]=T,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[v]=0,ee[_]=M>0?1:-1,h.push(ee.x,ee.y,ee.z),p.push(Q/S),p.push(1-re/A),X+=1}}for(let re=0;re<A;re++)for(let J=0;J<S;J++){let Q=d+J+D*re,se=d+J+D*(re+1),fe=d+(J+1)+D*(re+1),_e=d+(J+1)+D*re;l.push(Q,se,_e),l.push(se,fe,_e),j+=6}o.addGroup(f,j,E),f+=j,d+=X}u("z","y","x",-1,-1,n,t,e,a,s,0),u("z","y","x",1,-1,n,t,-e,a,s,1),u("x","z","y",1,1,e,n,t,r,a,2),u("x","z","y",1,-1,e,n,-t,r,a,3),u("x","y","z",1,-1,e,t,n,r,s,4),u("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=gr(i[t]);for(let r in n)e[r]=n[r]}return e}function ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Xd={clone:gr,merge:un},Yn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new L,Pu=new pe,Iu=new pe,zt=class extends jr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Wr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*zr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Wr*Math.atan(Math.tan(.5*zr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Iu),t.subVectors(Iu,Pu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*zr*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,io=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(Ur,1,e,t);r.layers=this.layers,this.add(r);let s=new zt(Ur,1,e,t);s.layers=this.layers,this.add(s);let a=new zt(Ur,1,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ur,1,e,t);o.layers=this.layers,this.add(o);let l=new zt(Ur,1,e,t);l.layers=this.layers,this.add(l);let c=new zt(Ur,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===tr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ns)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Hs=class extends Yt{constructor(e,t,n,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:dr,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new ot(r,s),o=t.minFilter;return t.minFilter===fr&&(t.minFilter=Qn),new io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Ni=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},so=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qa,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new L,Gs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qr=class extends ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nr,ws=new L,Fr=new L,Or=new L,Br=new pe,As=new pe,jd=new at,Oa=new L,Rs=new L,Ba=new L,Lu=new pe,oc=new pe,Du=new pe,Vs=class extends Ft{constructor(e=new qr){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new so(t,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new Gs(n,3,0,!1)),Nr.setAttribute("uv",new Gs(n,2,3,!1))}this.geometry=Nr,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Or.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;ka(Oa.set(-.5,-.5,0),Or,a,Fr,r,s),ka(Rs.set(.5,-.5,0),Or,a,Fr,r,s),ka(Ba.set(.5,.5,0),Or,a,Fr,r,s),Lu.set(0,0),oc.set(1,0),Du.set(1,1);let o=e.ray.intersectTriangle(Oa,Rs,Ba,!1,ws);if(o===null&&(ka(Rs.set(-.5,.5,0),Or,a,Fr,r,s),oc.set(0,1),o=e.ray.intersectTriangle(Oa,Ba,Rs,!1,ws),o===null))return;let l=e.ray.origin.distanceTo(ws);l<e.near||l>e.far||t.push({distance:l,point:ws.clone(),uv:Jn.getInterpolation(ws,Oa,Rs,Ba,Lu,oc,Du,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ka(i,e,t,n,r,s){Br.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(As.x=s*Br.x-r*Br.y,As.y=r*Br.x+s*Br.y):As.copy(Br),i.copy(e),i.x+=As.x,i.y+=As.y,i.applyMatrix4(jd)}var t_=new L,n_=new L;var i_=new L,r_=new pt,s_=new pt,a_=new L,o_=new at,l_=new L,c_=new jn,h_=new at,u_=new Ui;var d_=new at,p_=new at;var f_=new at,m_=new at;var g_=new Xn,v_=new at,__=new ot,x_=new jn;var lc=new L,Rm=new L,Cm=new nt,An=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=lc.subVectors(n,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cm.getNormalMatrix(e),r=this.coplanarPoint(lc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new jn,za=new L,nr=class{constructor(e=new An,t=new An,n=new An,r=new An,s=new An,a=new An){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],p=r[6],d=r[7],f=r[8],u=r[9],x=r[10],v=r[11],_=r[12],m=r[13],g=r[14],y=r[15];if(n[0].setComponents(l-s,d-c,v-f,y-_).normalize(),n[1].setComponents(l+s,d+c,v+f,y+_).normalize(),n[2].setComponents(l+a,d+h,v+u,y+m).normalize(),n[3].setComponents(l-a,d-h,v-u,y-m).normalize(),n[4].setComponents(l-o,d-p,v-x,y-g).normalize(),t===tr)n[5].setComponents(l+o,d+p,v+x,y+g).normalize();else{if(t!==Ns)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,p,x,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(za.x=r.normal.x>0?e.max.x:e.min.x,za.y=r.normal.y>0?e.max.y:e.min.y,za.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},y_=new at,M_=new He(1,1,1),b_=new nr,S_=new Xn,E_=new jn,T_=new L,w_=new L,A_=new L,R_=new yc,C_=new ot;var P_=new L,I_=new L,L_=new at,D_=new Ui,U_=new jn,N_=new L,F_=new L;var O_=new L,B_=new L;var Fi=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new at,Mc=new Ui,Ha=new jn,Ga=new L,ir=class extends Ft{constructor(e=new vt,t=new Fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ha.radius+=s,e.ray.intersectsSphere(Ha)===!1)return;Uu.copy(r).invert(),Mc.copy(e.ray).applyMatrix4(Uu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);p<d;p++){let f=c.getX(p);Ga.fromBufferAttribute(h,f),Nu(Ga,f,l,r,e,t,this)}else for(let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);p<d;p++)Ga.fromBufferAttribute(h,p),Nu(Ga,p,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nu(i,e,t,n,r,s,a){let o=Mc.distanceSqToPoint(i);if(o<t){let l=new L;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var cn=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}};var xn=class extends Yt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends Yt{constructor(e,t,n,r,s,a,o,l,c,h=1026){if(h!==Vr&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vr&&(n=Hi),n===void 0&&h===Qi&&(n=1020),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new pe:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,r=[],s=[],a=[],o=new L,l=new at;for(let f=0;f<=e;f++){let u=f/e;r[f]=this.getTangentAt(u,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(ct(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,u))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ct(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let u=1;u<=e;u++)s[u].applyMatrix4(l.makeRotationAxis(r[u],f*u)),a[u].crossVectors(r[u],s[u])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Rn{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let n=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends Yr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Va=new L,cc=new fh,hc=new fh,uc=new fh,oo=class extends Rn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Va.subVectors(r[0],r[1]).add(r[0]),o=Va);let p=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Va.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(o.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(l),f);x<1e-4&&(x=1),u<1e-4&&(u=x),v<1e-4&&(v=x),cc.initNonuniformCatmullRom(o.x,p.x,d.x,l.x,u,x,v),hc.initNonuniformCatmullRom(o.y,p.y,d.y,l.y,u,x,v),uc.initNonuniformCatmullRom(o.z,p.z,d.z,l.z,u,x,v)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(o.x,p.x,d.x,l.x,this.tension),hc.initCatmullRom(o.y,p.y,d.y,l.y,this.tension),uc.initCatmullRom(o.z,p.z,d.z,l.z,this.tension));return n.set(cc.calc(h),hc.calc(h),uc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fu(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Is(i,e,t,n){return(function(r,s){let a=1-r;return a*a*s})(i,e)+(function(r,s){return 2*(1-r)*r*s})(i,t)+(function(r,s){return r*r*s})(i,n)}function Ls(i,e,t,n,r){return(function(s,a){let o=1-s;return o*o*o*a})(i,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(i,t)+(function(s,a){return 3*(1-s)*s*s*a})(i,n)+(function(s,a){return s*s*s*a})(i,r)}var Xs=class extends Rn{constructor(e=new pe,t=new pe,n=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ls(e,r.x,s.x,a.x,o.x),Ls(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends Rn{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ls(e,r.x,s.x,a.x,o.x),Ls(e,r.y,s.y,a.y,o.y),Ls(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},js=class extends Rn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends Rn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Is(e,r.x,s.x,a.x),Is(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends Rn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Is(e,r.x,s.x,a.x),Is(e,r.y,s.y,a.y),Is(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return n.set(Fu(o,l.x,c.x,h.x,p.x),Fu(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},ho=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:oo,CubicBezierCurve:Xs,CubicBezierCurve3:lo,EllipseCurve:Yr,LineCurve:js,LineCurve3:co,QuadraticBezierCurve:qs,QuadraticBezierCurve3:Ys,SplineCurve:Zs}),uo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ho[r.type]().fromJSON(r))}return this}},Zr=class extends uo{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new js(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new qs(this.currentPoint.clone(),new pe(e,t),new pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Xs(this.currentPoint.clone(),new pe(e,t),new pe(n,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Yr(e,t,n,r,s,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ks=class i extends vt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,p=new L,d=new pe,f=new L,u=new L,x=new L,v=0,_=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,_=e[m+1].y-e[m].y,f.x=1*_,f.y=-v,f.z=0*_,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[m+1].x-e[m].x,_=e[m+1].y-e[m].y,f.x=1*_,f.y=-v,f.z=0*_,u.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(u)}for(let m=0;m<=t;m++){let g=n+m*h*r,y=Math.sin(g),b=Math.cos(g);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*y,p.y=e[M].y,p.z=e[M].x*b,a.push(p.x,p.y,p.z),d.x=m/t,d.y=M/(e.length-1),o.push(d.x,d.y);let S=l[3*M+0]*y,A=l[3*M+1],E=l[3*M+0]*b;c.push(S,A,E)}}for(let m=0;m<t;m++)for(let g=0;g<e.length-1;g++){let y=g+m*e.length,b=y,M=y+e.length,S=y+e.length+1,A=y+1;s.push(b,M,A),s.push(S,A,M)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},po=class i extends Ks{constructor(e=1,t=1,n=4,r=8){let s=new Zr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},fo=class i extends vt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new L,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let f=n+p/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Js=class i extends vt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],p=[],d=[],f=[],u=0,x=[],v=n/2,_=0;function m(g){let y=u,b=new pe,M=new L,S=0,A=g===!0?e:t,E=g===!0?1:-1;for(let k=1;k<=r;k++)p.push(0,v*E,0),d.push(0,E,0),f.push(.5,.5),u++;let N=u;for(let k=0;k<=r;k++){let H=k/r*l+o,V=Math.cos(H),T=Math.sin(H);M.x=A*T,M.y=v*E,M.z=A*V,p.push(M.x,M.y,M.z),d.push(0,E,0),b.x=.5*V+.5,b.y=.5*T*E+.5,f.push(b.x,b.y),u++}for(let k=0;k<r;k++){let H=y+k,V=N+k;g===!0?h.push(V,V+1,H):h.push(V+1,V,H),S+=3}c.addGroup(_,S,g===!0?1:2),_+=S}(function(){let g=new L,y=new L,b=0,M=(t-e)/n;for(let S=0;S<=s;S++){let A=[],E=S/s,N=E*(t-e)+e;for(let k=0;k<=r;k++){let H=k/r,V=H*l+o,T=Math.sin(V),D=Math.cos(V);y.x=N*T,y.y=-E*n+v,y.z=N*D,p.push(y.x,y.y,y.z),g.set(T,M,D).normalize(),d.push(g.x,g.y,g.z),f.push(H,1-E),A.push(u++)}x.push(A)}for(let S=0;S<r;S++)for(let A=0;A<s;A++){let E=x[A][S],N=x[A+1][S],k=x[A+1][S+1],H=x[A][S+1];(e>0||A!==0)&&(h.push(E,N,H),b+=3),(t>0||A!==s-1)&&(h.push(N,k,H),b+=3)}c.addGroup(_,b,0),_+=b})(),a===!1&&(e>0&&m(!0),t>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class i extends Js{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oi=class i extends vt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,f,u,x){let v=x+1,_=[];for(let m=0;m<=v;m++){_[m]=[];let g=d.clone().lerp(u,m/v),y=f.clone().lerp(u,m/v),b=v-m;for(let M=0;M<=b;M++)_[m][M]=M===0&&m===v?g:g.clone().lerp(y,M/b)}for(let m=0;m<v;m++)for(let g=0;g<2*(v-m)-1;g++){let y=Math.floor(g/2);g%2==0?(l(_[m][y+1]),l(_[m+1][y]),l(_[m][y])):(l(_[m][y+1]),l(_[m+1][y+1]),l(_[m+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,f){let u=3*d;f.x=e[u+0],f.y=e[u+1],f.z=e[u+2]}function h(d,f,u,x){x<0&&d.x===1&&(a[f]=d.x-1),u.x===0&&u.z===0&&(a[f]=x/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new L,u=new L,x=new L;for(let v=0;v<t.length;v+=3)c(t[v+0],f),c(t[v+1],u),c(t[v+2],x),o(f,u,x,d)})(r),(function(d){let f=new L;for(let u=0;u<s.length;u+=3)f.x=s[u+0],f.y=s[u+1],f.z=s[u+2],f.normalize().multiplyScalar(d),s[u+0]=f.x,s[u+1]=f.y,s[u+2]=f.z})(n),(function(){let d=new L;for(let u=0;u<s.length;u+=3){d.x=s[u+0],d.y=s[u+1],d.z=s[u+2];let x=p(d)/2/Math.PI+.5,v=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(x,1-v)}var f;(function(){let u=new L,x=new L,v=new L,_=new L,m=new pe,g=new pe,y=new pe;for(let b=0,M=0;b<s.length;b+=9,M+=6){u.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),m.set(a[M+0],a[M+1]),g.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),_.copy(u).add(x).add(v).divideScalar(3);let S=p(_);h(m,M+0,u,S),h(g,M+2,x,S),h(y,M+4,v,S)}})(),(function(){for(let u=0;u<a.length;u+=6){let x=a[u+0],v=a[u+2],_=a[u+4],m=Math.max(x,v,_),g=Math.min(x,v,_);m>.9&&g<.1&&(x<.2&&(a[u+0]+=1),v<.2&&(a[u+2]+=1),_<.2&&(a[u+4]+=1))}})()})(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},go=class i extends Oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Wa=new L,Xa=new L,dc=new L,ja=new Jn,vo=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(zr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),d={},f=[];for(let u=0;u<l;u+=3){a?(c[0]=a.getX(u),c[1]=a.getX(u+1),c[2]=a.getX(u+2)):(c[0]=u,c[1]=u+1,c[2]=u+2);let{a:x,b:v,c:_}=ja;if(x.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),ja.getNormal(dc),p[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,p[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,p[2]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let m=0;m<3;m++){let g=(m+1)%3,y=p[m],b=p[g],M=ja[h[m]],S=ja[h[g]],A=`${y}_${b}`,E=`${b}_${y}`;E in d&&d[E]?(dc.dot(d[E].normal)<=s&&(f.push(M.x,M.y,M.z),f.push(S.x,S.y,S.z)),d[E]=null):A in d||(d[A]={index0:c[m],index1:c[g],normal:dc.clone()})}}for(let u in d)if(d[u]){let{index0:x,index1:v}=d[u];Wa.fromBufferAttribute(o,x),Xa.fromBufferAttribute(o,v),f.push(Wa.x,Wa.y,Wa.z),f.push(Xa.x,Xa.y,Xa.z)}this.setAttribute("position",new Je(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},rr=class extends Zr{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Zr().fromJSON(r))}return this}},Pm=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Ou(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,p,d,f;if(n&&(s=(function(u,x,v,_){let m=[],g,y,b,M,S;for(g=0,y=x.length;g<y;g++)b=x[g]*_,M=g<y-1?x[g+1]*_:u.length,S=Ou(u,b,M,_,!1),S===S.next&&(S.steiner=!0),m.push(Bm(S));for(m.sort(Nm),g=0;g<m.length;g++)v=Fm(m[g],v);return v})(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let u=t;u<r;u+=t)p=i[u],d=i[u+1],p<o&&(o=p),d<l&&(l=d),p>c&&(c=p),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return $s(s,a,t,o,l,f,0),a};function Ou(i,e,t,n,r){let s,a;if(r===(function(o,l,c,h){let p=0;for(let d=l,f=c-h;d<c;d+=h)p+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return p})(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Bu(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Bu(s,i[s],i[s+1],a);return a&&al(a,a.next)&&(ea(a),a=a.next),a}function sr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!al(n,n.next)&&Ct(n.prev,n,n.next)!==0)n=n.next;else{if(ea(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function $s(i,e,t,n,r,s,a){if(!i)return;!a&&s&&(function(h,p,d,f){let u=h;do u.z===0&&(u.z=bc(u.x,u.y,p,d,f)),u.prevZ=u.prev,u.nextZ=u.next,u=u.next;while(u!==h);u.prevZ.nextZ=null,u.prevZ=null,(function(x){let v,_,m,g,y,b,M,S,A=1;do{for(_=x,x=null,y=null,b=0;_;){for(b++,m=_,M=0,v=0;v<A&&(M++,m=m.nextZ,m);v++);for(S=A;M>0||S>0&&m;)M!==0&&(S===0||!m||_.z<=m.z)?(g=_,_=_.nextZ,M--):(g=m,m=m.nextZ,S--),y?y.nextZ=g:x=g,g.prevZ=y,y=g;_=m}y.nextZ=null,A*=2}while(b>1)})(u)})(i,n,r,s);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,s?Lm(i,n,r,s):Im(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),ea(i),i=l.next,c=l.next;else if((i=l)===c){a?a===1?$s(i=Dm(sr(i),e,t),e,t,n,r,s,2):a===2&&Um(i,e,t,n,r,s):$s(sr(i),e,t,n,r,s,1);break}}function Im(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,p=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,u=n.next;for(;u!==e;){if(u.x>=h&&u.x<=d&&u.y>=p&&u.y<=f&&kr(r,o,s,l,a,c,u.x,u.y)&&Ct(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Lm(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ct(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,p=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,u=h<p?h<d?h:d:p<d?p:d,x=o>l?o>c?o:c:l>c?l:c,v=h>p?h>d?h:d:p>d?p:d,_=bc(f,u,e,t,n),m=bc(x,v,e,t,n),g=i.prevZ,y=i.nextZ;for(;g&&g.z>=_&&y&&y.z<=m;){if(g.x>=f&&g.x<=x&&g.y>=u&&g.y<=v&&g!==r&&g!==a&&kr(o,h,l,p,c,d,g.x,g.y)&&Ct(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=f&&y.x<=x&&y.y>=u&&y.y<=v&&y!==r&&y!==a&&kr(o,h,l,p,c,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=_;){if(g.x>=f&&g.x<=x&&g.y>=u&&g.y<=v&&g!==r&&g!==a&&kr(o,h,l,p,c,d,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=m;){if(y.x>=f&&y.x<=x&&y.y>=u&&y.y<=v&&y!==r&&y!==a&&kr(o,h,l,p,c,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Dm(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!al(r,s)&&qd(r,n,n.next,s)&&Qs(r,s)&&Qs(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ea(n),ea(n.next),n=i=s),n=n.next}while(n!==i);return sr(n)}function Um(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=Yd(a,o);return a=sr(a,a.next),l=sr(l,l.next),$s(a,e,t,n,r,s,0),void $s(l,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Nm(i,e){return i.x-e.x}function Fm(i,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let v=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(v<=c&&v>l&&(l=v,a=o.x<o.next.x?o:o.next,v===c))return a}o=o.next}while(o!==s);if(!a)return null;let p=a,d=a.x,f=a.y,u,x=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&kr(h<f?c:l,h,d,f,h<f?l:c,h,o.x,o.y)&&(u=Math.abs(h-o.y)/(c-o.x),Qs(o,r)&&(u<x||u===x&&(o.x>a.x||o.x===a.x&&Om(a,o)))&&(a=o,x=u)),o=o.next;while(o!==p);return a})(i,e);if(!t)return e;let n=Yd(t,i);return sr(n,n.next),sr(t,t.next)}function Om(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function bc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Bm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kr(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function km(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&qd(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(Qs(i,e)&&Qs(e,i)&&(function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||al(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function al(i,e){return i.x===e.x&&i.y===e.y}function qd(i,e,t,n){let r=Ya(Ct(i,e,t)),s=Ya(Ct(i,e,n)),a=Ya(Ct(t,n,i)),o=Ya(Ct(t,n,e));return r!==s&&a!==o||!(r!==0||!qa(i,t,e))||!(s!==0||!qa(i,n,e))||!(a!==0||!qa(t,i,n))||!(o!==0||!qa(t,e,n))}function qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ya(i){return i>0?1:i<0?-1:0}function Qs(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function Yd(i,e){let t=new Sc(i.i,i.x,i.y),n=new Sc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Bu(i,e,t,n){let r=new Sc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var gi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];ku(e),zu(n,e);let a=e.length;t.forEach(ku);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,zu(n,t[l]);let o=Pm(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Kr=class i extends vt{constructor(e=new rr([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:zm,g,y,b,M,S,A=!1;_&&(g=_.getSpacedPoints(h),A=!0,d=!1,y=_.computeFrenetFrames(h,!1),b=new L,M=new L,S=new L),d||(v=0,f=0,u=0,x=0);let E=o.extractPoints(c),N=E.shape,k=E.holes;if(!gi.isClockWise(N)){N=N.reverse();for(let G=0,U=k.length;G<U;G++){let B=k[G];gi.isClockWise(B)&&(k[G]=B.reverse())}}let H=gi.triangulateShape(N,k),V=N;for(let G=0,U=k.length;G<U;G++){let B=k[G];N=N.concat(B)}function T(G,U,B){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(U,B)}let D=N.length,F=H.length;function X(G,U,B){let w,O,Y,oe=G.x-U.x,Z=G.y-U.y,le=B.x-G.x,ae=B.y-G.y,de=oe*oe+Z*Z,Ae=oe*ae-Z*le;if(Math.abs(Ae)>Number.EPSILON){let Ce=Math.sqrt(de),Oe=Math.sqrt(le*le+ae*ae),Be=U.x-Z/Ce,Ze=U.y+oe/Ce,ke=((B.x-ae/Oe-Be)*ae-(B.y+le/Oe-Ze)*le)/(oe*ae-Z*le);w=Be+oe*ke-G.x,O=Ze+Z*ke-G.y;let Le=w*w+O*O;if(Le<=2)return new pe(w,O);Y=Math.sqrt(Le/2)}else{let Ce=!1;oe>Number.EPSILON?le>Number.EPSILON&&(Ce=!0):oe<-Number.EPSILON?le<-Number.EPSILON&&(Ce=!0):Math.sign(Z)===Math.sign(ae)&&(Ce=!0),Ce?(w=-Z,O=oe,Y=Math.sqrt(de)):(w=oe,O=Z,Y=Math.sqrt(de/2))}return new pe(w/Y,O/Y)}let j=[];for(let G=0,U=V.length,B=U-1,w=G+1;G<U;G++,B++,w++)B===U&&(B=0),w===U&&(w=0),j[G]=X(V[G],V[B],V[w]);let ee=[],re,J=j.concat();for(let G=0,U=k.length;G<U;G++){let B=k[G];re=[];for(let w=0,O=B.length,Y=O-1,oe=w+1;w<O;w++,Y++,oe++)Y===O&&(Y=0),oe===O&&(oe=0),re[w]=X(B[w],B[Y],B[oe]);ee.push(re),J=J.concat(re)}for(let G=0;G<v;G++){let U=G/v,B=f*Math.cos(U*Math.PI/2),w=u*Math.sin(U*Math.PI/2)+x;for(let O=0,Y=V.length;O<Y;O++){let oe=T(V[O],j[O],w);fe(oe.x,oe.y,-B)}for(let O=0,Y=k.length;O<Y;O++){let oe=k[O];re=ee[O];for(let Z=0,le=oe.length;Z<le;Z++){let ae=T(oe[Z],re[Z],w);fe(ae.x,ae.y,-B)}}}let Q=u+x;for(let G=0;G<D;G++){let U=d?T(N[G],J[G],Q):N[G];A?(M.copy(y.normals[0]).multiplyScalar(U.x),b.copy(y.binormals[0]).multiplyScalar(U.y),S.copy(g[0]).add(M).add(b),fe(S.x,S.y,S.z)):fe(U.x,U.y,0)}for(let G=1;G<=h;G++)for(let U=0;U<D;U++){let B=d?T(N[U],J[U],Q):N[U];A?(M.copy(y.normals[G]).multiplyScalar(B.x),b.copy(y.binormals[G]).multiplyScalar(B.y),S.copy(g[G]).add(M).add(b),fe(S.x,S.y,S.z)):fe(B.x,B.y,p/h*G)}for(let G=v-1;G>=0;G--){let U=G/v,B=f*Math.cos(U*Math.PI/2),w=u*Math.sin(U*Math.PI/2)+x;for(let O=0,Y=V.length;O<Y;O++){let oe=T(V[O],j[O],w);fe(oe.x,oe.y,p+B)}for(let O=0,Y=k.length;O<Y;O++){let oe=k[O];re=ee[O];for(let Z=0,le=oe.length;Z<le;Z++){let ae=T(oe[Z],re[Z],w);A?fe(ae.x,ae.y+g[h-1].y,g[h-1].x+B):fe(ae.x,ae.y,p+B)}}}function se(G,U){let B=G.length;for(;--B>=0;){let w=B,O=B-1;O<0&&(O=G.length-1);for(let Y=0,oe=h+2*v;Y<oe;Y++){let Z=D*Y,le=D*(Y+1);I(U+w+Z,U+O+Z,U+O+le,U+w+le)}}}function fe(G,U,B){l.push(G),l.push(U),l.push(B)}function _e(G,U,B){R(G),R(U),R(B);let w=r.length/3,O=m.generateTopUV(n,r,w-3,w-2,w-1);z(O[0]),z(O[1]),z(O[2])}function I(G,U,B,w){R(G),R(U),R(w),R(U),R(B),R(w);let O=r.length/3,Y=m.generateSideWallUV(n,r,O-6,O-3,O-2,O-1);z(Y[0]),z(Y[1]),z(Y[3]),z(Y[1]),z(Y[2]),z(Y[3])}function R(G){r.push(l[3*G+0]),r.push(l[3*G+1]),r.push(l[3*G+2])}function z(G){s.push(G.x),s.push(G.y)}(function(){let G=r.length/3;if(d){let U=0,B=D*U;for(let w=0;w<F;w++){let O=H[w];_e(O[2]+B,O[1]+B,O[0]+B)}U=h+2*v,B=D*U;for(let w=0;w<F;w++){let O=H[w];_e(O[0]+B,O[1]+B,O[2]+B)}}else{for(let U=0;U<F;U++){let B=H[U];_e(B[2],B[1],B[0])}for(let U=0;U<F;U++){let B=H[U];_e(B[0]+D*h,B[1]+D*h,B[2]+D*h)}}n.addGroup(G,r.length/3-G,0)})(),(function(){let G=r.length/3,U=0;se(V,U),U+=V.length;for(let B=0,w=k.length;B<w;B++){let O=k[B];se(O,U),U+=O.length}n.addGroup(G,r.length/3-G,1)})()}this.setAttribute("position",new Je(r,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ho[r.type]().fromJSON(r)),new i(n,e.options)}},zm={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new pe(s,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],p=e[3*n+2],d=e[3*r],f=e[3*r+1],u=e[3*r+2],x=e[3*s],v=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-p),new pe(d,1-u),new pe(x,1-_)]:[new pe(o,1-l),new pe(h,1-p),new pe(f,1-u),new pe(v,1-_)]}},_o=class i extends Oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xo=class i extends Oi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hn=class i extends vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,p=e/o,d=t/l,f=[],u=[],x=[],v=[];for(let _=0;_<h;_++){let m=_*d-a;for(let g=0;g<c;g++){let y=g*p-s;u.push(y,-m,0),x.push(0,0,1),v.push(g/o),v.push(1-_/l)}}for(let _=0;_<l;_++)for(let m=0;m<o;m++){let g=m+c*_,y=m+c*(_+1),b=m+1+c*(_+1),M=m+1+c*_;f.push(g,y,M),f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},yo=class i extends vt{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/(r=Math.max(1,r)),f=new L,u=new pe;for(let x=0;x<=r;x++){for(let v=0;v<=n;v++){let _=s+v/n*a;f.x=p*Math.cos(_),f.y=p*Math.sin(_),l.push(f.x,f.y,f.z),c.push(0,0,1),u.x=(f.x/t+1)/2,u.y=(f.y/t+1)/2,h.push(u.x,u.y)}p+=d}for(let x=0;x<r;x++){let v=x*(n+1);for(let _=0;_<n;_++){let m=_+v,g=m,y=m+n+1,b=m+n+2,M=m+1;o.push(g,y,M),o.push(y,b,M)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mo=class i extends vt{constructor(e=new rr([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=r.length/3,d=h.extractPoints(t),f=d.shape,u=d.holes;gi.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,_=u.length;v<_;v++){let m=u[v];gi.isClockWise(m)===!0&&(u[v]=m.reverse())}let x=gi.triangulateShape(f,u);for(let v=0,_=u.length;v<_;v++){let m=u[v];f=f.concat(m)}for(let v=0,_=f.length;v<_;v++){let m=f[v];r.push(m.x,m.y,0),s.push(0,0,1),a.push(m.x,m.y)}for(let v=0,_=x.length;v<_;v++){let m=x[v],g=m[0]+p,y=m[1]+p,b=m[2]+p;n.push(g,y,b),l+=3}}this.setIndex(n),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(s,3)),this.setAttribute("uv",new Je(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},bo=class i extends vt{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new L,d=new L,f=[],u=[],x=[],v=[];for(let _=0;_<=n;_++){let m=[],g=_/n,y=0;_===0&&a===0?y=.5/t:_===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let M=b/t;p.x=-e*Math.cos(r+M*s)*Math.sin(a+g*o),p.y=e*Math.cos(a+g*o),p.z=e*Math.sin(r+M*s)*Math.sin(a+g*o),u.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),v.push(M+y,1-g),m.push(c++)}h.push(m)}for(let _=0;_<n;_++)for(let m=0;m<t;m++){let g=h[_][m+1],y=h[_][m],b=h[_+1][m],M=h[_+1][m+1];(_!==0||a>0)&&f.push(g,y,M),(_!==n-1||l<Math.PI)&&f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},So=class i extends Oi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Eo=class i extends vt{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new L,p=new L,d=new L;for(let f=0;f<=n;f++)for(let u=0;u<=r;u++){let x=u/r*s,v=f/n*Math.PI*2;p.x=(e+t*Math.cos(v))*Math.cos(x),p.y=(e+t*Math.cos(v))*Math.sin(x),p.z=t*Math.sin(v),o.push(p.x,p.y,p.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(p,h).normalize(),l.push(d.x,d.y,d.z),c.push(u/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let u=1;u<=r;u++){let x=(r+1)*f+u-1,v=(r+1)*(f-1)+u-1,_=(r+1)*(f-1)+u,m=(r+1)*f+u;a.push(x,v,m),a.push(v,_,m)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},To=class i extends vt{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],p=new L,d=new L,f=new L,u=new L,x=new L,v=new L,_=new L;for(let g=0;g<=n;++g){let y=g/n*s*Math.PI*2;m(y,s,a,e,f),m(y+.01,s,a,e,u),v.subVectors(u,f),_.addVectors(u,f),x.crossVectors(v,_),_.crossVectors(x,v),x.normalize(),_.normalize();for(let b=0;b<=r;++b){let M=b/r*Math.PI*2,S=-t*Math.cos(M),A=t*Math.sin(M);p.x=f.x+(S*_.x+A*x.x),p.y=f.y+(S*_.y+A*x.y),p.z=f.z+(S*_.z+A*x.z),l.push(p.x,p.y,p.z),d.subVectors(p,f).normalize(),c.push(d.x,d.y,d.z),h.push(g/n),h.push(b/r)}}for(let g=1;g<=n;g++)for(let y=1;y<=r;y++){let b=(r+1)*(g-1)+(y-1),M=(r+1)*g+(y-1),S=(r+1)*g+y,A=(r+1)*(g-1)+y;o.push(b,M,A),o.push(M,S,A)}function m(g,y,b,M,S){let A=Math.cos(g),E=Math.sin(g),N=b/y*g,k=Math.cos(N);S.x=M*(2+k)*.5*A,S.y=M*(2+k)*E*.5,S.z=M*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},wo=class i extends vt{constructor(e=new Ys(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new pe,h=new L,p=[],d=[],f=[],u=[];function x(v){h=e.getPointAt(v/t,h);let _=a.normals[v],m=a.binormals[v];for(let g=0;g<=r;g++){let y=g/r*Math.PI*2,b=Math.sin(y),M=-Math.cos(y);l.x=M*_.x+b*m.x,l.y=M*_.y+b*m.y,l.z=M*_.z+b*m.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<t;v++)x(v);x(s===!1?t:0),(function(){for(let v=0;v<=t;v++)for(let _=0;_<=r;_++)c.x=v/t,c.y=_/r,f.push(c.x,c.y)})(),(function(){for(let v=1;v<=t;v++)for(let _=1;_<=r;_++){let m=(r+1)*(v-1)+(_-1),g=(r+1)*v+(_-1),y=(r+1)*v+_,b=(r+1)*(v-1)+_;u.push(m,g,b),u.push(g,y,b)}})()})(),this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ao=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new L,s=new L;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],d=p.start;for(let f=d,u=d+p.count;f<u;f+=3)for(let x=0;x<3;x++){let v=o.getX(f+x),_=o.getX(f+(x+1)%3);r.fromBufferAttribute(a,v),s.fromBufferAttribute(a,_),Hu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,p),Hu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Je(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Hu(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var k_=Object.freeze({__proto__:null,BoxGeometry:ln,CapsuleGeometry:po,CircleGeometry:fo,ConeGeometry:mo,CylinderGeometry:Js,DodecahedronGeometry:go,EdgesGeometry:vo,ExtrudeGeometry:Kr,IcosahedronGeometry:_o,LatheGeometry:Ks,OctahedronGeometry:xo,PlaneGeometry:hn,PolyhedronGeometry:Oi,RingGeometry:yo,ShapeGeometry:Mo,SphereGeometry:bo,TetrahedronGeometry:So,TorusGeometry:Eo,TorusKnotGeometry:To,TubeGeometry:wo,WireframeGeometry:Ao});var Zt=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jr=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Za(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends ar{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vc:s=e,o=2*t-n;break;case _c:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:a=e,l=2*n-t;break;case _c:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,u=(n-t)/(r-t),x=u*u,v=x*u,_=-d*v+2*d*x-d*u,m=(1+d)*v+(-1.5-2*d)*x+(-.5+d)*u+1,g=(-1-f)*v+(1.5+f)*x+.5*u,y=f*v-f*x;for(let b=0;b!==o;++b)s[b]=_*a[h+b]+m*a[c+b]+g*a[l+b]+y*a[p+b];return s}},Po=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),p=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*p+a[l+d]*h;return s}},Io=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Hm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ka,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,p=h-n,d=h+n;for(let f=0;f!==n;++f){let u=t[h+f];if(u!==t[p+f]||u!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Un.prototype.TimeBufferType=Float32Array,Un.prototype.ValueBufferType=Float32Array,Un.prototype.DefaultInterpolation=$a;var Li=class extends Un{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool",Li.prototype.ValueBufferType=Array,Li.prototype.DefaultInterpolation=Ds,Li.prototype.InterpolantFactoryMethodLinear=void 0,Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Un{};Lo.prototype.ValueTypeName="color";var Do=class extends Un{};Do.prototype.ValueTypeName="number";var Uo=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(s,0,a,c-o,a,c,l);return s}},ta=class extends Un{InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion",ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Un{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string",Di.prototype.ValueBufferType=Array,Di.prototype.DefaultInterpolation=Ds,Di.prototype.InterpolantFactoryMethodLinear=void 0,Di.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Un{};No.prototype.ValueTypeName="vector";var Fo=class{constructor(e,t,n){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],u=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null}}},Zd=new Fo,Oo=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,s){n.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lr=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pc=new at,Gu=new L,Vu=new L,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wu=new at,Cs=new L,fc=new L,Ec=class extends Bo{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cs),fc.copy(n.position),fc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fc),n.updateMatrixWorld(),r.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu)}},cr=class extends or{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ec}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},na=class extends jr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tc=class extends Bo{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},hr=class extends or{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var z_=new at,H_=new at,G_=new at;var ko=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var V_=new L,W_=new Wn,X_=new L,j_=new L;var q_=new L,Y_=new Wn,Z_=new L,K_=new L;var mh="\\[\\]\\.:\\/",Gm=new RegExp("["+mh+"]","g"),mc="[^"+mh+"]",Vm="[^"+mh.replace("\\.","")+"]",Wm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",mc)+/(WCOD+)?/.source.replace("WCOD",Vm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc)+"$"),Xm=["material","materials","bones","map"],St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(e){let t=Wm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Xm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=class{constructor(i,e,t){let n=t||St.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray],St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Xu=new at,ia=class{constructor(e,t,n=0,r=1/0){this.ray=new Ui(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return wc(e,this,n,t),n.sort(ju),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)wc(e[r],this,n,t);return n.sort(ju),n}};function ju(i,e){return i.distance-e.distance}function wc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)wc(s[a],e,t,!0)}}var $_=new pe;var Q_=new L,ex=new L;var tx=new L;var nx=new L,ix=new at,rx=new at;var sx=new L,ax=new He,ox=new He;var lx=new L,cx=new L,hx=new L;var ux=new L,dx=new jr;var px=new Xn;var fx=new L;function gh(i,e,t,n){let r=(function(s){switch(s){case yi:case Lc:return{byteLength:1,components:1};case ts:case Dc:case ns:return{byteLength:2,components:1};case Jo:case $o:return{byteLength:2,components:4};case Hi:case Ko:case ii:return{byteLength:4,components:1};case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:case 1024:return i*e;case 1025:return i*e*2;case Nc:case Qo:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case Zn:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function xp(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function qm(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=i.createBuffer(),p;if(i.bindBuffer(a,h),i.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)p=i.FLOAT;else if(o instanceof Uint16Array)p=s.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=i.SHORT;else if(o instanceof Uint32Array)p=i.UNSIGNED_INT;else if(o instanceof Int32Array)p=i.INT;else if(o instanceof Int8Array)p=i.BYTE;else if(o instanceof Uint8Array)p=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);p=i.UNSIGNED_BYTE}return{buffer:h,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,s),c.length===0)i.bufferSubData(o,0,l);else{c.sort(((p,d)=>p.start-d.start));let h=0;for(let p=1;p<c.length;p++){let d=c[h],f=c[p];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let p=0,d=c.length;p<d;p++){let f=c[p];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var it={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
#include <packing>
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
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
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
#include <packing>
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
#include <packing>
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
#include <packing>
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
}`},Te={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ri={basic:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:un([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:un([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:un([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:un([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:un([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:un([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:un([Te.common,Te.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:un([Te.lights,Te.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ri.physical={uniforms:un([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ol={r:0,b:0,g:0},vr=new qn,Ym=new at;function Zm(i,e,t,n,r,s,a){let o=new He(0),l,c,h=s===!0?0:1,p=null,d=0,f=null;function u(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v,_){v.getRGB(ol,ph(i)),n.buffers.color.setClear(ol.r,ol.g,ol.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),h=_,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,x(o,h)},render:function(v){let _=!1,m=u(v);m===null?x(o,h):m&&m.isColor&&(x(m,1),_=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,a):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,_){let m=u(_);m&&(m.isCubeTexture||m.mapping===sa)?(c===void 0&&(c=new ot(new ln(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:gr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,y,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),vr.copy(_.backgroundRotation),vr.x*=-1,vr.y*=-1,vr.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),c.material.uniforms.envMap.value=m,c.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(vr)),c.material.toneMapped=ft.getTransfer(m.colorSpace)!==gt,p===m&&d===m.version&&f===i.toneMapping||(c.material.needsUpdate=!0,p=m,d=m.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ot(new hn(2,2),new Yn({name:"BackgroundMaterial",uniforms:gr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ft.getTransfer(m.colorSpace)!==gt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),p===m&&d===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,p=m,d=m.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}}}function Km(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),s=r,a=!1;function o(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function c(_){let m=[],g=[],y=[];for(let b=0;b<t;b++)m[b]=0,g[b]=0,y[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:g,attributeDivisors:y,object:_,attributes:{},index:null}}function h(){let _=s.newAttributes;for(let m=0,g=_.length;m<g;m++)_[m]=0}function p(_){d(_,0)}function d(_,m){let g=s.newAttributes,y=s.enabledAttributes,b=s.attributeDivisors;g[_]=1,y[_]===0&&(i.enableVertexAttribArray(_),y[_]=1),b[_]!==m&&(i.vertexAttribDivisor(_,m),b[_]=m)}function f(){let _=s.newAttributes,m=s.enabledAttributes;for(let g=0,y=m.length;g<y;g++)m[g]!==_[g]&&(i.disableVertexAttribArray(g),m[g]=0)}function u(_,m,g,y,b,M,S){S===!0?i.vertexAttribIPointer(_,m,g,b,M):i.vertexAttribPointer(_,m,g,y,b,M)}function x(){v(),a=!0,s!==r&&(s=r,o(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(_,m,g,y,b){let M=!1,S=(function(A,E,N){let k=N.wireframe===!0,H=n[A.id];H===void 0&&(H={},n[A.id]=H);let V=H[E.id];V===void 0&&(V={},H[E.id]=V);let T=V[k];return T===void 0&&(T=c(i.createVertexArray()),V[k]=T),T})(y,g,m);s!==S&&(s=S,o(s.object)),M=(function(A,E,N,k){let H=s.attributes,V=E.attributes,T=0,D=N.getAttributes();for(let F in D)if(D[F].location>=0){let X=H[F],j=V[F];if(j===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),X===void 0||X.attribute!==j||j&&X.data!==j.data)return!0;T++}return s.attributesNum!==T||s.index!==k})(_,y,g,b),M&&(function(A,E,N,k){let H={},V=E.attributes,T=0,D=N.getAttributes();for(let F in D)if(D[F].location>=0){let X=V[F];X===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(X=A.instanceColor));let j={};j.attribute=X,X&&X.data&&(j.data=X.data),H[F]=j,T++}s.attributes=H,s.attributesNum=T,s.index=k})(_,y,g,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(A,E,N,k){h();let H=k.attributes,V=N.getAttributes(),T=E.defaultAttributeValues;for(let D in V){let F=V[D];if(F.location>=0){let X=H[D];if(X===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){let j=X.normalized,ee=X.itemSize,re=e.get(X);if(re===void 0)continue;let J=re.buffer,Q=re.type,se=re.bytesPerElement,fe=Q===i.INT||Q===i.UNSIGNED_INT||X.gpuType===Ko;if(X.isInterleavedBufferAttribute){let _e=X.data,I=_e.stride,R=X.offset;if(_e.isInstancedInterleavedBuffer){for(let z=0;z<F.locationSize;z++)d(F.location+z,_e.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let z=0;z<F.locationSize;z++)p(F.location+z);i.bindBuffer(i.ARRAY_BUFFER,J);for(let z=0;z<F.locationSize;z++)u(F.location+z,ee/F.locationSize,Q,j,I*se,(R+ee/F.locationSize*z)*se,fe)}else{if(X.isInstancedBufferAttribute){for(let _e=0;_e<F.locationSize;_e++)d(F.location+_e,X.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let _e=0;_e<F.locationSize;_e++)p(F.location+_e);i.bindBuffer(i.ARRAY_BUFFER,J);for(let _e=0;_e<F.locationSize;_e++)u(F.location+_e,ee/F.locationSize,Q,j,ee*se,ee/F.locationSize*_e*se,fe)}}else if(T!==void 0){let j=T[D];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}f()})(_,m,g,y),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:x,resetDefaultState:v,dispose:function(){x();for(let _ in n){let m=n[_];for(let g in m){let y=m[g];for(let b in y)l(y[b].object),delete y[b];delete m[g]}delete n[_]}},releaseStatesOfGeometry:function(_){if(n[_.id]===void 0)return;let m=n[_.id];for(let g in m){let y=m[g];for(let b in y)l(y[b].object),delete y[b];delete m[g]}delete n[_.id]},releaseStatesOfProgram:function(_){for(let m in n){let g=n[m];if(g[_.id]===void 0)continue;let y=g[_.id];for(let b in y)l(y[b].object),delete y[b];delete g[_.id]}},initAttributes:h,enableAttribute:p,disableUnusedAttributes:f}}function Jm(i,e,t){let n;function r(s,a,o){o!==0&&(i.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){i.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let p=0;p<o;p++)h+=a[p]*l[p];t.update(h,n,1)}}}function $m(i,e,t,n){let r;function s(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===Zn||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==yi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==ii&&!f)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:p>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function Qm(i){let e=this,t=null,n=0,r=!1,s=!1,a=new An,o=new nt,l={value:null,needsUpdate:!1};function c(h,p,d,f){let u=h!==null?h.length:0,x=null;if(u!==0){if(x=l.value,f!==!0||x===null){let v=d+4*u,_=p.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<v)&&(x=new Float32Array(v));for(let m=0,g=d;m!==u;++m,g+=4)a.copy(h[m]).applyMatrix4(_,o),a.normal.toArray(x,g),x[g+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=u,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||n!==0||r;return r=p,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,d){let f=h.clippingPlanes,u=h.clipIntersection,x=h.clipShadows,v=i.get(h);if(!r||f===null||f.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=s?0:n,m=4*_,g=v.clippingState||null;l.value=g,g=c(f,p,m,d);for(let y=0;y!==m;++y)g[y]=t[y];v.clippingState=g,this.numIntersection=u?this.numPlanes:0,this.numPlanes+=_}}}function eg(i){let e=new WeakMap;function t(r,s){return s===qo?r.mapping=dr:s===Yo&&(r.mapping=pr),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===qo||s===Yo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new ro(a.height);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var Kd=[.125,.215,.35,.446,.526,.582],la=20,vh=new na,Jd=new He,_h=null,xh=0,yh=0,Mh=!1,xr=(1+Math.sqrt(5))/2,rs=1/xr,$d=[new L(-xr,rs,0),new L(xr,rs,0),new L(-rs,0,xr),new L(rs,0,xr),new L(0,xr,-rs),new L(0,xr,rs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Gi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){_h=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_h,xh,yh),this._renderer.xr.enabled=Mh,e.scissorTest=!1,ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_h=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:ns,format:Zn,colorSpace:er,depthBuffer:!1},r=Qd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,p=a-4+1+Kd.length;for(let d=0;d<p;d++){let f=Math.pow(2,h);l.push(f);let u=1/f;d>a-4?u=Kd[d-a+4-1]:d===0&&(u=0),c.push(u);let x=1/(f-2),v=-x,_=1+x,m=[v,v,_,v,_,_,v,v,_,_,v,_],g=6,y=6,b=3,M=2,S=1,A=new Float32Array(b*y*g),E=new Float32Array(M*y*g),N=new Float32Array(S*y*g);for(let H=0;H<g;H++){let V=H%3*2/3-1,T=H>2?0:-1,D=[V,T,0,V+2/3,T,0,V+2/3,T+1,0,V,T,0,V+2/3,T+1,0,V,T+1,0];A.set(D,b*y*H),E.set(m,M*y*H);let F=[H,H,H,H,H,H];N.set(F,S*y*H)}let k=new vt;k.setAttribute("position",new wt(A,b)),k.setAttribute("uv",new wt(E,M)),k.setAttribute("faceIndex",new wt(N,S)),o.push(k),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(la),h=new L(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:la,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,r){let s=new zt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Jd),l.toneMapping=xi,l.autoClear=!1;let p=new fn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),d=new ot(new ln,p),f=!1,u=e.background;u?u.isColor&&(p.color.copy(u),e.background=null,f=!0):(p.color.copy(Jd),f=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):v===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let _=this._cubeSize;ll(r,v*_,x>2?_:0,_,_),l.setRenderTarget(r),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===dr||e.mapping===pr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ep());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ll(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$d[(r-s-1)%$d.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ot(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,u=s/f,x=isFinite(s)?1+Math.floor(3*u):la;x>la&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let v=[],_=0;for(let y=0;y<la;++y){let b=y/u,M=Math.exp(-b*b/2);v.push(M),y===0?_+=M:y<x&&(_+=2*M)}for(let y=0;y<v.length;y++)v[y]=v[y]/_;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=v,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:m}=this;p.dTheta.value=f,p.mipInt.value=m-n;let g=this._sizeLods[r];ll(t,3*g*(r>m-4?r-m+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,vh)}};function Qd(i,e,t){let n=new On(i,e,t);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ll(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ep(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function tp(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Ih(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tg(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===qo||s===Yo,o=s===dr||s===pr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Gi(i)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(p){let d=0,f=6;for(let u=0;u<f;u++)p[u]!==void 0&&d++;return d===f})(h)?(t===null&&(t=new Gi(i)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",n),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function ng(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ig(i,e,t,n){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,d=0;if(h!==null){let x=h.array;d=h.version;for(let v=0,_=x.length;v<_;v+=3){let m=x[v+0],g=x[v+1],y=x[v+2];c.push(m,g,g,y,y,m)}}else{if(p===void 0)return;{let x=p.array;d=p.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let m=v+0,g=v+1,y=v+2;c.push(m,g,g,y,y,m)}}}let f=new(dh(c)?zs:ks)(c,1);f.version=d;let u=s.get(l);u&&e.remove(u),s.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function rg(i,e,t){let n,r,s;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,r,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,r,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,o,0,c);let h=0;for(let p=0;p<c;p++)h+=l[p];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{p.multiDrawElementsInstancedWEBGL(n,l,0,r,o,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=l[f]*h[f];t.update(d,n,1)}}}function sg(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function ag(i,e,t){let n=new WeakMap,r=new pt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,p=n.get(a);if(p===void 0||p.count!==h){let A=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,u=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],m=0;d===!0&&(m=1),f===!0&&(m=2),u===!0&&(m=3);let g=a.attributes.position.count*m,y=1;g>e.maxTextureSize&&(y=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*y*4*h),M=new Bs(b,g,y,h);M.type=ii,M.needsUpdate=!0;let S=4*m;for(let E=0;E<h;E++){let N=x[E],k=v[E],H=_[E],V=g*y*4*E;for(let T=0;T<N.count;T++){let D=T*S;d===!0&&(r.fromBufferAttribute(N,T),b[V+D+0]=r.x,b[V+D+1]=r.y,b[V+D+2]=r.z,b[V+D+3]=0),f===!0&&(r.fromBufferAttribute(k,T),b[V+D+4]=r.x,b[V+D+5]=r.y,b[V+D+6]=r.z,b[V+D+7]=0),u===!0&&(r.fromBufferAttribute(H,T),b[V+D+8]=r.x,b[V+D+9]=r.y,b[V+D+10]=r.z,b[V+D+11]=H.itemSize===4?r.w:1)}}p={count:h,texture:M,size:new pe(g,y)},n.set(a,p),a.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let d=0;for(let u=0;u<l.length;u++)d+=l[u];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}}}function og(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var yp=new Yt,np=new Ws(1,1),Mp=new Bs,bp=new no,Sp=new Hs,ip=[],rp=[],sp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ip[r];if(s===void 0&&(s=new Float32Array(r),ip[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;op.set(n),i.uniformMatrix2fv(this.addr,!1,op),Gt(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),Gt(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;sp.set(n),i.uniformMatrix4fv(this.addr,!1,sp),Gt(t,n)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Sg(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),s;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),this.type===i.SAMPLER_2D_SHADOW?(np.compareFunction=hh,s=np):s=yp,t.setTexture2D(e||s,r)}function Eg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||bp,r)}function Tg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Sp,r)}function wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Mp,r)}function Ag(i,e){i.uniform1fv(this.addr,e)}function Rg(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function Cg(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function Pg(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function Ig(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lg(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dg(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ug(i,e){i.uniform1iv(this.addr,e)}function Ng(i,e){i.uniform2iv(this.addr,e)}function Fg(i,e){i.uniform3iv(this.addr,e)}function Og(i,e){i.uniform4iv(this.addr,e)}function Bg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function zg(i,e){i.uniform3uiv(this.addr,e)}function Hg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yp,s[a])}function Vg(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||bp,s[a])}function Wg(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Sp,s[a])}function Xg(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Mp,s[a])}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return pg;case 35676:return fg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return yg;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}})(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return kg;case 36295:return zg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}})(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function lp(i,e){i.seq.push(e),i.map[e.id]=e}function jg(i,e,t){let n=i.name,r=n.length;for(bh.lastIndex=0;;){let s=bh.exec(n),a=bh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){lp(t,c===void 0?new Sh(o,i,e):new Eh(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Th(o),lp(t,h)),t=h}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);jg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function cp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qg=0,hp=new nt;function up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let f=p;f<d;f++){let u=f+1;h.push(`${u===l?">":" "} ${u}: ${c[f]}`)}return h.join(`
`)})(i.getShaderSource(e),a)}return r}function Yg(i,e){let t=(function(n){ft._getMatrix(hp,ft.workingColorSpace,n);let r=`mat3( ${hp.elements.map((s=>s.toFixed(4)))} )`;switch(ft.getTransfer(n)){case Us:return[r,"LinearTransferOETF"];case gt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zg(i,e){let t;switch(e){case _d:t="Linear";break;case xd:t="Reinhard";break;case yd:t="Cineon";break;case Md:t="ACESFilmic";break;case Sd:t="AgX";break;case es:t="Neutral";break;case bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cl=new L;function Kg(){return ft.getLuminanceCoefficients(cl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${cl.x.toFixed(4)}, ${cl.y.toFixed(4)}, ${cl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ca(i){return i!==""}function dp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(Jg,Qg)}var $g=new Map;function Qg(i,e){let t=it[e];if(t===void 0){let n=$g.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return wh(t)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(e0,t0)}function t0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function n0(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(k){let H="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===Rc?H="SHADOWMAP_TYPE_PCF":k.shadowMapType===$r?H="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===ti&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(k){let H="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case dr:case pr:H="ENVMAP_TYPE_CUBE";break;case sa:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(k){let H="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===pr&&(H="ENVMAP_MODE_REFRACTION"),H})(t),p=(function(k){let H="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case md:H="ENVMAP_BLENDING_MULTIPLY";break;case gd:H="ENVMAP_BLENDING_MIX";break;case vd:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(k){let H=k.envMapCubeUVHeight;if(H===null)return null;let V=Math.log2(H)-2,T=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:T,maxMip:V}})(t),f=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)})(t),u=(function(k){let H=[];for(let V in k){let T=k[V];T!==!1&&H.push("#define "+V+" "+T)}return H.join(`
`)})(s),x=r.createProgram(),v,_,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ca).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ca).join(`
`),_.length>0&&(_+=`
`)):(v=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),_=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?it.tonemapping_pars_fragment:"",t.toneMapping!==xi?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=wh(a),a=dp(a,t),a=pp(a,t),o=wh(o),o=dp(o,t),o=pp(o,t),a=fp(a),o=fp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let g=m+v+a,y=m+_+o,b=cp(r,r.VERTEX_SHADER,g),M=cp(r,r.FRAGMENT_SHADER,y);function S(k){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(x).trim(),V=r.getShaderInfoLog(b).trim(),T=r.getShaderInfoLog(M).trim(),D=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,b,M);else{let X=up(r,b,"vertex"),j=up(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+H+`
`+X+`
`+j)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):V!==""&&T!==""||(F=!1);F&&(k.diagnostics={runnable:D,programLog:H,vertexShader:{log:V,prefix:v},fragmentShader:{log:T,prefix:_}})}r.deleteShader(b),r.deleteShader(M),A=new ss(r,x),E=(function(H,V){let T={},D=H.getProgramParameter(V,H.ACTIVE_ATTRIBUTES);for(let F=0;F<D;F++){let X=H.getActiveAttrib(V,F),j=X.name,ee=1;X.type===H.FLOAT_MAT2&&(ee=2),X.type===H.FLOAT_MAT3&&(ee=3),X.type===H.FLOAT_MAT4&&(ee=4),T[j]={type:X.type,location:H.getAttribLocation(V,j),locationSize:ee}}return T})(r,x)}let A,E;r.attachShader(x,b),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x),this.getUniforms=function(){return A===void 0&&S(this),A},this.getAttributes=function(){return E===void 0&&S(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(x,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var i0=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=i0++,this.code=e,this.usedTimes=0}};function r0(i,e,t,n,r,s,a){let o=new Xr,l=new Ah,c=new Set,h=[],p=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}return{getParameters:function(v,_,m,g,y){let b=g.fog,M=y.geometry,S=v.isMeshStandardMaterial?g.environment:null,A=(v.isMeshStandardMaterial?t:e).get(v.envMap||S),E=A&&A.mapping===sa?A.image.height:null,N=u[v.type];v.precision!==null&&(f=r.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let k=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,H=k!==void 0?k.length:0,V,T,D,F,X=0;if(M.morphAttributes.position!==void 0&&(X=1),M.morphAttributes.normal!==void 0&&(X=2),M.morphAttributes.color!==void 0&&(X=3),N){let Bt=ri[N];V=Bt.vertexShader,T=Bt.fragmentShader}else V=v.vertexShader,T=v.fragmentShader,l.update(v),D=l.getVertexShaderID(v),F=l.getFragmentShaderID(v);let j=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),re=y.isInstancedMesh===!0,J=y.isBatchedMesh===!0,Q=!!v.map,se=!!v.matcap,fe=!!A,_e=!!v.aoMap,I=!!v.lightMap,R=!!v.bumpMap,z=!!v.normalMap,G=!!v.displacementMap,U=!!v.emissiveMap,B=!!v.metalnessMap,w=!!v.roughnessMap,O=v.anisotropy>0,Y=v.clearcoat>0,oe=v.dispersion>0,Z=v.iridescence>0,le=v.sheen>0,ae=v.transmission>0,de=O&&!!v.anisotropyMap,Ae=Y&&!!v.clearcoatMap,Ce=Y&&!!v.clearcoatNormalMap,Oe=Y&&!!v.clearcoatRoughnessMap,Be=Z&&!!v.iridescenceMap,Ze=Z&&!!v.iridescenceThicknessMap,ke=le&&!!v.sheenColorMap,Le=le&&!!v.sheenRoughnessMap,We=!!v.specularMap,rt=!!v.specularColorMap,tt=!!v.specularIntensityMap,Pe=ae&&!!v.transmissionMap,$e=ae&&!!v.thicknessMap,lt=!!v.gradientMap,Vt=!!v.alphaMap,Kt=v.alphaTest>0,It=!!v.alphaHash,Jt=!!v.extensions,bn=xi;v.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(bn=i.toneMapping));let W={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:T,defines:v.defines,customVertexShaderID:D,customFragmentShaderID:F,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:J,batchingColor:J&&y._colorsTexture!==null,instancing:re,instancingColor:re&&y.instanceColor!==null,instancingMorph:re&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:er,alphaToCoverage:!!v.alphaToCoverage,map:Q,matcap:se,envMap:fe,envMapMode:fe&&A.mapping,envMapCubeUVHeight:E,aoMap:_e,lightMap:I,bumpMap:R,normalMap:z,displacementMap:d&&G,emissiveMap:U,normalMapObjectSpace:z&&v.normalMapType===Ld,normalMapTangentSpace:z&&v.normalMapType===Id,metalnessMap:B,roughnessMap:w,anisotropy:O,anisotropyMap:de,clearcoat:Y,clearcoatMap:Ae,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Oe,dispersion:oe,iridescence:Z,iridescenceMap:Be,iridescenceThicknessMap:Ze,sheen:le,sheenColorMap:ke,sheenRoughnessMap:Le,specularMap:We,specularColorMap:rt,specularIntensityMap:tt,transmission:ae,transmissionMap:Pe,thicknessMap:$e,gradientMap:lt,opaque:v.transparent===!1&&v.blending===ur&&v.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Kt,alphaHash:It,combine:v.combine,mapUv:Q&&x(v.map.channel),aoMapUv:_e&&x(v.aoMap.channel),lightMapUv:I&&x(v.lightMap.channel),bumpMapUv:R&&x(v.bumpMap.channel),normalMapUv:z&&x(v.normalMap.channel),displacementMapUv:G&&x(v.displacementMap.channel),emissiveMapUv:U&&x(v.emissiveMap.channel),metalnessMapUv:B&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:de&&x(v.anisotropyMap.channel),clearcoatMapUv:Ae&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(v.sheenRoughnessMap.channel),specularMapUv:We&&x(v.specularMap.channel),specularColorMapUv:rt&&x(v.specularColorMap.channel),specularIntensityMapUv:tt&&x(v.specularIntensityMap.channel),transmissionMapUv:Pe&&x(v.transmissionMap.channel),thicknessMapUv:$e&&x(v.thicknessMap.channel),alphaMapUv:Vt&&x(v.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(z||O),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(Q||Vt),fog:!!b,useFog:v.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:ee,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:X,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:bn,decodeVideoTexture:Q&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===gt,decodeVideoTextureEmissive:U&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ni,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W},getProgramCacheKey:function(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let m in v.defines)_.push(m),_.push(v.defines[m]);return v.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapCubeUVHeight),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.morphAttributeCount),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(_,v),(function(m,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),m.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),m.push(o.mask)})(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()},getUniforms:function(v){let _=u[v.type],m;if(_){let g=ri[_];m=Xd.clone(g.uniforms)}else m=v.uniforms;return m},acquireProgram:function(v,_){let m;for(let g=0,y=h.length;g<y;g++){let b=h[g];if(b.cacheKey===_){m=b,++m.usedTimes;break}}return m===void 0&&(m=new n0(i,_,v,s),h.push(m)),m},releaseProgram:function(v){if(--v.usedTimes==0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}},releaseShaderCache:function(v){l.remove(v)},programs:h,dispose:function(){l.dispose()}}}function s0(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function a0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vp(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,l,c,h,p){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:p},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=p),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,l,c,h,p){let d=s(a,o,l,c,h,p);l.transmission>0?n.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,p){let d=s(a,o,l,c,h,p);l.transmission>0?n.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||a0),n.length>1&&n.sort(o||gp),r.length>1&&r.sort(o||gp)}}}function o0(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new vp,i.set(e,[r])):t>=n.length?(r=new vp,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function l0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new He};break;case"SpotLight":t={position:new L,direction:new L,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new L,halfWidth:new L,halfHeight:new L}}return i[e.id]=t,t}}}var c0=0;function h0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u0(i){let e=new l0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new L);let r=new L,s=new at,a=new at;return{setup:function(o){let l=0,c=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,d=0,f=0,u=0,x=0,v=0,_=0,m=0,g=0,y=0,b=0;o.sort(h0);for(let S=0,A=o.length;S<A;S++){let E=o[S],N=E.color,k=E.intensity,H=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)l+=N.r*k,c+=N.g*k,h+=N.b*k;else if(E.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(E.sh.coefficients[T],k);b++}else if(E.isDirectionalLight){let T=e.get(E);if(T.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let D=E.shadow,F=t.get(E);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=E.shadow.matrix,v++}n.directional[p]=T,p++}else if(E.isSpotLight){let T=e.get(E);T.position.setFromMatrixPosition(E.matrixWorld),T.color.copy(N).multiplyScalar(k),T.distance=H,T.coneCos=Math.cos(E.angle),T.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),T.decay=E.decay,n.spot[f]=T;let D=E.shadow;if(E.map&&(n.spotLightMap[g]=E.map,g++,D.updateMatrices(E),E.castShadow&&y++),n.spotLightMatrix[f]=D.matrix,E.castShadow){let F=t.get(E);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,n.spotShadow[f]=F,n.spotShadowMap[f]=V,m++}f++}else if(E.isRectAreaLight){let T=e.get(E);T.color.copy(N).multiplyScalar(k),T.halfWidth.set(.5*E.width,0,0),T.halfHeight.set(0,.5*E.height,0),n.rectArea[u]=T,u++}else if(E.isPointLight){let T=e.get(E);if(T.color.copy(E.color).multiplyScalar(E.intensity),T.distance=E.distance,T.decay=E.decay,E.castShadow){let D=E.shadow,F=t.get(E);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,F.shadowCameraNear=D.camera.near,F.shadowCameraFar=D.camera.far,n.pointShadow[d]=F,n.pointShadowMap[d]=V,n.pointShadowMatrix[d]=E.shadow.matrix,_++}n.point[d]=T,d++}else if(E.isHemisphereLight){let T=e.get(E);T.skyColor.copy(E.color).multiplyScalar(k),T.groundColor.copy(E.groundColor).multiplyScalar(k),n.hemi[x]=T,x++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===p&&M.pointLength===d&&M.spotLength===f&&M.rectAreaLength===u&&M.hemiLength===x&&M.numDirectionalShadows===v&&M.numPointShadows===_&&M.numSpotShadows===m&&M.numSpotMaps===g&&M.numLightProbes===b||(n.directional.length=p,n.spot.length=f,n.rectArea.length=u,n.point.length=d,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=m+g-y,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=b,M.directionalLength=p,M.pointLength=d,M.spotLength=f,M.rectAreaLength=u,M.hemiLength=x,M.numDirectionalShadows=v,M.numPointShadows=_,M.numSpotShadows=m,M.numSpotMaps=g,M.numLightProbes=b,n.version=c0++)},setupView:function(o,l){let c=0,h=0,p=0,d=0,f=0,u=l.matrixWorldInverse;for(let x=0,v=o.length;x<v;x++){let _=o[x];if(_.isDirectionalLight){let m=n.directional[c];m.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(u),c++}else if(_.isSpotLight){let m=n.spot[p];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(u),m.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(u),p++}else if(_.isRectAreaLight){let m=n.rectArea[d];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(u),a.identity(),s.copy(_.matrixWorld),s.premultiply(u),a.extractRotation(s),m.halfWidth.set(.5*_.width,0,0),m.halfHeight.set(0,.5*_.height,0),m.halfWidth.applyMatrix4(a),m.halfHeight.applyMatrix4(a),d++}else if(_.isPointLight){let m=n.point[h];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(u),h++}else if(_.isHemisphereLight){let m=n.hemi[f];m.direction.setFromMatrixPosition(_.matrixWorld),m.direction.transformDirection(u),f++}}},state:n}}function _p(i){let e=new u0(i),t=[],n=[],r={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,n.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function d0(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),s;return r===void 0?(s=new _p(i),e.set(t,[s])):n>=r.length?(s=new _p(i),r.push(s)):s=r[n],s},dispose:function(){e=new WeakMap}}}function p0(i,e,t){let n=new nr,r=new pe,s=new pe,a=new pt,o=new Jr({depthPacking:sl}),l=new Ro,c={},h=t.maxTextureSize,p={[Bi]:nn,[nn]:Bi,[ni]:ni},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let u=new vt;u.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(u,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let _=this.type;function m(M,S){let A=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new On(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,A,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,A,f,x,null)}function g(M,S,A,E){let N=null,k=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)N=k;else if(N=A.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let H=N.uuid,V=S.uuid,T=c[H];T===void 0&&(T={},c[H]=T);let D=T[V];D===void 0&&(D=N.clone(),T[V]=D,S.addEventListener("dispose",b)),N=D}return N.visible=S.visible,N.wireframe=S.wireframe,N.side=E===ti?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:p[S.side],N.alphaMap=S.alphaMap,N.alphaTest=S.alphaTest,N.map=S.map,N.clipShadows=S.clipShadows,N.clippingPlanes=S.clippingPlanes,N.clipIntersection=S.clipIntersection,N.displacementMap=S.displacementMap,N.displacementScale=S.displacementScale,N.displacementBias=S.displacementBias,N.wireframeLinewidth=S.wireframeLinewidth,N.linewidth=S.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(i.properties.get(N).light=A),N}function y(M,S,A,E,N){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===ti)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let H=e.update(M),V=M.material;if(Array.isArray(V)){let T=H.groups;for(let D=0,F=T.length;D<F;D++){let X=T[D],j=V[X.materialIndex];if(j&&j.visible){let ee=g(M,j,E,N);M.onBeforeShadow(i,M,S,A,H,ee,X),i.renderBufferDirect(A,null,H,ee,M,X),M.onAfterShadow(i,M,S,A,H,ee,X)}}}else if(V.visible){let T=g(M,V,E,N);M.onBeforeShadow(i,M,S,A,H,T,null),i.renderBufferDirect(A,null,H,T,M,null),M.onAfterShadow(i,M,S,A,H,T,null)}}let k=M.children;for(let H=0,V=k.length;H<V;H++)y(k[H],S,A,E,N)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let A=c[S],E=M.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}this.render=function(M,S,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;let E=i.getRenderTarget(),N=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ki),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=_!==ti&&this.type===ti,T=_===ti&&this.type!==ti;for(let D=0,F=M.length;D<F;D++){let X=M[D],j=X.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let ee=j.getFrameExtents();if(r.multiply(ee),s.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ee.x),r.x=s.x*ee.x,j.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ee.y),r.y=s.y*ee.y,j.mapSize.y=s.y)),j.map===null||V===!0||T===!0){let J=this.type!==ti?{minFilter:Fn,magFilter:Fn}:{};j.map!==null&&j.map.dispose(),j.map=new On(r.x,r.y,J),j.map.texture.name=X.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let re=j.getViewportCount();for(let J=0;J<re;J++){let Q=j.getViewport(J);a.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),H.viewport(a),j.updateMatrices(X,J),n=j.getFrustum(),y(S,A,j.camera,X,this.type)}j.isPointLightShadow!==!0&&this.type===ti&&m(j,A),j.needsUpdate=!1}_=this.type,v.needsUpdate=!1,i.setRenderTarget(E,N,k)}}var f0={[zo]:Ho,[Go]:Xo,[Vo]:jo,[ra]:Wo,[Ho]:zo,[Xo]:Go,[jo]:Vo,[Wo]:ra};function m0(i,e){let t=new function(){let w=!1,O=new pt,Y=null,oe=new pt(0,0,0,0);return{setMask:function(Z){Y===Z||w||(i.colorMask(Z,Z,Z,Z),Y=Z)},setLocked:function(Z){w=Z},setClear:function(Z,le,ae,de,Ae){Ae===!0&&(Z*=de,le*=de,ae*=de),O.set(Z,le,ae,de),oe.equals(O)===!1&&(i.clearColor(Z,le,ae,de),oe.copy(O))},reset:function(){w=!1,Y=null,oe.set(-1,0,0,0)}}},n=new function(){let w=!1,O=!1,Y=null,oe=null,Z=null;return{setReversed:function(le){if(O!==le){let ae=e.get("EXT_clip_control");O?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let de=Z;Z=null,this.setClear(de)}O=le},getReversed:function(){return O},setTest:function(le){le?fe(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(le){Y===le||w||(i.depthMask(le),Y=le)},setFunc:function(le){if(O&&(le=f0[le]),oe!==le){switch(le){case zo:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=le}},setLocked:function(le){w=le},setClear:function(le){Z!==le&&(O&&(le=1-le),i.clearDepth(le),Z=le)},reset:function(){w=!1,Y=null,oe=null,Z=null,O=!1}}},r=new function(){let w=!1,O=null,Y=null,oe=null,Z=null,le=null,ae=null,de=null,Ae=null;return{setTest:function(Ce){w||(Ce?fe(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Ce){O===Ce||w||(i.stencilMask(Ce),O=Ce)},setFunc:function(Ce,Oe,Be){Y===Ce&&oe===Oe&&Z===Be||(i.stencilFunc(Ce,Oe,Be),Y=Ce,oe=Oe,Z=Be)},setOp:function(Ce,Oe,Be){le===Ce&&ae===Oe&&de===Be||(i.stencilOp(Ce,Oe,Be),le=Ce,ae=Oe,de=Be)},setLocked:function(Ce){w=Ce},setClear:function(Ce){Ae!==Ce&&(i.clearStencil(Ce),Ae=Ce)},reset:function(){w=!1,O=null,Y=null,oe=null,Z=null,le=null,ae=null,de=null,Ae=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],p=null,d=!1,f=null,u=null,x=null,v=null,_=null,m=null,g=null,y=new He(0,0,0),b=0,M=!1,S=null,A=null,E=null,N=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,T=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=T>=1):D.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=T>=2);let F=null,X={},j=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),re=new pt().fromArray(j),J=new pt().fromArray(ee);function Q(w,O,Y,oe){let Z=new Uint8Array(4),le=i.createTexture();i.bindTexture(w,le),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<Y;ae++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(O+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return le}let se={};function fe(w){o[w]!==!0&&(i.enable(w),o[w]=!0)}function _e(w){o[w]!==!1&&(i.disable(w),o[w]=!1)}se[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),fe(i.DEPTH_TEST),n.setFunc(ra),G(!1),U(Ac),fe(i.CULL_FACE),z(ki);let I={[Qr]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};I[$u]=i.MIN,I[Qu]=i.MAX;let R={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[rd]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[sd]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(w,O,Y,oe,Z,le,ae,de,Ae,Ce){if(w!==ki){if(d===!1&&(fe(i.BLEND),d=!0),w===Zu)Z=Z||O,le=le||Y,ae=ae||oe,O===u&&Z===_||(i.blendEquationSeparate(I[O],I[Z]),u=O,_=Z),Y===x&&oe===v&&le===m&&ae===g||(i.blendFuncSeparate(R[Y],R[oe],R[le],R[ae]),x=Y,v=oe,m=le,g=ae),de.equals(y)!==!1&&Ae===b||(i.blendColor(de.r,de.g,de.b,Ae),y.copy(de),b=Ae),f=w,M=!1;else if(w!==f||Ce!==M){if(u===Qr&&_===Qr||(i.blendEquation(i.FUNC_ADD),u=Qr,_=Qr),Ce)switch(w){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}x=null,v=null,m=null,g=null,y.set(0,0,0),b=0,f=w,M=Ce}}else d===!0&&(_e(i.BLEND),d=!1)}function G(w){S!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),S=w)}function U(w){w!==qu?(fe(i.CULL_FACE),w!==A&&(w===Ac?i.cullFace(i.BACK):w===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),A=w}function B(w,O,Y){w?(fe(i.POLYGON_OFFSET_FILL),N===O&&k===Y||(i.polygonOffset(O,Y),N=O,k=Y)):_e(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:fe,disable:_e,bindFramebuffer:function(w,O){return l[w]!==O&&(i.bindFramebuffer(w,O),l[w]=O,w===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=O),w===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(w,O){let Y=h,oe=!1;if(w){Y=c.get(O),Y===void 0&&(Y=[],c.set(O,Y));let Z=w.textures;if(Y.length!==Z.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let le=0,ae=Z.length;le<ae;le++)Y[le]=i.COLOR_ATTACHMENT0+le;Y.length=Z.length,oe=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,oe=!0);oe&&i.drawBuffers(Y)},useProgram:function(w){return p!==w&&(i.useProgram(w),p=w,!0)},setBlending:z,setMaterial:function(w,O){w.side===ni?_e(i.CULL_FACE):fe(i.CULL_FACE);let Y=w.side===nn;O&&(Y=!Y),G(Y),w.blending===ur&&w.transparent===!1?z(ki):z(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),n.setFunc(w.depthFunc),n.setTest(w.depthTest),n.setMask(w.depthWrite),t.setMask(w.colorWrite);let oe=w.stencilWrite;r.setTest(oe),oe&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),B(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:G,setCullFace:U,setLineWidth:function(w){w!==E&&(V&&i.lineWidth(w),E=w)},setPolygonOffset:B,setScissorTest:function(w){w?fe(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=i.TEXTURE0+H-1),F!==w&&(i.activeTexture(w),F=w)},bindTexture:function(w,O,Y){Y===void 0&&(Y=F===null?i.TEXTURE0+H-1:F);let oe=X[Y];oe===void 0&&(oe={type:void 0,texture:void 0},X[Y]=oe),oe.type===w&&oe.texture===O||(F!==Y&&(i.activeTexture(Y),F=Y),i.bindTexture(w,O||se[w]),oe.type=w,oe.texture=O)},unbindTexture:function(){let w=X[F];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,O){let Y=a.get(O);Y===void 0&&(Y=new WeakMap,a.set(O,Y));let oe=Y.get(w);oe===void 0&&(oe=i.getUniformBlockIndex(O,w.name),Y.set(w,oe))},uniformBlockBinding:function(w,O){let Y=a.get(O).get(w);s.get(O)!==Y&&(i.uniformBlockBinding(O,Y,w.__bindingPointIndex),s.set(O,Y))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){re.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),re.copy(w))},viewport:function(w){J.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),J.copy(w))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},F=null,X={},l={},c=new WeakMap,h=[],p=null,d=!1,f=null,u=null,x=null,v=null,_=null,m=null,g=null,y=new He(0,0,0),b=0,M=!1,S=null,A=null,E=null,N=null,k=null,re.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function g0(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,p,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,R){return f?new OffscreenCanvas(I,R):Fs("canvas")}function x(I,R,z){let G=1,U=_e(I);if((U.width>z||U.height>z)&&(G=z/Math.max(U.width,U.height)),G<1){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let B=Math.floor(G*U.width),w=Math.floor(G*U.height);p===void 0&&(p=u(B,w));let O=R?u(B,w):p;return O.width=B,O.height=w,O.getContext("2d").drawImage(I,0,0,B,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+B+"x"+w+")."),O}return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),I}return I}function v(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function m(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(I,R,z,G,U=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let B=R;if(R===i.RED&&(z===i.FLOAT&&(B=i.R32F),z===i.HALF_FLOAT&&(B=i.R16F),z===i.UNSIGNED_BYTE&&(B=i.R8)),R===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(B=i.R8UI),z===i.UNSIGNED_SHORT&&(B=i.R16UI),z===i.UNSIGNED_INT&&(B=i.R32UI),z===i.BYTE&&(B=i.R8I),z===i.SHORT&&(B=i.R16I),z===i.INT&&(B=i.R32I)),R===i.RG&&(z===i.FLOAT&&(B=i.RG32F),z===i.HALF_FLOAT&&(B=i.RG16F),z===i.UNSIGNED_BYTE&&(B=i.RG8)),R===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(B=i.RG8UI),z===i.UNSIGNED_SHORT&&(B=i.RG16UI),z===i.UNSIGNED_INT&&(B=i.RG32UI),z===i.BYTE&&(B=i.RG8I),z===i.SHORT&&(B=i.RG16I),z===i.INT&&(B=i.RG32I)),R===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(B=i.RGB8UI),z===i.UNSIGNED_SHORT&&(B=i.RGB16UI),z===i.UNSIGNED_INT&&(B=i.RGB32UI),z===i.BYTE&&(B=i.RGB8I),z===i.SHORT&&(B=i.RGB16I),z===i.INT&&(B=i.RGB32I)),R===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),z===i.UNSIGNED_INT&&(B=i.RGBA32UI),z===i.BYTE&&(B=i.RGBA8I),z===i.SHORT&&(B=i.RGBA16I),z===i.INT&&(B=i.RGBA32I)),R===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),R===i.RGBA){let w=U?Us:ft.getTransfer(G);z===i.FLOAT&&(B=i.RGBA32F),z===i.HALF_FLOAT&&(B=i.RGBA16F),z===i.UNSIGNED_BYTE&&(B=w===gt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return B!==i.R16F&&B!==i.R32F&&B!==i.RG16F&&B!==i.RG32F&&B!==i.RGBA16F&&B!==i.RGBA32F||e.get("EXT_color_buffer_float"),B}function y(I,R){let z;return I?R===null||R===Hi||R===is?z=i.DEPTH24_STENCIL8:R===ii?z=i.DEPTH32F_STENCIL8:R===ts&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Hi||R===is?z=i.DEPTH_COMPONENT24:R===ii?z=i.DEPTH_COMPONENT32F:R===ts&&(z=i.DEPTH_COMPONENT16),z}function b(I,R){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fn&&I.minFilter!==Qn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function M(I){let R=I.target;R.removeEventListener("dispose",M),(function(z){let G=n.get(z);if(G.__webglInit===void 0)return;let U=z.source,B=d.get(U);if(B){let w=B[G.__cacheKey];w.usedTimes--,w.usedTimes===0&&A(z),Object.keys(B).length===0&&d.delete(U)}n.remove(z)})(R),R.isVideoTexture&&h.delete(R)}function S(I){let R=I.target;R.removeEventListener("dispose",S),(function(z){let G=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(G.__webglFramebuffer[B]))for(let w=0;w<G.__webglFramebuffer[B].length;w++)i.deleteFramebuffer(G.__webglFramebuffer[B][w]);else i.deleteFramebuffer(G.__webglFramebuffer[B]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[B])}else{if(Array.isArray(G.__webglFramebuffer))for(let B=0;B<G.__webglFramebuffer.length;B++)i.deleteFramebuffer(G.__webglFramebuffer[B]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let B=0;B<G.__webglColorRenderbuffer.length;B++)G.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[B]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let U=z.textures;for(let B=0,w=U.length;B<w;B++){let O=n.get(U[B]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(U[B])}n.remove(z)})(R)}function A(I){let R=n.get(I);i.deleteTexture(R.__webglTexture);let z=I.source;delete d.get(z)[R.__cacheKey],a.memory.textures--}let E=0;function N(I,R){let z=n.get(I);if(I.isVideoTexture&&(function(G){let U=a.render.frame;h.get(G)!==U&&(h.set(G,U),G.update())})(I),I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){let G=I.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void F(z,I,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+R)}let k={[Nn]:i.REPEAT,[Gr]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},H={[Fn]:i.NEAREST,[Ed]:i.NEAREST_MIPMAP_NEAREST,[aa]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[fr]:i.LINEAR_MIPMAP_LINEAR},V={[Dd]:i.NEVER,[kd]:i.ALWAYS,[Ud]:i.LESS,[hh]:i.LEQUAL,[Nd]:i.EQUAL,[Bd]:i.GEQUAL,[Fd]:i.GREATER,[Od]:i.NOTEQUAL};function T(I,R){if(R.type!==ii||e.has("OES_texture_float_linear")!==!1||R.magFilter!==Qn&&R.magFilter!==Zo&&R.magFilter!==aa&&R.magFilter!==fr&&R.minFilter!==Qn&&R.minFilter!==Zo&&R.minFilter!==aa&&R.minFilter!==fr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,k[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,k[R.wrapT]),I!==i.TEXTURE_3D&&I!==i.TEXTURE_2D_ARRAY||i.texParameteri(I,i.TEXTURE_WRAP_R,k[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,H[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,H[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,V[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Fn||R.minFilter!==aa&&R.minFilter!==fr||R.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function D(I,R){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",M));let G=R.source,U=d.get(G);U===void 0&&(U={},d.set(G,U));let B=(function(w){let O=[];return O.push(w.wrapS),O.push(w.wrapT),O.push(w.wrapR||0),O.push(w.magFilter),O.push(w.minFilter),O.push(w.anisotropy),O.push(w.internalFormat),O.push(w.format),O.push(w.type),O.push(w.generateMipmaps),O.push(w.premultiplyAlpha),O.push(w.flipY),O.push(w.unpackAlignment),O.push(w.colorSpace),O.join()})(R);if(B!==I.__cacheKey){U[B]===void 0&&(U[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),U[B].usedTimes++;let w=U[I.__cacheKey];w!==void 0&&(U[I.__cacheKey].usedTimes--,w.usedTimes===0&&A(R)),I.__cacheKey=B,I.__webglTexture=U[B].texture}return z}function F(I,R,z){let G=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(G=i.TEXTURE_3D);let U=D(I,R),B=R.source;t.bindTexture(G,I.__webglTexture,i.TEXTURE0+z);let w=n.get(B);if(B.version!==w.__version||U===!0){t.activeTexture(i.TEXTURE0+z);let O=ft.getPrimaries(ft.workingColorSpace),Y=R.colorSpace===Mi?null:ft.getPrimaries(R.colorSpace),oe=R.colorSpace===Mi||O===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Z=x(R.image,!1,r.maxTextureSize);Z=fe(R,Z);let le=s.convert(R.format,R.colorSpace),ae=s.convert(R.type),de,Ae=g(R.internalFormat,le,ae,R.colorSpace,R.isVideoTexture);T(G,R);let Ce=R.mipmaps,Oe=R.isVideoTexture!==!0,Be=w.__version===void 0||U===!0,Ze=B.dataReady,ke=b(R,Z);if(R.isDepthTexture)Ae=y(R.format===Qi,R.type),Be&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Ae,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,Ae,Z.width,Z.height,0,le,ae,null));else if(R.isDataTexture)if(Ce.length>0){Oe&&Be&&t.texStorage2D(i.TEXTURE_2D,ke,Ae,Ce[0].width,Ce[0].height);for(let Le=0,We=Ce.length;Le<We;Le++)de=Ce[Le],Oe?Ze&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,de.width,de.height,le,ae,de.data):t.texImage2D(i.TEXTURE_2D,Le,Ae,de.width,de.height,0,le,ae,de.data);R.generateMipmaps=!1}else Oe?(Be&&t.texStorage2D(i.TEXTURE_2D,ke,Ae,Z.width,Z.height),Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Z.width,Z.height,le,ae,Z.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,Z.width,Z.height,0,le,ae,Z.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Oe&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Ae,Ce[0].width,Ce[0].height,Z.depth);for(let Le=0,We=Ce.length;Le<We;Le++)if(de=Ce[Le],R.format!==Zn)if(le!==null)if(Oe){if(Ze)if(R.layerUpdates.size>0){let rt=gh(de.width,de.height,R.format,R.type);for(let tt of R.layerUpdates){let Pe=de.data.subarray(tt*rt/de.data.BYTES_PER_ELEMENT,(tt+1)*rt/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,tt,de.width,de.height,1,le,Pe)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,de.width,de.height,Z.depth,le,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,Ae,de.width,de.height,Z.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,de.width,de.height,Z.depth,le,ae,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,Ae,de.width,de.height,Z.depth,0,le,ae,de.data)}else{Oe&&Be&&t.texStorage2D(i.TEXTURE_2D,ke,Ae,Ce[0].width,Ce[0].height);for(let Le=0,We=Ce.length;Le<We;Le++)de=Ce[Le],R.format!==Zn?le!==null?Oe?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,de.width,de.height,le,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,Ae,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?Ze&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,de.width,de.height,le,ae,de.data):t.texImage2D(i.TEXTURE_2D,Le,Ae,de.width,de.height,0,le,ae,de.data)}else if(R.isDataArrayTexture)if(Oe){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Ae,Z.width,Z.height,Z.depth),Ze)if(R.layerUpdates.size>0){let Le=gh(Z.width,Z.height,R.format,R.type);for(let We of R.layerUpdates){let rt=Z.data.subarray(We*Le/Z.data.BYTES_PER_ELEMENT,(We+1)*Le/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,Z.width,Z.height,1,le,ae,rt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,ae,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,Z.width,Z.height,Z.depth,0,le,ae,Z.data);else if(R.isData3DTexture)Oe?(Be&&t.texStorage3D(i.TEXTURE_3D,ke,Ae,Z.width,Z.height,Z.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,ae,Z.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,Z.width,Z.height,Z.depth,0,le,ae,Z.data);else if(R.isFramebufferTexture){if(Be)if(Oe)t.texStorage2D(i.TEXTURE_2D,ke,Ae,Z.width,Z.height);else{let Le=Z.width,We=Z.height;for(let rt=0;rt<ke;rt++)t.texImage2D(i.TEXTURE_2D,rt,Ae,Le,We,0,le,ae,null),Le>>=1,We>>=1}}else if(Ce.length>0){if(Oe&&Be){let Le=_e(Ce[0]);t.texStorage2D(i.TEXTURE_2D,ke,Ae,Le.width,Le.height)}for(let Le=0,We=Ce.length;Le<We;Le++)de=Ce[Le],Oe?Ze&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,le,ae,de):t.texImage2D(i.TEXTURE_2D,Le,Ae,le,ae,de);R.generateMipmaps=!1}else if(Oe){if(Be){let Le=_e(Z);t.texStorage2D(i.TEXTURE_2D,ke,Ae,Le.width,Le.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,ae,Z)}else t.texImage2D(i.TEXTURE_2D,0,Ae,le,ae,Z);v(R)&&_(G),w.__version=B.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function X(I,R,z,G,U,B){let w=s.convert(z.format,z.colorSpace),O=s.convert(z.type),Y=g(z.internalFormat,w,O,z.colorSpace),oe=n.get(R),Z=n.get(z);if(Z.__renderTarget=R,!oe.__hasExternalTextures){let le=Math.max(1,R.width>>B),ae=Math.max(1,R.height>>B);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?t.texImage3D(U,B,Y,le,ae,R.depth,0,w,O,null):t.texImage2D(U,B,Y,le,ae,0,w,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),se(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,U,Z.__webglTexture,0,Q(R)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,U,Z.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(I,R,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){let G=R.depthTexture,U=G&&G.isDepthTexture?G.type:null,B=y(R.stencilBuffer,U),w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=Q(R);se(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,B,R.width,R.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,B,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,B,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,w,i.RENDERBUFFER,I)}else{let G=R.textures;for(let U=0;U<G.length;U++){let B=G[U],w=s.convert(B.format,B.colorSpace),O=s.convert(B.type),Y=g(B.internalFormat,w,O,B.colorSpace),oe=Q(R);z&&se(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Y,R.width,R.height):se(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Y,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Y,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(I){let R=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let G=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),G){let U=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,G.removeEventListener("dispose",U)};G.addEventListener("dispose",U),R.__depthDisposeCallback=U}R.__boundDepthTexture=G}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(G,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,G),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(U.depthTexture);B.__renderTarget=U,B.__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),N(U.depthTexture,0);let w=B.__webglTexture,O=Q(U);if(U.depthTexture.format===Vr)se(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,w,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,w,0);else{if(U.depthTexture.format!==Qi)throw new Error("Unknown depthTexture format");se(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,w,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,w,0)}})(R.__webglFramebuffer,I)}else if(z){R.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[G]),R.__webglDepthbuffer[G]===void 0)R.__webglDepthbuffer[G]=i.createRenderbuffer(),j(R.__webglDepthbuffer[G],I,!1);else{let U=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=R.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,B)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),j(R.__webglDepthbuffer,I,!1);else{let G=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,U)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let re=[],J=[];function Q(I){return Math.min(r.maxSamples,I.samples)}function se(I){let R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function fe(I,R){let z=I.colorSpace,G=I.format,U=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==er&&z!==Mi&&(ft.getTransfer(z)===gt?G===Zn&&U===yi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),R}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=function(){let I=E;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),E+=1,I},this.resetTextureUnits=function(){E=0},this.setTexture2D=N,this.setTexture2DArray=function(I,R){let z=n.get(I);I.version>0&&z.__version!==I.version?F(z,I,R):t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+R)},this.setTexture3D=function(I,R){let z=n.get(I);I.version>0&&z.__version!==I.version?F(z,I,R):t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+R)},this.setTextureCube=function(I,R){let z=n.get(I);I.version>0&&z.__version!==I.version?(function(G,U,B){if(U.image.length!==6)return;let w=D(G,U),O=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+B);let Y=n.get(O);if(O.version!==Y.__version||w===!0){t.activeTexture(i.TEXTURE0+B);let oe=ft.getPrimaries(ft.workingColorSpace),Z=U.colorSpace===Mi?null:ft.getPrimaries(U.colorSpace),le=U.colorSpace===Mi||oe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ae=U.isCompressedTexture||U.image[0].isCompressedTexture,de=U.image[0]&&U.image[0].isDataTexture,Ae=[];for(let Pe=0;Pe<6;Pe++)Ae[Pe]=ae||de?de?U.image[Pe].image:U.image[Pe]:x(U.image[Pe],!0,r.maxCubemapSize),Ae[Pe]=fe(U,Ae[Pe]);let Ce=Ae[0],Oe=s.convert(U.format,U.colorSpace),Be=s.convert(U.type),Ze=g(U.internalFormat,Oe,Be,U.colorSpace),ke=U.isVideoTexture!==!0,Le=Y.__version===void 0||w===!0,We=O.dataReady,rt,tt=b(U,Ce);if(T(i.TEXTURE_CUBE_MAP,U),ae){ke&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ze,Ce.width,Ce.height);for(let Pe=0;Pe<6;Pe++){rt=Ae[Pe].mipmaps;for(let $e=0;$e<rt.length;$e++){let lt=rt[$e];U.format!==Zn?Oe!==null?ke?We&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e,0,0,lt.width,lt.height,Oe,lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e,Ze,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e,0,0,lt.width,lt.height,Oe,Be,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e,Ze,lt.width,lt.height,0,Oe,Be,lt.data)}}}else{if(rt=U.mipmaps,ke&&Le){rt.length>0&&tt++;let Pe=_e(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ze,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(de){ke?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ae[Pe].width,Ae[Pe].height,Oe,Be,Ae[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ze,Ae[Pe].width,Ae[Pe].height,0,Oe,Be,Ae[Pe].data);for(let $e=0;$e<rt.length;$e++){let lt=rt[$e].image[Pe].image;ke?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e+1,0,0,lt.width,lt.height,Oe,Be,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e+1,Ze,lt.width,lt.height,0,Oe,Be,lt.data)}}else{ke?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Oe,Be,Ae[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ze,Oe,Be,Ae[Pe]);for(let $e=0;$e<rt.length;$e++){let lt=rt[$e];ke?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e+1,0,0,Oe,Be,lt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,$e+1,Ze,Oe,Be,lt.image[Pe])}}}v(U)&&_(i.TEXTURE_CUBE_MAP),Y.__version=O.version,U.onUpdate&&U.onUpdate(U)}G.__version=U.version})(z,I,R):t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+R)},this.rebindTextures=function(I,R,z){let G=n.get(I);R!==void 0&&X(G.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ee(I)},this.setupRenderTarget=function(I){let R=I.texture,z=n.get(I),G=n.get(R);I.addEventListener("dispose",S);let U=I.textures,B=I.isWebGLCubeRenderTarget===!0,w=U.length>1;if(w||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=R.version,a.memory.textures++),B){z.__webglFramebuffer=[];for(let O=0;O<6;O++)if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer[O]=[];for(let Y=0;Y<R.mipmaps.length;Y++)z.__webglFramebuffer[O][Y]=i.createFramebuffer()}else z.__webglFramebuffer[O]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){z.__webglFramebuffer=[];for(let O=0;O<R.mipmaps.length;O++)z.__webglFramebuffer[O]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(w)for(let O=0,Y=U.length;O<Y;O++){let oe=n.get(U[O]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&se(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let O=0;O<U.length;O++){let Y=U[O];z.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[O]);let oe=s.convert(Y.format,Y.colorSpace),Z=s.convert(Y.type),le=g(Y.internalFormat,oe,Z,Y.colorSpace,I.isXRRenderTarget===!0),ae=Q(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,le,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,z.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),j(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),T(i.TEXTURE_CUBE_MAP,R);for(let O=0;O<6;O++)if(R.mipmaps&&R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)X(z.__webglFramebuffer[O][Y],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Y);else X(z.__webglFramebuffer[O],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);v(R)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let O=0,Y=U.length;O<Y;O++){let oe=U[O],Z=n.get(oe);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture),T(i.TEXTURE_2D,oe),X(z.__webglFramebuffer,I,oe,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,0),v(oe)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,G.__webglTexture),T(O,R),R.mipmaps&&R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)X(z.__webglFramebuffer[Y],I,R,i.COLOR_ATTACHMENT0,O,Y);else X(z.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,O,0);v(R)&&_(O),t.unbindTexture()}I.depthBuffer&&ee(I)},this.updateRenderTargetMipmap=function(I){let R=I.textures;for(let z=0,G=R.length;z<G;z++){let U=R[z];if(v(U)){let B=m(I),w=n.get(U).__webglTexture;t.bindTexture(B,w),_(B),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(I){if(I.samples>0){if(se(I)===!1){let R=I.textures,z=I.width,G=I.height,U=i.COLOR_BUFFER_BIT,B=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=n.get(I),O=R.length>1;if(O)for(let Y=0;Y<R.length;Y++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let Y=0;Y<R.length;Y++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,w.__webglColorRenderbuffer[Y]);let oe=n.get(R[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,z,G,0,0,z,G,U,i.NEAREST),l===!0&&(re.length=0,J.length=0,re.push(i.COLOR_ATTACHMENT0+Y),I.depthBuffer&&I.resolveDepthBuffer===!1&&(re.push(B),J.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let Y=0;Y<R.length;Y++){t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,w.__webglColorRenderbuffer[Y]);let oe=n.get(R[Y]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=X,this.useMultisampledRTT=se}function v0(i,e){return{convert:function(t,n=Mi){let r,s=ft.getTransfer(n);if(t===yi)return i.UNSIGNED_BYTE;if(t===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(t===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Lc)return i.BYTE;if(t===Dc)return i.SHORT;if(t===ts)return i.UNSIGNED_SHORT;if(t===Ko)return i.INT;if(t===Hi)return i.UNSIGNED_INT;if(t===ii)return i.FLOAT;if(t===ns)return i.HALF_FLOAT;if(t===Td)return i.ALPHA;if(t===wd)return i.RGB;if(t===Zn)return i.RGBA;if(t===Ad)return i.LUMINANCE;if(t===Rd)return i.LUMINANCE_ALPHA;if(t===Vr)return i.DEPTH_COMPONENT;if(t===Qi)return i.DEPTH_STENCIL;if(t===Nc)return i.RED;if(t===Qo)return i.RED_INTEGER;if(t===Cd)return i.RG;if(t===Fc)return i.RG_INTEGER;if(t===Oc)return i.RGBA_INTEGER;if(t===el||t===tl||t===nl||t===il)if(s===gt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Bc||t===kc||t===zc||t===Hc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Gc||t===Vc||t===Wc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Gc||t===Vc)return s===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Wc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Xc||t===jc||t===qc||t===Yc||t===Zc||t===Kc||t===Jc||t===$c||t===Qc||t===eh||t===th||t===nh||t===ih||t===rh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Xc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===qc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Yc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Zc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Kc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Jc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$c)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qc)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===eh)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===th)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===nh)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ih)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===rh)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===rl||t===sh||t===ah){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===rl)return s===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Pd||t===oh||t===lh||t===ch){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(t===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===is?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var _0={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let v=t.getJointPose(x,n),_=this._getHandJoint(c,x);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,u=.005;c.inputState.pinching&&d>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Yt;e.properties.get(r).__webglTexture=t.texture,t.depthNear===n.depthNear&&t.depthFar===n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends vi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,u=null,x=new Ch,v=t.getContextAttributes(),_=null,m=null,g=[],y=[],b=new pe,M=null,S=new zt;S.viewport=new pt;let A=new zt;A.viewport=new pt;let E=[S,A],N=new ko,k=null,H=null;function V(J){let Q=y.indexOf(J.inputSource);if(Q===-1)return;let se=g[Q];se!==void 0&&(se.update(J.inputSource,J.frame,c||a),se.dispatchEvent({type:J.type,data:J.inputSource}))}function T(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",D);for(let J=0;J<g.length;J++){let Q=y[J];Q!==null&&(y[J]=null,g[J].disconnect(Q))}k=null,H=null,x.reset(),e.setRenderTarget(_),f=null,d=null,p=null,r=null,m=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}function D(J){for(let Q=0;Q<J.removed.length;Q++){let se=J.removed[Q],fe=y.indexOf(se);fe>=0&&(y[fe]=null,g[fe].disconnect(se))}for(let Q=0;Q<J.added.length;Q++){let se=J.added[Q],fe=y.indexOf(se);if(fe===-1){for(let I=0;I<g.length;I++){if(I>=y.length){y.push(se),fe=I;break}if(y[I]===null){y[I]=se,fe=I;break}}if(fe===-1)break}let _e=g[fe];_e&&_e.connect(se)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=g[J];return Q===void 0&&(Q=new ha,g[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=g[J];return Q===void 0&&(Q=new ha,g[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=g[J];return Q===void 0&&(Q=new ha,g[J]=Q),Q.getHandSpace()},this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return u},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",T),r.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Q=null,se=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?Qi:Vr,se=v.stencil?is:Hi);let _e={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};p=new XRWebGLBinding(r,t),d=p.createProjectionLayer(_e),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new On(d.textureWidth,d.textureHeight,{format:Zn,type:yi,depthTexture:new Ws(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new On(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let F=new L,X=new L;function j(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let Q=J.near,se=J.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(se=x.depthFar)),N.near=A.near=S.near=Q,N.far=A.far=S.far=se,k===N.near&&H===N.far||(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),S.layers.mask=2|J.layers.mask,A.layers.mask=4|J.layers.mask,N.layers.mask=S.layers.mask|A.layers.mask;let fe=J.parent,_e=N.cameras;j(N,fe);for(let I=0;I<_e.length;I++)j(_e[I],fe);_e.length===2?(function(I,R,z){F.setFromMatrixPosition(R.matrixWorld),X.setFromMatrixPosition(z.matrixWorld);let G=F.distanceTo(X),U=R.projectionMatrix.elements,B=z.projectionMatrix.elements,w=U[14]/(U[10]-1),O=U[14]/(U[10]+1),Y=(U[9]+1)/U[5],oe=(U[9]-1)/U[5],Z=(U[8]-1)/U[0],le=(B[8]+1)/B[0],ae=w*Z,de=w*le,Ae=G/(-Z+le),Ce=Ae*-Z;if(R.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Ce),I.translateZ(Ae),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),U[10]===-1)I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let Oe=w+Ae,Be=O+Ae,Ze=ae-Ce,ke=de+(G-Ce),Le=Y*O/Be*Oe,We=oe*O/Be*Oe;I.projectionMatrix.makePerspective(Ze,ke,Le,We,Oe,Be),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}})(N,S,A):N.projectionMatrix.copy(S.projectionMatrix),(function(I,R,z){z===null?I.matrix.copy(R.matrixWorld):(I.matrix.copy(z.matrixWorld),I.matrix.invert(),I.matrix.multiply(R.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=2*Wr*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)})(J,N,fe)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)};let ee=null,re=new xp;re.setAnimationLoop((function(J,Q){if(h=Q.getViewerPose(c||a),u=Q,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let fe=!1;se.length!==N.cameras.length&&(N.cameras.length=0,fe=!0);for(let I=0;I<se.length;I++){let R=se[I],z=null;if(f!==null)z=f.getViewport(R);else{let U=p.getViewSubImage(d,R);z=U.viewport,I===0&&(e.setRenderTargetTextures(m,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(m))}let G=E[I];G===void 0&&(G=new zt,G.layers.enable(I),G.viewport=new pt,E[I]=G),G.matrix.fromArray(R.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(R.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(z.x,z.y,z.width,z.height),I===0&&(N.matrix.copy(G.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),fe===!0&&N.cameras.push(G)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let I=p.getDepthInformation(se[0]);I&&I.isValid&&I.texture&&x.init(e,I,r.renderState)}}for(let se=0;se<g.length;se++){let fe=y[se],_e=g[se];fe!==null&&_e!==void 0&&_e.update(fe,Q,c||a)}ee&&ee(J,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),u=null})),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}},_r=new qn,x0=new at;function y0(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===nn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===nn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,_r.copy(l),_r.x*=-1,_r.y*=-1,_r.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),r.envMapRotation.value.setFromMatrix4(x0.makeRotationFromEuler(_r)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,ph(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(n(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(n(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===nn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(n(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,p,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function M0(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(p,d,f,u){let x=p.value,v=d+"_"+f;if(u[v]===void 0)return u[v]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let _=u[v];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return u[v]=x,!0}else if(_.equals(x)===!1)return _.copy(x),!0}return!1}function c(p){let d={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(d.boundary=4,d.storage=4):p.isVector2?(d.boundary=8,d.storage=8):p.isVector3||p.isColor?(d.boundary=16,d.storage=12):p.isVector4?(d.boundary=16,d.storage=16):p.isMatrix3?(d.boundary=48,d.storage=48):p.isMatrix4?(d.boundary=64,d.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),d}function h(p){let d=p.target;d.removeEventListener("dispose",h);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(p,d){let f=d.program;n.uniformBlockBinding(p,f)},update:function(p,d){let f=r[p.id];f===void 0&&((function(v){let _=v.uniforms,m=0,g=16;for(let b=0,M=_.length;b<M;b++){let S=Array.isArray(_[b])?_[b]:[_[b]];for(let A=0,E=S.length;A<E;A++){let N=S[A],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,V=k.length;H<V;H++){let T=c(k[H]),D=m%g,F=D%T.boundary,X=D+F;m+=F,X!==0&&g-X<T.storage&&(m+=g-X),N.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=m,m+=T.storage}}}let y=m%g;y>0&&(m+=g-y),v.__size=m,v.__cache={}})(p),f=(function(v){let _=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=_;let m=i.createBuffer(),g=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,g,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,m),m})(p),r[p.id]=f,p.addEventListener("dispose",h));let u=d.program;n.updateUBOMapping(p,u);let x=e.render.frame;s[p.id]!==x&&((function(v){let _=r[v.id],m=v.uniforms,g=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,b=m.length;y<b;y++){let M=Array.isArray(m[y])?m[y]:[m[y]];for(let S=0,A=M.length;S<A;S++){let E=M[S];if(l(E,y,S,g)===!0){let N=E.__offset,k=Array.isArray(E.value)?E.value:[E.value],H=0;for(let V=0;V<k.length;V++){let T=k[V],D=c(T);typeof T=="number"||typeof T=="boolean"?(E.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,N+H,E.__data)):T.isMatrix3?(E.__data[0]=T.elements[0],E.__data[1]=T.elements[1],E.__data[2]=T.elements[2],E.__data[3]=0,E.__data[4]=T.elements[3],E.__data[5]=T.elements[4],E.__data[6]=T.elements[5],E.__data[7]=0,E.__data[8]=T.elements[6],E.__data[9]=T.elements[7],E.__data[10]=T.elements[8],E.__data[11]=0):(T.toArray(E.__data,H),H+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(p),s[p.id]=x)},dispose:function(){for(let p in r)i.deleteBuffer(r[p]);a=[],r={},s={}}}}var as=class{constructor(e={}){let{canvas:t=zd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let u=new Uint32Array(4),x=new Int32Array(4),v=null,_=null,m=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this.toneMapping=xi,this.toneMappingExposure=1;let y=this,b=!1,M=0,S=0,A=null,E=-1,N=null,k=new pt,H=new pt,V=null,T=new He(0),D=0,F=t.width,X=t.height,j=1,ee=null,re=null,J=new pt(0,0,F,X),Q=new pt(0,0,F,X),se=!1,fe=new nr,_e=!1,I=!1;this.transmissionResolutionScale=1;let R=new at,z=new at,G=new L,U=new pt,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function O(){return A===null?j:1}let Y,oe,Z,le,ae,de,Ae,Ce,Oe,Be,Ze,ke,Le,We,rt,tt,Pe,$e,lt,Vt,Kt,It,Jt,bn,W=n;function Bt(C,$){return t.getContext(C,$)}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",ji,!1),t.addEventListener("webglcontextrestored",gn,!1),t.addEventListener("webglcontextcreationerror",Sn,!1),W===null){let $="webgl2";if(W=Bt($,C),W===null)throw Bt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function yt(){Y=new ng(W),Y.init(),It=new v0(W,Y),oe=new $m(W,Y,e,It),Z=new m0(W,Y),oe.reverseDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),le=new sg(W),ae=new s0,de=new g0(W,Y,Z,ae,oe,It,le),Ae=new eg(y),Ce=new tg(y),Oe=new qm(W),Jt=new Km(W,Oe),Be=new ig(W,Oe,le,Jt),Ze=new og(W,Be,Oe,le),lt=new ag(W,oe,de),tt=new Qm(ae),ke=new r0(y,Ae,Ce,Y,oe,Jt,tt),Le=new y0(y,ae),We=new o0,rt=new d0(Y),$e=new Zm(y,Ae,Ce,Z,Ze,f,l),Pe=new p0(y,Ze,oe),bn=new M0(W,le,oe,Z),Vt=new Jm(W,Y,le),Kt=new rg(W,Y,le),le.programs=ke.programs,y.capabilities=oe,y.extensions=Y,y.properties=ae,y.renderLists=We,y.shadowMap=Pe,y.state=Z,y.info=le}yt();let _t=new Ph(y,W);function ji(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function gn(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=le.autoReset,$=Pe.enabled,te=Pe.autoUpdate,he=Pe.needsUpdate,ie=Pe.type;yt(),le.autoReset=C,Pe.enabled=$,Pe.autoUpdate=te,Pe.needsUpdate=he,Pe.type=ie}function Sn(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function vn(C){let $=C.target;$.removeEventListener("dispose",vn),(function(te){(function(he){let ie=ae.get(he).programs;ie!==void 0&&(ie.forEach((function(xe){ke.releaseProgram(xe)})),he.isShaderMaterial&&ke.releaseShaderCache(he))})(te),ae.remove(te)})($)}function si(C,$,te){C.transparent===!0&&C.side===ni&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,Wt(C,$,te),C.side=Bi,C.needsUpdate=!0,Wt(C,$,te),C.side=ni):Wt(C,$,te)}this.xr=_t,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=Y.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Y.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(F,X,!1))},this.getSize=function(C){return C.set(F,X)},this.setSize=function(C,$,te=!0){_t.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(F=C,X=$,t.width=Math.floor(C*j),t.height=Math.floor($*j),te===!0&&(t.style.width=C+"px",t.style.height=$+"px"),this.setViewport(0,0,C,$))},this.getDrawingBufferSize=function(C){return C.set(F*j,X*j).floor()},this.setDrawingBufferSize=function(C,$,te){F=C,X=$,j=te,t.width=Math.floor(C*te),t.height=Math.floor($*te),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,$,te,he){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,$,te,he),Z.viewport(k.copy(J).multiplyScalar(j).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,$,te,he){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,$,te,he),Z.scissor(H.copy(Q).multiplyScalar(j).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){Z.setScissorTest(se=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(C=!0,$=!0,te=!0){let he=0;if(C){let ie=!1;if(A!==null){let xe=A.texture.format;ie=xe===Oc||xe===Fc||xe===Qo}if(ie){let xe=A.texture.type,Re=xe===yi||xe===Hi||xe===ts||xe===is||xe===Jo||xe===$o,we=$e.getClearColor(),Ve=$e.getClearAlpha(),Ge=we.r,je=we.g,Xe=we.b;Re?(u[0]=Ge,u[1]=je,u[2]=Xe,u[3]=Ve,W.clearBufferuiv(W.COLOR,0,u)):(x[0]=Ge,x[1]=je,x[2]=Xe,x[3]=Ve,W.clearBufferiv(W.COLOR,0,x))}else he|=W.COLOR_BUFFER_BIT}$&&(he|=W.DEPTH_BUFFER_BIT),te&&(he|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ji,!1),t.removeEventListener("webglcontextrestored",gn,!1),t.removeEventListener("webglcontextcreationerror",Sn,!1),$e.dispose(),We.dispose(),rt.dispose(),ae.dispose(),Ae.dispose(),Ce.dispose(),Ze.dispose(),Jt.dispose(),bn.dispose(),ke.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",_n),_t.removeEventListener("sessionend",Pn),ut.stop()},this.renderBufferDirect=function(C,$,te,he,ie,xe){$===null&&($=B);let Re=ie.isMesh&&ie.matrixWorld.determinant()<0,we=(function(ye,Ie,Ne,De,Ee){Ie.isScene!==!0&&(Ie=B),de.resetTextureUnits();let me=Ie.fog,ve=De.isMeshStandardMaterial?Ie.environment:null,be=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:er,Ue=(De.isMeshStandardMaterial?Ce:Ae).get(De.envMap||ve),Se=De.vertexColors===!0&&!!Ne.attributes.color&&Ne.attributes.color.itemSize===4,ze=!!Ne.attributes.tangent&&(!!De.normalMap||De.anisotropy>0),st=!!Ne.morphAttributes.position,Qe=!!Ne.morphAttributes.normal,Ke=!!Ne.morphAttributes.color,Mt=xi;De.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(Mt=y.toneMapping));let kt=Ne.morphAttributes.position||Ne.morphAttributes.normal||Ne.morphAttributes.color,fs=kt!==void 0?kt.length:0,K=ae.get(De),ue=_.state.lights;if(_e===!0&&(I===!0||ye!==N)){let tn=ye===N&&De.id===E;tt.setState(De,ye,tn)}let Me=!1;De.version===K.__version?K.needsLights&&K.lightsStateVersion!==ue.state.version||K.outputColorSpace!==be||Ee.isBatchedMesh&&K.batching===!1?Me=!0:Ee.isBatchedMesh||K.batching!==!0?Ee.isBatchedMesh&&K.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&K.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&K.instancing===!1?Me=!0:Ee.isInstancedMesh||K.instancing!==!0?Ee.isSkinnedMesh&&K.skinning===!1?Me=!0:Ee.isSkinnedMesh||K.skinning!==!0?Ee.isInstancedMesh&&K.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&K.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&K.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&K.instancingMorph===!1&&Ee.morphTexture!==null||K.envMap!==Ue||De.fog===!0&&K.fog!==me?Me=!0:K.numClippingPlanes===void 0||K.numClippingPlanes===tt.numPlanes&&K.numIntersection===tt.numIntersection?(K.vertexAlphas!==Se||K.vertexTangents!==ze||K.morphTargets!==st||K.morphNormals!==Qe||K.morphColors!==Ke||K.toneMapping!==Mt||K.morphTargetsCount!==fs)&&(Me=!0):Me=!0:Me=!0:Me=!0:Me=!0:(Me=!0,K.__version=De.version);let Fe=K.currentProgram;Me===!0&&(Fe=Wt(De,Ie,Ee));let Ye=!1,qe=!1,Tt=!1,dt=Fe.getUniforms(),At=K.uniforms;if(Z.useProgram(Fe.program)&&(Ye=!0,qe=!0,Tt=!0),De.id!==E&&(E=De.id,qe=!0),Ye||N!==ye){Z.buffers.depth.getReversed()?(R.copy(ye.projectionMatrix),Gd(R),Vd(R),dt.setValue(W,"projectionMatrix",R)):dt.setValue(W,"projectionMatrix",ye.projectionMatrix),dt.setValue(W,"viewMatrix",ye.matrixWorldInverse);let tn=dt.map.cameraPosition;tn!==void 0&&tn.setValue(W,G.setFromMatrixPosition(ye.matrixWorld)),oe.logarithmicDepthBuffer&&dt.setValue(W,"logDepthBufFC",2/(Math.log(ye.far+1)/Math.LN2)),(De.isMeshPhongMaterial||De.isMeshToonMaterial||De.isMeshLambertMaterial||De.isMeshBasicMaterial||De.isMeshStandardMaterial||De.isShaderMaterial)&&dt.setValue(W,"isOrthographic",ye.isOrthographicCamera===!0),N!==ye&&(N=ye,qe=!0,Tt=!0)}if(Ee.isSkinnedMesh){dt.setOptional(W,Ee,"bindMatrix"),dt.setOptional(W,Ee,"bindMatrixInverse");let tn=Ee.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),dt.setValue(W,"boneTexture",tn.boneTexture,de))}Ee.isBatchedMesh&&(dt.setOptional(W,Ee,"batchingTexture"),dt.setValue(W,"batchingTexture",Ee._matricesTexture,de),dt.setOptional(W,Ee,"batchingIdTexture"),dt.setValue(W,"batchingIdTexture",Ee._indirectTexture,de),dt.setOptional(W,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&dt.setValue(W,"batchingColorTexture",Ee._colorsTexture,de));let Qt=Ne.morphAttributes;Qt.position===void 0&&Qt.normal===void 0&&Qt.color===void 0||lt.update(Ee,Ne,Fe),(qe||K.receiveShadow!==Ee.receiveShadow)&&(K.receiveShadow=Ee.receiveShadow,dt.setValue(W,"receiveShadow",Ee.receiveShadow)),De.isMeshGouraudMaterial&&De.envMap!==null&&(At.envMap.value=Ue,At.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),De.isMeshStandardMaterial&&De.envMap===null&&Ie.environment!==null&&(At.envMapIntensity.value=Ie.environmentIntensity),qe&&(dt.setValue(W,"toneMappingExposure",y.toneMappingExposure),K.needsLights&&(en=Tt,(bt=At).ambientLightColor.needsUpdate=en,bt.lightProbe.needsUpdate=en,bt.directionalLights.needsUpdate=en,bt.directionalLightShadows.needsUpdate=en,bt.pointLights.needsUpdate=en,bt.pointLightShadows.needsUpdate=en,bt.spotLights.needsUpdate=en,bt.spotLightShadows.needsUpdate=en,bt.rectAreaLights.needsUpdate=en,bt.hemisphereLights.needsUpdate=en),me&&De.fog===!0&&Le.refreshFogUniforms(At,me),Le.refreshMaterialUniforms(At,De,j,X,_.state.transmissionRenderTarget[ye.id]),ss.upload(W,Xt(K),At,de));var bt,en;if(De.isShaderMaterial&&De.uniformsNeedUpdate===!0&&(ss.upload(W,Xt(K),At,de),De.uniformsNeedUpdate=!1),De.isSpriteMaterial&&dt.setValue(W,"center",Ee.center),dt.setValue(W,"modelViewMatrix",Ee.modelViewMatrix),dt.setValue(W,"normalMatrix",Ee.normalMatrix),dt.setValue(W,"modelMatrix",Ee.matrixWorld),De.isShaderMaterial||De.isRawShaderMaterial){let tn=De.uniformsGroups;for(let ms=0,Ul=tn.length;ms<Ul;ms++){let gs=tn[ms];bn.update(gs,Fe),bn.bind(gs,Fe)}}return Fe})(C,$,te,he,ie);Z.setMaterial(he,Re);let Ve=te.index,Ge=1;if(he.wireframe===!0){if(Ve=Be.getWireframeAttribute(te),Ve===void 0)return;Ge=2}let je=te.drawRange,Xe=te.attributes.position,q=je.start*Ge,P=(je.start+je.count)*Ge;xe!==null&&(q=Math.max(q,xe.start*Ge),P=Math.min(P,(xe.start+xe.count)*Ge)),Ve!==null?(q=Math.max(q,0),P=Math.min(P,Ve.count)):Xe!=null&&(q=Math.max(q,0),P=Math.min(P,Xe.count));let ne=P-q;if(ne<0||ne===1/0)return;let ce;Jt.setup(ie,he,we,te,Ve);let ge=Vt;if(Ve!==null&&(ce=Oe.get(Ve),ge=Kt,ge.setIndex(ce)),ie.isMesh)he.wireframe===!0?(Z.setLineWidth(he.wireframeLinewidth*O()),ge.setMode(W.LINES)):ge.setMode(W.TRIANGLES);else if(ie.isLine){let ye=he.linewidth;ye===void 0&&(ye=1),Z.setLineWidth(ye*O()),ie.isLineSegments?ge.setMode(W.LINES):ie.isLineLoop?ge.setMode(W.LINE_LOOP):ge.setMode(W.LINE_STRIP)}else ie.isPoints?ge.setMode(W.POINTS):ie.isSprite&&ge.setMode(W.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)ge.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))ge.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let ye=ie._multiDrawStarts,Ie=ie._multiDrawCounts,Ne=ie._multiDrawCount,De=Ve?Oe.get(Ve).bytesPerElement:1,Ee=ae.get(he).currentProgram.getUniforms();for(let me=0;me<Ne;me++)Ee.setValue(W,"_gl_DrawID",me),ge.render(ye[me]/De,Ie[me])}else if(ie.isInstancedMesh)ge.renderInstances(q,ne,ie.count);else if(te.isInstancedBufferGeometry){let ye=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ie=Math.min(te.instanceCount,ye);ge.renderInstances(q,ne,Ie)}else ge.render(q,ne)},this.compile=function(C,$,te=null){te===null&&(te=C),_=rt.get(te),_.init($),g.push(_),te.traverseVisible((function(ie){ie.isLight&&ie.layers.test($.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))})),C!==te&&C.traverseVisible((function(ie){ie.isLight&&ie.layers.test($.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))})),_.setupLights();let he=new Set;return C.traverse((function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let xe=ie.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let we=xe[Re];si(we,te,ie),he.add(we)}else si(xe,te,ie),he.add(xe)})),g.pop(),_=null,he},this.compileAsync=function(C,$,te=null){let he=this.compile(C,$,te);return new Promise((ie=>{function xe(){he.forEach((function(Re){ae.get(Re).currentProgram.isReady()&&he.delete(Re)})),he.size!==0?setTimeout(xe,10):ie(C)}Y.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)}))};let Cn=null;function _n(){ut.stop()}function Pn(){ut.start()}let ut=new xp;function In(C,$,te,he){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||fe.intersectsSprite(C)){he&&U.setFromMatrixPosition(C.matrixWorld).applyMatrix4(z);let xe=Ze.update(C),Re=C.material;Re.visible&&v.push(C,xe,Re,te,U.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||fe.intersectsObject(C))){let xe=Ze.update(C),Re=C.material;if(he&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),U.copy(C.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),U.copy(xe.boundingSphere.center)),U.applyMatrix4(C.matrixWorld).applyMatrix4(z)),Array.isArray(Re)){let we=xe.groups;for(let Ve=0,Ge=we.length;Ve<Ge;Ve++){let je=we[Ve],Xe=Re[je.materialIndex];Xe&&Xe.visible&&v.push(C,xe,Xe,te,U.z,je)}}else Re.visible&&v.push(C,xe,Re,te,U.z,null)}}let ie=C.children;for(let xe=0,Re=ie.length;xe<Re;xe++)In(ie[xe],$,te,he)}function $t(C,$,te,he){let ie=C.opaque,xe=C.transmissive,Re=C.transparent;_.setupLightsView(te),_e===!0&&tt.setGlobalState(y.clippingPlanes,te),he&&Z.viewport(k.copy(he)),ie.length>0&&Ln(ie,$,te),xe.length>0&&Ln(xe,$,te),Re.length>0&&Ln(Re,$,te),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function ai(C,$,te,he){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[he.id]===void 0&&(_.state.transmissionRenderTarget[he.id]=new On(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?ns:yi,minFilter:fr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ie=_.state.transmissionRenderTarget[he.id],xe=he.viewport||k;ie.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);let Re=y.getRenderTarget();y.setRenderTarget(ie),y.getClearColor(T),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),w&&$e.render(te);let we=y.toneMapping;y.toneMapping=xi;let Ve=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),_.setupLightsView(he),_e===!0&&tt.setGlobalState(y.clippingPlanes,he),Ln(C,te,he),de.updateMultisampleRenderTarget(ie),de.updateRenderTargetMipmap(ie),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let je=0,Xe=$.length;je<Xe;je++){let q=$[je],P=q.object,ne=q.geometry,ce=q.material,ge=q.group;if(ce.side===ni&&P.layers.test(he.layers)){let ye=ce.side;ce.side=nn,ce.needsUpdate=!0,Kn(P,te,he,ne,ce,ge),ce.side=ye,ce.needsUpdate=!0,Ge=!0}}Ge===!0&&(de.updateMultisampleRenderTarget(ie),de.updateRenderTargetMipmap(ie))}y.setRenderTarget(Re),y.setClearColor(T,D),Ve!==void 0&&(he.viewport=Ve),y.toneMapping=we}function Ln(C,$,te){let he=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,xe=C.length;ie<xe;ie++){let Re=C[ie],we=Re.object,Ve=Re.geometry,Ge=he===null?Re.material:he,je=Re.group;we.layers.test(te.layers)&&Kn(we,$,te,Ve,Ge,je)}}function Kn(C,$,te,he,ie,xe){C.onBeforeRender(y,$,te,he,ie,xe),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(y,$,te,he,C,xe),ie.transparent===!0&&ie.side===ni&&ie.forceSinglePass===!1?(ie.side=nn,ie.needsUpdate=!0,y.renderBufferDirect(te,$,he,ie,C,xe),ie.side=Bi,ie.needsUpdate=!0,y.renderBufferDirect(te,$,he,ie,C,xe),ie.side=ni):y.renderBufferDirect(te,$,he,ie,C,xe),C.onAfterRender(y,$,te,he,ie,xe)}function Wt(C,$,te){$.isScene!==!0&&($=B);let he=ae.get(C),ie=_.state.lights,xe=_.state.shadowsArray,Re=ie.state.version,we=ke.getParameters(C,ie.state,xe,$,te),Ve=ke.getProgramCacheKey(we),Ge=he.programs;he.environment=C.isMeshStandardMaterial?$.environment:null,he.fog=$.fog,he.envMap=(C.isMeshStandardMaterial?Ce:Ae).get(C.envMap||he.environment),he.envMapRotation=he.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",vn),Ge=new Map,he.programs=Ge);let je=Ge.get(Ve);if(je!==void 0){if(he.currentProgram===je&&he.lightsStateVersion===Re)return rn(C,we),je}else we.uniforms=ke.getUniforms(C),C.onBeforeCompile(we,y),je=ke.acquireProgram(we,Ve),Ge.set(Ve,je),he.uniforms=we.uniforms;let Xe=he.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Xe.clippingPlanes=tt.uniform),rn(C,we),he.needsLights=(function(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0})(C),he.lightsStateVersion=Re,he.needsLights&&(Xe.ambientLightColor.value=ie.state.ambient,Xe.lightProbe.value=ie.state.probe,Xe.directionalLights.value=ie.state.directional,Xe.directionalLightShadows.value=ie.state.directionalShadow,Xe.spotLights.value=ie.state.spot,Xe.spotLightShadows.value=ie.state.spotShadow,Xe.rectAreaLights.value=ie.state.rectArea,Xe.ltc_1.value=ie.state.rectAreaLTC1,Xe.ltc_2.value=ie.state.rectAreaLTC2,Xe.pointLights.value=ie.state.point,Xe.pointLightShadows.value=ie.state.pointShadow,Xe.hemisphereLights.value=ie.state.hemi,Xe.directionalShadowMap.value=ie.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Xe.spotShadowMap.value=ie.state.spotShadowMap,Xe.spotLightMatrix.value=ie.state.spotLightMatrix,Xe.spotLightMap.value=ie.state.spotLightMap,Xe.pointShadowMap.value=ie.state.pointShadowMap,Xe.pointShadowMatrix.value=ie.state.pointShadowMatrix),he.currentProgram=je,he.uniformsList=null,je}function Xt(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=ss.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function rn(C,$){let te=ae.get(C);te.outputColorSpace=$.outputColorSpace,te.batching=$.batching,te.batchingColor=$.batchingColor,te.instancing=$.instancing,te.instancingColor=$.instancingColor,te.instancingMorph=$.instancingMorph,te.skinning=$.skinning,te.morphTargets=$.morphTargets,te.morphNormals=$.morphNormals,te.morphColors=$.morphColors,te.morphTargetsCount=$.morphTargetsCount,te.numClippingPlanes=$.numClippingPlanes,te.numIntersection=$.numClipIntersection,te.vertexAlphas=$.vertexAlphas,te.vertexTangents=$.vertexTangents,te.toneMapping=$.toneMapping}ut.setAnimationLoop((function(C){Cn&&Cn(C)})),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(C){Cn=C,_t.setAnimationLoop(C),C===null?ut.stop():ut.start()},_t.addEventListener("sessionstart",_n),_t.addEventListener("sessionend",Pn),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera($),$=_t.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,$,A),_=rt.get(C,g.length),_.init($),g.push(_),z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),fe.setFromProjectionMatrix(z),I=this.localClippingEnabled,_e=tt.init(this.clippingPlanes,I),v=We.get(C,m.length),v.init(),m.push(v),_t.enabled===!0&&_t.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&In(xe,$,-1/0,y.sortObjects)}In(C,$,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(ee,re),w=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,w&&$e.addToRenderList(v,C),this.info.render.frame++,_e===!0&&tt.beginShadows();let te=_.state.shadowsArray;Pe.render(te,C,$),_e===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=v.opaque,ie=v.transmissive;if(_.setupLights(),$.isArrayCamera){let xe=$.cameras;if(ie.length>0)for(let Re=0,we=xe.length;Re<we;Re++)ai(he,ie,C,xe[Re]);w&&$e.render(C);for(let Re=0,we=xe.length;Re<we;Re++){let Ve=xe[Re];$t(v,C,Ve,Ve.viewport)}}else ie.length>0&&ai(he,ie,C,$),w&&$e.render(C),$t(v,C,$);A!==null&&S===0&&(de.updateMultisampleRenderTarget(A),de.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,$),Jt.resetDefaultState(),E=-1,N=null,g.pop(),g.length>0?(_=g[g.length-1],_e===!0&&tt.setGlobalState(y.clippingPlanes,_.state.camera)):_=null,m.pop(),v=m.length>0?m[m.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,$,te){ae.get(C.texture).__webglTexture=$,ae.get(C.depthTexture).__webglTexture=te;let he=ae.get(C);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=te===void 0,he.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,$){let te=ae.get(C);te.__webglFramebuffer=$,te.__useDefaultFramebuffer=$===void 0};let oi=W.createFramebuffer();this.setRenderTarget=function(C,$=0,te=0){A=C,M=$,S=te;let he=!0,ie=null,xe=!1,Re=!1;if(C){let we=ae.get(C);if(we.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(W.FRAMEBUFFER,null),he=!1;else if(we.__webglFramebuffer===void 0)de.setupRenderTarget(C);else if(we.__hasExternalTextures)de.rebindTextures(C,ae.get(C.texture).__webglTexture,ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(we.__boundDepthTexture!==je){if(je!==null&&ae.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(C)}}let Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Re=!0);let Ge=ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(ie=Array.isArray(Ge[$])?Ge[$][te]:Ge[$],xe=!0):ie=C.samples>0&&de.useMultisampledRTT(C)===!1?ae.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?Ge[te]:Ge,k.copy(C.viewport),H.copy(C.scissor),V=C.scissorTest}else k.copy(J).multiplyScalar(j).floor(),H.copy(Q).multiplyScalar(j).floor(),V=se;if(te!==0&&(ie=oi),Z.bindFramebuffer(W.FRAMEBUFFER,ie)&&he&&Z.drawBuffers(C,ie),Z.viewport(k),Z.scissor(H),Z.setScissorTest(V),xe){let we=ae.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+$,we.__webglTexture,te)}else if(Re){let we=ae.get(C.texture),Ve=$;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,we.__webglTexture,te,Ve)}else if(C!==null&&te!==0){let we=ae.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,we.__webglTexture,te)}E=-1},this.readRenderTargetPixels=function(C,$,te,he,ie,xe,Re){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),we){Z.bindFramebuffer(W.FRAMEBUFFER,we);try{let Ve=C.texture,Ge=Ve.format,je=Ve.type;if(!oe.textureFormatReadable(Ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=C.width-he&&te>=0&&te<=C.height-ie&&W.readPixels($,te,he,ie,It.convert(Ge),It.convert(je),xe)}finally{let Ve=A!==null?ae.get(A).__webglFramebuffer:null;Z.bindFramebuffer(W.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,$,te,he,ie,xe,Re){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),we){let Ve=C.texture,Ge=Ve.format,je=Ve.type;if(!oe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=C.width-he&&te>=0&&te<=C.height-ie){Z.bindFramebuffer(W.FRAMEBUFFER,we);let Xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.bufferData(W.PIXEL_PACK_BUFFER,xe.byteLength,W.STREAM_READ),W.readPixels($,te,he,ie,It.convert(Ge),It.convert(je),0);let q=A!==null?ae.get(A).__webglFramebuffer:null;Z.bindFramebuffer(W.FRAMEBUFFER,q);let P=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Hd(W,P,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,xe),W.deleteBuffer(Xe),W.deleteSync(P),xe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,$=null,te=0){C.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1]);let he=Math.pow(2,-te),ie=Math.floor(C.image.width*he),xe=Math.floor(C.image.height*he),Re=$!==null?$.x:0,we=$!==null?$.y:0;de.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,te,0,0,Re,we,ie,xe),Z.unbindTexture()};let li=W.createFramebuffer(),En=W.createFramebuffer();this.copyTextureToTexture=function(C,$,te=null,he=null,ie=0,xe=null){let Re,we,Ve,Ge,je,Xe,q,P,ne;C.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,C=arguments[1],$=arguments[2],xe=arguments[3]||0,te=null),xe===null&&(ie!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=ie,ie=0):xe=0);let ce=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(te!==null)Re=te.max.x-te.min.x,we=te.max.y-te.min.y,Ve=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,je=te.min.y,Xe=te.isBox3?te.min.z:0;else{let Se=Math.pow(2,-ie);Re=Math.floor(ce.width*Se),we=Math.floor(ce.height*Se),Ve=C.isDataArrayTexture?ce.depth:C.isData3DTexture?Math.floor(ce.depth*Se):1,Ge=0,je=0,Xe=0}he!==null?(q=he.x,P=he.y,ne=he.z):(q=0,P=0,ne=0);let ge=It.convert($.format),ye=It.convert($.type),Ie;$.isData3DTexture?(de.setTexture3D($,0),Ie=W.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(de.setTexture2DArray($,0),Ie=W.TEXTURE_2D_ARRAY):(de.setTexture2D($,0),Ie=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);let Ne=W.getParameter(W.UNPACK_ROW_LENGTH),De=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Ee=W.getParameter(W.UNPACK_SKIP_PIXELS),me=W.getParameter(W.UNPACK_SKIP_ROWS),ve=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,ce.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ce.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ge),W.pixelStorei(W.UNPACK_SKIP_ROWS,je),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Xe);let be=C.isDataArrayTexture||C.isData3DTexture,Ue=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let Se=ae.get(C),ze=ae.get($),st=ae.get(Se.__renderTarget),Qe=ae.get(ze.__renderTarget);Z.bindFramebuffer(W.READ_FRAMEBUFFER,st.__webglFramebuffer),Z.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Ke=0;Ke<Ve;Ke++)be&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ae.get(C).__webglTexture,ie,Xe+Ke),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ae.get($).__webglTexture,xe,ne+Ke)),W.blitFramebuffer(Ge,je,Re,we,q,P,Re,we,W.DEPTH_BUFFER_BIT,W.NEAREST);Z.bindFramebuffer(W.READ_FRAMEBUFFER,null),Z.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ie!==0||C.isRenderTargetTexture||ae.has(C)){let Se=ae.get(C),ze=ae.get($);Z.bindFramebuffer(W.READ_FRAMEBUFFER,li),Z.bindFramebuffer(W.DRAW_FRAMEBUFFER,En);for(let st=0;st<Ve;st++)be?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Se.__webglTexture,ie,Xe+st):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Se.__webglTexture,ie),Ue?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ze.__webglTexture,xe,ne+st):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ze.__webglTexture,xe),ie!==0?W.blitFramebuffer(Ge,je,Re,we,q,P,Re,we,W.COLOR_BUFFER_BIT,W.NEAREST):Ue?W.copyTexSubImage3D(Ie,xe,q,P,ne+st,Ge,je,Re,we):W.copyTexSubImage2D(Ie,xe,q,P,Ge,je,Re,we);Z.bindFramebuffer(W.READ_FRAMEBUFFER,null),Z.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ue?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Ie,xe,q,P,ne,Re,we,Ve,ge,ye,ce.data):$.isCompressedArrayTexture?W.compressedTexSubImage3D(Ie,xe,q,P,ne,Re,we,Ve,ge,ce.data):W.texSubImage3D(Ie,xe,q,P,ne,Re,we,Ve,ge,ye,ce):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,xe,q,P,Re,we,ge,ye,ce.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,xe,q,P,ce.width,ce.height,ge,ce.data):W.texSubImage2D(W.TEXTURE_2D,xe,q,P,Re,we,ge,ye,ce);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ne),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,De),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ee),W.pixelStorei(W.UNPACK_SKIP_ROWS,me),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ve),xe===0&&$.generateMipmaps&&W.generateMipmap(Ie),Z.unbindTexture()},this.copyTextureToTexture3D=function(C,$,te=null,he=null,ie=0){return C.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,he=arguments[1]||null,C=arguments[2],$=arguments[3],ie=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,te,he,ie)},this.initRenderTarget=function(C){ae.get(C).__webglFramebuffer===void 0&&de.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?de.setTextureCube(C,0):C.isData3DTexture?de.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?de.setTexture2DArray(C,0):de.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){M=0,S=0,A=null,Z.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function Ep({canvas:i,camera:e,scene:t,root:n,rig:r,face:s,width:a,height:o}){let l={value:0},c={value:new pt(0,0,1,1)},h={value:new He("#d6edff")},p=null,d=new Set;n.traverse(g=>{for(let y of g.material?Array.isArray(g.material)?g.material:[g.material]:[]){if(d.has(y))continue;d.add(y);let b=y.onBeforeCompile,M=y.customProgramCacheKey.bind(y);y.onBeforeCompile=function(S,A){b.call(this,S,A),Object.assign(S.uniforms,{uDeparture:l,uDepartureRect:c,uDepartureInk:h}),S.fragmentShader=`uniform float uDeparture;uniform vec4 uDepartureRect;uniform vec3 uDepartureInk;
`+S.fragmentShader,S.fragmentShader=S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(uDeparture>0.00001){
          vec2 uv=(gl_FragCoord.xy-uDepartureRect.xy)/max(uDepartureRect.zw,vec2(1.));
          vec2 cell=floor(uv*vec2(126.,180.));
          float grain=fract(sin(dot(cell,vec2(127.1,311.7)))*43758.5453);
          float radius=length((uv-.5)*vec2(1.,.78));
          float field=clamp((.66-radius)*1.50+grain*.27,.008,.995);
          float remaining=field-uDeparture;
          if(remaining<0.)discard;
          float hotEdge=1.-smoothstep(0.,.040,remaining);
          diffuseColor.rgb=mix(diffuseColor.rgb,uDepartureInk*2.6,hotEdge*.90);
        }
      `)},y.customProgramCacheKey=()=>M()+":paper-departure-v1"}});let f=new L,u=new L;function x(){t.updateMatrixWorld(!0),e.updateMatrixWorld(!0);let g=1/0,y=1/0,b=-1/0,M=-1/0;for(let[A,E]of[[-a/2,-o/2],[-a/2,o/2],[a/2,o/2],[a/2,-o/2]]){f.set(A,E,0),s.localToWorld(f),f.project(e);let N=(f.x+1)*i.clientWidth/2,k=(1-f.y)*i.clientHeight/2;g=Math.min(g,N),b=Math.max(b,N),y=Math.min(y,k),M=Math.max(M,k)}let S=i.getBoundingClientRect();return{x:S.left+g,y:S.top+y,width:b-g,height:M-y,cx:S.left+(g+b)/2,cy:S.top+(y+M)/2}}function v(){p=null,l.value=0,r.position.set(0,0,0),r.rotation.set(0,0,0),r.scale.setScalar(1)}function _(g){if(!g){v();return}p={...g},l.value=Math.max(0,Math.min(1,g.dissolve||0)),g.color&&h.value.set(g.color)}function m(){if(!p)return;let g=i.getBoundingClientRect(),y=Math.max(.001,p.scale);r.position.set(0,0,0),r.rotation.set(0,0,p.roll||0),r.scale.setScalar(y),t.updateMatrixWorld(!0),s.getWorldPosition(u);let b=e.position.z-u.z,M=Math.tan(e.fov*Math.PI/360),S=e.position.x+((p.x-g.left)/g.width*2-1)*b*M*e.aspect,A=e.position.y+(1-(p.y-g.top)/g.height*2)*b*M;r.position.set(S-u.x,A-u.y,0);let E=x(),N=i.width/Math.max(1,g.width);c.value.set((E.x-g.left)*N,(g.height-E.y+g.top-E.height)*N,Math.max(1,E.width*N),Math.max(1,E.height*N))}return{set:_,reset:v,update:m,rect:x,stats:()=>({active:!!p,scale:p?.scale??1,dissolve:l.value})}}var Tp=3.1668000000000003,wp=.008,b0=940,S0=1316,ul=24,ls=Math.PI*.94,Ap=.0028;function Rp(i){return .022/2+i}function Cp(i,e,t,n,r){let s=n===void 0?b0:n,a=r===void 0?S0:r,o=i[0],l=i[1],c=i[2],h=c*t/e;return{w:c/s*2.6,h:h/a*3.64,cx:(o+c/2)/s*2.6-2.6/2,cy:(.5-(l+h/2)/a)*3.64}}function ua(i){let e=i.attributes.position,t=i.attributes.normal;return e.setUsage&&e.setUsage(Pp),t.setUsage&&t.setUsage(Pp),{basePositions:new Float32Array(e.array),baseNormals:new Float32Array(t.array)}}function da(i,e,t,n){let r=i.attributes.position,s=i.attributes.normal,a=r.array,o=s.array,{basePositions:l,baseNormals:c}=n;if(Math.abs(t)<5e-4){let f=!1;for(let u=0;u<a.length;u+=1)a[u]!==l[u]&&(a[u]=l[u],f=!0),o[u]=c[u];f&&(r.needsUpdate=!0,s.needsUpdate=!0,i.computeBoundingSphere());return}let h=t/e,p=e/2,d=a.length/3;for(let f=0;f<d;f+=1){let u=f*3,x=l[u],v=l[u+1],_=l[u+2],m=h*(x+p),g=Math.sin(m),y=Math.cos(m);a[u]=g/h-g*_-p,a[u+1]=v,a[u+2]=(1-y)/h+y*_;let b=c[u],M=c[u+1],S=c[u+2];o[u]=b*y-S*g,o[u+1]=M,o[u+2]=b*g+S*y}r.needsUpdate=!0,s.needsUpdate=!0,i.computeBoundingSphere()}var Pp=35048;var E0={stiffness:55,damping:10},Lp={stiffness:55,damping:26},Dp={stiffness:70,damping:15},Ip=.2;function Lh(i,e,t,n){let r=i.v+(t.stiffness*(e-i.x)-t.damping*i.v)*n;return{x:i.x+r*n,v:r}}function Up(i,e,t,n){let s=Lh(i,e,n||E0,t);return s.x<0?{x:0,v:Ip*Math.abs(s.v)}:s.x>Math.PI?{x:Math.PI,v:-Ip*Math.abs(s.v)}:s}var Np=.52;var Dh="#f3ede3",T0="#fbf8f2";function pl(i,e,t,n){i.fillStyle=n,i.fillRect(0,0,e,t);let r=i.createRadialGradient(e*.5,t*.45,e*.12,e*.5,t*.5,e*.85);r.addColorStop(0,"rgba(255,255,255,0.24)"),r.addColorStop(1,"rgba(175,158,142,0.14)"),i.fillStyle=r,i.fillRect(0,0,e,t);let s=4219,a=()=>(s=s*16807%2147483647,(s-1)/2147483646),o=Math.round(12e3*e*t/(940*1316));for(let l=0;l<o;l+=1){let c=a()*e,h=a()*t,p=.7+a()*1.6;i.fillStyle=a()>.48?"rgba(255,255,255,0.3)":"rgba(130,112,94,0.075)",i.beginPath(),i.arc(c,h,p,0,Math.PI*2),i.fill()}}function w0(i,e,t){if(!e){t();return}i.save(),i.shadowColor="rgba(84, 66, 48, 0.32)",i.shadowBlur=7,i.shadowOffsetX=1.5,i.shadowOffsetY=3,t(),i.restore()}function Op(i,e){let t=document.createElement("canvas");t.width=940,t.height=1316;let n=t.getContext("2d");if(!n)return t;pl(n,940,1316,Dh);let r=n.createLinearGradient(896,0,940,0);if(r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(90,75,60,0.16)"),n.fillStyle=r,n.fillRect(896,0,44,1316),i&&e){let s=940*e.width,a=e.crop.height/e.crop.width*s;n.save(),n.translate(940*e.at[0],1316*e.at[1]),e.turn&&n.rotate(e.turn*Math.PI/180),w0(n,!0,()=>n.drawImage(e.crop,-s/2,-a/2,s,a)),n.restore()}return t}function Uh(){let i=document.createElement("canvas");i.width=940,i.height=1316;let e=i.getContext("2d");if(!e)return i;pl(e,940,1316,Dh);let t=e.createLinearGradient(0,0,48,0);return t.addColorStop(0,"rgba(90,75,60,0.16)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,48,1316),i}function Nh(i=2){let n=document.createElement("canvas");n.width=1170*i,n.height=1695*i;let r=n.getContext("2d");return r&&(r.save(),r.scale(i,i),pl(r,1170,1695,T0),r.strokeStyle="rgba(150, 134, 118, 0.14)",r.lineWidth=3,r.strokeRect(27,27,1116,1641),r.restore()),n}function Fh(i,e,t="Warm Wishes"){let n=document.createElement("canvas");n.width=940,n.height=1316;let r=n.getContext("2d");if(!r)return n;if(pl(r,940,1316,Dh),i&&e){let s=940*e.width,a=e.crop.height/e.crop.width*s,o=940*e.at[0],l=1316*e.at[1];r.drawImage(e.crop,o-s/2,l-a/2,s,a)}return t&&(r.fillStyle="rgba(110, 96, 84, 0.55)",r.font="italic 24px Georgia, serif",r.textAlign="center",r.fillText(t,940/2,1196)),n}function Bp(i=470,e=658,t=0){let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d");if(!r)return n;let s=r.createImageData(i,e),a=s.data,o=(c,h)=>{let p=Math.sin(c*127.1+h*311.7)*43758.5453;return p-Math.floor(p)},l=38;for(let c=0;c<3;c+=1){let h=l-c*18,p=i/h,d=e/(h*.72);for(let f=0;f<Math.ceil(h*.72)+1;f+=1)for(let u=0;u<h+1;u+=1){let x=o(u+5.3+c*31.7,f+9.1-c),v=o(u+9.1-c,f+5.3+c*17.3),_=(.07+.07*o(u+2.9,f+c))*(1+c*.25)*p,m=Math.sin(f*.21+c*2+t*.6)*.45*p,g=(x-.5)*.55*p+m,y=(v-.5)*.55*d-t*(.02+c*.008)*d,b=u*p+g,M=(f*d+y)%(e+d)-d*.5;for(let S=Math.max(0,Math.floor(M-_));S<Math.min(e,Math.ceil(M+_));S+=1)for(let A=Math.max(0,Math.floor(b-_));A<Math.min(i,Math.ceil(b+_));A+=1){let E=Math.hypot(A-b,S-M);if(E>_)continue;let N=Math.min(1,(_-E)/(_*.65)),k=(S*i+A)*4,H=N*(.5-c*.12);a[k]=Math.min(255,a[k]+H*255),a[k+1]=Math.min(255,a[k+1]+H*255),a[k+2]=Math.min(255,a[k+2]+H*255),a[k+3]=Math.max(a[k+3],Math.round(Math.min(1,H*1.4)*255))}}}for(let c=0;c<a.length;c+=4)a[c]=255,a[c+1]=255,a[c+2]=255;return r.putImageData(s,0,0),n}function kp(i,e,t="arch"){let s=document.createElement("canvas");s.width=470,s.height=658;let a=s.getContext("2d");if(!a)return s;a.drawImage(i,0,0,470,658);let o=a.getImageData(0,0,470,658),l=o.data,[c,h,p,d]=e,f=c/940*470,u=(c+p)/940*470,x=h/1316*658,v=(h+d)/1316*658;for(let g=0;g<658;g+=1)for(let y=0;y<470;y+=1){let b=(g*470+y)*4,M=l[b]/255,S=l[b+1]/255,A=l[b+2]/255,E=M*.299+S*.587+A*.114,N=y>=f&&y<=u&&g>=x&&g<=v,k=Math.max(S,A)-M>.012&&E<.56,H=(f+u)*.5,V=x+(u-f)*.46,T=t!=="arch"||g>=V||((y-H)/((u-f)*.5))**2+((g-V)/(V-x))**2<1,D=N&&T&&k?255:0;l[b]=D,l[b+1]=D,l[b+2]=D,l[b+3]=255}a.putImageData(o,0,0);let _=document.createElement("canvas");_.width=470,_.height=658;let m=_.getContext("2d");return m?(m.filter="blur(1.5px)",m.drawImage(s,0,0),_):s}var yr=1.5,pa=1.35,bi={x:.06,y:-.1,z:-.12};function fl(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){let n=512/yr,r=512/pa,s=(512-n)/2,a=(512-r)/2;t.fillStyle="rgba(48, 36, 28, 1)",t.filter="blur(34px)",t.globalAlpha=.3,t.fillRect(s+6,a+14,n,r),t.filter="blur(9px)",t.globalAlpha=.6,t.fillRect(s+3,a+5,n-2,r-2)}return e}function zp(i=512,e=24){let t=i/e,n=new Float32Array(i*i);for(let r=0;r<i;r+=1)for(let s=0;s<i;s+=1)n[r*i+s]=R0(s,r,t,e);return C0(n,i,i,1.6,!0)}function dl(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Fp(i,e,t=0){let n=Math.floor(i),r=Math.floor(e),s=i-n,a=e-r,o=s*s*(3-2*s),l=a*a*(3-2*a),c=m=>t>0?(m%t+t)%t:m,h=c(n),p=c(n+1),d=c(r),f=c(r+1),u=dl(h,d),x=dl(p,d),v=dl(h,f),_=dl(p,f);return u+(x-u)*o+(v-u)*l+(u-x-v+_)*o*l}function A0(i,e,t){let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}function R0(i,e,t,n=0){let r=Fp(i/t,e/t,n),s=Fp(i/(t*.5)+19.7,e/(t*.5)+7.3,n*2);return A0(.18,.88,r*.68+s*.32)}function C0(i,e,t,n,r){let s=new Uint8ClampedArray(e*t*4),a=(o,l)=>{let c=r?(o+e)%e:Math.min(e-1,Math.max(0,o)),h=r?(l+t)%t:Math.min(t-1,Math.max(0,l));return i[h*e+c]};for(let o=0;o<t;o+=1)for(let l=0;l<e;l+=1){let c=-(a(l+1,o)-a(l-1,o))*n,h=(a(l,o+1)-a(l,o-1))*n,p=1/Math.sqrt(c*c+h*h+1),d=(o*e+l)*4;s[d]=(c*p*.5+.5)*255,s[d+1]=(h*p*.5+.5)*255,s[d+2]=(p*.5+.5)*255,s[d+3]=255}return s}var Hp=.86,Gp=.5,P0=.15,I0=.45,L0=.6,Oh="getPointLightInfo( pointLight, geometryPosition, directLight );",Bh="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",kh="#pragma unroll_loop_start";function D0(){let i=it.lights_fragment_begin,e=i.indexOf("NUM_POINT_LIGHTS > 0"),t=i.indexOf(kh,e),n=i.indexOf(Oh,t),r=i.indexOf(Bh,n);if(e<0||t<0||n<0||r<0)return i;let s=`float lampDiffuseKeep;
	vec3 lampDiffuseBefore;
	vec3 lampSpecularBefore;
	${kh}`,a=`${Oh}
		lampDiffuseKeep = 1.0;
		if ( distance( pointLight.position, uLampView ) < 0.01 ) {
			directLight.color *= lampMask;
			lampDiffuseKeep = ${P0.toFixed(2)};
		}
		lampDiffuseBefore = reflectedLight.directDiffuse;
		lampSpecularBefore = reflectedLight.directSpecular;`,o=`${Bh}
		if ( lampDiffuseKeep < 1.0 ) {
			reflectedLight.directDiffuse = mix( lampDiffuseBefore, reflectedLight.directDiffuse, lampDiffuseKeep );
			reflectedLight.directSpecular = lampSpecularBefore + min( reflectedLight.directSpecular - lampSpecularBefore, vec3( ${L0.toFixed(2)} ) );
		}`;return i.slice(0,t)+s+i.slice(t+kh.length,n)+a+i.slice(n+Oh.length,r)+o+i.slice(r+Bh.length)}function Vp(){let i={value:new L(1e6,1e6,1e6)},e=D0();return{install(t,n=0){let r=t.onBeforeCompile,s=t.customProgramCacheKey.bind(t),a={value:n};t.onBeforeCompile=(o,l)=>{r.call(t,o,l),o.uniforms.uLampView=i,o.uniforms.uLampFloor=a,o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uLampView;
uniform float uLampFloor;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
float lampMask = max( uLampFloor, clamp( max( metalnessFactor * 1.6, smoothstep( ${Hp.toFixed(2)}, ${Gp.toFixed(2)}, roughnessFactor ) ), 0.0, 1.0 ) );
roughnessFactor = mix( roughnessFactor * ${I0.toFixed(2)}, roughnessFactor, smoothstep( ${Gp.toFixed(2)}, ${Hp.toFixed(2)}, roughnessFactor ) );`).replace("#include <lights_fragment_begin>",e)},t.customProgramCacheKey=()=>`${s()}|lamp-gate-spec-gloss`,t.needsUpdate=!0},update(t,n){t.updateWorldMatrix(!0,!1),n.updateMatrixWorld(),i.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(n.matrixWorldInverse)}}}var Mr=8,U0=.45,ml=9,N0=.22,gl=14,F0=.2,Wp=1/.75,O0=.8,Xp=.32,jp={movers:{smoke:{pivot:[362,548],tip:[374,462],width:26,soft:.5,sway:[2.2,.28],kick:10,wind:.8},treeL:{pivot:[272,690],tip:[272,455],width:72,soft:.4,sway:[.6,.16],kick:4,wind:.5},treeR:{pivot:[690,750],tip:[690,555],width:68,soft:.4,sway:[.6,.16],kick:4,wind:.5}},taps:[],glowTap:[418,640,60],greet:["treeL","treeR"]};function qp(i,e){if(!i.twitch)return 1/0;let[,t,n]=i.twitch;return t+e()*(n-t)}function Yp(i,e=Math.random){let t={},n=i&&i.movers||{};for(let[r,s]of Object.entries(n))t[r]={angle:0,idle:0,scaleY:1,swing:0,swingV:0,squash:0,squashV:0,twitchAt:-1,nextTwitch:qp(s,e),phase:e()*Math.PI*2};return{time:0,movers:t,specs:n,rng:e}}function vl(i,e,t=1){if(!(!i||!e))for(let n of e){let r=i.specs[n],s=i.movers[n];if(!r||!s)continue;let a=r.react||"spring";if(a==="twitch")s.twitchAt=0;else if(a==="jiggle")s.squashV+=(r.kick??10)*.01*gl*Wp*t;else{let o=s.swingV<0?-1:1;s.swingV+=o*(r.kick??10)*ml*Wp*t}}}function B0(i,e,t){let n=0,r=1;return i.sway&&(n+=i.sway[0]*Math.sin(Math.PI*2*i.sway[1]*t+e.phase)),i.flicker&&(n+=i.flicker*20*(.6*Math.sin(11*t+e.phase)+.4*Math.sin(23.7*t)),r*=1+i.flicker*.5*(.5+.5*Math.sin(15.3*t+e.phase))),i.breathe&&(r*=1+i.breathe[0]*Math.sin(Math.PI*2*i.breathe[1]*t+e.phase)),{angle:n,scale:r}}function k0(i){return i<.16?Math.sin(Math.PI*i/.16):i<Xp?.7*Math.sin(Math.PI*(i-.16)/.16):0}function Zp(i,e,t){i.time+=e;let n=i.time;for(let[r,s]of Object.entries(i.movers)){let a=i.specs[r],o=(a.wind??0)*t*(a.kick??10)*O0,l=ml*ml*(o-s.swing)-2*N0*ml*s.swingV;s.swingV+=l*e,s.swing+=s.swingV*e;let c=-gl*gl*s.squash-2*F0*gl*s.squashV;s.squashV+=c*e,s.squash+=s.squashV*e;let h=0;a.twitch&&(s.nextTwitch-=e,s.nextTwitch<=0&&s.twitchAt<0&&(s.twitchAt=0),s.twitchAt>=0&&(s.twitchAt+=e,h=a.twitch[0]*k0(s.twitchAt),s.twitchAt>Xp&&(s.twitchAt=-1,s.nextTwitch=qp(a,i.rng))));let p=B0(a,s,n);s.idle=p.angle,s.angle=p.angle+s.swing+h,s.scaleY=p.scale*(1-s.squash)}}function Kp(i,e){let t=i&&i.movers||{},n=Object.keys(t).slice(0,Mr),r=new Array(Mr*4).fill(0),s=new Array(Mr*4).fill(0),a=new Array(Mr*4).fill(0);return n.forEach((o,l)=>{let c=t[o],h=!!c.tip;r.splice(l*4,4,c.pivot[0],c.pivot[1],c.soft??U0,h?1:0);let p=h&&c.tip?[c.tip[0],c.tip[1],c.width??20,0]:[...c.area||[c.pivot[0],c.pivot[1],20,20]];s.splice(l*4,4,...p);let d=e&&e.movers[o];a.splice(l*4,4,(d?d.angle:0)*Math.PI/180,d?d.scaleY:1,0,0)}),{count:n.length,pivot:r,geo:s,pose:a}}function z0(i,e,t){let[n,r,s,a]=t,o=(i-n)/s,l=(e-r)/a;return o*o+l*l<=1}function Jp(i,e,t){if(!i)return{kind:"open"};if(i.glowTap){let[r,s,a]=i.glowTap;if(Math.hypot(e-r,t-s)<=a)return{kind:"glow"}}let n=(i.taps||[]).find(r=>z0(e,t,r.area));return n?{kind:"tap",tap:n}:{kind:"open"}}function $p(i,e,t){return{x:(i.x+2.6/2)/2.6*e,y:(.5-i.y/3.64)*t}}function Qp(i,e,t){return{x:i[0]/e*2.6-2.6/2,y:(.5-i[1]/t)*3.64}}var H0=`
#define GC_MAX ${Mr}
uniform int uMvCount;
uniform vec2 uCoverPx;
uniform vec4 uMvPivot[GC_MAX];
uniform vec4 uMvGeo[GC_MAX];
uniform vec4 uMvPose[GC_MAX];

vec2 gcWarp(vec2 uv) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uCoverPx;
  for (int i = 0; i < GC_MAX; i++) {
    if (i >= uMvCount) break;
    vec4 pv = uMvPivot[i];
    vec4 g = uMvGeo[i];
    vec4 pose = uMvPose[i];
    float d;
    if (pv.w < 0.5) {
      d = length((p - g.xy) / g.zw);
    } else {
      vec2 ab = g.xy - pv.xy;
      float h = clamp(dot(p - pv.xy, ab) / dot(ab, ab), 0.0, 1.0);
      d = length(p - pv.xy - ab * h) / g.z;
    }
    float w = 1.0 - smoothstep(1.0 - pv.z, 1.0, d);
    if (w <= 0.0) continue;
    float s = mix(1.0, pose.y, w);
    vec2 q = p - pv.xy;
    q = vec2(q.x * sqrt(s), q.y / s);
    float a = -pose.x * w;
    float c = cos(a);
    float sn = sin(a);
    p = pv.xy + vec2(c * q.x - sn * q.y, sn * q.x + c * q.y);
  }
  return vec2(p.x / uCoverPx.x, 1.0 - p.y / uCoverPx.y);
}
`,G0=`void main() {
#ifdef USE_MAP
  vec2 gcUv = gcWarp(vMapUv);
  #define vMapUv gcUv
  #define vNormalMapUv gcUv
  #define vMetalnessMapUv gcUv
  #define vRoughnessMapUv gcUv
#endif
`,zh=()=>Array.from({length:Mr},()=>new pt);function ef(i,e,t){let n={uMvCount:{value:0},uCoverPx:{value:new pe(e,t)},uMvPivot:{value:zh()},uMvGeo:{value:zh()},uMvPose:{value:zh()}},r=[];i.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${H0}`).replace("void main() {",G0)},i.customProgramCacheKey=()=>"card-cover-movers",i.needsUpdate=!0;let s=(a,o)=>a.forEach((l,c)=>l.fromArray(o,c*4));return{setSize(a,o){n.uCoverPx.value.set(a,o)},setMovers(a){n.uMvCount.value=a.count,s(n.uMvPivot.value,a.pivot),s(n.uMvGeo.value,a.geo),s(n.uMvPose.value,a.pose),r=[]},writePose(a){r.length===0&&(r=Object.keys(a.movers).slice(0,Mr)),r.forEach((o,l)=>{let c=a.movers[o];n.uMvPose.value[l].set(c.angle*Math.PI/180,c.scaleY,0,0)})}}}var cs=4,Ot=96,V0=.2,W0=.08;function X0(){let i=document.createElement("canvas");i.width=Ot*cs,i.height=Ot;let e=i.getContext("2d");e&&(e.strokeStyle="#ffffff",e.fillStyle="#ffffff",e.lineCap="round",e.shadowColor="rgba(255,255,255,0.9)",e.shadowBlur=3,[[.4,[.55,.78],.16,.9,.055],[.38,[.45],.2,.75,.065],[.42,[.35,.6,.82],.11,1,.045],[.34,[],0,0,.09]].forEach(([r,s,a,o,l],c)=>{let h=Ot*r;e.save(),e.translate(Ot*(c+.5),Ot/2),e.lineWidth=Ot*l;for(let p=0;p<6;p+=1){e.save(),e.rotate(p*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-h);for(let d of s){let f=Ot*a*(1-d*.4);e.moveTo(0,-h*d),e.lineTo(Math.sin(o)*f,-h*d-Math.cos(o)*f),e.moveTo(0,-h*d),e.lineTo(-Math.sin(o)*f,-h*d-Math.cos(o)*f)}e.stroke(),e.restore()}e.beginPath(),e.arc(0,0,Ot*l*1.1,0,Math.PI*2),e.fill(),e.restore()}));let t=new xn(i);return t.colorSpace=xt,t}function j0(){let i=document.createElement("canvas");i.width=Ot*cs,i.height=Ot;let e=i.getContext("2d");if(e)for(let n=0;n<cs;n+=1){let r=Ot*(n+.5),s=Ot/2;if(e.save(),e.translate(r,s),n===0||n===2){let a=Ot*(n===0?.42:.34),o=a*.22,l=e.createRadialGradient(0,0,1,0,0,a);l.addColorStop(0,"rgba(255, 250, 224, 1)"),l.addColorStop(.55,"rgba(245, 212, 132, 0.85)"),l.addColorStop(1,"rgba(235, 190, 96, 0)"),e.fillStyle=l,e.beginPath();for(let c=0;c<8;c+=1){let h=c%2===0?a:o,p=c*Math.PI/4;c===0?e.moveTo(Math.cos(p)*h,Math.sin(p)*h):e.lineTo(Math.cos(p)*h,Math.sin(p)*h)}e.closePath(),e.fill()}else if(n===1){let a=Ot*.34,o=e.createRadialGradient(0,0,1,0,0,a);o.addColorStop(0,"rgba(255, 248, 220, 0.95)"),o.addColorStop(.45,"rgba(246, 212, 136, 0.55)"),o.addColorStop(1,"rgba(246, 212, 136, 0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.fill()}else{let a=Ot*.32;e.fillStyle="rgba(255, 236, 224, 0.88)",e.beginPath(),e.ellipse(0,0,a*.58,a*.92,.35,0,Math.PI*2),e.fill()}e.restore()}let t=new xn(i);return t.colorSpace=xt,t}function q0(){let i=document.createElement("canvas");i.width=Ot*cs,i.height=Ot;let e=i.getContext("2d");e&&[["rgba(255, 238, 232, 0.95)","rgba(244, 198, 190, 0.72)"],["rgba(255, 248, 226, 0.95)","rgba(242, 208, 136, 0.72)"],["rgba(255, 228, 222, 0.92)","rgba(232, 174, 168, 0.65)"],["rgba(255, 250, 238, 0.95)","rgba(236, 212, 162, 0.68)"]].forEach(([r,s],a)=>{let o=Ot*(a+.5),l=Ot/2,c=Ot*.34;e.save(),e.translate(o,l),e.rotate(a*.4-.5);let h=e.createRadialGradient(-c*.15,-c*.15,2,0,0,c);h.addColorStop(0,r),h.addColorStop(1,s),e.fillStyle=h,e.beginPath(),e.moveTo(0,-c*.9),e.bezierCurveTo(c*.75,-c*.45,c*.68,c*.55,0,c*.88),e.bezierCurveTo(-c*.68,c*.55,-c*.75,-c*.45,0,-c*.9),e.closePath(),e.fill(),e.restore()});let t=new xn(i);return t.colorSpace=xt,t}function tf(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d");if(e){let n=e.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255, 252, 236, 1)"),n.addColorStop(.35,"rgba(248, 210, 118, 0.85)"),n.addColorStop(1,"rgba(230, 175, 70, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}let t=new xn(i);return t.colorSpace=xt,t}function Y0(i,e,t,n,r){let s=new Fi({size:e,color:t??16777215,map:i,transparent:!0,depthWrite:!1,opacity:n??.92,blending:r?zi:ur});return s.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aSize;
attribute float aRot;
attribute float aCell;
varying float vRot;
varying float vCell;`).replace("gl_PointSize = size;",`gl_PointSize = size * aSize;
	vRot = aRot;
	vCell = aCell;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vRot;
varying float vCell;`).replace("#include <map_particle_fragment>",`vec2 pc = gl_PointCoord - 0.5;
float cr = cos( vRot ), sr = sin( vRot );
pc = mat2( cr, -sr, sr, cr ) * pc + 0.5;
if ( pc.x < 0.0 || pc.x > 1.0 || pc.y < 0.0 || pc.y > 1.0 ) discard;
diffuseColor *= texture2D( map, vec2( ( pc.x + vCell ) / ${cs.toFixed(1)}, 1.0 - pc.y ) );`)},s.customProgramCacheKey=()=>`card-particles-${r?"add":"norm"}`,s}function nf(i){let e=i.kind||"snow",t=i.count??(e==="gold"?36:40),n=i.size??(e==="gold"?.14:.15),r=i.z,s=e==="gold",a=new Float32Array(t*3),o=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t),h=new Float32Array(t),p=new Float32Array(t),d=new Float32Array(t),f=i.bounds||{xMin:.45,xMax:2.15,yMin:-.9,yMax:1.2},u=Math.max(.05,f.xMax-f.xMin),x=Math.max(.05,f.yMax-f.yMin);for(let M=0;M<t;M+=1){a[M*3]=f.xMin+Math.random()*u,a[M*3+1]=f.yMin+Math.random()*x,a[M*3+2]=r+Math.random()*.08;let S=Math.random();o[M]=.55+S*.9,h[M]=(s?.05+S*.11:.13+S*.19)*(.85+Math.random()*.3),c[M]=Math.floor(Math.random()*cs),l[M]=Math.random()*Math.PI*2,d[M]=(Math.random()-.5)*(e==="petals"?1.1:.75),p[M]=Math.random()*Math.PI*2}let v=new vt;v.setAttribute("position",new wt(a,3)),v.setAttribute("aSize",new wt(o,1));let _=new wt(l,1);v.setAttribute("aRot",_),v.setAttribute("aCell",new wt(c,1));let m=e==="gold"?j0():e==="petals"?q0():X0(),g=Y0(m,n,i.color,i.opacity??(e==="gold"?.85:.92),e==="gold"),y=new ir(v,g),b=v.getAttribute("position");return{points:y,setMask(M){let S=g.onBeforeCompile;g.onBeforeCompile=(A,E)=>{S(A,E),A.uniforms.uWindowMask={value:M},A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWindowUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWindowUv=vec2(position.x/2.6,.5+position.y/3.64);`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWindowMask;varying vec2 vWindowUv;`).replace("void main() {",`void main() {
if(texture2D(uWindowMask,vWindowUv).g<.25)discard;`)},g.customProgramCacheKey=()=>`window-particles-${e}`,g.needsUpdate=!0},update(M,S,A,E,N){if(N<=0)return;let k=A.xMax-A.xMin,H=A.yMax-A.yMin;if(!(k<=0||H<=0)){for(let V=0;V<t;V+=1){let T=b.getX(V),D=b.getY(V),F=Math.sin(S*.8+p[V])*(e==="petals"?.12:.06);T+=(F+E.x*V0)*M*N,D+=((s?h[V]:-h[V])+E.y*W0)*M*N,T<A.xMin?T+=k:T>A.xMax&&(T-=k),D<A.yMin?(D=A.yMax,T=A.xMin+Math.random()*k):D>A.yMax&&(D=A.yMin,T=A.xMin+Math.random()*k),b.setXY(V,T,D),l[V]+=d[V]*M*N}b.needsUpdate=!0,_.needsUpdate=!0}},dispose(){v.dispose(),g.dispose(),m.dispose()}}}var rf=3.1668000000000003,sf=.008;var lM={"inside-left":{width:2.6,height:3.64,mirrored:!0,surfaceZ:-.022/2,outward:-1},"inside-right":{width:2.184,height:rf,mirrored:!1,surfaceZ:sf/2,outward:1}};var br={greeting:{box:{x0:.1,y0:.07,x1:.9,y1:.17},align:"left",multiline:!1,prefix:"Dear ",suffix:",",placeholder:"name"},body:{box:{x0:.1,y0:.24,x1:.9,y1:.78},align:"left",multiline:!0,prefix:"",suffix:"",placeholder:"Your letter"},signature:{box:{x0:.3,y0:.83,x1:.9,y1:.93},align:"right",multiline:!1,prefix:"\u2014 ",suffix:"",placeholder:"your name"}};function af(i,e){return i==="greeting"?e.replace(/^\s*dear\b\s*/i,"").replace(/[\s,，]+$/,""):i==="signature"?e.replace(/^\s*[—–-]+\s*/,"").trimEnd():e}var of=.6,$0=.05,Hh=1.45,Gh={greeting:.058,body:.05,signature:.052};function Q0(i){return i.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+|\s+/g)??[]}function ev(i,e,t){let n=[],r="";for(let s of i)r&&t(r+s)>e?(n.push(r),r=s):r+=s;return r&&n.push(r),n}function tv(i,e,t){let n=[],r="";for(let s of Q0(i)){if(/^\s+$/.test(s)){r&&(r+=s);continue}let a=t(s)>e?ev(s,e,t):[s];for(let o of a)r&&t((r+o).trimEnd())>e?(n.push(r.trimEnd()),r=o):r+=o}return n.push(r.trimEnd()),n}function nv(i,e,t){let n=i.split(/\r?\n/).flatMap(r=>tv(r,e,t));for(;n.length>1&&n[n.length-1]==="";)n.pop();return n}function lf(i,e,{measure:t,faceAspect:n}){let{box:r,multiline:s}=br[e],a=(r.x1-r.x0)*n,o=r.y1-r.y0,l=null;for(let c=1;c>=of-1e-9;c-=$0){let h=Math.round(c*100)/100,p=Gh[e]*h,d=a/p,f=s?nv(i,d,t):[i.replace(/\r?\n/g," ")],x=Math.max(0,...f.map(t))<=d+1e-9&&f.length*p*Hh<=o+1e-9;if(l={lines:f,fontScale:h,overflow:!x},x)return l}return{...l,fontScale:of}}var fa=192;var iv={"hand-en":"--font-caveat","hand-zh":"--font-hand-zh",serif:null},cf={"hand-en":'"Caveat", cursive',"hand-zh":'"Kaiti SC", "STKaiti", cursive',serif:'Georgia, "Songti SC", "STSong", serif'};function Vh(i){let e=iv[i];if(e&&typeof document<"u"){let t=getComputedStyle(document.body).getPropertyValue(e).trim();if(t)return`${t}, ${cf[i]}`}return cf[i]}var hf='"Bradley Hand", Noteworthy, "Hannotate SC", "HanziPen SC", "Kaiti SC", "Segoe Print", "Comic Sans MS", cursive',rv='Georgia, "Songti SC", "STSong", serif';function sv(i){return i==="hand-en"?hf:i==="serif"?rv:`${Vh("hand-zh")}, ${hf}`}var uf="rgba(120, 113, 108, 0.55)";async function df(i,e,t,n,r,s=!1){let{prefix:a,suffix:o,placeholder:l}=br[e],c=s?l:af(e,i),h=s?uf:n;i=a+c+o;let p=sv(t),d=A=>`500 ${A}px ${p}`;try{await document.fonts.load(d(fa),i)}catch{}let f=document.createElement("canvas").getContext("2d");if(!f)throw new Error("2D canvas unavailable: cannot draw text");f.font=d(fa);let u=lf(i,e,{measure:A=>f.measureText(A).width/fa,faceAspect:r}),{box:x,align:v,multiline:_}=br[e],m=fa/Gh[e],g=document.createElement("canvas");g.width=Math.ceil((x.x1-x.x0)*r*m),g.height=Math.ceil((x.y1-x.y0)*m);let y=g.getContext("2d");if(!y)throw new Error("2D canvas unavailable: cannot draw text");let b=fa*u.fontScale,M=b*Hh;y.font=d(b),y.fillStyle=n,y.textAlign=v,y.textBaseline="middle";let S=_?0:(g.height-u.lines.length*M)/2;if(_){y.fillStyle=h;let A=v==="left"?0:g.width;u.lines.forEach((E,N)=>y.fillText(E,A,S+(N+.5)*M))}else{let A=[[a,n],[c,h],[o,s?uf:n]],E=A.reduce((k,[H])=>k+y.measureText(H).width,0),N=v==="left"?0:g.width-E;y.textAlign="left";for(let[k,H]of A)y.fillStyle=H,y.fillText(k,N,S+M/2),N+=y.measureText(k).width}return{canvas:g,aspect:g.width/g.height}}async function Wh(i,e){let t=i.getContext("2d"),n=i.width,r=i.height,s={greeting:e.recipient||"\u4F60",body:[e.title,e.message].filter(Boolean).join(`

`),signature:e.sender||""};for(let a of["greeting","body","signature"]){if(!s[a])continue;let{canvas:o}=await df(s[a],a,"hand-zh","#2b2623",n/r),l=br[a].box;t.drawImage(o,l.x0*n,l.y0*r,(l.x1-l.x0)*n,(l.y1-l.y0)*r)}e.date&&(t.textAlign="right",t.textBaseline="middle",t.font=`${r*.021}px Georgia,serif`,t.fillStyle="#6d6661",t.fillText(e.date.replaceAll("-","."),n*.9,r*.96))}var xl=30,ff=.66,av=.74,ov=.86,lv=.08,mf=.46,cv=new He(.74,.7,.64),hv=16,uv=Np,Wi={yaw:1.15,pitch:.6},gf={yaw:.0065,pitch:.005},vf=5,_f={snowArea:[218,140,504,655],glow:{at:[418,640],color:"#ffd27a",size:.5,intensity:.68,flicker:!0},particles:{kind:"snow",area:[218,140,504,655],count:40,size:.15}};function hs(i,e,t){return i/(e*2*t)}function yl(i,e,t,n,r=!1){let s=Math.tan(Dt.degToRad(t/2)),a=n<1?Math.max(n,mf):n,o=Math.max(n,mf),l=r?.82:ff,c=r?.8:av;return{closedZ:Math.max(hs(e,l,s),hs(i,c,s*a)),openZ:Math.max(hs(e,ff,s),hs(i*2,ov,s*o)),camYPerZ:r?0:-(lv/2)*2*s}}function dn(i,e,t=!0){let n=new Yt(i);return n.colorSpace=t?xt:Mi,n.anisotropy=e,n.needsUpdate=!0,n}function xf(i,e,t){return{normal:dn(i,t,!1),surface:dn(e,t,!1)}}function dv(i,e){i.normalMap=e.normal,i.normalScale.set(1,1),i.roughnessMap=e.surface,i.metalnessMap=e.surface,i.roughness=1,i.metalness=1,i.normalScale.set(.62,.62),Mf(i)}function Mf(i){let e=i.onBeforeCompile,n=i.customProgramCacheKey.bind(i)();i.onBeforeCompile=function(r,s){e.call(this,r,s),r.fragmentShader=r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float foilPixel=0.;
      #ifdef USE_METALNESSMAP
        foilPixel=texture2D(metalnessMap,vMetalnessMapUv).b;
      #endif
      roughnessFactor=max(roughnessFactor,mix(.70,.24,foilPixel));`)},i.customProgramCacheKey=()=>n+"-printed-paper"}function yf(i,e){return typeof i=="number"?i:typeof i=="string"?new He(i).getHex():e}async function Ml(i,e,t){let n=async K=>{if(K.endsWith("/layout.json"))return t.layout;if(K.endsWith("/manifest.json"))return t.manifest;throw new Error("Missing embedded layout")},r=K=>new Promise((ue,Me)=>{let Fe=K.startsWith("./art/baked/")?t.bakedPrefix+K.slice(12):K,Ye=t.files[Fe];if(!Ye){Me(new Error("Missing embedded artwork: "+Fe));return}let qe=new Image;qe.decoding="async",qe.onload=()=>ue(qe),qe.onerror=()=>Me(new Error("Artwork decode failed")),qe.src=Ye});if(!i||typeof i.getContext!="function")throw new Error("createScene: a canvas element is required");let s=new as({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),a=matchMedia("(max-width:767px)"),o=()=>a.matches&&!document.body.classList.contains("gift-running");function l(K=i.clientWidth||innerWidth,ue=i.clientHeight||innerHeight){return Math.min(Math.max(2,window.devicePixelRatio||1),a.matches?3:2.5,4096/Math.max(K,ue,1))}s.setPixelRatio(l()),s.shadowMap.enabled=!0,s.shadowMap.type=$r,s.toneMapping=es,s.toneMappingExposure=1,s.outputColorSpace=xt;let c=Math.min(16,s.capabilities.getMaxAnisotropy()),h=new Ni;h.background=null,s.setClearAlpha(0);let p=new Gi(s),d=p.fromScene(Xh(),.04);h.environment=d.texture,h.environmentIntensity=.25,h.add(new hr(16775672,1.3)),h.add(new lr(16775926,14734028,.45));let f=new _i(16775408,1.45);f.position.set(6.8,4.8,3.2),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.near=1,f.shadow.camera.far=20,f.shadow.camera.left=-4,f.shadow.camera.right=4,f.shadow.camera.top=4,f.shadow.camera.bottom=-4,f.shadow.bias=-6e-4,h.add(f);let u=new Ft;h.add(u),f.target=u;let x=new _i(14477567,.65);x.position.set(-5.5,-2,2.8),h.add(x);let v=new cn,_=new cn;v.add(_);let m=new cn;m.add(v),h.add(m);let g=Vp(),y=new cr(16774885,0,1.9,1.4);y.position.set(2.6/2,0,.55),_.add(y);let b=dn(pv(zp(512,24)),c,!1);b.wrapS=Nn,b.wrapT=Nn,b.repeat.set(3.5,3.5*(3.64/2.6));let M=new Bn({color:15130065,roughness:.9,metalness:0,normalMap:b,normalScale:new pe(.8,.8)}),S=new Zt({roughness:.6,metalness:.55,normalMap:b,normalScale:new pe(1,1)}),A=new Bn({roughness:.86,metalness:.01,normalMap:b,normalScale:new pe(.9,.9)});A.color=new He(16777215);let E=new Bn({roughness:.86,metalness:.01,normalMap:b,normalScale:new pe(.9,.9)}),N=new Bn({roughness:.82,metalness:.01,normalMap:b,normalScale:new pe(.7,.7)}),k=new Zt({roughness:.88,metalness:.01,normalMap:b,normalScale:new pe(.9,.9)}),H=ef(S,940,1316);for(let K of[M,S,A,E,N,k])g.install(K);let V=new ln(2.6,3.64,.022,ul,1,1),T=new ot(V,[M,M,M,M,E,k]);T.position.set(2.6/2,0,0),T.castShadow=!0,T.receiveShadow=!0,_.add(T);let D=new ln(2.184,Tp,wp,ul,1,1),F=new ot(D,[M,M,M,M,N,M]);F.position.set(2.6/2,0,.022*.5+.005),F.castShadow=!0,F.receiveShadow=!0,_.add(F);let X=new cn;X.position.set(0,0,.022*.5+.026),_.add(X);let j=new ln(2.6,3.64,.022,ul,1,1),ee=new ot(j,[M,M,M,M,S,A]);ee.position.set(2.6/2,0,.022*.5),ee.castShadow=!0,ee.receiveShadow=!0,X.add(ee);let re=dn(fl(),c),J=new fn({map:re,transparent:!0,depthWrite:!1,opacity:.85}),Q=new ot(new hn(2.6*yr,3.64*pa),J);Q.position.set(bi.x,bi.y,bi.z),v.add(Q);let se=await n("./art/layout.json"),fe=se.size&&se.size[0]||940,_e=se.size&&se.size[1]||1316;H.setSize(fe,_e);let I=se.winterEffects!==!1,R=null;if(se.baked!==!1)try{let K=await n("./art/baked/manifest.json");R=new Map(K.entries.map(ue=>[ue.name,ue]))}catch{R=null}let z=K=>{let ue=R&&R.get(K);return ue?r(`./art/baked/${ue.normal}`).then(Me=>r(`./art/baked/${ue.surface}`).then(Fe=>({normal:Me,surface:Fe}))):Promise.resolve(null)},G=await r(se.base),U=await z("base"),B=await Promise.all((se.items||[]).map(async K=>{let ue=await r(K.src),Me=await z(`layer-${K.id}`);return{spec:K,img:ue,reliefImgs:Me}})),w=[];if(S.map=dn(G,c),U){let K=xf(U.normal,U.surface,c);dv(S,K),S.envMap=d.texture,S.envMapIntensity=.65,w=[K.normal,K.surface]}else S.metalness=.02,S.roughness=.84;S.needsUpdate=!0;let O=se.motifs&&se.motifs[0]?await r(se.motifs[0].src):null,Y=se.backLine!==void 0?se.backLine:I?"Warm Wishes \xB7 Christmas Card":e&&e.title||"Warm Wishes";if(O){let K=se.motifs[0];A.map=dn(Op(G,{at:K.at||[.5,.44],width:K.width??.52,turn:K.turn,crop:O}),c);let ue=se.motifs[1]||K,Me=se.motifs[1]&&se.motifs[1].src!==K.src?await r(se.motifs[1].src):O;k.map=dn(Fh(G,{at:ue.at||[.5,.72],width:ue.width??.14,turn:ue.turn,crop:Me},Y),c)}else A.map=dn(Uh(),c),k.map=dn(Fh(null,null,Y),c);A.needsUpdate=!0,E.map=dn(Uh(),c),E.needsUpdate=!0,k.needsUpdate=!0;let oe=Nh(),Z=Nh();await Wh(oe,e),N.map=dn(oe,c),N.needsUpdate=!0;let le=document.createElement("canvas");le.width=1880,le.height=200;let ae=dn(le,c),de=new fn({map:ae,transparent:!0,depthWrite:!1}),Ae=new ot(new hn(2.6,3.64*100/1316),de);Ae.position.set(2.6/2,-3.64*.438,.022+.025),X.add(Ae);function Ce(){let K=le.getContext("2d");K.setTransform(2,0,0,2,0,0),K.clearRect(0,0,940,100),K.fillStyle=t.titleColor||"#355347",K.textAlign="center",K.textBaseline="middle";let ue=38;do K.font=`${ue}px "LetterHand","Kaiti SC","STKaiti",cursive`,ue--;while(K.measureText(e.title||"").width>790&&ue>20);K.fillText(e.title||"",470,51),ae.needsUpdate=!0}Ce();let Oe=B.map((K,ue)=>{let Me=Cp(K.spec.box,K.img.width,K.img.height),Fe=new hn(Me.w,Me.h,hv,1);Fe.translate(Me.cx,Me.cy,Rp(K.spec.lift));let Ye=dn(K.img,c),qe,Tt=[];if(K.reliefImgs){let bt=xf(K.reliefImgs.normal,K.reliefImgs.surface,c);qe=new Zt({map:Ye,normalMap:bt.normal,metalnessMap:bt.surface,roughnessMap:bt.surface,metalness:1,roughness:1,envMap:d.texture,envMapIntensity:.92,alphaTest:.5}),Tt.push(bt.normal,bt.surface)}else qe=new Zt({map:Ye,roughness:.8,metalness:0,alphaTest:.5});g.install(qe,1),K.reliefImgs&&(qe.normalScale.set(.7,.7),Mf(qe));let dt=new Zt({map:Ye,color:cv,roughness:.9,alphaTest:.5});Tt.push(dt);let At=new ot(Fe,qe);At.castShadow=!0,At.receiveShadow=!0;let Qt=new ot(Fe,dt);return Qt.position.z=-Ap,Qt.castShadow=!0,At.add(Qt),ee.add(At),{mesh:At,baseZ:K.spec.lift,bob:K.spec.bob||0,phase:ue*1.3,impulse:0,geometry:Fe,material:qe,texture:Ye,owned:Tt,bend:ua(Fe)}}),Be=se.live!==void 0?se.live:I?jp:null,Ze=Be?Yp(Be):null;Be&&H.setMovers(Kp(Be,Ze));let ke=se.particles!==void 0?se.particles:I?_f.particles:null,Le=null,We=null,rt=null,tt=null,Pe=0,$e={xMin:.45,xMax:2.15,yMin:-.9,yMax:1.2};if(ke){let K=ke.area||[160,120,fe-320,_e-360];if($e={xMin:K[0]/fe*2.6,xMax:(K[0]+K[2])/fe*2.6,yMax:(.5-K[1]/_e)*3.64,yMin:(.5-(K[1]+K[3])/_e)*3.64},tt=nf({kind:ke.kind||"snow",count:ke.count,size:ke.size,color:ke.color!==void 0?yf(ke.color,16777215):void 0,opacity:ke.opacity,z:.022+.04,bounds:$e}),X.add(tt.points),(ke.kind||"snow")==="snow"&&I&&(Le=dn(Bp(),c,!1),Le.wrapS=Nn,Le.wrapT=Nn,We=new fn({map:Le,transparent:!0,opacity:.9,depthWrite:!1}),rt=new ot(new hn(2.6,3.64),We),rt.position.set(2.6/2,0,.022+.003),X.add(rt),se.cover))try{let ue=await r(se.cover),Me=kp(ue,K,se.maskShape),Fe=Me.getContext("2d").getImageData(0,0,Me.width,Me.height).data;for(let Ye=1;Ye<Fe.length;Ye+=4)Fe[Ye]>64&&Pe++;Pe/=Me.width*Me.height,We.alphaMap=dn(Me,c,!1),We.needsUpdate=!0,tt.setMask(We.alphaMap)}catch{}}let lt=se.glow!==void 0?se.glow:I?_f.glow:null,Vt=null,Kt=null,It=null,Jt=.65,bn=!0;if(lt&&Array.isArray(lt.at)){let K=yf(lt.color,16765562);Jt=lt.intensity??.68,bn=lt.flicker!==!1,Kt=new qr({map:dn(fv(),c),color:K,transparent:!0,opacity:.72,depthWrite:!1,blending:zi}),Vt=new Vs(Kt);let ue=lt.at[0]/fe*2.6,Me=(.5-lt.at[1]/_e)*3.64;Vt.position.set(ue,Me,.022+.045);let Fe=(lt.size??.5)*1.05;Vt.scale.set(Fe,Fe,1),X.add(Vt),It=new cr(K,Jt,1.45),It.position.set(ue,Me,.022+.35),X.add(It)}let W=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Bt=W?0:1,yt=W?Lp:void 0,_t=W?0:32,ji=new Float32Array(_t*3),gn=new Float32Array(_t*3),Sn=new vt;Sn.setAttribute("position",new wt(ji,3));let vn=tf(),si=new Fi({size:.028,color:15117372,map:vn,transparent:!0,opacity:0,depthWrite:!1,blending:zi}),Cn=new ir(Sn,si);h.add(Cn);let _n=0;function Pn(K){if(W)return;_n=K?1.05:1.5;let ue=Sn.getAttribute("position"),Me=K?.08:1;for(let Fe=0;Fe<_t;Fe+=1){ue.setXYZ(Fe,(K?K.x:0)+(Math.random()-.5)*.5*Me,(K?K.y:0)+(Math.random()-.5)*2.4*Me,(K?K.z:.35)+Math.random()*.3*Me);let Ye=Math.random()*Math.PI*2,qe=(.8+Math.random()*2.1)*(K?.42:1);gn[Fe*3]=Math.cos(Ye)*qe,gn[Fe*3+1]=Math.sin(Ye)*qe*.75+.4,gn[Fe*3+2]=(Math.random()-.15)*1.5}ue.needsUpdate=!0}let ut=new zt(xl,1,.1,100),In=Ep({canvas:i,camera:ut,scene:h,root:v,rig:m,face:T,width:2.6,height:3.64}),$t=yl(2.6,3.64,xl,1,o()),ai=new ia,Ln=new pe,Kn={cover:ua(j),right:ua(V),sheet:ua(D)},Wt=0,Xt={x:0,v:0},rn={x:0,v:0},oi=0,li=0,En=0,C=0,$=0,te=0,he=!1,ie=0,xe=0,Re=!1,we=0,Ve=0,Ge={x:0,y:0},je=0,Xe=0,q=!1,P=!1,ne=!0,ce=!1,ge=1,ye=0,Ie=0,Ne=0,De=performance.now(),Ee=Number.NaN,me=Number.NaN;function ve(K,ue){let Me=Math.min(1,Math.max(-1,Number.isFinite(K)?K:0));oi=Math.min(1,Math.max(-1,Number.isFinite(ue)?ue:0))*.6,li=Me*.9}function be(K,ue){let Me=i.getBoundingClientRect();return!Me.width||!Me.height?!1:(Ln.set((K-Me.left)/Me.width*2-1,-(2*((ue-Me.top)/Me.height))+1),ai.setFromCamera(Ln,ut),ai.intersectObjects([ee,F,T],!1).length>0)}function Ue(K,ue){let Me=i.getBoundingClientRect();if(!Me.width||!Me.height)return null;Ln.set((K-Me.left)/Me.width*2-1,-(2*((ue-Me.top)/Me.height))+1),ai.setFromCamera(Ln,ut);let Ye=ai.intersectObject(ee,!1).find(qe=>qe.face);return Ye?{point:Ye.point,local:ee.worldToLocal(Ye.point.clone())}:null}function Se(){let K=i.parentElement;if(!K)return;let ue=new L,Me=1/0,Fe=1/0,Ye=-1/0,qe=-1/0;for(let[dt,At]of[[-2.6/2,3.64/2],[2.6/2,3.64/2],[2.6/2,-3.64/2],[-2.6/2,-3.64/2]]){ue.set(dt,At,0),T.localToWorld(ue),ue.project(ut);let Qt=(ue.x+1)/2*i.clientWidth,bt=(1-ue.y)/2*i.clientHeight;Me=Math.min(Me,Qt),Ye=Math.max(Ye,Qt),Fe=Math.min(Fe,bt),qe=Math.max(qe,bt)}let Tt=K.style;Tt.setProperty("--page-x",`${Math.round(Me)}px`),Tt.setProperty("--page-y",`${Math.round(Fe)}px`),Tt.setProperty("--page-w",`${Math.round(Ye-Me)}px`),Tt.setProperty("--page-h",`${Math.round(qe-Fe)}px`)}function ze(){let K=i.parentElement,ue=Math.max(1,(K?K.clientWidth:0)||i.clientWidth||window.innerWidth),Me=Math.max(1,(K?K.clientHeight:0)||i.clientHeight||window.innerHeight),Fe=l(ue,Me);s.getPixelRatio()!==Fe&&s.setPixelRatio(Fe),s.setSize(ue,Me,!1),ut.aspect=ue/Me,$t=yl(2.6,3.64,xl,ue/Me,o()),J.opacity=a.matches?.55:.85,ut.updateProjectionMatrix()}function st(K){let ue=Xt.v===0&&rn.v===0;Xt=Up(Xt,Wt*ls,K,yt),rn=Lh(rn,Wt>.5?1:0,Dp,K);let Me=Xt.x,Fe=Dt.clamp(Me/ls,0,1),Ye=Math.sin(Math.min(Math.PI,Me/ls)*Math.PI),qe=uv*Ye;if(ue&&qe===0&&me===0&&Me===Ee)return Fe;me=qe,Ee=Me,X.rotation.y=-Me,da(j,2.6,qe,Kn.cover);for(let Qt of Oe)da(Qt.geometry,2.6,qe,Qt.bend);da(V,2.6,qe*.35,Kn.right),da(D,2.184,qe*.35,Kn.sheet);let Tt=1-.45*Ye;A.color.setRGB(1,1,1).multiplyScalar(Tt),E.color.setRGB(1,1,1).multiplyScalar(1-.28*(1-Tt)),_.position.x=-2.6/2*(1-rn.x);let dt=Math.min(0,2.6*Math.cos(Me)),At=2.6-dt;return Q.position.x=_.position.x+(dt+2.6)/2+bi.x,Q.scale.set((At+2.6*(yr-1))/(2.6*yr),1,1),Fe}function Qe(K){if(P)return;if(!ne||document.hidden){De=K,Ie=requestAnimationFrame(Qe);return}let ue=ce?0:Math.min(.05,(K-De)/1e3);De=K,Ne+=ue,!q&&!W&&Ne>.45&&Be&&Ze&&(q=!0,Be.greet&&Be.greet.length&&vl(Ze,Be.greet,.75));let Me=st(ue),Fe=1-Math.min(1,Me*1.4);if(!he&&($!==0||te!==0)){let Lt=Math.exp(-vf*ue),jt=(1-Lt)/vf;C=Dt.clamp(C+$*gf.yaw*jt,-Wi.yaw,Wi.yaw),En=Dt.clamp(En+te*gf.pitch*jt,-Wi.pitch,Wi.pitch),$*=Lt,te*=Lt,Math.hypot($,te)<5&&($=0,te=0)}let Ye=Math.exp(-ue*4.5);Ve*=Ye,Ge.x*=Ye,Ge.y*=Ye,je=Math.max(0,je-ue*1.25);let qe=Fe*Bt,Tt=Math.sin(Ne*1.15)*.016*qe,dt=Math.sin(Ne*.8)*.004*qe,At=(o()?.03:.012)*Fe,Qt=(o()?-.065:-.035)*Fe,bt=At+oi+En+xe*.06*Fe,en=Qt+li+C+ie*.08*Fe,tn=1-Math.exp(-ue*8);v.position.y+=(Tt-v.position.y)*tn,v.rotation.x+=(bt-v.rotation.x)*tn,v.rotation.y+=(en-v.rotation.y)*tn,v.rotation.z+=(dt-v.rotation.z)*tn,u.position.x=Dt.lerp(u.position.x,(ie+C*.4)*1.2,1-Math.exp(-ue*4)),u.position.y=Dt.lerp(u.position.y,(-xe-En*.4)*.9,1-Math.exp(-ue*4));let ms=Re&&Me<.4?we:0;y.intensity=Dt.lerp(y.intensity,ms,1-Math.exp(-ue*8));let Ul=Dt.lerp($t.closedZ,$t.openZ,rn.x),gs=o()||ut.aspect<.85;ut.position.x=gs?2.6*.5*rn.x:0;let jf=gs?$t.closedZ:Ul;if(ut.position.z+=(jf-ut.position.z)*Math.min(1,ue*8),ut.position.y=$t.camYPerZ*ut.position.z,Ze&&!W&&Me<.95&&(Zp(Ze,ue*Bt,Ve),H.writePose(Ze)),It&&Vt&&Kt){let Lt=W||!bn?1:1+Math.sin(Ne*5.2)*.07+Math.sin(Ne*13.7)*.04+Math.sin(Ne*1.9)*.05,jt=1+je*1.6;It.intensity=Jt*Lt*jt*(.15+.85*Fe),Vt.visible=Me<.7,Kt.opacity=Math.min(1,.68*Lt*jt*(.2+.8*Fe))}tt&&(tt.points.visible=Me<.9,tt.points.material.opacity=(ke.opacity??(ke.kind==="gold"?.85:.92))*Fe,tt.update(ue,Ne,$e,Ge,Bt)),We&&rt&&Le&&(We.opacity=.55*Fe,rt.visible=Me<.9,W||(Le.offset.y=(Le.offset.y-ue*(.02-Ge.y*.005))%1,Le.offset.x=(Le.offset.x+ue*Ge.x*.012)%1));let qf=Xe;if(Xe=Math.max(0,Xe-ue*1.8),!W)for(let Lt of Oe){Lt.impulse=Math.max(Lt.impulse,qf*.6);let jt=Math.sin(Ne*2.1+Lt.phase)*(Lt.bob+Lt.impulse*.015);Lt.mesh.position.z=jt+Lt.baseZ*(ge-1),Lt.impulse=Math.max(0,Lt.impulse-ue*2.4)}if(_n>0){_n=Math.max(0,_n-ue);let Lt=Sn.getAttribute("position");for(let jt=0;jt<_t;jt+=1){let Yf=Lt.getX(jt)+gn[jt*3]*ue,Zf=Lt.getY(jt)+gn[jt*3+1]*ue,Kf=Lt.getZ(jt)+gn[jt*3+2]*ue;gn[jt*3+1]-=.75*ue,Lt.setXYZ(jt,Yf,Zf,Kf)}Lt.needsUpdate=!0,si.opacity=Math.min(.4,_n/1.05)}else si.opacity=0;g.update(y,ut),In.update(),Cn.visible=!In.stats().active,s.render(h,ut),Se(),Ie=requestAnimationFrame(Qe)}ze(),window.addEventListener("resize",ze);let Ke=i.parentElement&&typeof ResizeObserver<"u"?new ResizeObserver(ze):null;Ke&&i.parentElement&&Ke.observe(i.parentElement);let Mt=new On(1,1),kt=s.getRenderTarget();s.setRenderTarget(Mt);let fs=s.compileAsync(h,ut);return s.setRenderTarget(kt),await fs,Mt.dispose(),ut.position.set(0,$t.camYPerZ*$t.closedZ,$t.closedZ),Ie=requestAnimationFrame(K=>{De=K,Qe(K)}),{setActive(K){ne=!!K,De=performance.now()},setPaused(K){ce=!!K},setDeparture(K){In.set(K)},getPresentation(){return In.rect()},resize:ze,async updateCard(K){let ue=++ye;e={...K},await document.fonts.ready,!(ue!==ye||P)&&(oe.getContext("2d").drawImage(Z,0,0),await Wh(oe,e),!P&&(N.map.needsUpdate=!0,Ce()))},setPaperDepth(K){ge=Math.max(0,Math.min(100,Number(K)))/60;for(let ue of Oe)ue.mesh.position.z=ue.baseZ*(ge-1)},getStats(){let K=tt?.points.geometry.attributes.position.array;return{renderer:"WebGL2",normalMaps:1+Oe.filter(ue=>ue.material.normalMap).length,layerCount:Oe.length,hinge:Xt.x,bend:me,elapsed:Ne,wind:{...Ge},snowCount:K?K.length/3:0,snowSample:K?Array.from(K.slice(0,12)):[],departure:In.stats(),frozen:ce,active:ne,paperDepth:ge,snowMaskCoverage:Pe,pixelRatio:s.getPixelRatio(),mobileFraming:o(),renderSize:{width:i.width,height:i.height},letterTexture:{width:oe.width,height:oe.height},anisotropy:c,shadowSize:f.shadow.mapSize.x}},capture(K=1400,ue=1960){let Me=s.getSize(new pe),Fe=s.getPixelRatio(),Ye=ut.aspect,qe=ut.position.clone(),Tt={...Xt},dt={...rn};Xt={x:Wt*ls,v:0},rn={x:Wt,v:0},me=Number.NaN,st(0),s.setPixelRatio(1),s.setSize(K,ue,!1),ut.aspect=K/ue,ut.updateProjectionMatrix();let At=Math.tan(Dt.degToRad(xl/2)),Qt=Math.max(hs(3.64,.88,At),hs(2.6*(Wt?2:1),.9,At*K/ue));ut.position.set(0,0,Qt),s.render(h,ut);let bt=document.createElement("canvas");bt.width=K,bt.height=ue;let en=bt.getContext("2d");return en.fillStyle="#faf9f7",en.fillRect(0,0,K,ue),en.drawImage(i,0,0),s.setPixelRatio(Fe),s.setSize(Me.x,Me.y,!1),Xt=Tt,rn=dt,me=Number.NaN,st(0),ut.aspect=Ye,ut.position.copy(qe),ut.updateProjectionMatrix(),s.render(h,ut),bt},setOpen(K,ue=!1){let Me=K?1:0;if(Me===1&&Wt===0&&(Pn(),En=0,C=0,$=0,te=0),Wt=Me,ue||W){Xt={x:Me*ls,v:0},rn={x:Me,v:0},me=Number.NaN,st(0);let Fe=o()||ut.aspect<.85,Ye=Fe?$t.closedZ:Dt.lerp($t.closedZ,$t.openZ,Me);ut.position.set(Fe?2.6*.5*Me:0,$t.camYPerZ*Ye,Ye)}},setTilt(K,ue){ve(K,ue)},setPointer(K,ue,Me,Fe=0,Ye=0){if(Re=!!Me,!Re){ie=0,xe=0,we=0;return}let qe=i.getBoundingClientRect();qe.width>0&&qe.height>0&&(ie=Dt.clamp((K-qe.left)/qe.width*2-1,-1,1),xe=Dt.clamp((ue-qe.top)/qe.height*2-1,-1,1)),Number.isFinite(Fe)&&(Ve=Dt.clamp(Ve+Fe*.0011,-1,1),Ge.x=Dt.clamp(Ge.x+Fe*.005,-4,4)),Number.isFinite(Ye)&&(Ge.y=Dt.clamp(Ge.y-Ye*.005,-4,4));let Tt=Ue(K,ue);if(Tt){let dt=_.worldToLocal(Tt.point.clone());y.position.set(dt.x,dt.y,.022+.52),we=1.65}else we=0},setOrbit(K,ue,Me=!0){he=!!Me,En=Dt.clamp(Number.isFinite(K)?K:0,-Wi.pitch,Wi.pitch),C=Dt.clamp(Number.isFinite(ue)?ue:0,-Wi.yaw,Wi.yaw),he&&($=0,te=0)},getOrbit(){return{x:En,y:C}},releaseOrbit(K=0,ue=0){he=!1,$=Dt.clamp(Number.isFinite(K)?K:0,-1800,1800),te=Dt.clamp(Number.isFinite(ue)?ue:0,-1800,1800),Xe=Math.max(Xe,Dt.clamp(Math.hypot($,te)/1400,0,.7))},hitCard(K,ue){return be(K,ue)},tapAt(K,ue){if(Wt>.5||!Be||!Ze)return!1;let Me=Ue(K,ue);if(!Me)return!1;let Fe=$p(Me.local,fe,_e),Ye=Jp(Be,Fe.x,Fe.y);if(Ye.kind==="glow")return je=1,Be.glowKick&&vl(Ze,Be.glowKick,1.15),Xe=Math.max(Xe,.45),Pn(Me.point),!0;if(Ye.kind==="tap"){if(Ye.tap.kick&&vl(Ze,Ye.tap.kick,1.1),Ye.tap.lift&&(Xe=Math.max(Xe,.55)),Ye.tap.sparkle){let qe=Qp(Ye.tap.sparkle,fe,_e),Tt=ee.localToWorld(new L(qe.x,qe.y,.022+.06));Pn(Tt)}else Pn(Me.point);return!0}return!1},dispose(){if(m.removeFromParent(),P)return;P=!0,cancelAnimationFrame(Ie),Ae.geometry.dispose(),de.dispose(),ae.dispose(),window.removeEventListener("resize",ze),Ke&&Ke.disconnect();for(let ue of Oe){ue.mesh.removeFromParent(),ue.geometry.dispose(),ue.texture.dispose(),ue.material.dispose();for(let Me of ue.owned)Me.dispose()}for(let ue of w)ue.dispose();j.dispose(),V.dispose(),D.dispose(),tt&&tt.dispose(),rt&&We&&Le&&(rt.geometry.dispose(),We.alphaMap&&We.alphaMap.dispose(),We.dispose(),Le.dispose()),Kt&&(Kt.map&&Kt.map.dispose(),Kt.dispose()),It&&It.dispose(),Sn.dispose(),si.dispose(),vn.dispose(),y.dispose(),Q.geometry.dispose(),J.dispose();for(let ue of[M,S,A,E,N,k])ue.dispose();b.dispose(),re.dispose(),S.map&&S.map.dispose(),A.map&&A.map.dispose(),E.map&&E.map.dispose(),k.map&&k.map.dispose(),N.map&&N.map.dispose(),d.dispose(),p.dispose(),s.dispose(),v.removeFromParent();let K=i.parentElement;if(K)for(let ue of["--page-x","--page-y","--page-w","--page-h"])K.style.removeProperty(ue)}}}function pv(i){let e=Math.round(Math.sqrt(i.length/4)),t=document.createElement("canvas");t.width=e,t.height=e;let n=t.getContext("2d");return n&&n.putImageData(new ImageData(i,e,e),0,0),t}function fv(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d");if(t){let n=t.createRadialGradient(128,128,4,128,128,124);n.addColorStop(0,"rgba(255, 245, 200, 0.95)"),n.addColorStop(.28,"rgba(255, 208, 110, 0.55)"),n.addColorStop(.62,"rgba(255, 180, 75, 0.16)"),n.addColorStop(1,"rgba(255, 180, 75, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256)}return e}function Xh(){let i=new Ni,e=new ln;e.deleteAttribute("uv");let t=new Zt({side:nn}),n=new Zt,r=new cr(16777215,900,28,2);r.position.set(.418,16.199,.3),i.add(r);let s=new ot(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),i.add(s);let a=[[-10.906,2.009,1.846,0,-.195,2.328,7.905,4.651],[-5.607,-.754,-.758,0,.994,1.97,1.534,3.955],[6.167,.857,7.803,0,.561,3.927,6.285,3.687],[-2.017,.018,6.124,0,.333,2.002,4.566,2.062],[2.291,-.756,-2.621,0,-.286,1.546,1.552,1.496],[-2.193,-.369,-5.547,0,.516,3.875,3.482,2.982]];for(let c of a){let h=new ot(e,n);h.position.set(c[0],c[1],c[2]),h.rotation.set(c[3],c[4],0),h.scale.set(c[5],c[6],c[7]),i.add(h)}let o=[[-16.116,14.37,8.208,.1,2.428,2.739,50],[-16.109,18.021,-8.207,.1,2.425,2.751,50],[14.904,12.198,-1.832,.15,4.265,6.331,17],[-.462,8.89,14.52,4.38,5.441,.088,43],[3.235,11.486,-12.541,2.5,2,.1,20],[0,20,0,1,.1,1,100]];for(let c of o){let h=new ot(e,new fn);h.material.color.setScalar(c[6]),h.position.set(c[0],c[1],c[2]),h.scale.set(c[3],c[4],c[5]),i.add(h)}let l=[[-4.2,4.8,13.8,11,8,.2,16775404,6.5],[3.8,1.4,14.2,10,7.5,.2,16775922,3.2]];for(let c of l){let h=new ot(e,new fn({color:new He(c[6]).multiplyScalar(c[7])}));h.position.set(c[0],c[1],c[2]),h.scale.set(c[3],c[4],c[5]),i.add(h)}return i}var bl=class{constructor(e,t,n,r,s){this.canvas=e,this.stage=e.parentElement,this.readState=t,this.artData=n,this.onFlip=r,this.onFailure=s,this.active=!1,this.open=!1,this.pending=!1,this.failed=new Set,e.addEventListener("pointermove",o=>{if(!this.engine)return;let l=performance.now(),c=this.pointer||{x:o.clientX,y:o.clientY,t:l-16},h=Math.max(.008,(l-c.t)/1e3),p=(o.clientX-c.x)/h,d=(o.clientY-c.y)/h;this.pointer={x:o.clientX,y:o.clientY,t:l,vx:p,vy:d};let f=this.engine.hitCard(o.clientX,o.clientY);if(this.engine.setPointer(o.clientX,o.clientY,f,p,d),this.drag){let u=o.clientX-this.drag.x,x=o.clientY-this.drag.y;Math.hypot(u,x)>5&&(this.drag.moved=!0),this.engine.setOrbit(this.drag.orbit.x+x*.0025,this.drag.orbit.y+u*.0035,!0)}}),e.addEventListener("pointerleave",()=>{this.drag||(this.engine?.setPointer(0,0,!1),this.pointer=null)}),e.addEventListener("pointerdown",o=>{this.engine?.hitCard(o.clientX,o.clientY)&&(this.drag={x:o.clientX,y:o.clientY,orbit:this.engine.getOrbit(),moved:!1},e.setPointerCapture(o.pointerId))});let a=o=>{let l=this.drag;this.drag=null,l&&(l.moved?this.engine?.releaseOrbit(this.pointer?.vx||0,this.pointer?.vy||0):o.type==="pointerup"&&this.onFlip(!1))};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("keydown",o=>{if((o.key==="Enter"||o.key===" ")&&(o.preventDefault(),this.onFlip(!0)),["ArrowLeft","ArrowRight"].includes(o.key)&&this.engine){o.preventDefault();let l=this.engine.getOrbit();this.engine.setOrbit(l.x,l.y+(o.key==="ArrowLeft"?-.08:.08),!1)}})}update(){let e=this.readState();if(this.wanted=e.cover,!this.artData.layouts[this.wanted]){this.stage.classList.remove("gl-ready"),this.engine?.setActive(!1);return}if(this.key===this.wanted&&this.engine){let t=JSON.stringify([e.recipient,e.title,e.message,e.sender,e.date]);this.textKey!==t&&(this.textKey=t,clearTimeout(this.textTimer),this.textTimer=setTimeout(()=>this.engine?.updateCard(this.readState()),40)),this.engine.setPaperDepth(e.paperDepth),this.stage.classList.add("gl-ready"),this.engine.setActive(this.active)}else this.active&&!this.pending&&!this.failed.has(this.wanted)&&this.initialize()}async initialize(){this.pending=!0,this.stage.classList.remove("gl-ready");try{for(;this.active&&this.wanted!==this.key&&this.artData.layouts[this.wanted];){let e=this.wanted,t=this.artData.layouts[e];this.engine?.dispose(),this.engine=null,this.key=null;let n=await Ml(this.canvas,{...this.readState()},{layout:t,files:this.artData.files,manifest:{entries:t.materials},bakedPrefix:"/assets/cards/"+e+"/baked/",titleColor:e==="gift-atelier"?"#f5e3c1":"#355347"});this.engine=n,this.key=e,this.textKey="",n.setOpen(this.open,!0),n.setPaperDepth(this.readState().paperDepth),n.setActive(this.active),e===this.wanted&&this.stage.classList.add("gl-ready")}this.update()}catch(e){this.failed.add(this.wanted),this.stage.classList.remove("gl-ready"),this.error=String(e.message),this.onFailure?.(e)}finally{this.pending=!1}}setActive(e){this.active=e,this.engine?.setActive(e),e&&this.update()}setOpen(e,t=!1){this.open=e,this.engine?.setOpen(e,t)}resize(){this.engine?.resize()}get ready(){return!!(this.engine&&this.key===this.wanted&&this.stage.classList.contains("gl-ready"))}capture(e,t){return this.ready?this.engine.capture(e,t):null}getStats(){return{ready:this.ready,pending:this.pending,key:this.key,error:this.error||null,...this.engine?.getStats(),presentation:this.engine?.getPresentation()}}};function Sl(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function bf(i,e,t=0){let n=Math.floor(i),r=Math.floor(e),s=i-n,a=e-r,o=s*s*(3-2*s),l=a*a*(3-2*a),c=m=>t>0?(m%t+t)%t:m,h=c(n),p=c(n+1),d=c(r),f=c(r+1),u=Sl(h,d),x=Sl(p,d),v=Sl(h,f),_=Sl(p,f);return u+(x-u)*o+(v-u)*l+(u-x-v+_)*o*l}function mv(i,e,t){let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)}function gv(i,e,t,n=0){let r=bf(i/t,e/t,n),s=bf(i/(t*.5)+19.7,e/(t*.5)+7.3,n*2);return mv(.18,.88,r*.68+s*.32)}function jh(i,e,t,n,r){let s=new Uint8ClampedArray(e*t*4),a=(o,l)=>{let c=r?(o+e)%e:Math.min(e-1,Math.max(0,o)),h=r?(l+t)%t:Math.min(t-1,Math.max(0,l));return i[h*e+c]};for(let o=0;o<t;o+=1)for(let l=0;l<e;l+=1){let c=-(a(l+1,o)-a(l-1,o))*n,h=(a(l,o+1)-a(l,o-1))*n,p=1/Math.sqrt(c*c+h*h+1),d=(o*e+l)*4;s[d]=(c*p*.5+.5)*255,s[d+1]=(h*p*.5+.5)*255,s[d+2]=(p*.5+.5)*255,s[d+3]=255}return s}function Sf(i,e){let t=i/e,n=new Float32Array(i*i);for(let r=0;r<i;r+=1)for(let s=0;s<i;s+=1)n[r*i+s]=gv(s,r,t,e);return jh(n,i,i,1.6,!0)}function Ef(i=512,e=24){let t=document.createElement("canvas");return t.width=t.height=i,t.getContext("2d").putImageData(new ImageData(Sf(i,e),i,i),0,0),t}var Tf={ivory:{paper:"#f1e9dc",ink:"#3a2f28"},kraft:{paper:"#c6a682",ink:"#3b2a1c"},sage:{paper:"#b7c4ad",ink:"#2c3a2a"},midnight:{paper:"#2d3a52",ink:"#efe6d4"}},wf={red:{color:"#8f1d1d",metalness:.05},green:{color:"#2c5639",metalness:.05},gold:{color:"#b8892e",metalness:.75},navy:{color:"#22324f",metalness:.05}};var Af=3,Yh=4,vv=1.75,Zh=.024,Kh=-.08,_v=Yh/2+3.64/2+.25,xv=.55,yv={rotX:-.1,rotY:0,rotZ:.05},Mv={rotX:0,rotY:0,rotZ:0},bv=-7.5,ma=Object.freeze({x:0,y:0,z:0,rotX:.015,rotY:-.04,rotZ:-.006}),Sv={lookY:0,distance:1,oblique:0},Ev={lookY:1.6,distance:1.5,oblique:1},Tv={lookY:.6,distance:1.3,oblique:1},wv={lookY:.15,distance:.92,oblique:.6},Jh=i=>Math.min(1,Math.max(0,i)),ga=(i,e,t)=>Jh((i-e)/(t-e)),va=i=>{let e=Jh(i);return e<.5?4*e*e*e:1-(-2*e+2)**3/2},yn=(i,e,t)=>i*(1-t)+e*t,qh=(i,e,t)=>({lookY:yn(i.lookY,e.lookY,t),distance:yn(i.distance,e.distance,t),oblique:yn(i.oblique,e.oblique,t)});function Av(i){let e=i-3.64/2,t=Jh((e-vv)/.4);return t*t*(3-2*t)}function Rv(i,e){let t=Av(e);return{x:0,y:i+e,z:yn(Zh,xv,t),...Cv(Mv,yv,t)}}function Cv(i,e,t){return{rotX:yn(i.rotX,e.rotX,t),rotY:yn(i.rotY,e.rotY,t),rotZ:yn(i.rotZ,e.rotZ,t)}}var Xi=4.4;function $h(i){let e=Math.min(i,Xi),t=va(ga(e,0,1)),n=va(ga(e,.3,1.4)),r=va(ga(e,1.5,3.1)),s=va(ga(e,3.1,Xi)),a=yn(0,bv,s),o=yn(Kh,_v,r),l=Rv(0,o);s>0&&(l={x:0,y:yn(l.y,ma.y,s),z:yn(l.z,ma.z,s),rotX:yn(l.rotX,ma.rotX,s),rotY:yn(l.rotY,ma.rotY,s),rotZ:yn(l.rotZ,ma.rotZ,s)});let c=qh(wv,Tv,t);return c=qh(c,Ev,va(ga(e,1.5,3.1))),c=qh(c,Sv,s),{phase:e>=Xi?"done":e>=3.1?"leave":e>=1.5?"out":"unfold",envelope:{y:a},card:l,flapFold:1-n,camera:c}}var ht={w:Af,h:Yh,backZ:0,backThickness:.012,cardInY:Kh,cardSlotZ:Zh,flapThickness:.012,sideZ:.042,bottomZ:.058,flapHingeZ:.004,apexY:.15,sideTopInset:.04,sideApexX:.12,flapDepth:2.02};function Rf(i,e,t){let n=Math.min(1,Math.max(0,i)),r=1.2*Math.sin(Math.PI*n),s=.072*(1-(1-n)**3),a=t/e,o=[{y:0,z:s}],l=0,c=0;for(let h=0;h<e;h+=1){let p=(h+.5)/e,d=Math.min(Math.PI,Math.max(0,Math.PI*n+r*(.5-p)));l+=Math.cos(d)*a,c+=Math.sin(d)*a,o.push({y:l,z:c+s})}return o}var El=32;function _a(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");if(!n)throw new Error("2D canvas unavailable: cannot draw the envelope");return[t,n]}function Pv(i,e=768){let[t,n]=_a(e,e);n.fillStyle=i,n.fillRect(0,0,e,e);for(let r=0;r<40;r+=1){let s=n.createRadialGradient(Math.random()*e,Math.random()*e,0,Math.random()*e,Math.random()*e,180+Math.random()*260);s.addColorStop(0,`rgba(${Math.random()>.5?"255,255,255":"120,90,60"},0.035)`),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,e,e)}n.lineCap="round";for(let r=0;r<1400;r+=1){let s=Math.random()*e,a=Math.random()*e,o=Math.random()*Math.PI,l=4+Math.random()*14;n.strokeStyle=Math.random()>.6?"rgba(255,255,255,0.18)":"rgba(90,70,50,0.07)",n.lineWidth=.6+Math.random()*.8,n.beginPath(),n.moveTo(s,a),n.lineTo(s+Math.cos(o)*l,a+Math.sin(o)*l),n.stroke()}return t}function Iv(i=1024){let[e,t]=_a(i,i);t.fillStyle="#8c2b26",t.fillRect(0,0,i,i),t.fillStyle="rgba(0,0,0,0.12)";for(let n=0;n<i;n+=18)t.fillRect(0,n,i,1);t.strokeStyle="#e7c27a",t.lineWidth=3;for(let n=0;n<14;n+=1)for(let r=0;r<10;r+=1){t.save(),t.translate((r+n%2*.5)*(i/10)+20,n*(i/14)+30);for(let s=0;s<3;s+=1)t.rotate(Math.PI/3),t.beginPath(),t.moveTo(-14,0),t.lineTo(14,0),t.stroke();t.restore()}return e}function Cf(i,e,t=512){let n=Math.round(t*ht.h/ht.w),[r,s]=_a(t,n);s.drawImage(i,0,0,t,n);let a=([o,l])=>[(o+ht.w/2)/ht.w*t,(ht.h/2-l)/ht.h*n];for(let[o,l,c,h,p]of[[18,.16,-8,10,22],[3,.22,-2,3,3]]){s.save(),s.filter=`blur(${o}px)`,s.strokeStyle=`rgba(60, 42, 30, ${l})`,s.lineWidth=p,s.lineJoin="round";for(let d of e)s.beginPath(),d.forEach((f,u)=>{let[x,v]=a(f);u===0?s.moveTo(x+c,v+h):s.lineTo(x+c,v+h)}),s.stroke();s.restore()}return r}function Lv(){let[i,e]=_a(512,512);return e.fillStyle="#000",e.fillRect(0,0,512,512),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,512),e.lineTo(512,512),e.quadraticCurveTo(470,200,300,26),e.quadraticCurveTo(256,0,212,26),e.quadraticCurveTo(42,200,0,512),e.fill(),i}function Dv(){let[i,e]=_a(512,512),t=512/1.5,n=512/1.35,r=(512-t)/2,s=(512-n)/2;return e.fillStyle="rgba(48, 36, 28, 1)",e.filter="blur(34px)",e.globalAlpha=.3,e.fillRect(r-10,s+18,t,n),e.filter="blur(8px)",e.globalAlpha=.55,e.fillRect(r-3,s+5,t-2,n-2),i}function Si(i,e=!0){let t=new xn(i);return e&&(t.colorSpace=xt),t.anisotropy=8,t}function Pf(i){return i.repeat.set(1/ht.w,1/ht.h),i.offset.set(.5,.5),i}function Qh(i,e){let t=new rr;t.moveTo(i[0][0],i[0][1]);for(let n=1;n<i.length;n+=1)e&&n===e.index?t.quadraticCurveTo(e.control[0],e.control[1],i[n][0],i[n][1]):t.lineTo(i[n][0],i[n][1]);return t.closePath(),new Kr(t,{depth:.006,bevelEnabled:!0,bevelThickness:.003,bevelSize:.006,bevelSegments:2,curveSegments:24})}function If(i,e=8){let t=new cn,n=[],r=X=>(n.push(X),X),s=r(Si(Ef(512,24),!1));s.wrapS=Nn,s.wrapT=Nn,s.repeat.set(2.2,2.2);let a=Pv(Tf[i].paper),o=ht.w/2,l=ht.h/2,c=[[-o,-l+.25],[-.3,ht.apexY+.22],[0,ht.apexY+.35],[.3,ht.apexY+.22],[o,-l+.25]],h=[[-o,l-ht.sideTopInset],[-ht.sideApexX,ht.apexY],[-o,-l+ht.sideTopInset]],p=[[o,l-ht.sideTopInset],[ht.sideApexX,ht.apexY],[o,-l+ht.sideTopInset]],d=(X,j=1)=>r(new Bn({map:X,color:new He(j,j*.995,j*.99),normalMap:s,normalScale:new pe(1,1),roughness:.86,sheen:.35,sheenColor:new He(16777215),sheenRoughness:.8})),f=d(r(Si(a))),u=d(r(Pf(Si(Cf(a,[c]))))),x=d(r(Pf(Si(a))),.985),v=Iv(),_=r(Si(v)),m=r(new Zt({map:r(Si(Cf(v,[h,p]))),normalMap:s,normalScale:new pe(.5,.5),roughness:.75}));for(let X of[_])X.anisotropy=e;let g=new ot(r(new hn(ht.w*1.5,ht.h*1.35)),r(new fn({map:r(Si(Dv())),transparent:!0,depthWrite:!1,opacity:.85})));g.position.z=-.05,t.add(g);let y=new ot(r(new ln(ht.w,ht.h,ht.backThickness)),[f,f,f,f,m,f]);y.position.z=ht.backZ;let b=new ot(r(Qh(h)),u),M=new ot(r(Qh([p[0],p[2],p[1]])),u);b.position.z=ht.sideZ,M.position.z=ht.sideZ;let S=new ot(r(Qh([[-o,-l],[o,-l],[o,-l+.25],[0,ht.apexY+.35],[-o,-l+.25]],{index:3,control:[.45,ht.apexY+.05]})),x);S.position.z=ht.bottomZ;for(let X of[y,b,M,S])X.castShadow=!0,X.receiveShadow=!0,t.add(X);let A=r(new hn(ht.w,ht.flapDepth,1,El)),E=A.attributes.position;E.setUsage(oa);let N=r(Si(Lv(),!1)),k=r(new Zt({map:_,alphaMap:N,alphaTest:.5,normalMap:s,normalScale:new pe(.5,.5),roughness:.75,side:Bi})),H=d(r(Si(a)),.99);H.alphaMap=N,H.alphaTest=.5,H.side=nn;let V=new ot(A,k),T=new ot(A,H);V.customDepthMaterial=r(new Jr({depthPacking:sl,alphaMap:N,alphaTest:.5})),V.castShadow=!0;for(let X of[V,T])X.receiveShadow=!0,t.add(X);let D=X=>{let j=Rf(X,El,ht.flapDepth);for(let ee=0;ee<=El;ee+=1){let re=El-ee;for(let J of[re*2,re*2+1])E.setY(J,l+j[ee].y),E.setZ(J,ht.flapHingeZ+j[ee].z)}E.needsUpdate=!0,A.computeVertexNormals(),A.computeBoundingSphere()};D(0);let F=l-ht.flapDepth;return{group:t,setFold:D,sealAt:new L(0,F+.22,ht.flapHingeZ+.078),dispose(){for(let X of n)X.dispose()}}}var Uv={snowflake:"M50 10 L50 90 M15.4 30 L84.6 70 M15.4 70 L84.6 30 M50 22 L42 14 M50 22 L58 14 M50 78 L42 86 M50 78 L58 86 M25 36 L14 38 M25 36 L22 25 M75 64 L86 62 M75 64 L78 75 M25 64 L22 75 M25 64 L14 62 M75 36 L78 25 M75 36 L86 38",star:"M50 8 L60 38 L92 38 L66 57 L76 88 L50 69 L24 88 L34 57 L8 38 L40 38 Z",holly:"M50 52 C38 40 22 42 14 30 C26 30 30 22 30 14 C40 24 48 34 50 52 Z M50 52 C62 40 78 42 86 30 C74 30 70 22 70 14 C60 24 52 34 50 52 Z M44 62 A8 8 0 1 0 44.1 62 M58 64 A8 8 0 1 0 58.1 64 M51 76 A8 8 0 1 0 51.1 76",reindeer:"M50 86 C40 86 36 74 38 62 C30 58 30 50 36 48 C38 40 44 36 50 36 C56 36 62 40 64 48 C70 50 70 58 62 62 C64 74 60 86 50 86 Z M40 38 L32 18 M32 18 L22 14 M32 18 L30 8 M36 28 L26 28 M60 38 L68 18 M68 18 L78 14 M68 18 L70 8 M64 28 L74 28",gift:"M18 40 H82 V86 H18 Z M14 30 H86 V42 H14 Z M50 30 V86 M50 30 C44 18 30 16 32 26 C34 32 44 30 50 30 C56 30 66 32 68 26 C70 16 56 18 50 30"};function Lf(i){return Uv[i]}function Df(i){return i==="snowflake"}var eu=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Uf(i,e){return 1.42+.07*Math.sin(3*i+e*1.7)+.045*Math.sin(5*i+e*2.9)+.025*Math.sin(11*i+e*.6)}function tu(i,e,t){return e<=0?0:e*Uf(i,t)}function Nv(i,e,t,n){let r=eu(1.0304000000000002,1.1224,i)*(1-eu(t*.92,t,i));if(r===0)return 0;let s=2.6*Math.sin(3*e+n)+1.4*Math.sin(7*e+2*n)+.7*Math.sin(13*e+.5*n),o=.013*(.55+.45*Math.sin(5*e+1.3*n+6*i))*Math.sin((i-.92)*34+s),l=.004*Math.sin(23*e+6*i+n)*Math.sin(9*e-n);return r*(o+l)}function Tl(i,e,t,n,r){if(t<=0)return 0;let s=Math.hypot(i,e)/t,a=Math.atan2(e,i),o=Uf(a,r);if(s>=o)return 0;let l=.6+.4*Math.min(1,t),h=.15*(1-(1-Math.min(1,(o-s)/(.18*o)))**2),p=.075*Math.exp(-(((s-.92*1.08)/.075)**2)),d=h+p+Nv(s,a,o,r),f=s*Math.cos(a)/(.92*.82),u=s*Math.sin(a)/(.92*.82),x=Math.hypot(f,u)<1?n(f,u):0,_=.09+.022*Math.exp(-(((s-.92*.9)/.02)**2))+.05*x,m=eu(.92-.03,.92+.01,s);return l*(_*(1-m)+d*m)}var wl=.27,xa=3,us=72,mn=192,ds=1.6,Pt=512;function nu(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("2D canvas unavailable: cannot draw the wax seal");return[t,n]}function Fv(i){let[,t]=nu(256,256);if(t.fillStyle="#000",t.fillRect(0,0,256,256),t.save(),t.translate(256*.1,256*.1),t.scale(256*.8/100,256*.8/100),t.fillStyle="#fff",t.strokeStyle="#fff",i.stamp==="initials")t.textAlign="center",t.textBaseline="middle",t.font=`700 52px ${Vh("serif")}`,t.fillText((i.initials??"").toUpperCase(),50,53);else{let r=new Path2D(Lf(i.stamp));Df(i.stamp)?(t.lineWidth=7,t.lineCap="round",t.lineJoin="round",t.stroke(r)):t.fill(r)}t.restore(),t.filter="blur(1.6px)",t.drawImage(t.canvas,0,0);let n=t.getImageData(0,0,256,256).data;return(r,s)=>{let a=Math.round((r+1)/2*255),o=Math.round((1-s)/2*255);return a<0||o<0||a>=256||o>=256?0:n[(o*256+a)*4]/255}}function Ov(i){let e=new Float32Array(Pt*Pt);for(let t=0;t<Pt;t+=1){let n=ds-t/(Pt-1)*2*ds;for(let r=0;r<Pt;r+=1){let s=r/(Pt-1)*2*ds-ds;e[t*Pt+r]=Tl(s,n,1,i,xa)}}return e}function Bv(i,e){let[t,n]=nu(Pt,Pt),r=n.createImageData(Pt,Pt),s=e.clone().multiplyScalar(.62),a=e.clone().lerp(new He("#ff8a5c"),.35).multiplyScalar(1.12),o=new He,l=(c,h)=>i[Math.min(Pt-1,Math.max(0,h))*Pt+Math.min(Pt-1,Math.max(0,c))];for(let c=0;c<Pt;c+=1)for(let h=0;h<Pt;h+=1){let p=l(h,c),d=(c*Pt+h)*4;if(p<=0){r.data[d+3]=0;continue}let f=(l(h-3,c)+l(h+3,c)+l(h,c-3)+l(h,c+3))/4-p,u=Math.min(1,Math.max(0,f*90)),x=1-Math.min(1,p/.11);o.copy(e).lerp(a,x*.8).lerp(s,u*.7),o.convertLinearToSRGB(),r.data[d]=Math.round(Math.min(1,o.r)*255),r.data[d+1]=Math.round(Math.min(1,o.g)*255),r.data[d+2]=Math.round(Math.min(1,o.b)*255),r.data[d+3]=255}return n.putImageData(r,0,0),t}function Nf(i,e){let t=new xn(i);return e&&(t.colorSpace=xt),t.anisotropy=8,t}function kv(){let i=new vt,e=1+us*mn;i.setAttribute("position",new wt(new Float32Array(e*3),3).setUsage(oa));let t=new Float32Array(e*2);t[0]=.5,t[1]=.5;for(let r=1;r<=us;r+=1)for(let s=0;s<mn;s+=1){let a=s/mn*Math.PI*2,o=r/us*tu(a,1,xa),l=1+(r-1)*mn+s;t[l*2]=.5+Math.cos(a)*o/(2*ds),t[l*2+1]=.5+Math.sin(a)*o/(2*ds)}i.setAttribute("uv",new wt(t,2));let n=[];for(let r=0;r<mn;r+=1)n.push(0,1+r,1+(r+1)%mn);for(let r=1;r<us;r+=1)for(let s=0;s<mn;s+=1){let a=1+(r-1)*mn+s,o=1+(r-1)*mn+(s+1)%mn,l=a+mn,c=o+mn;n.push(a,l,o,o,l,c)}return i.setIndex(n),i}function Ff(i){let e=Fv(i),t=Ov(e),n=Nf((()=>{let[f,u]=nu(Pt,Pt);return u.putImageData(new ImageData(jh(t,Pt,Pt,26,!1),Pt,Pt),0,0),f})(),!1),r=wf[i.color],s=Nf(Bv(t,new He(r.color)),!0),a=kv(),o=a.attributes.position,l=f=>{let u=Math.min(1,Math.max(0,f));o.setXYZ(0,0,0,Tl(0,0,u,e,xa)*wl);for(let x=1;x<=us;x+=1)for(let v=0;v<mn;v+=1){let _=v/mn*Math.PI*2,m=x/us*tu(_,u,xa)*.999,g=Math.cos(_)*m,y=Math.sin(_)*m;o.setXYZ(1+(x-1)*mn+v,g*wl,y*wl,Tl(g,y,u,e,xa)*wl)}o.needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere()};l(1);let c=[new An(new L(-1,0,0),0),new An(new L(1,0,0),0)],h=c.map(f=>new Bn({map:s,normalMap:n,normalScale:new pe(1,1),metalness:r.metalness,roughness:.32,clearcoat:1,clearcoatRoughness:.16,sheen:.3,sheenColor:new He("#ffb08a"),sheenRoughness:.5,emissive:new He("#c8361a"),emissiveIntensity:0,clippingPlanes:[f],transparent:!0})),p=[new ot(a,h[0]),new ot(a,h[1])],d=new cn;for(let f of p)f.castShadow=!0,f.receiveShadow=!0,d.add(f);return{group:d,halves:p,material:h,planes:c,setSpread:l,dispose(){a.dispose(),n.dispose(),s.dispose();for(let f of h)f.dispose()}}}function Of(i){return{stage:i,t:0}}var Ei=i=>({stage:i,t:0});function iu(i,e,t=!1){switch(e.type){case"press":return i.stage==="idle"?Ei("pressing"):i;case"release":return i.stage==="pressing"?Ei("idle"):i;case"break":return i.stage!=="sealed"?i:Ei(t?"broken":"breaking");case"tick":{let n=i.t+e.dt;switch(i.stage){case"pressing":return n<1e3?{stage:"pressing",t:n}:Ei(t?"sealed":"spreading");case"spreading":return n<650?{stage:"spreading",t:n}:Ei("cooling");case"cooling":return n<1100?{stage:"cooling",t:n}:Ei("sealed");case"breaking":return n<700?{stage:"breaking",t:n}:Ei("broken");default:return i}}}}function Bf(i){let e={press:1,spread:1,cool:1,crack:0};switch(i.stage){case"idle":return{press:0,spread:0,cool:0,crack:0};case"pressing":return{press:Math.min(1,i.t/1e3),spread:0,cool:0,crack:0};case"spreading":return{press:1,spread:i.t/650,cool:0,crack:0};case"cooling":return{press:1,spread:1,cool:i.t/1100,crack:0};case"sealed":return e;case"breaking":return{...e,crack:i.t/700};case"broken":return{...e,crack:1}}}function kf({mode:i,stage:e,ready:t,deliverLabel:n}){return i==="transit"?n?`\u8FD9\u5C01\u4FE1\u8FD8\u5728\u8DEF\u4E0A\uFF0C${n}\u9001\u8FBE`:"\u8FD9\u5C01\u4FE1\u8FD8\u5728\u8DEF\u4E0A":t?i==="seal"?e==="idle"?"\u6309\u4F4F\u706B\u6F06\u5904 1 \u79D2\uFF0C\u76D6\u4E0A\u5370\u7AE0":null:e==="sealed"?"\u70B9\u4E00\u4E0B\u706B\u6F06\uFF0C\u62C6\u5F00\u8FD9\u5C01\u4FE1":null:null}function zf(i,e){let t=i.querySelector("canvas"),n=i.querySelector("button"),r=i.querySelector("[role=status]"),s=!1,a=!1,o=!1,l=!1,c=!0,h=0,p=0,d=performance.now(),f=e.reduced,u=Of("sealed"),x=new as({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});x.localClippingEnabled=!0,x.outputColorSpace=xt,x.shadowMap.enabled=!0,x.shadowMap.type=$r,x.toneMapping=es,x.setClearAlpha(0);let v=new Ni,_=new zt(30,1,.1,100),m=new Gi(x),g=Xh(),y=m.fromScene(g,.04);v.environment=y.texture,v.environmentIntensity=.25,g.traverse(z=>{z.isMesh&&(z.geometry.dispose(),Array.isArray(z.material)?z.material.forEach(G=>G.dispose()):z.material.dispose())}),v.add(new hr(16775672,1.3),new lr(16775926,14734028,.45));let b=new _i(16775408,1.45);b.position.set(6.8,4.8,3.2),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),Object.assign(b.shadow.camera,{near:1,far:20,left:-4,right:4,top:6.5,bottom:-5}),b.shadow.camera.updateProjectionMatrix(),b.shadow.bias=-6e-4,v.add(b);let M=new _i(14477567,.65);M.position.set(-5.5,-2,2.8),v.add(M);let S=If("ivory",Math.min(16,x.capabilities.getMaxAnisotropy()));v.add(S.group);let A=Ff({color:"red",stamp:"snowflake"});A.group.position.copy(S.sealAt),S.group.add(A.group);let E=new Zt({color:15130065,roughness:.9}),N=new Zt({roughness:.8,metalness:.02}),k=new ln(2.6,3.64,.022),H=new ot(k,[E,E,E,E,N,E]);H.castShadow=!0,H.receiveShadow=!0,v.add(H);let V=new xn(fl()),T=new fn({map:V,transparent:!0,depthWrite:!1,opacity:1}),D=new hn(2.6*yr,3.64*pa),F=new ot(D,T);F.position.set(bi.x,bi.y,bi.z),H.add(F);let X=[],j;function ee(){c=!0;let z=i.clientWidth||1,G=i.clientHeight||1;x.setPixelRatio(Math.min(Math.max(2,devicePixelRatio||1),2.5,4096/Math.max(z,G))),x.setSize(z,G,!1),_.aspect=z/G,_.updateProjectionMatrix(),j=yl(2.6,3.64,30,z/G)}let re=new ResizeObserver(ee);re.observe(i),ee();let J=z=>new Promise((G,U)=>{let B=new Image;B.onload=()=>G(B),B.onerror=()=>U(Error("\u4FE1\u5C01\u5185\u7684\u5361\u9762\u6682\u672A\u8F7D\u5165")),B.src=z}),Q=(z,G)=>{let U=new Yt(z);return G&&(U.colorSpace=xt),U.anisotropy=Math.min(16,x.capabilities.getMaxAnisotropy()),U.needsUpdate=!0,X.push(U),U},se=Promise.all([J(e.coverSrc),e.normalSrc?J(e.normalSrc):null,e.surfaceSrc?J(e.surfaceSrc):null]).then(([z,G,U])=>{s||(N.map=Q(z,!0),G&&(N.normalMap=Q(G,!1)),U&&(N.metalnessMap=N.roughnessMap=Q(U,!1),N.metalness=N.roughness=1),N.needsUpdate=!0,a=!0,n.disabled=!1,r.textContent=kf({mode:"open",stage:"sealed",ready:!0,deliverLabel:null}),e.onReady?.())}).catch(z=>{s||(r.textContent="\u4FE1\u5C01\u6682\u672A\u8F7D\u5165\uFF0C\u70B9\u6B64\u9605\u8BFB\u8D3A\u5361",n.disabled=!1,n.onclick=()=>e.onOpened?.(),e.onError?.(z))});function fe(z=!1){!a||u.stage!=="sealed"||(f=e.reduced||z,u=iu(u,{type:"break"},f),n.disabled=!0,r.textContent="",e.onBreak?.())}n.disabled=!0,n.onclick=z=>fe(z.detail===0);let _e=new L,I=new L;function R(z){if(s)return;p=requestAnimationFrame(R);let G=document.hidden?0:Math.min(.05,Math.max(0,(z-d)/1e3));if(d=z,!a||u.stage==="sealed"&&!c)return;o&&(h=Math.min(Xi,h+(f?Xi:G))),u=iu(u,{type:"tick",dt:G*1e3},f);let U=Bf(u);u.stage==="broken"&&!o&&(o=!0,h=f?Xi:0);let B=$h(h);S.group.position.y=B.envelope.y,S.setFold(B.flapFold),H.visible=o,H.position.set(B.card.x,B.card.y,B.card.z),H.rotation.set(B.card.rotX,B.card.rotY,B.card.rotZ);let w=j.closedZ*B.camera.distance,O=B.camera.oblique;_e.set(0,B.camera.lookY+j.camYPerZ*w*(1-O),0),_.position.set(O*.07*w,_e.y-O*.065*w,w),_.lookAt(_e),A.group.visible=U.crack<1;let Y=.06*(1-(1-U.crack)**3),oe=1.8*U.crack*U.crack;A.halves[0].position.set(-Y,-oe,0),A.halves[1].position.set(Y,-oe*.8,0),A.halves[0].rotation.z=.5*U.crack,A.halves[1].rotation.z=-.4*U.crack;for(let Z of A.material)Z.opacity=1-Math.max(0,U.crack-.5)*2;v.updateMatrixWorld(!0),A.group.getWorldPosition(I),A.planes[0].constant=I.x,A.planes[1].constant=-I.x,T.opacity=Math.min(1,Math.max(0,1-B.card.z/.3)),x.render(v,_),c=!1,o&&!l&&h>=Xi&&(l=!0,e.onOpened?.())}return p=requestAnimationFrame(R),{readyPromise:se,breakSeal:fe,getStats:()=>({ready:a,seal:u.stage,time:h,phase:$h(h).phase,opening:o,opened:l,renderSize:{width:t.width,height:t.height}}),dispose(){s||(s=!0,cancelAnimationFrame(p),re.disconnect(),n.onclick=null,S.dispose(),A.dispose(),k.dispose(),E.dispose(),N.dispose(),D.dispose(),T.dispose(),V.dispose(),X.forEach(z=>z.dispose()),b.shadow.dispose(),y.dispose(),m.dispose(),x.dispose())}}}var Vf=i=>Math.max(0,Math.min(1,i)),Mn=i=>(i=Vf(i),i*i*(3-2*i)),Hf=i=>(i=Vf(i),i*i*i*(i*(i*6-15)+10)),ps=(i,e,t)=>i+(e-i)*t,zv=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Gf=(i,e,t)=>i.map((n,r)=>ps(n,e[r],t));function ya(i,e){let t=1-e;return{x:t*t*t*i[0].x+3*t*t*e*i[1].x+3*t*e*e*i[2].x+e*e*e*i[3].x,y:t*t*t*i[0].y+3*t*t*e*i[1].y+3*t*e*e*i[2].y+e*e*e*i[3].y}}function Hv(i=251224){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var Al=class{constructor(e){this.options=e,this.elapsed=0,this.handed=!1,this.finished=!1,this.disposed=!1,this.raf=0,this.flight=2.75,this.tail=.62,this.metrics={}}start(){document.body.classList.add("gift-bridging"),this.options.prepareTree(),this.host=document.getElementById("gift-transition"),this.host.hidden=!1,this.canvas=document.createElement("canvas"),this.canvas.id="gift-bridge-canvas",this.canvas.setAttribute("aria-hidden","true"),this.host.replaceChildren(this.canvas),this.ctx=this.canvas.getContext("2d");let e=this.options.cardRect()||{x:innerWidth*.36,y:innerHeight*.17,width:innerWidth*.28,height:innerHeight*.66,cx:innerWidth*.5,cy:innerHeight*.5};this.source={cx:e.cx/innerWidth,cy:e.cy/innerHeight,width:e.width/innerWidth,height:e.height/innerHeight},this.tone=zv(this.options.color()),this.paper=[244,234,212],this.sampleCover();let t=Hv();return this.particles=Array.from({length:innerWidth<600?450:850},(n,r)=>{let s=t(),a=t(),o=Math.max(Math.abs(s-.5)*2,Math.abs(a-.5)*2),l=.2+(1-o)*.95+t()*.47;return{id:r,u:s,v:a,birth:l,join:.44+t()*.55,speed:.91+t()*.08,size:.42+t()*.96,phase:t()*Math.PI*2,twist:(t()-.5)*1.4,glow:t()<.23}}),this.resize=()=>{let n=Math.min(Math.max(1.5,devicePixelRatio||1),2,4096/Math.max(innerWidth,innerHeight));this.canvas.width=Math.round(innerWidth*n),this.canvas.height=Math.round(innerHeight*n),this.canvas.style.width=innerWidth+"px",this.canvas.style.height=innerHeight+"px",this.ctx.setTransform(n,0,0,n,0,0),this.options.resizeTree()},addEventListener("resize",this.resize),this.resize(),this.last=performance.now(),this.raf=requestAnimationFrame(n=>this.frame(n)),new Promise(n=>this.resolve=n)}sampleCover(){let e=this.options.cover();e&&(this.image=new Image,this.image.onload=()=>{if(this.disposed)return;let t=document.createElement("canvas");t.width=64,t.height=90;let n=t.getContext("2d");n.drawImage(this.image,0,0,64,90),this.pixels=n.getImageData(0,0,64,90).data},this.image.src=e)}sample(e,t){if(!this.pixels)return this.paper;let n=(Math.min(89,Math.floor(t*90))*64+Math.min(63,Math.floor(e*64)))*4;return[this.pixels[n],this.pixels[n+1],this.pixels[n+2]]}geometry(){let e=this.options.guide(),t=innerWidth,n=innerHeight,r={x:this.source.cx*t,y:this.source.cy*n},s=e.point,a=Math.min(t*.19,n*.25,Math.max(90,Math.hypot(s.x-r.x,s.y-r.y)*.65)),o={x:Math.min(t*(t/n<.85?.74:.95),r.x+t*.4),y:Math.max(n*.1,r.y-n*.4)},l={x:s.x-e.tangent.x*a,y:s.y-e.tangent.y*a};return{curve:[r,o,l,s],guide:e,w:t,h:n}}progress(e){return Mn(e/this.flight)}pose(e,t){let n=this.progress(e),r=ya(t,n);return{x:r.x,y:r.y,scale:ps(1,.025,Hf(e/1.95)),roll:Math.sin(n*Math.PI)*-.16,dissolve:Mn((e-.42)/1.25),color:this.options.color()}}glow(e,t,n,r,s){if(r<=0)return;let a=this.ctx,o=a.createRadialGradient(e,t,0,e,t,n);o.addColorStop(0,`rgba(255,249,232,${r})`),o.addColorStop(.19,`rgba(${s.join(",")},${r*.46})`),o.addColorStop(1,`rgba(${s.join(",")},0)`),a.fillStyle=o,a.fillRect(e-n,t-n,n*2,n*2)}frame(e){if(this.disposed)return;if(this.options.reduced?.()){this.handed||(this.handed=!0,this.options.onHandoff()),this.finish();return}let t=document.hidden?0:Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e,this.elapsed+=t;let n=this.elapsed,r=this.geometry(),s=this.ctx,a=this.pose(n,r.curve),o=Mn((n-.12)/1.5),l=1-Mn((n-1.1)/.5),c=ps(2.3,.025,Hf(n/1.5));if(document.body.style.setProperty("--bridge-paper",String(1-o)),document.getElementById("card-scene").style.background=`radial-gradient(ellipse ${r.w*c}px ${r.h*c}px at ${a.x}px ${a.y}px,rgba(250,249,247,${l}) 0%,rgba(250,249,247,${l*.97}) 34%,rgba(250,249,247,${l*.72}) 49%,rgba(250,249,247,${l*.2}) 70%,rgba(250,249,247,0) 100%)`,this.options.cardPose(a),s.clearRect(0,0,r.w,r.h),n>=this.flight&&!this.handed){this.handed=!0,this.metrics.anchor={...r.guide.point},this.metrics.tangent={...r.guide.tangent},this.options.onHandoff();let d=this.options.tip();this.metrics.receivedAt={...d},this.metrics.handoffError=Math.hypot(d.x-r.guide.point.x,d.y-r.guide.point.y)}let h=this.handed?this.options.tip():r.guide.point,p=0;s.globalCompositeOperation="lighter";for(let d of this.particles){let f=n-d.birth;if(f<0)continue;let u=this.pose(d.birth,r.curve),x=(d.u-.5)*this.source.width*r.w*u.scale,v=(d.v-.5)*this.source.height*r.h*u.scale,_={x:u.x+x*Math.cos(u.roll)-v*Math.sin(u.roll),y:u.y+x*Math.sin(u.roll)+v*Math.cos(u.roll)},m=Math.min(this.flight-.03,d.birth+d.join),g=ya(r.curve,this.progress(m)),y,b,M;if(f<d.join){b=Mn(f/d.join);let k=Math.sin(b*Math.PI)*d.twist*12;y={x:ps(_.x,g.x,b)+k,y:ps(_.y,g.y,b)-Math.sin(b*Math.PI)*(8+10*d.size)},M=Mn(f/.12)}else{b=this.progress(m+(f-d.join)*d.speed),y=ya(r.curve,b);let k=Math.sin((n+d.phase)*4.1)*3.2*(1-b);y.x+=k,y.y+=Math.cos(d.phase+n*3.4)*2.1*(1-b),M=1}let S=Mn((b-.74)/.26);y.x+=(h.x-r.guide.point.x)*S,y.y+=(h.y-r.guide.point.y)*S;let A=m+(f-d.join)*d.speed-this.flight;if(M*=1-Mn(A/.24),M*=1-Mn((n-this.flight-.12)/.5),M*=1-.94*Mn((b-.86)/.14),M<.005)continue;let E=Gf(this.sample(d.u,d.v),Gf(this.tone,[255,245,217],.48),Mn(f/.65)).map(Math.round),N=d.size*(1-.25*Mn(f));s.fillStyle=`rgba(${E.join(",")},${M*(.48+.24*Math.sin(d.phase+n*3.1)**2)})`,s.beginPath(),s.ellipse(y.x,y.y,N*(f<.25?1.7:1),N,Math.sin(d.phase+n)*.5,0,Math.PI*2),s.fill(),d.glow&&this.glow(y.x,y.y,5+N*3,M*.19,E),p++}if(!this.handed){let d=ya(r.curve,this.progress(n)),f=Mn((n-.4)/.65);for(let u=0;u<3;u++){s.beginPath();for(let x=0;x<=60;x++){let v=x/60*(.76+u*.045),_=Math.max(0,n-v),m=this.progress(_),g=ya(r.curve,m),y=Math.sin(m*34+u*2.1)*(.7+u*.35)*Math.sin(x/60*Math.PI);x?s.lineTo(g.x+y,g.y+y*.3):s.moveTo(g.x,g.y)}s.strokeStyle=`rgba(${this.tone.join(",")},${f*(.42-u*.09)})`,s.lineWidth=1.1-u*.22,s.stroke()}this.glow(d.x,d.y,19,f*.48,this.tone),s.fillStyle=`rgba(255,242,220,${f})`,s.beginPath(),s.arc(d.x,d.y,ps(2.5,Math.max(1,r.h*.002),Mn(n/this.flight)),0,Math.PI*2),s.fill(),this.metrics.head=d}if(s.globalCompositeOperation="source-over",this.metrics={...this.metrics,elapsed:n,particles:p,card:a,paperOpacity:1-o,handed:this.handed},n>=this.flight+this.tail){this.finish();return}this.raf=requestAnimationFrame(d=>this.frame(d))}getStats(){return{...this.metrics,flight:this.flight,active:!this.disposed}}clean(){cancelAnimationFrame(this.raf),removeEventListener("resize",this.resize),this.options.cardPose(null),document.body.classList.remove("gift-bridging"),document.body.style.removeProperty("--bridge-paper"),document.getElementById("card-scene").style.removeProperty("background"),this.host&&(this.host.hidden=!0,this.host.replaceChildren()),this.image&&(this.image.onload=null),this.pixels=null}finish(){this.disposed||(this.disposed=!0,this.finished=!0,this.clean(),this.resolve?.(!0))}cancel(){this.disposed||(this.disposed=!0,this.clean(),this.resolve?.(!1))}};var Rl=class{constructor(e){this.options=e,this.token=0,this.stage="inactive",this.waits=new Set,this.animations=[]}getStats(){return{stage:this.stage,envelope:this.envelope?.getStats()||null,bridge:this.bridge?.getStats()||null}}delay(e,t){return new Promise(n=>{let r={resolve:n,id:setTimeout(()=>{this.waits.delete(r),n(t===this.token)},e)};this.waits.add(r)})}setStage(e){this.stage=e,document.body.dataset.giftStage=e,document.getElementById("card-stage").inert=!["reading","tree","inactive"].includes(e);let t=document.getElementById("open-btn");t.hidden=!["reading","tree","inactive"].includes(e),t.textContent=e==="reading"?"\u770B\u770B\u5723\u8BDE\u6811":this.options.isOpen()?"\u5408\u4E0A\u8D3A\u5361":"\u6253\u5F00\u8D3A\u5361"}cancel(){this.token++,this.bridge?.cancel(),this.bridge=null;for(let e of this.waits)clearTimeout(e.id),e.resolve(!1);this.waits.clear(),this.animations.forEach(e=>e.cancel()),this.animations=[],this.envelope?.dispose(),this.envelope=null,document.getElementById("envelope-scene").hidden=!0,document.getElementById("gift-transition").hidden=!0,document.body.classList.remove("gift-running"),this.setStage("inactive")}async warmCard(e){for(;e===this.token&&!this.options.cardReady();)if(!await this.delay(50,e))return;e===this.token&&["envelope","unsealing"].includes(this.stage)&&this.options.pauseCard(!0)}start(){this.cancel();let e=this.token;document.body.classList.add("gift-running"),this.setStage("envelope"),this.options.setScene("card"),this.options.setOpen(!1,!0),this.warmCard(e);let t=document.getElementById("envelope-scene"),n=document.getElementById("envelope-hint");t.hidden=!1,t.style.opacity="1",n.textContent="\u6B63\u5728\u53D6\u4FE1\u2026";let r=this.options.state(),s=this.options.art(),a=s.layouts[r.cover],o=a?.materials?.find(l=>l.name==="base");if(!a){this.openCard(e);return}try{this.envelope=zf(t,{coverSrc:s.files[a.cover],normalSrc:o?.normal?s.files["/assets/cards/"+r.cover+"/baked/"+o.normal]:null,surfaceSrc:o?.surface?s.files["/assets/cards/"+r.cover+"/baked/"+o.surface]:null,reduced:this.options.reduced(),onBreak:()=>{e===this.token&&(this.setStage("unsealing"),this.options.onGesture())},onOpened:()=>this.openCard(e),onError:l=>this.options.onError(l)}),this.delay(5e3,e).then(l=>{if(!l||this.stage!=="envelope"||this.envelope?.getStats()?.ready)return;n.textContent="\u4FE1\u5C01\u52A0\u8F7D\u8F83\u6162\uFF0C\u70B9\u6B64\u76F4\u63A5\u62C6\u5F00\u8D3A\u5361";let c=t.querySelector("button");c.disabled=!1,c.onclick=()=>this.openCard(e)})}catch(l){n.textContent="\u70B9\u6B64\u9605\u8BFB\u8D3A\u5361";let c=t.querySelector("button");c.disabled=!1,c.onclick=()=>this.openCard(e),this.options.onError(l)}}async openCard(e){if(e!==this.token||this.stage==="card-opening"||this.stage==="reading")return;this.setStage("card-opening");let t=performance.now()+1e4;for(;!this.options.cardReady()&&performance.now()<t;)if(!await this.delay(50,e))return;if(e!==this.token)return;this.options.pauseCard(!1);let n=document.getElementById("envelope-scene");n.style.opacity="0",await this.delay(this.options.reduced()?0:220,e)&&(n.hidden=!0,this.envelope?.dispose(),this.envelope=null,this.options.setOpen(!0,this.options.reduced()),await this.delay(this.options.reduced()?0:1050,e)&&(this.setStage("reading"),document.getElementById("open-btn").focus({preventScroll:!0})))}async continue(){if(this.stage!=="reading")return;let e=this.token;if(this.setStage("closing"),this.options.setOpen(!1,this.options.reduced()),document.activeElement?.blur(),!!await this.delay(this.options.reduced()?0:550,e)){if(this.options.reduced()){this.options.setScene("tree"),this.options.startTree(),this.setStage("tree");return}this.setStage("transition"),this.bridge=new Al({...this.options.bridge,reduced:this.options.reduced,onHandoff:()=>{e===this.token&&(this.options.setScene("tree"),this.options.startTree(!0))}}),!(!await this.bridge.start()||e!==this.token)&&this.setStage("tree")}}};var Cl=class{constructor(e){this.beforeEnter=e,this.active=!1,this.pending=!1,this.sequence=0,this.button=document.getElementById("clear-screen-btn"),this.button.addEventListener("click",()=>this.enter()),addEventListener("popstate",()=>{this.pending=!1,this.active&&this.restore(!1)}),addEventListener("keydown",n=>{n.key!=="Escape"||!this.active||(n.preventDefault(),n.stopImmediatePropagation(),this.exit())},{capture:!0});let t=()=>matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:767px)").matches;document.addEventListener("pointerdown",n=>{this.ignoreClick=!1,this.tap=this.active&&t()?{id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1}:null},{capture:!0}),document.addEventListener("pointermove",n=>{this.tap?.id===n.pointerId&&Math.hypot(n.clientX-this.tap.x,n.clientY-this.tap.y)>10&&(this.tap.moved=!0)},{capture:!0}),document.addEventListener("pointercancel",()=>{this.tap=null},{capture:!0}),document.addEventListener("pointerup",n=>{let r=this.tap;this.tap=null,!(!this.active||!r||r.id!==n.pointerId)&&(this.ignoreClick=!0,!r.moved&&(n.target.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:n.pointerId,pointerType:n.pointerType})),n.preventDefault(),n.stopImmediatePropagation(),this.exit()))},{capture:!0}),document.addEventListener("click",n=>{if(this.ignoreClick){this.ignoreClick=!1,n.preventDefault(),n.stopImmediatePropagation();return}this.active&&t()&&(n.preventDefault(),n.stopImmediatePropagation(),this.exit())},{capture:!0})}enter(){if(!(this.active||this.pending)){this.beforeEnter?.(),this.token=++this.sequence,this.ownsEntry=!1;try{let e=history.state;history.pushState({...e&&typeof e=="object"?e:{},__winterLetterClear:this.token},"",location.href),this.ownsEntry=!0}catch{}this.active=!0,document.body.classList.add("clear-screen-mode"),this.button.setAttribute("aria-pressed","true"),document.querySelector(document.body.dataset.scene==="card"?"#card-gl":"#tree-canvas")?.focus({preventScroll:!0})}}restore(e){this.active=!1,this.ownsEntry=!1,this.tap=null,document.body.classList.remove("clear-screen-mode"),this.button.setAttribute("aria-pressed","false"),e&&this.button.focus({preventScroll:!0})}exit(){if(!this.active)return;let e=this.ownsEntry&&history.state?.__winterLetterClear===this.token;if(this.restore(!0),e){this.pending=!0;try{history.back()}catch{this.pending=!1}setTimeout(()=>{this.pending=!1},350)}}getStats(){return{active:this.active,pending:this.pending}}};function Gv(i,e){return new Promise((t,n)=>i.toBlob(r=>r?t(r):n(Error("\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")),e))}var Pl=class{constructor(){this.last=null;let e=document.querySelector("#png-btn span");e&&(e.textContent="PNG")}imageLabel(){return"PNG"}download(e,t){let n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,document.body.append(r);try{r.click()}finally{r.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4)}return this.last={kind:"file",channel:"browser-download",confirmed:!1,bytes:e.size},{message:"\u5DF2\u53D1\u8D77\u6587\u4EF6\u4E0B\u8F7D"}}async image(e,t){this.last={kind:"image",stage:"preparing"};let n=this.download(await Gv(e,"image/png"),t);return this.last={...this.last,kind:"image",format:"png",stage:"requested",width:e.width,height:e.height},{message:n.message.replace("\u6587\u4EF6","\u56FE\u7247")}}errorMessage(e){return e?.name==="AbortError"?"\u5DF2\u53D6\u6D88\u4FDD\u5B58":e?.message||"\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"}getStats(){return this.last?{...this.last}:null}};var Il=i=>Math.max(0,Math.min(1,i));function Wf(i){let e=i.trim().replace(/^#/,"");return/^[\da-f]{6}$/i.test(e)?"#"+e.toLowerCase():/^[\da-f]{3}$/i.test(e)?"#"+[...e].map(t=>t+t).join("").toLowerCase():null}function ru(i){let e=[1,3,5].map(c=>parseInt(i.slice(c,c+2),16)/255),[t,n,r]=e,s=Math.max(...e),a=Math.min(...e),o=s-a,l=0;return o&&(l=s===t?((n-r)/o+6)%6:s===n?(r-t)/o+2:(t-n)/o+4),{h:l*60,s:s?o/s:0,v:s}}function Xf({h:i,s:e,v:t}){let n=i/60%6,r=t*e,s=r*(1-Math.abs(n%2-1)),a=t-r;return"#"+(n<1?[r,s,0]:n<2?[s,r,0]:n<3?[0,r,s]:n<4?[0,s,r]:n<5?[s,0,r]:[r,0,s]).map(l=>Math.round((l+a)*255).toString(16).padStart(2,"0")).join("")}var Vv=`
:root{--z-color-picker:35}
.color-trigger{display:inline-flex;align-items:center;justify-content:center;width:44px;min-width:44px;height:44px;padding:7px;border:1px solid var(--line);border-radius:4px;background:transparent;cursor:pointer;touch-action:manipulation}
.color-trigger>span{width:100%;height:100%;border-radius:2px;box-shadow:inset 0 0 0 1px #80808055;pointer-events:none}
.color-trigger:active{opacity:.7}.color-trigger:disabled{opacity:.4;cursor:default}
.color-field,.color-dialog{-webkit-tap-highlight-color:transparent}
.color-picker-backdrop{position:fixed;inset:0;z-index:var(--z-color-picker);background:#08080c66}
.color-dialog{box-sizing:border-box;position:fixed;inset:auto;top:calc(var(--ui-visible-top,0px) + var(--ui-visible-height,100vh) * .5);left:50%;transform:translate(-50%,-50%);margin:0;width:min(336px,calc(100vw - 32px));max-height:calc(var(--ui-visible-height,100vh) - 32px);overflow:auto;overscroll-behavior:contain;padding:16px;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:8px;z-index:var(--z-color-picker);font:14px/1.5 "Segoe UI","Microsoft YaHei",sans-serif}
.color-dialog::backdrop{background:#08080c66}
.color-dialog:focus{outline:1px solid var(--line);outline-offset:0}
.color-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.color-heading h2{font-size:16px;font-weight:500;margin:0}.color-heading button{min-width:44px;min-height:44px;padding:0;color:var(--muted);font-size:13px}
.color-plane{position:relative;height:160px;border-radius:4px;background:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent),hsl(var(--color-hue),100%,50%);touch-action:none;cursor:crosshair;outline-offset:3px;user-select:none;-webkit-user-select:none}
.color-cursor{box-sizing:border-box;position:absolute;width:16px;height:16px;border:2px solid #fff;box-shadow:0 0 0 1px #222;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none}
.color-hue-label{display:flex;align-items:center;gap:14px;font-size:12px;margin:12px 0}
.color-hue-label input{flex:1;min-width:0;width:auto;height:44px;margin:0;appearance:none;-webkit-appearance:none;background:transparent;cursor:pointer;touch-action:pan-y}
.color-hue-label input::-webkit-slider-runnable-track{height:12px;border:1px solid #80808055;border-radius:3px;background:linear-gradient(to right,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
.color-hue-label input::-moz-range-track{height:12px;border:1px solid #80808055;border-radius:3px;background:linear-gradient(to right,red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
.color-hue-label input::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:16px;height:24px;margin-top:-7px;border:2px solid var(--ink);border-radius:3px;background:var(--paper)}
.color-hue-label input::-moz-range-thumb{width:12px;height:20px;border:2px solid var(--ink);border-radius:3px;background:var(--paper)}
.color-hex-label{display:block;margin-bottom:12px;font-size:12px}
.color-hex-row{display:flex;align-items:center;gap:10px;margin-top:6px}.color-preview{flex:none;box-sizing:border-box;width:44px;height:44px;border:1px solid #80808066;border-radius:4px}
.color-hex-row input{box-sizing:border-box;width:100%;min-width:0;height:44px;border:1px solid var(--line);border-radius:4px;padding:0 10px;background:transparent;color:var(--ink);font:16px/1.4 Consolas,monospace}
.color-hex-row input[aria-invalid=true]{border-color:var(--ink)}.color-error{font-size:12px;color:var(--ink);margin:6px 0 0}
.color-presets{display:grid;grid-template-columns:repeat(5,minmax(44px,1fr));gap:8px;margin:0 0 16px}
.color-presets button{height:44px;min-width:44px;box-sizing:border-box;padding:7px;border:1px solid var(--line);border-radius:4px;background:transparent;touch-action:manipulation}
.color-presets span{display:block;width:100%;height:100%;border-radius:2px;box-shadow:inset 0 0 0 1px #80808055;pointer-events:none}
.color-presets button[aria-pressed=true]{border-color:var(--ink)}
.color-presets button:active{opacity:.7}
.color-apply{width:100%;min-height:44px;padding:10px;background:var(--ink);color:var(--paper);border-radius:4px;font-size:14px}
.color-apply:active{opacity:.8}.color-apply:disabled{opacity:.4;cursor:default}
.color-dialog :is(button,input,.color-plane):focus-visible{outline:2px solid var(--ink);outline-offset:3px}
@media(hover:hover){.color-heading button:hover{color:var(--ink)}.color-presets button:hover,.color-trigger:hover{border-color:var(--muted)}}
`,Ll=class{constructor(){if(this.entries=[],this.input=null,!document.getElementById("color-picker-style")){let t=document.createElement("style");t.id="color-picker-style",t.textContent=Vv,document.head.append(t)}this.dialog=document.createElement("dialog"),this.dialog.className="color-dialog",this.dialog.id="color-dialog",this.dialog.tabIndex=-1,this.dialog.setAttribute("aria-labelledby","color-dialog-title"),this.dialog.innerHTML=`<div class="color-heading"><h2 id="color-dialog-title">\u9009\u62E9\u989C\u8272</h2><button type="button" data-color-cancel>\u53D6\u6D88</button></div>
      <div class="color-plane" tabindex="0" role="group" aria-label="\u9009\u8272\u533A\u57DF\uFF0C\u5DE6\u53F3\u8C03\u6574\u9971\u548C\u5EA6\uFF0C\u4E0A\u4E0B\u8C03\u6574\u660E\u6697"><span class="color-cursor"></span></div>
      <label class="color-hue-label">\u8272\u76F8<input data-color-hue type="range" min="0" max="360" step="1" aria-label="\u8272\u76F8"></label>
      <label class="color-hex-label">\u8272\u53F7<span class="color-hex-row"><span class="color-preview" aria-hidden="true"></span><input data-color-hex type="text" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="7" aria-describedby="color-error"></span></label>
      <p id="color-error" class="color-error" role="status" hidden>\u8BF7\u8F93\u5165 3 \u4F4D\u6216 6 \u4F4D\u5341\u516D\u8FDB\u5236\u8272\u53F7</p>
      <div class="color-presets" role="group" aria-label="\u5E38\u7528\u989C\u8272"></div><button type="button" class="color-apply">\u5B8C\u6210</button>`,this.backdrop=document.createElement("div"),this.backdrop.className="color-picker-backdrop",this.backdrop.hidden=!0,document.body.append(this.backdrop,this.dialog);let e=t=>this.dialog.querySelector(t);this.plane=e(".color-plane"),this.cursor=e(".color-cursor"),this.hue=e("[data-color-hue]"),this.hex=e("[data-color-hex]"),this.preview=e(".color-preview"),this.apply=e(".color-apply"),this.error=e(".color-error"),this.cancel=e("[data-color-cancel]");for(let[t,n]of[["#08090d","\u591C\u8272"],["#faf9f7","\u7EB8\u767D"],["#d6edff","\u51B0\u84DD"],["#e5b8cf","\u6D45\u7C89"],["#dcb66b","\u6696\u91D1"]]){let r=document.createElement("button");r.type="button",r.dataset.colorPreset=t,r.setAttribute("aria-label",n+" "+t),r.setAttribute("aria-pressed","false");let s=document.createElement("span");s.style.backgroundColor=t,r.append(s),r.onclick=()=>{this.hsv=ru(t),this.update()},e(".color-presets").append(r)}for(let t of document.querySelectorAll('input[type="color"][data-field]')){let n=t.closest("label"),r=n?.textContent.trim()||"\u989C\u8272",s=document.createElement("button"),a=document.createElement("span");s.type="button",s.className="color-trigger",s.dataset.colorFor=t.id,s.setAttribute("aria-haspopup","dialog"),s.setAttribute("aria-controls",this.dialog.id),s.append(a);let o={input:t,button:s,swatch:a,title:r};t.hidden=!0,t.after(s),this.entries.push(o),(n||s).addEventListener("click",l=>{t.disabled||(l.preventDefault(),this.open(o))}),t.addEventListener("input",()=>this.sync()),t.addEventListener("change",()=>this.sync())}this.hue.oninput=()=>{this.hsv.h=Number(this.hue.value),this.update()},this.hex.oninput=()=>{let t=Wf(this.hex.value);this.apply.disabled=!t,this.hex.setAttribute("aria-invalid",String(!t)),t&&(this.hsv=ru(t),this.error.hidden=!0,this.update(!1))},this.hex.onblur=()=>{this.error.hidden=!!Wf(this.hex.value)},this.cancel.onclick=()=>this.close(!1),this.apply.onclick=()=>{this.apply.disabled||this.close(!0)},this.backdrop.onclick=()=>this.close(!1),this.dialog.addEventListener("cancel",t=>{t.preventDefault(),this.close(!1)}),this.dialog.addEventListener("click",t=>{if(t.target!==this.dialog)return;let n=this.dialog.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&this.close(!1)}),this.dialog.addEventListener("keydown",t=>{if(t.stopPropagation(),t.key==="Escape"&&(t.preventDefault(),this.close(!1)),t.key==="Enter"&&t.target===this.hex&&!this.apply.disabled&&(t.preventDefault(),this.close(!0)),t.key==="Tab"){let n=[...this.dialog.querySelectorAll('button:not(:disabled),input,[tabindex="0"]')],r=n[0],s=n.at(-1);document.activeElement===this.dialog?(t.preventDefault(),(t.shiftKey?s:r).focus()):t.shiftKey&&document.activeElement===r?(t.preventDefault(),s.focus()):!t.shiftKey&&document.activeElement===s&&(t.preventDefault(),r.focus())}}),this.plane.addEventListener("pointerdown",t=>{t.button===0&&(t.preventDefault(),this.pointer=t.pointerId,this.plane.setPointerCapture(t.pointerId),this.move(t))}),this.plane.addEventListener("pointermove",t=>{t.pointerId===this.pointer&&this.move(t)});for(let t of["pointerup","pointercancel","lostpointercapture"])this.plane.addEventListener(t,()=>{this.pointer=null});this.plane.addEventListener("keydown",t=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key))return;t.preventDefault();let n=t.shiftKey?.1:.01;this.hsv.s=Il(this.hsv.s+(t.key==="ArrowRight"?n:t.key==="ArrowLeft"?-n:0)),this.hsv.v=Il(this.hsv.v+(t.key==="ArrowUp"?n:t.key==="ArrowDown"?-n:0)),this.update()}),this.sync()}sync(){for(let e of this.entries)e.swatch.style.backgroundColor=e.input.value,e.button.disabled=e.input.disabled,e.button.setAttribute("aria-label",e.title+"\uFF0C"+e.input.value)}open(e){this.input||e.input.disabled||(this.input=e.input,this.trigger=e.button,this.original=this.input.value,this.hsv=ru(this.original),this.dialog.querySelector("h2").textContent=e.title,this.render(),this.modal=typeof this.dialog.showModal=="function",this.modal?this.dialog.showModal():(this.dialog.setAttribute("open",""),this.dialog.setAttribute("aria-modal","true"),this.backdrop.hidden=!1),this.dialog.scrollTop=0,this.dialog.focus({preventScroll:!0}))}render(e=!0){let t=Xf(this.hsv);this.plane.style.setProperty("--color-hue",this.hsv.h),this.cursor.style.left=this.hsv.s*100+"%",this.cursor.style.top=(1-this.hsv.v)*100+"%",this.hue.value=this.hsv.h,this.preview.style.backgroundColor=t,e&&(this.hex.value=t),this.hex.setAttribute("aria-invalid","false"),this.apply.disabled=!1,this.error.hidden=!0;for(let n of this.dialog.querySelectorAll("[data-color-preset]"))n.setAttribute("aria-pressed",String(n.dataset.colorPreset===t))}update(e=!0){this.render(e),this.setValue(Xf(this.hsv))}setValue(e){!this.input||this.input.value===e||(this.input.value=e,this.input.dispatchEvent(new Event("input",{bubbles:!0})),this.sync())}move(e){let t=this.plane.getBoundingClientRect();this.hsv.s=Il((e.clientX-t.left)/t.width),this.hsv.v=1-Il((e.clientY-t.top)/t.height),this.update()}close(e){this.input&&(e?this.input.dispatchEvent(new Event("change",{bubbles:!0})):this.setValue(this.original),this.input=null,this.pointer=null,this.modal?this.dialog.close():this.dialog.removeAttribute("open"),this.backdrop.hidden=!0,this.trigger.focus({preventScroll:!0}))}};var Dl=class{constructor(){this.probe=document.createElement("div"),this.probe.setAttribute("aria-hidden","true"),this.probe.style.cssText="position:fixed;bottom:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)",document.body.append(this.probe),this.schedule=()=>{this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.update()}))};for(let e of["resize","orientationchange","pageshow"])window.addEventListener(e,this.schedule,{passive:!0});for(let e of["resize","scroll"])window.visualViewport?.addEventListener(e,this.schedule,{passive:!0});document.fonts?.ready.then(this.schedule),this.update()}update(){let e=window.visualViewport,t=window.innerHeight,n=Number(e?.offsetTop)||0,r=Number(e?.height)||t,s=Math.min(t,n+r),a=matchMedia("(max-width:767px)").matches,o=getComputedStyle(this.probe),l=parseFloat(o.paddingBottom)||0,c=parseFloat(o.paddingTop)||0,h=Math.max(a?18:24,l),p=this.probe.getBoundingClientRect().bottom,d=h+Math.max(0,p-s),f=document.documentElement.style;f.setProperty("--ui-dock-bottom",d+"px"),f.setProperty("--ui-visible-height",Math.max(1,Math.min(r,s-n))+"px"),f.setProperty("--ui-visible-top",n+"px"),f.setProperty("--ui-safe-top",c+"px"),this.stats={height:t,visibleHeight:r,visibleBottom:s,dockBottom:d,safeTop:c,safeBottom:l}}getStats(){return{...this.stats}}};return nm(Wv);})();
