var WinterTreeNative=(()=>{var mt=Object.defineProperty;var io=Object.getOwnPropertyDescriptor;var no=Object.getOwnPropertyNames;var ao=Object.prototype.hasOwnProperty;var so=(n,t)=>{for(var e in t)mt(n,e,{get:t[e],enumerable:!0})},lo=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of no(t))!ao.call(n,a)&&a!==e&&mt(n,a,{get:()=>t[a],enumerable:!(i=io(t,a))||i.enumerable});return n};var co=n=>lo(mt({},"__esModule",{value:!0}),n);var So={};so(So,{ClearScreen:()=>rt,ColorPicker:()=>at,FileSave:()=>it,Tree:()=>ot,ViewportLayout:()=>st});var se=Object.freeze({treeParticles:76500,lowerCanopyParticles:29800,upperCanopyParticles:17800,groundParticles:14600,garlandParticles:2480,garlandTurns:5.85,garlandStreams:7,garlandFlowSpeed:.052,rotationSpeed:.087,dustColor:[.49,.67,.88],silverColor:[.84,.93,1],whiteColor:[.98,.99,1],champagneColor:[1,.86,.66],festiveRed:[1,.21,.29],festiveGold:[1,.75,.31],bloomThreshold:.2,bloomStrength:1.53,maxRenderHeight:1080,phases:{firstTouch:.78,secondTouch:1.62,ribbonStart:1.62,ribbonEnd:6.8,crown:7.25,decor:7.38,title:8.05}}),me=2*Math.PI,ze=2.54,Ve=1.29,Ye=.84,Bt=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Ne=(n,t,e)=>n+(t-n)*e;function Se(n,t,e){let i=Bt((e-n)/(t-n));return i*i*(3-2*i)}function Ie(n){let t=n>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function ho(n,t=0,e=0){let i=Ie(181224),a=n+t+e,m=new Float32Array(a*10),f=[];for(let v=0;v<13;v++){let z=.018+v*.071,G=Math.round(19-v*1.12);for(let H=0;H<G;H++){let te=(H+(i()-.5)*.73)*me/G+v*1.41,Z=z+(i()-.5)*.034,N=Ve*(1-z)**Ye*(.86+.17*i());f.push({tip:Z,radius:N,angle:te,bend:.1+.09*i()})}}for(let v=0;v<a;v++){let z=v>=n,G=v>=n+t,H=!z&&i()<.82,te,Z,N;if(H){let B=f[Math.floor(i()*f.length)],c=.24+.76*i()**.73,h=B.radius*c,u=B.radius*(.7-c*.56),R=(i()+i()-1)*u*.52,k=(i()+i()-1)*u*.092,T=B.angle+(1-c)*.22*Math.sin(B.angle*3);te=Math.cos(T)*h-Math.sin(T)*R,N=Math.sin(T)*h+Math.cos(T)*R;let P=.02*Math.pow(c,5);Z=ze*(B.tip+B.bend*(1-c)**1.6+P)+k}else if(z){let B=i(),c=G?.49+.464*(1-(1-B)**.69):.012+.55*B**.82,h=i()*me,u=Ve*(1-c)**Ye,R=i()<.65?.64+.3*i()**.84:.2+.57*Math.sqrt(i()),k=.976+.023*Math.sin(h*9+c*49),T=u*R*k;te=Math.cos(h)*T,N=Math.sin(h)*T,Z=c*ze}else{let B=i()<.3?i():1-i()**.65,c=i()*me,h=.75+.307*i()**.72,u=1+.055*Math.sin(B*26*Math.PI+Math.sin(c*3)*.8),R=Ve*(1-B)**Ye*h*u;te=Math.cos(c)*R,N=Math.sin(c)*R,Z=ze*B}let r=i()*me;v%3===0&&(r=Math.floor(r/me*3)*me/3+(i()+i()-1)*.73);let q=z?.32+1.36*i()**.82:.38+1.96*i()**.88,Q=Math.cos(r)*q,J=-.021+Math.sin(r*2)*.087+.4*i()**2.2,s=Math.sin(r)*q,d=i(),y=!z&&d<.012,_=y&&i()<.09,w=d>.987&&H,A=H&&d>.92&&d<.945,U=y?_?7:2+i()*2.2:.91+i()**1.9*1.52,g=G?.88:H||z?1:.79,F=y?.65+i()*.39:(.19+i()**1.48*.6)*g,V=i(),W=0;y&&(W=_?2:1),w&&(W=3),A&&(W=d<.933?4:5),m.set([te,Z,N,Q,J,s,w?11+U*8.3:A?1.6+U*.88:U*(G?.93:1),w?.025+.08*F:A?.52+.43*V:F,V,W],v*10)}return m}function po(){let t=new Float32Array(4324);for(let e=0;e<=1080;e++)t.set([e/1080,-1,e/1080,1],e*4);return t}function fo(n,t){let e=Ie(401827),i=66,a=new Float32Array((n+t*i)*4);for(let m=0;m<n;m++){let f=(e()+e()-1)*1.12,v=m%3===0?2:0;a.set([e(),f,e(),v],m*4)}for(let m=0;m<t;m++){let f=(m+.13*Math.sin(m*9.1))/t,v=m%3===1?4:3;for(let z=0;z<i;z++){let G=z===0?0:.0015+.036*e()**1.42;a.set([f,G,e(),v],(n+m*i+z)*4)}}return a}var _t=`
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
`,It=`#version 300 es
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
`,uo=`#version 300 es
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
  ${_t}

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
`,Dt=`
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
`,mo=`#version 300 es
  precision highp float;
  layout(location = 0) in vec2 aRibbon;
  out float vAlong;
  out float vAcross;
  out float vNear;
  ${_t}
  ${Dt}

  void main() {
    vec3 position = garland(aRibbon.x, aRibbon.y);
    gl_Position = vec4(project(position).xy, 0.0, 1.0);
    vAlong = aRibbon.x;
    vAcross = aRibbon.y;
    vNear = frontLight(position, aRibbon.x);
  }
`,go=`#version 300 es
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
`,bo=`#version 300 es
  precision highp float;
  layout(location = 0) in vec4 aStyle;
  uniform float uLit;
  uniform float uFlowSpeed;
  uniform vec3 uSilver;
  uniform vec3 uWhite;
  uniform vec3 uChampagne;
  out vec3 vColor;
  out float vKind;
  ${_t}
  ${Dt}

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
`,We=(9.5-.88)/ze,Re=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);function Ot(n,t){let e=Re(n),i=Re(t);return e.map((a,m)=>Math.pow(a/Math.max(.01,i[m]),1.7))}var Ft=n=>n[0]*.2126+n[1]*.7152+n[2]*.0722;function gt(n){let t=Math.max(...n),e=Math.min(...n),i=t-e,a=(t+e)/2,m=0;return i&&(m=t===n[0]?((n[1]-n[2])/i+6)%6:t===n[1]?(n[2]-n[0])/i+2:(n[0]-n[1])/i+4),[m/6,i?i/(1-Math.abs(2*a-1)):0,a]}function vo(n,t,e){let i=t*Math.min(e,1-e),a=m=>{let f=(m+n*12)%12;return e-i*Math.max(-1,Math.min(f-3,9-f,1))};return[a(0),a(8),a(4)]}function vt(n,t,e,i){let a=gt(Re(t)),m=gt(Re(e)),f=a[0]-m[0];if(Math.abs(f)<1e-5)return i;let v=Ft(i);if(a[1]<.005)return[v,v,v];let z=gt(n),G=vo((z[0]+f+1)%1,Math.max(z[1],a[1]),z[2]),H=v/Math.max(1e-4,Ft(G));return G.map(te=>te*H)}function bt(n,t){return"#"+vt(Re(n),t,"#d6edff",Re(n)).map(e=>Math.max(0,Math.min(255,Math.round(e*255))).toString(16).padStart(2,"0")).join("")}function Gt(n){let t=[],e=[],i=[];function a(y,_){let w=n.createProgram();for(let[A,U]of[[n.VERTEX_SHADER,y],[n.FRAGMENT_SHADER,_]]){let g=n.createShader(A);if(n.shaderSource(g,U.trimStart()),n.compileShader(g),!n.getShaderParameter(g,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(g));n.attachShader(w,g),n.deleteShader(g)}if(n.linkProgram(w),!n.getProgramParameter(w,n.LINK_STATUS))throw Error(n.getProgramInfoLog(w));return t.push(w),{p:w,u:new Map}}function m(y,_){return y.u.has(_)||y.u.set(_,n.getUniformLocation(y.p,_)),y.u.get(_)}let f=(y,_,w)=>n.uniform1f(m(y,_),w),v=(y,_,w)=>n.uniform3fv(m(y,_),w);function z(y,_){let w=n.createBuffer(),A=n.createVertexArray();e.push(w),i.push(A),n.bindVertexArray(A),n.bindBuffer(n.ARRAY_BUFFER,w),n.bufferData(n.ARRAY_BUFFER,y,n.DYNAMIC_DRAW);let U=_.reduce((F,V)=>F+V,0),g=0;return _.forEach((F,V)=>{n.enableVertexAttribArray(V),n.vertexAttribPointer(V,F,n.FLOAT,!1,U*4,g*4),g+=F}),n.bindVertexArray(null),{buffer:w,vao:A,count:y.length/U}}let G=a(uo,It),H=a(mo,go),te=a(bo,It),Z=z(new Float32Array,[3,3,4]),N=z(po(),[2]),r=z(fo(se.garlandParticles,se.garlandStreams),[4]),q="",Q=null;function J(y){let _=.45+y.ornaments/80,w=_.toFixed(3);if(w===q)return;q=w;let A=ho(Math.round(se.treeParticles*_),Math.round(se.lowerCanopyParticles*_),Math.round(se.upperCanopyParticles*_));Z.count=A.length/10,n.bindBuffer(n.ARRAY_BUFFER,Z.buffer),n.bufferData(n.ARRAY_BUFFER,A,n.DYNAMIC_DRAW)}function s({mvp:y,pixelScale:_,pixelDensity:w,time:A,stage:U,style:g,yaw:F}){J(g);let V=Re(g.bodyColor),W=Re(g.light),B=vt(se.dustColor,g.bodyColor,"#d6edff",V.map((P,D)=>P*se.dustColor[D]/se.silverColor[D])),c=Ot(g.ribbonColor,"#d6edff"),h=g.ribbon?g.ribbonGlow/75*g.brightness/100*3.2:0;Q={dust:B,silver:V,highlight:W};for(let P of[G,H,te])n.useProgram(P.p),f(P,"uQuality",w);let u=A+12,R=U>=7.6?1.2:Ne(-.05,1.2,Se(4,7.6,U)),k=U>=8.9?1.1:Ne(-.02,1.1,Se(6.3,8.9,U));function T(P,D){n.useProgram(P.p),n.uniformMatrix4fv(m(P,"uMVP"),!1,y),n.uniform2f(m(P,"uViewYaw"),Math.cos(F+Math.PI/2),Math.sin(F+Math.PI/2)),f(P,"uTime",u),f(P,"uRotation",12*se.rotationSpeed),f(P,"uTreeScale",g.treeScale/100),f(P,"uPixels",_*We/225*g.pointSize/72*g.treeScale/100),f(P,"uBrightness",g.brightness/100*2.6),f(P,"uRibbonWidth",g.ribbonWidth/70),f(P,"uShape",g.shape==="fir"?1:g.shape==="spiral"?2:0),f(P,"uGain",h);let I=D?c:[1,1,1];v(P,"uDust",D?vt(se.dustColor,g.ribbonColor,"#d6edff",se.dustColor.map((Y,K)=>Y*I[K])):B),v(P,"uSilver",D?se.silverColor.map((Y,K)=>Y*I[K]):V),v(P,"uWhite",D?se.whiteColor.map((Y,K)=>Y*I[K]):W),v(P,"uChampagne",se.champagneColor.map((Y,K)=>Y*I[K])),f(P,"uLit",k),f(P,"uTurns",g.ribbonLoops),f(P,"uLaunchLift",0)}U>3.8&&(T(G,!1),f(G,"uGrowth",R),v(G,"uFestiveRed",se.festiveRed),v(G,"uFestiveGold",se.festiveGold),n.bindVertexArray(Z.vao),n.drawArrays(n.POINTS,0,Z.count)),h>0&&k>-.02&&(T(H,!0),n.bindVertexArray(N.vao),n.drawArrays(n.TRIANGLE_STRIP,0,N.count),T(te,!0),n.bindVertexArray(r.vao),n.drawArrays(n.POINTS,0,r.count))}function d(){for(let y of t)n.deleteProgram(y);for(let y of e)n.deleteBuffer(y);for(let y of i)n.deleteVertexArray(y)}return{draw:s,update:J,dispose:d,stats:()=>({bodyPalette:Q,bodyPoints:Z.count,garlandPoints:r.count,source:"\u5723\u8BDE\u6811\u4EE3\u7801.html"})}}function Ut(n,t,e,i){let a=1;function m(r,q,Q,J,s,d={}){let y=i(),_=y.treeScale/100;if(y.shape==="fir"){let A=.91+.09*Math.cos(Q*31);q*=A,J*=A}else y.shape==="spiral"&&(q*=.76,J*=.76);let w=n(q*We*_,-J*We*_,.88+Q*We*_);return d.x=w.x,d.y=w.y,d.scale=w.scale*We*_/225,d}function f(r,q){let Q=Ie(48151),J=document.createElement("canvas");J.width=J.height=384;let s=J.getContext("2d");s.translate(192,192),s.scale(3,3);let d=33,y=Array.from({length:10},(B,c)=>{let h=-Math.PI/2+c*Math.PI/5,u=c%2===0?d:d*.43;return[u*Math.cos(h),u*Math.sin(h)]}),_=["#c2d7e4","#f2fcff","#96b3c7","#d7e6ee","#809caf","#c2d7e3","#93b0c4","#edf8ff","#afc7d7","#f3fbff"],w=["#324654","#8ba2b2","#415766","#8098a6","#344650","#718c9e","#324656","#6e889a","#496473","#78909c"],A=new Path2D;y.forEach(([B,c],h)=>{h===0?A.moveTo(B,c):A.lineTo(B,c)}),A.closePath(),s.save(),s.clip(A),y.forEach(([B,c],h)=>{let[u,R]=y[(h+1)%10],k=s.createLinearGradient(-B*.15,-c*.15,B,c);k.addColorStop(0,w[h]),k.addColorStop(.55,_[h]),k.addColorStop(.8,w[h]),k.addColorStop(1,_[h]),s.beginPath(),s.moveTo(0,0),s.lineTo(B*1.02,c*1.02),s.lineTo(u*1.02,R*1.02),s.closePath(),s.fillStyle=k,s.fill(),s.strokeStyle="rgba(182,209,228,.18)",s.lineWidth=.47,s.stroke();for(let T=1;T<=12;T++){let P=T/13;s.beginPath(),s.moveTo(B*P,c*P),s.quadraticCurveTo((B+u)*P*.43,(c+R)*P*.43,u*P,R*P),s.strokeStyle=h%2===0?"rgba(245,252,255,.22)":"rgba(20,42,59,.26)",s.lineWidth=T%3===0?.45:.25,s.stroke()}});for(let B=0;B<1430;B++){let c=(Q()-.5)*2*d,h=(Q()-.5)*2*d,u=Q(),R=.17+Q()**1.75*1.2;s.strokeStyle=u>.27?`rgba(232,247,255,${u*.59})`:"rgba(11,35,52,.34)",s.lineWidth=.37,s.beginPath(),s.moveTo(c,h),s.lineTo(c+R*.65,h-R*.6),s.stroke()}s.restore(),s.strokeStyle="rgba(227,243,252,.7)",s.lineWidth=.72,s.stroke(A),s.save(),s.scale(.89,.89),s.setLineDash([.7,1.8]),s.strokeStyle="rgba(232,250,255,.62)",s.lineWidth=.52,s.stroke(A),s.restore(),y.forEach(([B,c],h)=>{if(h%2!==0)return;let u=s.createLinearGradient(0,0,B,c);u.addColorStop(0,"rgba(226,245,255,.81)"),u.addColorStop(.5,"rgba(227,243,255,.15)"),u.addColorStop(1,"rgba(238,250,255,.67)"),s.strokeStyle=u,s.lineWidth=.7,s.beginPath(),s.moveTo(0,0),s.lineTo(B*.985,c*.985),s.stroke()});let U=document.createElement("canvas");U.width=U.height=768;let g=U.getContext("2d");g.translate(384,384),g.scale(2,2);let F=g.createRadialGradient(0,0,2,0,0,117);F.addColorStop(0,"rgba(202,241,255,.52)"),F.addColorStop(.16,"rgba(150,219,255,.30)"),F.addColorStop(.36,"rgba(91,172,245,.13)"),F.addColorStop(.64,"rgba(70,138,222,.052)"),F.addColorStop(1,"rgba(70,138,222,0)"),g.fillStyle=F,g.fillRect(-117,-117,234,234);let V=[[-.033,149,1.8,.83],[Math.PI-.033,128,1.6,.74],[-1.48,102,1.6,.78],[1.59,93,1.55,.64],[-.7,103,1.15,.69],[-2.38,106,1.27,.69],[.64,98,1,.62],[2.4,96,.97,.59],[-1.11,71,.69,.41],[2.9,85,.61,.47],[.3,86,.68,.45],[1.99,65,.69,.39]];for(let[B,c,h,u]of V){g.save(),g.rotate(B);let R=g.createLinearGradient(0,0,c,0);R.addColorStop(0,`rgba(145,205,255,${u*.36})`),R.addColorStop(.57,`rgba(101,172,249,${u*.13})`),R.addColorStop(1,"rgba(101,172,249,0)"),g.fillStyle=R,g.beginPath(),g.moveTo(0,-h*4.9),g.quadraticCurveTo(c*.37,-h*.4,c,0),g.quadraticCurveTo(c*.37,h*.4,0,h*4.9),g.closePath(),g.fill();let k=g.createLinearGradient(0,0,c,0);k.addColorStop(0,`rgba(250,255,255,${u})`),k.addColorStop(.26,`rgba(229,249,255,${u*.99})`),k.addColorStop(.58,`rgba(175,223,253,${u*.52})`),k.addColorStop(1,"rgba(148,201,248,0)"),g.fillStyle=k,g.beginPath(),g.moveTo(0,-h),g.quadraticCurveTo(c*.34,-h*.41,c,0),g.quadraticCurveTo(c*.34,h*.41,0,h),g.closePath(),g.fill(),g.restore()}let W=Array.from({length:15},()=>({angle:Q()*me,distance:37+Q()*50,phase:Q()*me,size:.28+Q()**1.8*.92}));for(let B of[J,U]){let c=B.getContext("2d"),h=c.getImageData(0,0,B.width,B.height),u=Ot(r,"#d8f8ff");for(let R=0;R<h.data.length;R+=4)for(let k=0;k<3;k++)h.data[R+k]*=u[k];c.putImageData(h,0,0)}return function(c,h,u,R){let k=m(R,u.x,u.y,u.z),T=k.scale*u.radius*225/d,P=Se(se.phases.ribbonEnd-.1,se.phases.crown+.45,h),D=.96+.04*Math.sin(h*1.73),I=Bt((u.light-.93)*2.15);c.save(),c.translate(k.x,k.y),c.scale(T,T);let Y=(.64+.42*P+.115*I)*D,K=192*Y;c.globalAlpha=a*Math.min(1,(.73+.2*P+.06*I)*q/65),c.drawImage(U,-K,-K,K*2,K*2),c.fillStyle=r;for(let fe of W){let ie=(.5+.5*Math.sin(fe.phase+h*1.7))**3,ge=fe.distance*Y;c.globalAlpha=a*(ie*(.32+.25*P)),c.beginPath(),c.arc(Math.cos(fe.angle)*ge,Math.sin(fe.angle)*ge,fe.size,0,me),c.fill()}c.save(),c.rotate(u.roll),c.scale(Math.cos(u.yaw),1),c.globalAlpha=a*.98,c.drawImage(J,-64,-64,128,128);let le=c.createRadialGradient(0,0,0,0,0,14);le.addColorStop(0,"rgba(255,255,255,.82)"),le.addColorStop(.25,r==="#d8f8ff"?"rgba(232,253,255,.49)":r+"7d"),le.addColorStop(1,r==="#d8f8ff"?"rgba(166,218,253,0)":r+"00"),c.globalAlpha=a*(.6+.24*P+.13*I),c.fillStyle=le,c.fillRect(-14,-14,28,28),c.restore(),c.restore()}}function v(r){let q=Ie(684231),Q=96,J={highlight:"#ffcebc",light:"#ed4c53",middle:"#c12638",shade:"#52121e",edge:"#ba3745",cold:"#e5a4a3"},s={highlight:"#fff3c8",light:"#f4c565",middle:"#c78c31",shade:"#6b3e19",edge:"#dfb162",cold:"#fbe1a0"},d={highlight:"#f5faff",light:"#c9d8e4",middle:"#9eacbe",shade:"#42586b",edge:"#a7bdcb",cold:"#d6ecfa"};for(let g of Object.keys(d))d[g]=bt(d[g],r);let y={highlight:"#cfecda",light:"#66aa82",middle:"#337653",shade:"#132d22",edge:"#569271",cold:"#a8c7ad"};function _(g,F,V="round",W=s){let B=document.createElement("canvas");B.width=B.height=Q;let c=B.getContext("2d"),h=48,u=58,R=new Path2D;V==="drop"?(R.moveTo(48,31),R.bezierCurveTo(34,33,26,43,27,56),R.bezierCurveTo(28,70,36,82,48,92),R.bezierCurveTo(60,82,68,70,69,56),R.bezierCurveTo(70,43,62,33,48,31),R.closePath()):R.arc(h,u,27,0,me),c.save(),c.clip(R);let k=c.createRadialGradient(39,44,3,51,60,37);k.addColorStop(0,g.highlight),k.addColorStop(F==="matte"?.19:.11,g.light),k.addColorStop(.53,g.middle),k.addColorStop(.79,g.shade),k.addColorStop(1,g.edge),c.fillStyle=k,c.fillRect(18,28,60,66);let T=c.createLinearGradient(24,49,75,64);if(T.addColorStop(0,"transparent"),T.addColorStop(.28,g.cold),T.addColorStop(.73,g.light),T.addColorStop(1,"transparent"),c.fillStyle=T,c.globalAlpha=F==="mirror"?.3:.15,c.beginPath(),c.moveTo(18,54),c.bezierCurveTo(34,60,56,55,78,47),c.lineTo(78,68),c.bezierCurveTo(54,69,36,72,18,60),c.closePath(),c.fill(),F==="etched"){c.strokeStyle=g.highlight,c.lineWidth=1.05;for(let D=-3;D<=3;D++)c.globalAlpha=.18+.1*(1-Math.abs(D)/3),c.beginPath(),c.moveTo(h+D*3,32),c.bezierCurveTo(h+D*9,49,h+D*7,73,h+D*1.7,92),c.stroke()}else if(F==="matte"){c.globalAlpha=.36;for(let D=0;D<155;D++){let I=q();c.fillStyle=I>.42?g.highlight:g.shade,c.fillRect(23+q()*50,32+q()*52,.8+I*1.25,.8+I)}}c.globalAlpha=F==="matte"?.36:.72,c.strokeStyle=g.highlight,c.lineWidth=F==="mirror"?2.7:1.7,c.lineCap="round",c.beginPath(),c.ellipse(43,55,19,16,-.81,3.22,4.74),c.stroke(),c.restore(),c.strokeStyle=g.edge,c.lineWidth=1.1,c.globalAlpha=.58,c.stroke(R),c.globalAlpha=1,c.strokeStyle=W.cold,c.lineWidth=1.65,c.beginPath(),c.ellipse(48,23,4,5.4,.12,0,me),c.stroke();let P=c.createLinearGradient(39,28,56,28);return P.addColorStop(0,W.shade),P.addColorStop(.28,W.light),P.addColorStop(.49,W.highlight),P.addColorStop(.68,W.middle),P.addColorStop(1,W.shade),c.fillStyle=P,c.beginPath(),c.roundRect(40,26,16,9,[1,1,3,3]),c.fill(),B}let w={red:[_(J,"mirror"),_(J,"mirror","drop")],gold:[_(s,"etched"),_(s,"etched","drop")],silver:[_(d,"matte","round",d)],spruce:[_(y,"mirror")]},U=[[.1367,5.6655,.8929,14.91,"red",0],[.1376,1.2673,.931,16.29,"gold",0],[.1368,2.3838,.9176,15.4,"silver",0],[.1367,4.5321,.9038,17.35,"gold",0],[.2165,2.9806,.9492,14.78,"gold",0],[.2194,4.031,.8519,13.28,"red",0],[.2184,5.2446,.8898,14.47,"gold",0],[.2179,1.3954,.8999,14.8,"spruce",0],[.2938,5.38,.9307,15.52,"red",0],[.3428,.5584,.8577,14.4,"silver",0],[.3126,2.3733,.9449,10.56,"red",0],[.3126,3.4287,.8784,11.16,"gold",0],[.396,.7867,.9595,10.94,"gold",0],[.4017,2.5398,.8543,14.88,"red",0],[.3978,4.9931,.8962,15.18,"gold",0],[.4282,5.3887,.9345,14.16,"red",1],[.4949,3.1841,.9594,14.73,"red",0],[.4974,3.9886,.8873,11.32,"silver",0],[.5185,.5582,.9132,10.2,"red",0],[.4963,2.6139,.9558,12.68,"gold",1],[.5985,5.0683,.8751,12.31,"gold",0],[.5905,2.453,.8805,12.46,"spruce",0],[.593,3.0236,.872,11.51,"gold",0],[.6362,1.0704,.8508,10.54,"red",0],[.6756,3.1923,.9014,9.43,"gold",0],[.7144,5.8034,.9243,10.56,"red",0],[.7622,4.268,.9496,8.69,"gold",0],[.7509,5.4865,.8849,8.28,"red",1],[.7715,2.2933,.872,9.5,"silver",0],[.8452,1.1127,.9612,10.56,"spruce",0],[.8429,2.8316,.9377,8.45,"gold",1]].map(([g,F,V,W,B,c],h)=>({height:g,angle:F,radius:Ve*(1-g)**Ye*V,diameter:W,sprite:w[B][c]??w[B][0],start:se.phases.decor+.15+.7*g+.29*q(),phase:h*2.3999632,light:.76+.18*q(),front:0,screen:{}}));return function(F,V,W){if(V<se.phases.decor)return;let B=12*se.rotationSpeed,[c,h]=W.orientation;for(let u of U){let R=u.angle+B,k=Math.cos(R),T=Math.sin(R),P=ze*u.height,D=u.radius*(1+.007*Math.sin(V*.93+P*3.1));u.front=T*c+k*h,m(W,k*D,P,T*D,16/9,u.screen)}U.sort((u,R)=>u.front-R.front);for(let u of U){let R=Se(u.start,u.start+.71,V),k=Se(-.12,.62,u.front),T=R*k*u.light;if(T<.015)continue;let{x:P,y:D,scale:I}=u.screen,Y=u.diameter*I,K=Y*Q/54,le=Math.sin(V*1.27+u.phase)*.13+.045*Math.cos(u.angle+B);F.save(),F.globalAlpha=a*T,F.translate(P,D),F.rotate(le),F.strokeStyle="rgba(158, 193, 215, .61)",F.lineWidth=.63,F.beginPath(),F.moveTo(0,-Y*.5),F.lineTo(0,1.1),F.stroke(),F.drawImage(u.sprite,-K*.5,-K*.24,K,K),F.restore()}}}function z(r){let J=se.phases.decor,s={halo:"#e8a258",line:"#ffdda3",shadow:"#21152b",grains:["#e7a261","#ffce86","#ffe7ad","#fff6d9"]},d={halo:"#7ebceb",line:"#def8ff",shadow:"#111f3b",grains:["#86bce7","#baecff","#dcf9ff","#f4ffff"]};for(let h of["halo","line","shadow"])d[h]=bt(d[h],r);d.grains=d.grains.map(h=>bt(h,r));function y(){let h=document.createElement("canvas");h.width=h.height=280;let u=h.getContext("2d");return u.scale(2,2),u.translate(140/2,140/2),u.lineCap=u.lineJoin="round",{canvas:h,context:u}}function _(h,u,R,k,T=25){return Array.from({length:T+1},(P,D)=>{let I=D/T,Y=1-I;return[0,1].map(K=>h[K]*Y**3+3*u[K]*Y*Y*I+3*R[K]*Y*I*I+k[K]*I**3)})}function w(h,u,R,k,T=0,P=me){return Array.from({length:41},(D,I)=>{let Y=Ne(T,P,I/40);return[h+R*Math.cos(Y),u+k*Math.sin(Y)]})}function A(h,u,R,k,T=1,P=1){h.save(),h.beginPath(),h.moveTo(...u[0]);for(let D=1;D<u.length;D++)h.lineTo(...u[D]);h.strokeStyle=R.shadow,h.globalAlpha=a*(.49*T),h.lineWidth=5.4,h.stroke(),h.strokeStyle=R.halo,h.globalAlpha=a*(.24*T),h.lineWidth=6.1,h.stroke(),h.strokeStyle=R.line,h.globalAlpha=a*(.86*T),h.lineWidth=2.15,h.stroke();for(let D=1;D<u.length;D++){let[I,Y]=u[D-1],[K,le]=u[D],fe=Math.hypot(K-I,le-Y),ie=Math.max(1,Math.round(fe*.37*P));for(let ge=0;ge<ie;ge++){if(k()<.15)continue;let Me=(ge+k())/ie,we=k()**2.6*2.65,ue=k()*me,be=Ne(I,K,Me)+Math.cos(ue)*we,ce=Ne(Y,le,Me)+Math.sin(ue)*we,xe=k();h.globalAlpha=a*(T*(.4+.59*xe)),h.fillStyle=R.grains[Math.floor(k()*R.grains.length)],h.beginPath(),h.arc(be,ce,.74+xe**1.93*1.94,0,me),h.fill()}}h.restore()}function U(h,u,R,k,T,P){let D=h.createRadialGradient(u,R,0,u,R,T);D.addColorStop(0,k.grains[3]),D.addColorStop(.29,k.grains[2]),D.addColorStop(1,`${k.halo}00`),h.save(),h.globalAlpha=a*P,h.fillStyle=D,h.fillRect(u-T,R-T,T*2,T*2),h.restore()}function g(h,u){let{canvas:R,context:k}=y(),T=Ie(u),P=_([-7,-42],[-34,-43],[-23,3],[-h,28]),D=P.map(([I,Y])=>[-I,Y]);A(k,P,s,T,.99),A(k,D,s,T,.72),A(k,w(0,-49,5.4,6.8),s,T,.85),A(k,_([-8,-41],[-5,-44],[5,-44],[8,-41],9),s,T,.78);for(let I of[-.59,-.25,.18,.59]){let Y=_([I*11,-39],[I*38,-33],[I*27,10],[I*h,25]);A(k,Y,s,T,I<0?.51:.36,.64)}return A(k,w(0,29.5,h,8.8,Math.PI,me),s,T,.61),A(k,w(0,29.5,h,9.7,0,Math.PI),s,T,1),A(k,w(0,24.4,h-5,7.1,.14,Math.PI-.14),s,T,.48),A(k,[[0,26],[1.9,42]],s,T,.64),A(k,w(1.9,44.4,4.5,4.7),s,T,.66),U(k,1.4,43.5,s,5.1,.82),U(k,-h+7,34,s,5,.73),U(k,-17,-36,s,4.4,.67),{canvas:R,span:h*2+3,attachY:140/2-55}}function F(h,u,R){let{canvas:k,context:T}=y(),P=Ie(R),D=12+u*4,I=Array.from({length:7},(Y,K)=>{let le=K*Math.PI/3;return[Math.sin(le)*D,-Math.cos(le)*D]});A(T,I,d,P,.85);for(let Y=0;Y<6;Y++){let K=Y*Math.PI/3,le=Math.cos(K),fe=Math.sin(K),ie=(ue,be)=>[ue*le-be*fe,ue*fe+be*le],ge=.72+.24*P();A(T,[ie(0,-D),ie(0,-h+9)],d,P,ge);for(let ue of[-1,1]){let be=24+u*3;A(T,[ie(0,-be),ie(ue*(9+u*4),-be-9),ie(ue*(14+u),-be-10)],d,P,ge*.81),A(T,[ie(0,-h+17),ie(ue*(8.8-u),-h+9),ie(ue*(11.8-u),-h+7)],d,P,ge*.69)}A(T,[ie(0,-h+11),ie(4,-h+4),ie(0,-h-1),ie(-4,-h+4),ie(0,-h+11)],d,P,ge*.82);let[Me,we]=ie(0,-h+1.3);U(T,Me,we,d,4.8+1.8*P(),.65+.3*P())}return{canvas:k,span:2*(h+3),attachY:140/2-h}}let V=[g(39,78253),g(43,64758),g(46,88151)],W=[F(51,.18,97240),F(54,.66,81852),F(56,1.1,22716)],c=[{h:.475,angle:.12,shell:.91,diameter:28,onset:.02,bell:!0,art:V[1]},{h:.681,angle:2.2,shell:.9,diameter:25.6,onset:.3,bell:!0,art:V[0]},{h:.339,angle:4.3,shell:.93,diameter:30.3,onset:.56,bell:!0,art:V[2]},{h:.827,angle:-.19,shell:.96,diameter:23.7,onset:.37,bell:!0,art:V[0]},{h:.577,angle:-.41,shell:.94,diameter:28,onset:.62,bell:!0,art:V[1]},{h:.371,angle:-.33,shell:.87,diameter:32.6,onset:.24,bell:!1,art:W[0]},{h:.574,angle:1.49,shell:.96,diameter:28.8,onset:.43,bell:!1,art:W[2]},{h:.763,angle:3.11,shell:.92,diameter:26.2,onset:.7,bell:!1,art:W[0]},{h:.521,angle:4.88,shell:.91,diameter:30.6,onset:.84,bell:!1,art:W[1]},{h:.71,angle:.36,shell:.9,diameter:26.8,onset:.53,bell:!1,art:W[2]},{h:.424,angle:1.72,shell:.94,diameter:31.1,onset:.68,bell:!1,art:W[0]},{h:.632,angle:4.05,shell:.96,diameter:28.5,onset:.77,bell:!1,art:W[1]},{h:.329,angle:1.24,shell:.93,diameter:29.2,onset:.23,bell:!0,art:V[1]},{h:.756,angle:1.49,shell:.93,diameter:25,onset:.51,bell:!0,art:V[0]},{h:.414,angle:3.58,shell:.9,diameter:27.5,onset:.72,bell:!0,art:V[2]},{h:.303,angle:.11,shell:.91,diameter:31.9,onset:.18,bell:!1,art:W[1]},{h:.502,angle:1.61,shell:.94,diameter:30,onset:.56,bell:!1,art:W[2]},{h:.635,angle:.19,shell:.91,diameter:28.8,onset:.35,bell:!1,art:W[0]},{h:.805,angle:.6,shell:.94,diameter:26.1,onset:.76,bell:!1,art:W[1]},{h:.69,angle:5.2,shell:.93,diameter:29.5,onset:.66,bell:!1,art:W[2]}].map((h,u)=>({...h,radius:Ve*(1-h.h)**Ye*h.shell,phase:u*2.3999632+.72,point:{}}));return function(u,R,k){if(R<J)return;let T=12*se.rotationSpeed,[P,D]=k.orientation;for(let I of c){let Y=I.angle+T,K=Math.cos(Y),le=Math.sin(Y),fe=ze*I.h,ie=I.radius*(1+.007*Math.sin(R*.93+fe*3.1));I.front=le*P+K*D,m(k,K*ie,fe,le*ie,16/9,I.point)}c.sort((I,Y)=>I.front-Y.front);for(let I of c){let Y=R-J-I.onset;if(Y<=0)continue;let K=Se(0,.57,Y),le=Se(-.46,.39,I.front),fe=.96+.04*Math.sin(R*1.24+I.phase),ie=K*(.14+.86*le)*fe,{x:ge,y:Me,scale:we}=I.point,ue=I.diameter*we*(.98+.09*K),be=ue/I.art.span,ce=140*be,xe=ue*(I.bell?.23:.2),Fe=(.132+.044*(1-K))*Math.sin(R*1.61+I.phase)+.028*Math.cos(R*2.14-I.phase);u.save(),u.globalAlpha=a*ie,u.translate(ge,Me),u.rotate(Fe),u.lineWidth=.62,u.strokeStyle=I.bell?"rgba(245,218,161,.52)":"rgba(179,227,244,.52)",u.beginPath(),u.moveTo(0,-.6),u.lineTo(0,xe+.5),u.stroke(),u.scale((I.bell?.91:.8)+.14*le,1),u.drawImage(I.art.canvas,-ce/2,xe-I.art.attachY*be,ce,ce);let Ce=Math.max(0,Math.sin(R*1.01+I.phase+.39))**6;u.globalAlpha=a*(ie*Ce*.73),u.fillStyle=I.bell?"#fff0c3":"#effdff",u.beginPath(),u.arc(-ue*.18,xe+ue*(I.bell?.46:.29),.7+.24*we,0,me),u.fill(),u.restore()}}}let G,H,te="",Z,N="";return function(q,Q,J){let s=i();if(s.treeModel!=="spruce")return;s.bodyColor!==te&&(te=s.bodyColor,G=v(te),H=z(te));let d={orientation:[Math.cos(e().yaw+Math.PI/2),Math.sin(e().yaw+Math.PI/2)]};if(J>7.6&&(q.save(),a=Se(7.6,8.7,J),G(q,Q+12,d),H(q,Q+12,d),q.restore()),s.topper==="star"&&J>8.2){let y=s.topperColor+":"+s.topperGlow;y!==N&&(N=y,Z=f(s.topperColor,s.topperGlow)),q.save(),a=Se(8.2,9.4,J),Z(q,Q+12,{x:0,y:ze,z:0,radius:.12*s.topperSize/75,light:1,roll:0,yaw:Math.sin(Q*.33)*.1},d),q.restore()}}}var _o={PARTICLE_VS:`#version 300 es\r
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
`};function xt(n,t){let e={...t},i,a=.9,m,f,v=12,z=0,G=0,H=0,te={textContent:""},Z=new Map,N=l=>(Z.has(l)||Z.set(l,{textContent:_o[l]||"",value:"",setAttribute(){}}),Z.get(l)),r,q,Q,J,s,d,y,_,w,A,U,g,F,V=0,W=0,B,c,h,u=!1,R="medium",k=0,T=0,P=-Math.PI/2,D=.43,I=23,Y=0,K=!0,le=0,fe=!0,ie=new Map,ge=0,Me=.44,we=.9,ue=0,be={champagne:[[2.25,1.78,.93],[1.62,1.26,.63],[2.55,2.14,1.3]],pink:[[2.14,1.28,1.75],[1.72,.96,1.49]]},ce=Math.PI*2,xe=9.5,Fe=3.72,Ce=.88,Xe=4.85,Be=matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:767px)").matches,De=()=>matchMedia("(max-width:767px)").matches&&n.clientHeight>n.clientWidth*1.1,Mt=()=>De()?23:31.45;I=Mt();let To=De();R="medium",N("quality").value=R,N("hint").textContent=Be?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u4FDD\u5B58\u56FE\u7247":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u7A7A\u683C\u6682\u505C \xB7 S \u4FDD\u5B58\u622A\u56FE",N("toggle").textContent=K?"\u275A\u275A":"\u25B6",N("toggle").setAttribute("aria-label",K?"\u6682\u505C\u81EA\u52A8\u65CB\u8F6C":"\u7EE7\u7EED\u81EA\u52A8\u65CB\u8F6C");function Nt(l){error.style.display="flex",errorText.textContent=l,console.error(l)}let lt=(l,o,p)=>Math.max(o,Math.min(p,l)),Po=(l,o,p)=>l+(o-l)*p,ye=l=>(l=lt(l,0,1),l*l*(3-2*l));class kt{constructor(o=2026){this.s=o|0,this.s||(this.s=1)}rand(){let o=this.s;return o^=o<<13,o^=o>>>17,o^=o<<5,this.s=o,(o>>>0)/4294967296}between(o,p){return o+(p-o)*this.rand()}int(o){return Math.floor(this.rand()*o)}gauss(){return Math.sqrt(-2*Math.log(Math.max(1e-9,this.rand())))*Math.cos(ce*this.rand())}normal(o,p){return o+p*this.gauss()}pick(o,p){let M;if(p){let L=this.rand(),j=0;M=o.length-1;for(let $=0;$<p.length;$++)if(j+=p[$],L<j){M=$;break}}else M=this.int(o.length);let C=this.between(.85,1.15);return o[M].map(L=>L*C)}}function _e(l,o=0){let p=Math.max(0,1-l);return[Fe*Math.pow(p,.9),ce*Xe*l+.35+o,Ce+(xe-Ce)*l]}function Le(l){let o=Math.max(0,1-l);return Math.min((.32+.095*Math.pow(Math.sin(l*ce*2.4+.6),2))*Math.sqrt(o),.72*(xe-Ce)/.9*o)}let Ee=1600,Te=new Float64Array(Ee+1),Xt=0;function ct(){let l=_e(0),o=[l[0]*Math.cos(l[1]),l[0]*Math.sin(l[1]),l[2]],p=0;Te[0]=0;for(let M=1;M<=Ee;M++){let[C,L,j]=_e(M/Ee),$=[C*Math.cos(L),C*Math.sin(L),j];p+=Math.hypot($[0]-o[0],$[1]-o[1],$[2]-o[2]),Te[M]=p,o=$}Xt=p}ct();function He(l,o=0,p=1){let M=Math.max(0,Math.floor(o*Ee)),C=Math.min(Ee,Math.ceil(p*Ee)),L=l.between(Te[M],Te[C]);for(;M+1<C;){let j=M+C>>1;Te[j]<L?M=j:C=j}return lt((M+(L-Te[M])/Math.max(1e-9,Te[C]-Te[M]))/Ee,o,p)}function ht(l,o){let p=ye((o-.78)/.17);return[l[0]*(1+.18*p),l[1]*(1-.035*p),l[2]*(1-.62*p)]}function St(l){let o=new kt(2026),p=new kt(8202026),M=[];function C(x,b,S,O,E,X,ne=0){M.push(x,b,S,O[0],O[1],O[2],E,o.between(0,ce),X,ne)}function L(x){return Math.round(x*l)}let j=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],$=j.map(x=>Math.pow(x,.8)),ae=$.reduce((x,b)=>x+b,0);function re(){let x=o.rand()*ae;for(let b=0;b<j.length;b++)if(x-=$[b],x<=0)return b;return j.length-1}for(let x=0;x<L(84e3);x++){let b=re(),S=j[b],O=o.between(0,ce),E=S+.075*Math.sin(3*O+S*.8)+.04*Math.sin(7*O-S)+o.normal(0,.1+.007*S),X=b%4===2?o.pick(be.pink):o.pick(be.champagne,[.42,.3,.28]),ne=.3+.7*Math.pow(.5+.5*Math.sin(O*3+S*.76),.65),ee=lt((S-1)/4.3,.18,1),oe=ne*ee*o.between(.4,1.1);X=X.map(ve=>ve*oe);let de=ye((E-10.5)/6.5);X=X.map(ve=>ve*(1-de)),E+=.1*Math.pow(Math.max(0,E-10),2),C(E*Math.cos(O),E*Math.sin(O),o.normal(.02,.035),X,o.between(.05,.104),0)}for(let x=0;x<L(65e3);x++){let b=Math.sqrt(o.between(4,275.56000000000006)),S=o.between(0,ce),O=o.pick([[1.48,1.17,.62],[1.9,1.49,.82],[1.65,.91,1.38]],[.4,.33,.27]).map(X=>X*o.between(.16,.62)),E=ye((b-10.5)/6.5);O=O.map(X=>X*(1-E)),b+=.1*Math.pow(Math.max(0,b-10),2),C(b*Math.cos(S),b*Math.sin(S),o.normal(.01,.05),O,o.between(.044,.096),0)}for(let x=0;x<L(3e4);x++){let b=o.int(4),S=o.between(2.5,16),O=b*Math.PI/2+S*.33+o.normal(0,.1),E=b===1?o.pick([[2.15,1.17,1.69],[1.85,1.13,1.63]]):o.pick([[2.1,1.68,.85],[2.55,2.08,1.16]]),X=o.between(.18,.68)*(1-ye((S-10.5)/6.5));E=E.map(ne=>ne*X),S+=.1*Math.pow(Math.max(0,S-10),2),C(S*Math.cos(O),S*Math.sin(O),o.normal(.04,.035),E,o.between(.05,.102),0)}for(let x=0;x<L(5e3);x++){let b=Math.sqrt(o.between(6.25,256)),S=o.between(0,ce),O=o.pick([[3.65,2.95,1.65],[3.45,2.72,1.15],[3.65,2.12,2.83]],[.45,.29,.26]),E=1-ye((b-10.5)/6.5);O=O.map(X=>X*E),b+=.1*Math.pow(Math.max(0,b-10),2),C(b*Math.cos(S),b*Math.sin(S),o.between(.03,.12),O,o.between(.094,.21),7)}for(let x=0;x<L(950);x++){let b=Math.abs(o.normal(.2,.11)),S=o.between(0,ce);C(b*Math.cos(S),b*Math.sin(S),o.normal(.4,.18),o.pick([[2.95,2.06,.95],[3.2,2.5,1.3],[2.5,1.5,.62]]),o.between(.055,.11),7)}C(0,0,.35,[1.12,.68,.26],1.45,6),C(0,0,.39,[2.4,1.55,.72],.52,6);for(let x=0;x<L(59e3);x++){let b=He(o),[S,O,E]=_e(b),X=Le(b),ne=o.between(-1,1),ee=ne*X,oe=-.9*Fe/(xe-Ce)*Math.pow(Math.max(1-b,1e-4),-.1);S+=ee*oe+o.normal(0,.04*Math.sqrt(1-b)+.002),E+=ee+o.normal(0,.021*Math.sqrt(1-b)+.001);let de=o.pick([[2.65,2.3,2.48],[2.4,1.88,2.17],[2.15,1.27,1.69],[2.8,2.58,2.69]],[.32,.3,.18,.2]),ve=(.18+.82*Math.pow(Math.max(0,1-ne*ne),.7))*(.4+.6*ye(b/.12));de=ht(de.map(ro=>ro*ve),b),C(S*Math.cos(O),S*Math.sin(O),E,de,o.between(.055,.108),1)}for(let x=0;x<L(21e3);x++){let b=He(o),[S,O,E]=_e(b),X=Le(b),ne=[-.75,-.28,.33,.78][o.int(4)]+o.normal(0,.11);S-=ne*X*.38,S+=o.normal(0,.022*Math.sqrt(1-b)+.001),E+=ne*X+o.normal(0,.017*Math.sqrt(1-b)+.001);let ee=ht(o.pick([[3.05,2.86,2.96],[2.8,2.46,2.69],[3.2,2.8,2.96]]).map(oe=>oe*(.4+.6*ye(b/.12))),b);C(S*Math.cos(O),S*Math.sin(O),E,ee,o.between(.048,.092),2)}for(let x=0;x<L(24e3);x++){let b=He(o,0,.94),[S,O,E]=_e(b),X=Math.pow(o.rand(),.6),ne=(.28+.42*(1-b))*X;S+=ne*.2+o.normal(0,.12*Math.sqrt(1-b)),O+=o.normal(0,.023),E-=ne+o.normal(0,.1*Math.sqrt(1-b));let ee=o.pick([[1.65,.76,1.29],[1.8,.98,1.44],[1.25,.77,1.4]]).map(oe=>oe*o.between(.24,.68));C(S*Math.cos(O),S*Math.sin(O),E,ee,o.between(.042,.095),8)}for(let x=0;x<L(2100);x++){let b=He(o,.81,1),[S,O,E]=_e(b,Math.PI),X=Le(b);E+=o.between(-.5,.5)*X,S+=o.normal(0,.014*Math.sqrt(1-b));let ne=o.pick([[3.35,2.73,1.25],[3.55,2.86,1.42]]).map(ee=>ee*.72*ye((b-.81)/.075));C(S*Math.cos(O),S*Math.sin(O),E,ne,o.between(.048,.087),2)}for(let x=0;x<L(31e3);x++){let b=Math.pow(o.rand(),1.25)*.96,[S,,O]=_e(b),E=o.between(0,ce),X=S*Math.sqrt(o.between(.035,1)),ne=o.pick([[1.6,.85,1.38],[1.9,1.04,1.55],[1.12,.78,1.32]]).map(ee=>ee*o.between(.24,.7));C(X*Math.cos(E),X*Math.sin(E),O,ne,o.between(.04,.096),3)}for(let x=0;x<L(650);x++){let b=Math.pow(o.rand(),1.45)*.93,[S,,O]=_e(b),E=o.between(0,ce),X=S*Math.sqrt(o.between(.04,.96)),ne=o.pick([[3.1,2.72,2.97],[3.45,3.14,3.27],[3.2,2.13,2.77],[3.2,2.63,1.6]],[.33,.31,.28,.08]),ee=o.rand()<.055?o.between(.34,.44):o.between(.16,.33);C(X*Math.cos(E),X*Math.sin(E),O,ne,ee,11,o.between(.15,.8))}for(let x=0;x<L(150);x++){let b=Math.pow(o.rand(),1.25)*.92,[S,,O]=_e(b);S*=o.between(.45,1.03);let E=o.between(0,ce);C(S*Math.cos(E),S*Math.sin(E),O,o.pick([[3.7,3.2,3.5],[3.9,2.92,1.6],[3.8,2.3,3]]),o.between(.33,.6),10,o.between(.2,1.3))}for(let x=0;x<L(130);x++){let b=o.between(3.5,15),S=o.between(0,ce);C(b*Math.cos(S),b*Math.sin(S),o.between(.05,.18),o.pick([[3.2,2.61,1.48],[3.5,2.78,1.4],[3.5,1.92,2.8]],[.45,.3,.25]),o.between(.24,.48),10,o.between(.2,1.2))}C(0,0,9.93,[1,1,1],1.62,9);for(let x=0;x<L(12500);x++)C(o.between(-45,45),o.between(-45,45),o.between(-7,33),o.pick([[1.9,1.52,.85],[2.3,1.97,1.28],[2.2,1.25,1.85]],[.43,.32,.25]).map(b=>b*o.between(.4,1.2)),o.between(.09,.216),4);for(let x=0;x<L(2600);x++)C(o.between(-18,18),o.between(-18,18),o.between(-4,27),o.pick([[2.65,2.2,1.3],[2.95,2.66,1.95],[2.8,1.75,2.4]],[.42,.32,.26]).map(b=>b*o.between(.62,1.28)),o.between(.1125,.275),5,o.between(.45,1.15));for(let x=0;x<L(65);x++)C(o.between(-16,16),o.between(-10,12),o.between(-3,20),o.pick([[.5,.4,.19],[.44,.34,.2],[.47,.23,.37]],[.42,.32,.26]),o.between(.5,1.12),12,o.between(.35,.85));for(let x=0;x<L(11e3);x++){let b=Math.sqrt(p.between(14.44,272.25)),S=p.between(0,ce),O=p.pick([[3.4,2.65,1.45],[3.55,3,1.85],[3.4,1.8,2.7]],[.44,.3,.26]).map(E=>E*p.between(.65,1.1)*(1-ye((b-10.5)/6.5)));b+=.1*Math.pow(Math.max(0,b-10),2),C(b*Math.cos(S),b*Math.sin(S),p.between(.025,.1),O,p.between(.105,.22),13)}for(let x=0;x<L(15e3);x++){let b=Math.sqrt(p.between(10.240000000000002,275.56000000000006)),S=p.between(0,ce),O=p.pick([[1.85,1.46,.78],[2,1.64,1],[1.95,1.08,1.62]],[.44,.3,.26]).map(E=>E*p.between(.2,.58)*(1-ye((b-10.5)/6.5)));b+=.1*Math.pow(Math.max(0,b-10),2),C(b*Math.cos(S),b*Math.sin(S),p.normal(.025,.04),O,p.between(.055,.11),0)}for(let x=0;x<L(5e3);x++)C(p.between(-45,45),p.between(-45,45),p.between(-7,33),p.pick([[2.2,1.8,1.14],[2.6,2.3,1.62],[2.4,1.5,2.1]],[.43,.32,.25]).map(b=>b*p.between(.45,1.2)),p.between(.09,.216),4);for(let x=0;x<L(1040);x++)C(p.between(-18,18),p.between(-18,18),p.between(-4,27),p.pick([[2.8,2.35,1.45],[3.05,2.75,2.05],[2.95,1.9,2.55]],[.42,.32,.26]).map(b=>b*p.between(.62,1.28)),p.between(.1125,.275),5,p.between(.45,1.15));for(let x=0;x<L(5e3);x++){let b=Math.sqrt(p.between(49,484)),S=p.between(0,ce),O=-Math.log(Math.max(1e-7,p.rand()))+.08,E=(1-ye((b-10)/13))*Math.exp(-O*.13),X=p.pick([[2.8,2.2,1.28],[2.85,2.45,1.65],[2.65,1.5,2.2]],[.45,.3,.25]).map(ne=>ne*E*p.between(.3,.72));C(b*Math.cos(S),b*Math.sin(S),O,X,p.between(.085,.205),14,p.between(.2,.65))}return new Float32Array(M)}function Tt(){let l=1e3,o=[],p=[];for(let M=0;M<2;M++){let C=o.length/8;for(let L=0;L<l;L++){let j=L/(l-1),[$,ae,re]=_e(j,.018*M*(1-j)),x=Le(j)*(M===0?1:.65),b=-.9*Fe/(xe-Ce)*Math.pow(Math.max(1-j,1e-4),-.1),S=ht(M===0?[1.05,.55,.79]:[.65,.47,.66],j);for(let O=-1;O<=1;O+=2){let E=$+O*x*b;o.push(E*Math.cos(ae),E*Math.sin(ae),re+O*x,...S,O,j)}}for(let L=0;L<l-1;L++){let j=C+L*2;p.push(j,j+1,j+2,j+2,j+1,j+3)}}return{v:new Float32Array(o),i:new Uint16Array(p)}}function Pt(l,o){let p=r.createShader(l);if(r.shaderSource(p,o.trimStart()),r.compileShader(p),!r.getShaderParameter(p,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(p));return p}function Oe(l,o){let p=r.createProgram(),M=Pt(r.VERTEX_SHADER,l),C=Pt(r.FRAGMENT_SHADER,o);if(r.attachShader(p,M),r.attachShader(p,C),r.linkProgram(p),r.deleteShader(M),r.deleteShader(C),!r.getProgramParameter(p,r.LINK_STATUS))throw new Error(r.getProgramInfoLog(p));return p}function ke(l,o){return r.getUniformLocation(l,o)}function he(l,o,p){r.uniform1f(ke(l,o),p)}function je(l,o,p){r.uniform1i(ke(l,o),p)}function At(l,o,p,M){r.uniform2f(ke(l,o),p,M)}function dt(l,o,p,M,C){let L=r.createVertexArray();r.bindVertexArray(L),r.bindBuffer(r.ARRAY_BUFFER,o);let j=0;for(let[$,ae]of M){let re=r.getAttribLocation(l,$);re!==-1&&(r.enableVertexAttribArray(re),r.vertexAttribPointer(re,ae,r.FLOAT,!1,p*4,j*4)),j+=ae}return C&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,C),r.bindVertexArray(null),L}function Ke(l,o,p){let M=r.createTexture();r.bindTexture(r.TEXTURE_2D,M),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,p?r.RGBA16F:r.RGBA8,l,o,0,r.RGBA,p?r.HALF_FLOAT:r.UNSIGNED_BYTE,null);let C=r.createFramebuffer();if(r.bindFramebuffer(r.FRAMEBUFFER,C),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,M,0),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw r.deleteFramebuffer(C),r.deleteTexture(M),new Error("GPU framebuffer not supported");return{tex:M,fbo:C,w:l,h:o}}function Pe(l){l&&(r.deleteFramebuffer(l.fbo),r.deleteTexture(l.tex))}function Ht(l,o){Pe(B),Pe(c),Pe(h);let p=!!r.getExtension("EXT_color_buffer_float");try{B=Ke(l,o,p)}catch{B=Ke(l,o,!1),p=!1}u=!1,c=h=null;try{c=Ke(Math.max(1,l>>1),Math.max(1,o>>1),p),h=Ke(Math.max(1,l>>1),Math.max(1,o>>1),p),u=!0}catch(M){Pe(c),Pe(h),c=h=null,console.warn("Bloom disabled:",M.message)}}function Ge(l){r.bindFramebuffer(r.FRAMEBUFFER,l?l.fbo:null),r.viewport(0,0,l?l.w:k,l?l.h:T)}function Ue(l,o){r.activeTexture(r.TEXTURE0+o),r.bindTexture(r.TEXTURE_2D,l.tex)}function $e(l){r.useProgram(l),r.bindVertexArray(w),r.drawArrays(r.TRIANGLE_STRIP,0,4)}function jt(l,o){let p=new Float32Array(16);for(let M=0;M<4;M++)for(let C=0;C<4;C++)for(let L=0;L<4;L++)p[M*4+C]+=l[M*4+L]*o[L*4+C];return p}function Rt(l){I=Mt()/(e.sceneZoom/100),D=e.sceneTilt/100;let o=Math.cos(D),p=Math.sin(D),M=Math.cos(P),C=Math.sin(P),L=De()?5.55:4.2,j=[I*o*M,I*o*C,L+I*p],$=[-o*M,-o*C,-p],ae=Math.hypot($[1],$[0]),re=[$[1]/ae,-$[0]/ae,0],x=[re[1]*$[2]-re[2]*$[1],re[2]*$[0]-re[0]*$[2],re[0]*$[1]-re[1]*$[0]],b=(de,ve)=>de[0]*ve[0]+de[1]*ve[1]+de[2]*ve[2],S=[...re,-b(re,j),...x,-b(x,j),...$.map(de=>-de),b($,j),0,0,0,1],O=1/Math.tan(47*Math.PI/360),E=.1,X=180,ne=[O/l,0,0,0,0,O,0,0,0,0,(X+E)/(E-X),2*E*X/(E-X),0,0,-1,0],ee=jt(ne,S),oe=new Float32Array(16);for(let de=0;de<4;de++)for(let ve=0;ve<4;ve++)oe[ve*4+de]=ee[de*4+ve];return oe}function Kt(){if(r=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),!r)throw new Error("\u6B64\u6D4F\u89C8\u5668\u6216\u8BBE\u5907\u4E0D\u652F\u6301 WebGL 2\u3002\u8BF7\u5C1D\u8BD5\u66F4\u65B0\u6D4F\u89C8\u5668\u6216\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002");q=Oe(N("PARTICLE_VS").textContent,N("PARTICLE_FS").textContent),Q=Oe(N("RIBBON_VS").textContent,N("RIBBON_FS").textContent),J=Oe(N("QUAD_VS").textContent,N("EXTRACT_FS").textContent),s=Oe(N("QUAD_VS").textContent,N("BLUR_FS").textContent),d=Oe(N("QUAD_VS").textContent,N("COMPOSITE_FS").textContent),F=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,F),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),w=dt(d,F,2,[["in_position",2]]);for(let o of[J,s,d])if(r.getAttribLocation(o,"in_position")!==r.getAttribLocation(d,"in_position"))throw new Error("Fullscreen shader attribute layout mismatch");A=r.createBuffer(),U=r.createBuffer(),g=r.createBuffer();let l=Tt();r.bindBuffer(r.ARRAY_BUFFER,U),r.bufferData(r.ARRAY_BUFFER,l.v,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,g),r.bufferData(r.ELEMENT_ARRAY_BUFFER,l.i,r.STATIC_DRAW),V=l.i.length,_=dt(Q,U,8,[["in_pos",3],["in_color",3],["in_edge",1],["in_progress",1]],g),y=dt(q,A,10,[["in_pos",3],["in_color",3],["in_size",1],["in_phase",1],["in_kind",1],["in_speed",1]]),r.disable(r.DEPTH_TEST),r.useProgram(J),je(J,"u_scene",0),he(J,"u_threshold",.57),r.useProgram(s),je(s,"u_tex",0),r.useProgram(d),je(d,"u_scene",0),je(d,"u_bloom",1),$t(),pt()}function $t(){let o=1*(R==="low"?Be?.34:.47:R==="high"?Be?.8:1.3:Be?.57:.9);a=o;let p=performance.now();te.textContent="\u751F\u6210\u7C92\u5B50\u4E2D\u2026",i=St(o);let M=zt(i);W=M.length/10,r.bindBuffer(r.ARRAY_BUFFER,A),r.bufferData(r.ARRAY_BUFFER,i.byteLength,r.DYNAMIC_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,M),r.useProgram(q),he(q,"u_density_normalizer",1/o),te.textContent=`${W.toLocaleString()} \u7C92\u5B50 \xB7 ${Math.round(performance.now()-p)} ms`}function Ct(l,o){l=Math.max(1,Math.round(l)),o=Math.max(1,Math.round(o)),!(l===k&&o===T)&&(n.width=l,n.height=o,k=l,T=o,Ht(l,o))}function pt(){let l=n.getBoundingClientRect(),o=Math.min(Math.max(devicePixelRatio||1,2),2.5),p=3840,M=Math.min(1,p/Math.max(l.width*o,l.height*o));Ct(l.width*o*M,l.height*o*M)}let Qe=0,qe,Et="",Ze=0,Je=0,ft=0,et=[];function ut(l){return[1,3,5].map(o=>parseInt(l.slice(o,o+2),16)/255)}function Ae(l,o){let p=L=>[1,3,5].map(j=>parseInt(L.slice(j,j+2),16)),M=p(l),C=p(o);return M.map((L,j)=>Math.pow(L/Math.max(1,C[j]),1.7))}function Qt(){return Ae(e.topperColor,"#ffe7a5")}function zt(l){let o=new Float32Array(l.length+(qe?.length||0)),p=Ae(e.bodyColor,"#f5e8f3"),M=Ae(e.light,"#e8b6d3"),C=Ae(e.ribbonColor,"#eeb9d5"),L=ut(e.galaxyColor),j=ut(e.particleColor);Qe=0,Je=0,ft=0,et=[];let $=0;for(let ae=0;ae<l.length;ae+=10){let re=Math.round(l[ae+8]),x=[4,5,12,14].includes(re),b=[0,6,7,13].includes(re)||re===10&&l[ae+2]<.5,S=Math.sin(l[ae+7]*172.31)*.5+.5;if([1,2,3,8,10,11].includes(re)&&l[ae+2]>.5||re===9&&(e.treeModel==="ribbon"||e.topper!=="heart")||x&&S>e.snow/100||b&&(!e.galaxyVisible||S>e.galaxyDensity/100))continue;let E=$;o.set(l.subarray(ae,ae+10),E),$+=10;let X=re;if([1,2,3,8,10,11].includes(X)&&o[E+2]>.5){Qe++;let ee=X===2?C:X===10||X===11?M:p;for(let oe=0;oe<3;oe++)o[E+3+oe]*=ee[oe]*e.brightness/100;o[E+6]*=e.pointSize/72}if(X===2)for(let ee=0;ee<3;ee++)o[E+3+ee]*=e.ribbon?e.ribbonGlow/75:0;if(X===9&&(o[E+6]*=e.topperSize/95),b){if(e.groundMode==="motes"){let ee=Ae(e.galaxyColor,"#dce8ef");for(let oe=0;oe<3;oe++)o[E+3+oe]*=ee[oe]}else{o[E+8]=18;let ee=.48+S*.72;for(let oe=0;oe<3;oe++)o[E+3+oe]=L[oe]*ee}ft++}if(x&&e.particleMode==="motes"){o[E+6]*=e.particleSize/100;let ee=Ae(e.particleColor,"#eef4f8");for(let oe=0;oe<3;oe++)o[E+3+oe]*=ee[oe]*e.particleOpacity/85;Je++}if(x&&e.particleMode!=="motes"){let ee=X===5?16:X===12?17:15,oe=(ee===15?.55+S*.5:ee===16?1.15+S*.85:.7+S*.45)*e.particleOpacity/100;o[E+8]=ee,o[E+6]*=e.particleSize/100,o[E+9]=ee===15?.45+S*.55:ee===16?1+o[E+9]*.8:1.6+o[E+9]*.7;for(let de=0;de<3;de++)o[E+3+de]=j[de]*oe;Je++,et.length<8&&et.push({x:o[E],y:o[E+1],z:o[E+2],phase:o[E+7],speed:o[E+9],size:o[E+6],kind:ee})}}if(e.treeModel==="ribbon"&&qe)for(let ae=0;ae<qe.length;ae+=10){let re=$;o.set(qe.subarray(ae,ae+10),re),$+=10;let x=Math.round(o[re+8]);if(x===9){o[re+6]*=e.topperSize/95;continue}Qe++;let b=x===2?C:x===10||x===11?M:p;for(let S=0;S<3;S++)o[re+3+S]*=b[S]*e.brightness/100;if(o[re+6]*=e.pointSize/72,x===2)for(let S=0;S<3;S++)o[re+3+S]*=e.ribbon?e.ribbonGlow/75:0}return o.subarray(0,$)}let Zt=Le;Le=l=>Zt(l)*e.ribbonWidth/70*(e.shape==="spiral"?.68:1);let Jt=_e;_e=(l,o=0)=>{let p=Jt(l,o);return e.shape==="fir"&&(p[0]*=.91+.09*Math.cos(l*ce*Xe)**2),p};function Lt(l){e={...l},f?.update(e);let o=JSON.stringify([e.shape,e.ornaments,e.ribbonLoops,e.ribbonWidth]);if(e.treeModel==="ribbon"&&o!==Et){Et=o,Xe=e.ribbonLoops,ct();let p=St(a*(.45+e.ornaments/80)),M=[];for(let L=0;L<p.length;L+=10){let j=Math.round(p[L+8]);if(j===9||[1,2,3,8,10,11].includes(j)&&p[L+2]>.5)for(let $=0;$<10;$++)M.push(p[L+$])}qe=new Float32Array(M);let C=Tt();r.bindBuffer(r.ARRAY_BUFFER,U),r.bufferData(r.ARRAY_BUFFER,C.v,r.STATIC_DRAW)}if(i){let p=zt(i);W=p.length/10,r.bindBuffer(r.ARRAY_BUFFER,A),p.byteLength>Ze&&(Ze=Math.max(i.byteLength,p.byteLength),r.bufferData(r.ARRAY_BUFFER,Ze,r.DYNAMIC_DRAW)),r.bufferSubData(r.ARRAY_BUFFER,0,p)}}function eo(){return et.map(l=>{let o=((l.z-z*l.speed+47)%40+40)%40-7,p=((l.x+Math.sin(z*.39+l.phase)*.4+H*(.65+l.phase%1*.55)+45)%90+90)%90-45,M=5+(l.y-5)*e.particleDepth/100,C=P+Math.PI/2,L=tt(p*Math.cos(C)-M*Math.sin(C),p*Math.sin(C)+M*Math.cos(C),o);return{...l,worldZ:o,screenX:L.x,screenY:L.y,screenScale:L.scale}})}function tt(l,o,p){let M=m||Rt(k/T),C=M[3]*l+M[7]*o+M[11]*p+M[15];return{x:(1+(M[0]*l+M[4]*o+M[8]*p+M[12])/C)*k/2,y:(1-(M[1]*l+M[5]*o+M[9]*p+M[13])/C)*T/2,scale:T*.5/Math.tan(47*Math.PI/360)/C}}function to(){f?.dispose(),Pe(B),Pe(c),Pe(h);for(let l of[A,U,g,F])r.deleteBuffer(l);for(let l of[q,Q,J,s,d])r.deleteProgram(l);for(let l of[y,_,w])r.deleteVertexArray(l)}function oo(l,o={}){Y=l,z=o.particleTime??l,G=o.galaxyTime??l,H=o.windOffset??0,v=o.stage??12,P=-Math.PI/2+(o.angle||0)+(e.rotate?l*.065:0),o.width?Ct(o.width,o.height):pt();let p=T/Math.max(1,n.clientHeight||T);Me=.44*e.glow/65,we=.9;let M=Rt(k/T);for(let L=0;L<16;L+=4)M[L]+=.03*M[L+3];m=M;let C=T*.5/Math.tan(47*Math.PI/360);r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),Ge(B),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),r.useProgram(q),r.uniformMatrix4fv(ke(q,"u_mvp"),!1,M),he(q,"u_time",Y),he(q,"u_pixel_scale",C),he(q,"u_particle_time",z),he(q,"u_galaxy_time",G),he(q,"u_wind_offset",H),he(q,"u_snow_view_angle",P+Math.PI/2),he(q,"u_particle_depth",e.particleDepth/100),he(q,"u_stage",v),he(q,"u_tree_scale",e.treeScale/100),he(q,"u_sample_scale",p),he(q,"u_topper",e.topper==="none"?0:e.topper==="heart"?2:1),he(q,"u_topglow",e.topperGlow/65),r.uniform3fv(ke(q,"u_top_tint"),Qt()),r.bindVertexArray(y),r.drawArrays(r.POINTS,0,W),e.treeModel==="ribbon"?(r.useProgram(Q),r.uniformMatrix4fv(ke(Q,"u_mvp"),!1,M),he(Q,"u_time",Y),he(Q,"u_stage",v),he(Q,"u_tree_scale",e.treeScale/100),he(Q,"u_ribbon_gain",e.ribbon?e.ribbonGlow/75:0),r.uniform3fv(ke(Q,"u_ribbon_tint"),Ae(e.ribbonColor,"#eeb9d5")),r.bindVertexArray(_),r.drawElements(r.TRIANGLES,V,r.UNSIGNED_SHORT,0)):f.draw({mvp:M,pixelScale:C,pixelDensity:p,time:Y,stage:v,style:e,yaw:P}),r.disable(r.BLEND),u&&(Ge(c),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),Ue(B,0),$e(J),Ge(h),Ue(c,0),r.useProgram(s),At(s,"u_step",2*p/c.w,0),$e(s),Ge(c),Ue(h,0),r.useProgram(s),At(s,"u_step",0,2*p/c.h),$e(s)),Ge(null),r.clearColor(0,0,0,1),r.clear(r.COLOR_BUFFER_BIT),Ue(B,0),Ue(u?c:B,1),r.useProgram(d),he(d,"u_bloom_strength",u?Me:0),he(d,"u_exposure",we),he(d,"u_aspect",k/T),r.uniform3fv(ke(d,"u_background"),ut(e.sceneBackground)),r.uniform3fv(ke(d,"u_haze_tint"),Ae(e.sceneHazeColor,"#6c3a21")),he(d,"u_haze_strength",e.sceneHaze/100),$e(d)}return Xe=4.85,ct(),Kt(),Ze=i.byteLength,f=Gt(r),Lt(e),{render:oo,resize:pt,update:Lt,project:tt,dimensions:()=>({width:k,height:T}),view:()=>({yaw:P,pitch:D,distance:I,targetZ:De()?5.55:4.2,mvp:m?Array.from(m):null}),stats:()=>({renderer:"WebGL2",implementation:"Pink-Gold-Christmas-Tree",treeSource:e.treeModel==="spruce"?"\u5723\u8BDE\u6811\u4EE3\u7801.html":"Pink-Gold-Christmas-Tree",treeModel:e.treeModel,treeScale:e.treeScale,bodyPalette:f.stats().bodyPalette,treeBounds:[tt(0,0,.88),tt(0,0,.88+8.62*e.treeScale/100)],pointCount:W+(e.treeModel==="spruce"?f.stats().bodyPoints:0),bodyPoints:e.treeModel==="spruce"?f.stats().bodyPoints:Qe,snowCount:Je,groundSnowCount:ft,snowSamples:eo(),particleTime:z,galaxyTime:G,windOffset:H,quality:R,clock:Y,hdr:B&&u,bloom:u,renderSize:{width:k,height:T},bloomSize:c?{width:c.w,height:c.h}:null,distance:I,pitch:D,camera:{yaw:P,pitch:D,distance:I,targetZ:De()?5.55:4.2,mvp:m?Array.from(m):null}}),dispose:to}}var pe=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),qt=n=>1-Math.pow(1-pe(n),3),yt=n=>(n=pe(n),n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2),xo=n=>{n=pe(n);let t=1.85;return 1+(t+1)*Math.pow(n-1,3)+t*Math.pow(n-1,2)},yo=n=>{n=pe(n);let t=7.5625,e=2.75;return n<1/e?t*n*n:n<2/e?t*(n-=1.5/e)*n+.75:n<2.5/e?t*(n-=2.25/e)*n+.9375:t*(n-=2.625/e)*n+.984375};function wo(n){let t=n|0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Wt(n){return n<=2.8?0:n<=6?4+(n-2.8)/3.2*3.15:n<=7?7.15+(n-6)*1.35:n<=8.2?8.5+(n-7)/1.2*3.5:12}var ot=class{constructor(t,e,i,a){Object.assign(this,{canvas:t,readState:e,onProgress:i,onPhoto:a,elapsed:0,clock:0,particleClock:0,galaxyClock:0,windOffset:0,pointerWind:0,angle:0,started:!1,active:!0,dirty:!0,last:0,frames:0,images:[],hits:[],mouseX:.5,mouseY:.5,mouseVX:0,mouseVY:0,mouseActive:!1,firedStar:!1,firedOrns:new Set,bursts:[],embers:[],shockwaves:[]}),this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.engine=xt(t,e()),this.overlay=document.createElement("canvas"),this.overlay.setAttribute("aria-hidden","true"),Object.assign(this.overlay.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"}),t.parentElement.append(this.overlay),this.ctx=this.overlay.getContext("2d"),this.treeDecor=Ut((f,v,z)=>this.engine.project(f,v,z),()=>this.engine.dimensions(),()=>this.engine.view(),e),this._initStageData(),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(t.parentElement);let m=(f,v)=>{let z=t.getBoundingClientRect();if(!z.width||!z.height)return;let G=pe((f.clientX-z.left)/z.width,0,1),H=pe((f.clientY-z.top)/z.height,0,1),te=(G-this.mouseX)/Math.max(.016,v),Z=(H-this.mouseY)/Math.max(.016,v);this.mouseVX=pe(this.mouseVX*.45+te*.55,-6,6),this.mouseVY=pe(this.mouseVY*.45+Z*.55,-6,6),this.mouseX=G,this.mouseY=H,this.mouseActive=!0};t.addEventListener("pointerdown",f=>{this.started&&(this.drag={x:f.clientX,y:f.clientY,angle:this.angle,moved:!1},m(f,.03),t.setPointerCapture(f.pointerId))}),t.addEventListener("pointermove",f=>{let v=performance.now(),z=this.pointer?(v-this.pointer.t)/1e3:.03;if(m(f,z),!this.drag&&this.pointer){let te=(f.clientX-this.pointer.x)/Math.max(.016,z);this.pointerWind=WinterCore.clamp(this.pointerWind+te*.0022,-4.5,4.5,0)}if(this.pointer={x:f.clientX,t:v},!this.drag)return;let G=f.clientX-this.drag.x,H=f.clientY-this.drag.y;Math.hypot(G,H)>5&&(this.drag.moved=!0),this.angle=this.drag.angle-G*.006,this.dirty=!0}),t.addEventListener("pointerleave",()=>{this.pointer=null,this.mouseActive=!1}),t.addEventListener("pointerup",f=>{let v=this.drag;if(this.drag=null,!v||v.moved)return;let z=t.getBoundingClientRect(),G=this.overlay.width/z.width,H=this.overlay.height/z.height,te=(f.clientX-z.left)*G,Z=(f.clientY-z.top)*H,N=this.hits.find(r=>Math.abs(r.x-te)<r.w*.6&&Math.abs(r.y-Z)<r.h*.6);N&&this.onPhoto(N.index)}),t.addEventListener("pointercancel",()=>{this.drag=null,this.mouseActive=!1}),t.addEventListener("keydown",f=>{["ArrowLeft","ArrowRight"].includes(f.key)&&(f.preventDefault(),this.angle+=f.key==="ArrowLeft"?-.15:.15,this.dirty=!0),f.key==="Enter"&&this.images.length&&this.onPhoto(0)}),t.addEventListener("webglcontextlost",f=>{f.preventDefault(),this.contextLost=!0}),t.addEventListener("webglcontextrestored",()=>{this.engine=xt(t,this.readState()),this.contextLost=!1,this.dirty=!0}),this.update(),this.resize(),requestAnimationFrame(f=>this.frame(f))}_initStageData(){let t=wo(20261208);this.buildParticles=[];for(let a=0;a<1900;a++){let m=Math.pow(t(),.8),v=3.68*Math.pow(1-m*.96,.88)*(.76+.24*Math.abs(Math.sin(m*Math.PI*8.5)))*(.32+.68*Math.sqrt(t())),z=t()*Math.PI*2,G=z+(2.2+t()*3)*(t()>.2?1:-1),H=6.2+t()*8.4,te=2.9+m*1.75+t()*.48;this.buildParticles.push({tx:Math.cos(z)*v,ty:Math.sin(z)*v,tz:.88+8.62*m,sx:Math.cos(G)*H,sy:Math.sin(G)*H,sz:.5+m*7.2+(t()-.35)*4.2,startT:te,dur:.8+t()*.42,size:1+t()*2.1,phase:t()*Math.PI*2,bright:t()>.82})}this.stageOrns=[];let e=["bauble","star","bauble","bell","bauble","diamond"],i=["#ffd97d","#ff7b89","#a8dcff","#f6b8de","#ffe8a8"];for(let a=0;a<14;a++){let m=.11+a/13*.74,f=3.55*Math.pow(1-m*.94,.89),v=a*2.39996+.4;this.stageOrns.push({idx:a,u:m,rad:f,a:v,popT:5.05+a*.135,kind:e[a%e.length],color:i[a%i.length],sway:t()*Math.PI*2})}this.interactiveSnow=Array.from({length:105},()=>({x:t(),y:t(),r:1.1+t()*2.9,vy:.024+t()*.048,vx:(t()-.5)*.012,phase:t()*Math.PI*2,alpha:.28+t()*.56,depth:.45+t()*.85}))}_spawnBurst(t,e,i,a){for(let m=0;m<i;m++){let f=Math.random()*Math.PI*2,v=70+Math.random()*240;this.bursts.push({x:t,y:e,vx:Math.cos(f)*v,vy:Math.sin(f)*v-70,life:.55+Math.random()*.55,maxLife:1.1,size:2+Math.random()*3.6,color:a[m%a.length]})}}ease(t){return t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)}update(){let t=this.readState(),e=JSON.stringify(WinterCore.treeStyle(t));e!==this.styleKey&&(this.styleKey=e,this.engine.update(t)),this.points={length:this.engine.stats().bodyPoints},this.dirty=!0}resize(){!this.canvas.clientWidth||!this.canvas.clientHeight||(this.engine.resize(),this.resizeOverlay(),this.dirty=!0)}resizeOverlay(){let{width:t,height:e}=this.engine.dimensions();(this.overlay.width!==t||this.overlay.height!==e)&&(this.overlay.width=t,this.overlay.height=e)}setImages(t){this.images=t,this.dirty=!0}start(t=!1){this.started=!0,this.elapsed=t?12:0,this.clock=this.particleClock=this.galaxyClock=this.windOffset=this.pointerWind=0,this.angle=0,this.firedStar=t,this.firedOrns=new Set(t?this.stageOrns.map(e=>e.idx):[]),this.bursts=[],this.embers=[],this.shockwaves=[],this.dirty=!0,this.onProgress(this.elapsed)}prepareIntro(){this.start(!1),this.started=!1,this.active=!0,this.resize(),this.render()}introPoint(t){let e=this.readState().treeScale/100,i=3.72*(1-t)**.9,a=t*Math.PI*2*2.9+.35;return this.engine.project(Math.cos(a)*i*e,Math.sin(a)*i*e,.88+8.62*t*e)}getIntroGuide(t=0){let e=this.introPoint(t),i=this.introPoint(Math.min(1,t+1e-4)),a=this.canvas.getBoundingClientRect(),m=this.engine.dimensions(),f=a.width/m.width,v=a.height/m.height,z=(i.x-e.x)*f,G=(i.y-e.y)*v,H=Math.hypot(z,G)||1;return{point:{x:a.left+e.x*f,y:a.top+e.y*v},tangent:{x:z/H,y:G/H}}}getIntroTip(){return this.getIntroGuide(this.ease((this.elapsed-1.1)/2.3)).point}seek(t,e){if(this.started=!0,this.elapsed=Math.max(0,Math.min(12,t)),this.elapsed>=7.1&&(this.firedStar=!0),Number.isFinite(e)){let i=this.readState();this.clock=e,this.particleClock=e*i.particleSpeed/100,this.galaxyClock=e*i.galaxySpeed/100,this.windOffset=e*i.particleWind/100,this.pointerWind=0}this.dirty=!0,this.onProgress(this.elapsed)}_drawStarShape(t,e,i,a,m){t.beginPath();for(let f=0;f<10;f++){let v=f*Math.PI/5-Math.PI/2,z=f%2?m:a;f?t.lineTo(e+Math.cos(v)*z,i+Math.sin(v)*z):t.moveTo(e+Math.cos(v)*z,i+Math.sin(v)*z)}t.closePath()}_drawGiftBox(t,e,i,a,m,f,v){if(v<=0)return;let z=yo(v),G=(1-z)*(-a*3.2),H=Math.min(1,v*2.4);t.save(),t.translate(e,i+G),t.scale(H,H),t.fillStyle=m,t.strokeStyle="rgba(20,14,26,.45)",t.lineWidth=Math.max(1,a*.045),t.beginPath(),t.roundRect(-a*.5,-a*.44,a,a*.88,Math.max(2,a*.11)),t.fill(),t.stroke(),t.fillStyle=f,t.fillRect(-a*.11,-a*.44,a*.22,a*.88),t.fillRect(-a*.5,-a*.1,a,a*.2),t.strokeStyle=f,t.lineWidth=Math.max(1.5,a*.085),t.beginPath(),t.ellipse(-a*.16,-a*.53,a*.16,a*.09,.38,0,Math.PI*2),t.ellipse(a*.16,-a*.53,a*.16,a*.09,-.38,0,Math.PI*2),t.stroke(),t.restore()}drawOverlay(t=0){this.resizeOverlay();let e=this.ctx,i=this.overlay.width,a=this.overlay.height,m=this.readState(),f=this.started?this.elapsed:0,v=m.treeScale/100,z=this.clock*.065,G=Math.cos(z),H=Math.sin(z),te=(s,d,y)=>this.engine.project((s*G-d*H)*v,(s*H+d*G)*v,.88+(y-.88)*v),Z=this.engine.project(0,0,.35),N=this.engine.project(0,0,.88+8.98*v),r=Math.max(1,a/900);if(e.clearRect(0,0,i,a),this.hits=[],this.started&&f<1.05){let d=-24+yt(f/.92)*(Z.y+24),y=e.createRadialGradient(Z.x,d,1,Z.x,d,24*r);y.addColorStop(0,"#ffffff"),y.addColorStop(.42,"#ffe480"),y.addColorStop(1,"rgba(255,215,90,0)"),e.fillStyle=y,e.beginPath(),e.arc(Z.x,d,24*r,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,235,160,.72)",e.lineWidth=2.6*r,e.beginPath(),e.moveTo(Z.x,d),e.lineTo(Z.x,d-54*r),e.stroke()}if(this.started&&f>=.72&&f<2.85)for(let s=0;s<2;s++){let d=pe((f-(.74+s*.26))/1.25);if(d>0&&d<1){let y=42+d*Math.min(i,a)*.28,_=y*.2;e.save(),e.strokeStyle=s?"#fff4cc":m.light||"#ffe28a",e.shadowColor=m.light||"#ffd966",e.shadowBlur=12*r,e.globalAlpha=(1-d)*(s?.58:.82),e.lineWidth=(3-d*2)*r,e.beginPath(),e.ellipse(Z.x,Z.y,y,_,0,0,Math.PI*2),e.stroke(),e.restore()}}if(this.started&&f>=1.1&&f<4.15){let s=yt((f-1.1)/2.3),d=1-pe((f-3.35)/.8);if(s>0&&d>0){e.save(),e.strokeStyle="#ffe79e",e.shadowColor=m.ribbonColor||"#ffd86b",e.shadowBlur=14*r,e.lineWidth=Math.max(1.8,2.6*r),e.globalAlpha=d*.92,e.beginPath();let y=Math.floor(s*260);for(let w=0;w<=y;w++){let A=this.introPoint(w/260);w?e.lineTo(A.x,A.y):e.moveTo(A.x,A.y)}let _=this.introPoint(s);if(e.lineTo(_.x,_.y),e.stroke(),f<3.45){let w=e.createRadialGradient(_.x,_.y,1,_.x,_.y,20*r);w.addColorStop(0,"#ffffff"),w.addColorStop(.45,"#ffe68a"),w.addColorStop(1,"rgba(255,215,90,0)"),e.fillStyle=w,e.beginPath(),e.arc(_.x,_.y,20*r,0,Math.PI*2),e.fill(),t>0&&Math.random()<.85&&this.embers.push({x:_.x,y:_.y,vx:(Math.random()-.5)*60*r,vy:(16+Math.random()*38)*r,life:.48+Math.random()*.4,size:(1.5+Math.random()*2.3)*r})}e.restore()}}if(this.started&&f>=2.35&&f<6.75){let s=f>5.85?1-pe((f-5.85)/.9):1;if(s>0){let d=m.bodyColor||"#e8f2ff",y=m.light||"#ffe48a",_=m.ribbonColor||"#d4ebff";e.save();for(let w=0;w<this.buildParticles.length;w++){let A=this.buildParticles[w],U=pe((f-(A.startT-.45))/.45);if(U<=0)continue;let g=qt((f-A.startT)/A.dur),F=te(A.sx+(A.tx-A.sx)*g,A.sy+(A.ty-A.sy)*g,A.sz+(A.tz-A.sz)*g),V=.62+.38*Math.sin(this.clock*3.2+A.phase),W=A.size*r*(g<1?1.35-.35*g:.85);e.fillStyle=A.bright?y:w%3===0?_:d,e.globalAlpha=U*s*V*(g<1?.88:.42),A.bright?(e.beginPath(),e.arc(F.x,F.y,W*.72,0,Math.PI*2),e.fill()):e.fillRect(F.x-W*.5,F.y-W*.5,W,W)}e.restore()}}if(this.treeDecor(e,this.clock,Wt(f)),this.started&&f>=5&&f<7.05){let s=yt((f-5)/2),d=this.introPoint(s),y=e.createRadialGradient(d.x,d.y,1,d.x,d.y,16*r);y.addColorStop(0,"#ffffff"),y.addColorStop(.5,m.ribbonColor||"#ffe49a"),y.addColorStop(1,"rgba(255,220,120,0)"),e.fillStyle=y,e.beginPath(),e.arc(d.x,d.y,16*r,0,Math.PI*2),e.fill()}if(this.started&&f>=5)for(let s of this.stageOrns){let d=pe((f-s.popT)/.38);if(d<=0)continue;let y=te(Math.cos(s.a)*s.rad,Math.sin(s.a)*s.rad,.88+8.62*s.u);this.firedOrns.has(s.idx)||(this.firedOrns.add(s.idx),this._spawnBurst(y.x,y.y,8,["#fff6cc","#ffe07a",s.color]));let _=Math.max(0,xo(d)),w=Math.max(3.2,y.scale*.115*v)*_;e.save(),e.translate(y.x,y.y),e.rotate(Math.sin(this.clock*2.2+s.sway)*.12),e.globalAlpha=Math.min(.92,d*1.8),e.shadowColor=s.color,e.shadowBlur=8*r,e.fillStyle=s.color,s.kind==="star"?(this._drawStarShape(e,0,0,w*1.35,w*.58),e.fill()):s.kind==="bell"?(e.beginPath(),e.moveTo(-w*.75,w*.65),e.quadraticCurveTo(-w*.65,-w*.75,0,-w*.9),e.quadraticCurveTo(w*.65,-w*.75,w*.75,w*.65),e.closePath(),e.fill(),e.fillStyle="#fff6d6",e.beginPath(),e.arc(0,w*.75,w*.28,0,Math.PI*2),e.fill()):s.kind==="diamond"?(e.beginPath(),e.moveTo(0,-w*1.3),e.lineTo(w*.85,0),e.lineTo(0,w*1.3),e.lineTo(-w*.85,0),e.closePath(),e.fill()):(e.beginPath(),e.arc(0,0,w,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,.72)",e.beginPath(),e.arc(-w*.3,-w*.3,w*.28,0,Math.PI*2),e.fill()),e.restore()}if(this.started&&f>=7){this.firedStar||(this.firedStar=!0,this._spawnBurst(N.x,N.y,46,["#ffffff","#fff7c2","#ffe066",m.topperColor||"#ffd466"]),this.shockwaves.push({x:N.x,y:N.y,maxR:Math.min(i,a)*.24,life:.92,maxLife:.92,color:m.topperColor||"#ffe680"}));let s=pe((f-7)/.65);if(s<1){let A=(1-s)*1.1,U=e.createRadialGradient(N.x,N.y,2,N.x,N.y,56*r*(.6+s*.8));U.addColorStop(0,`rgba(255,252,220,${A*.9})`),U.addColorStop(.45,`rgba(255,222,110,${A*.4})`),U.addColorStop(1,"rgba(255,222,110,0)"),e.fillStyle=U,e.beginPath(),e.arc(N.x,N.y,56*r*(.6+s*.8),0,Math.PI*2),e.fill()}let d=Math.max(16,Math.min(38,Math.min(i,a)*.042))*v,y=this.engine.project(-1.55*v,.4*v,.52),_=this.engine.project(-.75*v,1.15*v,.44),w=this.engine.project(1.38*v,.65*v,.48);this._drawGiftBox(e,y.x,y.y,d*1.08,"#d64545","#ffe48f",pe((f-7.08)/.85)),this._drawGiftBox(e,_.x,_.y,d*.82,"#508fd4","#fff6e0",pe((f-7.24)/.85)),this._drawGiftBox(e,w.x,w.y,d*.92,"#c9a050","#fff2cc",pe((f-7.38)/.85))}let q=this.started?pe((f-2.4)/1.6):.25;if(q>0&&m.snow!==0){e.save(),e.fillStyle="#ffffff";let s=this.mouseX*i,d=this.mouseY*a,y=Math.min(i,a)*.19;for(let _ of this.interactiveSnow){if(t>0&&!this.paused){let w=(m.particleWind||0)*45e-5;if(_.y+=_.vy*t*_.depth*(m.particleSpeed?m.particleSpeed/100:1),_.x+=(_.vx+w+this.mouseVX*.026*_.depth+Math.sin(this.clock*.85+_.phase)*.008)*t,this.mouseActive){let A=_.x*i,U=_.y*a,g=A-s,F=U-d,V=Math.hypot(g,F);if(V>1&&V<y){let W=(1-V/y)*t*.22*_.depth;_.x+=g/V*W+this.mouseVX*.018*t,_.y+=F/V*W+this.mouseVY*.014*t}}_.y>1.03&&(_.y=-.03,_.x=Math.random()),_.y<-.04&&(_.y=1.02),_.x>1.03&&(_.x=-.03),_.x<-.03&&(_.x=1.03)}e.globalAlpha=_.alpha*q,e.beginPath(),e.arc(_.x*i,_.y*a,_.r*r*.75,0,Math.PI*2),e.fill()}e.restore()}for(let s=this.shockwaves.length-1;s>=0;s--){let d=this.shockwaves[s];if(t>0&&(d.life-=t),d.life<=0){this.shockwaves.splice(s,1);continue}let y=1-d.life/d.maxLife;e.save(),e.strokeStyle=d.color,e.globalAlpha=(1-y)*.78,e.lineWidth=(3.2*(1-y)+.6)*r,e.beginPath(),e.arc(d.x,d.y,d.maxR*qt(y),0,Math.PI*2),e.stroke(),e.restore()}for(let s=this.embers.length-1;s>=0;s--){let d=this.embers[s];if(t>0&&(d.life-=t,d.x+=d.vx*t,d.y+=d.vy*t),d.life<=0){this.embers.splice(s,1);continue}e.globalAlpha=pe(d.life*1.8),e.fillStyle="#ffeaa0",e.beginPath(),e.arc(d.x,d.y,d.size,0,Math.PI*2),e.fill()}for(let s=this.bursts.length-1;s>=0;s--){let d=this.bursts[s];if(t>0&&(d.life-=t,d.x+=d.vx*t,d.y+=d.vy*t,d.vy+=260*t*r),d.life<=0){this.bursts.splice(s,1);continue}e.globalAlpha=pe(d.life/.42),e.fillStyle=d.color,e.beginPath(),e.arc(d.x,d.y,d.size*(d.life/d.maxLife+.32),0,Math.PI*2),e.fill()}if(e.globalAlpha=1,f<7.4)return;let Q=this.ease((f-7.4)/.95),J=WinterCore.photoPositions(this.images.length);this.images.forEach((s,d)=>{if(!s)return;let y=J[d],_=y.x*2.7*v,w=y.z*2.7*v,A=.88+(y.y*2.4-.88)*v,U=this.engine.project(_*G+w*H,-_*H+w*G,A),g=U.scale*.85*v,F=g*1.2;e.save(),e.globalAlpha=Q,e.translate(U.x,U.y),e.rotate(Math.sin(d+1)*.07),e.fillStyle="#eeebe5",e.fillRect(-g/2,-F/2,g,F);let V=Math.min(s.naturalWidth,s.naturalHeight);e.drawImage(s,(s.naturalWidth-V)/2,(s.naturalHeight-V)/2,V,V,-g*.44,-F*.44,g*.88,g*.88),e.restore(),this.hits.push({x:U.x,y:U.y,w:g,h:F,index:d})})}render(t={},e=0){let i=this.started?this.elapsed:0;this.engine.render(this.clock,{stage:Wt(i),angle:this.angle,particleTime:this.particleClock,galaxyTime:this.galaxyClock,windOffset:this.windOffset,...t}),this.drawOverlay(e),this.frames++}draw(t,e,i,{elapsed:a=this.elapsed,clock:m=this.clock}={}){let f={elapsed:this.elapsed,clock:this.clock};try{this.elapsed=a,this.clock=m,this.render({width:e,height:i},0),t.drawImage(this.canvas,0,0,e,i),t.drawImage(this.overlay,0,0,e,i)}finally{Object.assign(this,f),this.resize(),this.render({},0)}}getStats(){return{...this.engine.stats(),frames:this.frames,contextLost:!!this.contextLost}}frame(t){let e=Math.min((t-(this.last||t))/1e3,.06);if(this.last=t,!document.hidden&&this.active&&!this.contextLost){if(this.mouseVX*=Math.exp(-e*4.5),this.mouseVY*=Math.exp(-e*4.5),this.started&&!this.paused){let i=this.readState();this.clock+=e,this.particleClock+=e*i.particleSpeed/100,this.galaxyClock+=e*i.galaxySpeed/100,this.windOffset+=e*(i.particleWind/100+this.pointerWind*.75),this.pointerWind*=Math.exp(-e*2.4),this.elapsed<12&&(this.elapsed=Math.min(12,this.elapsed+e*i.speed/100),this.onProgress(this.elapsed)),this.dirty=!0}this.dirty&&(!this.drawTime||t-this.drawTime>15)&&(this.render({},e),this.drawTime=t,this.dirty=!1)}requestAnimationFrame(i=>this.frame(i))}};var rt=class{constructor(t){this.beforeEnter=t,this.active=!1,this.pending=!1,this.sequence=0,this.button=document.getElementById("clear-screen-btn"),this.button.addEventListener("click",()=>this.enter()),addEventListener("popstate",()=>{this.pending=!1,this.active&&this.restore(!1)}),addEventListener("keydown",i=>{i.key!=="Escape"||!this.active||(i.preventDefault(),i.stopImmediatePropagation(),this.exit())},{capture:!0});let e=()=>matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:767px)").matches;document.addEventListener("pointerdown",i=>{this.ignoreClick=!1,this.tap=this.active&&e()?{id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}:null},{capture:!0}),document.addEventListener("pointermove",i=>{this.tap?.id===i.pointerId&&Math.hypot(i.clientX-this.tap.x,i.clientY-this.tap.y)>10&&(this.tap.moved=!0)},{capture:!0}),document.addEventListener("pointercancel",()=>{this.tap=null},{capture:!0}),document.addEventListener("pointerup",i=>{let a=this.tap;this.tap=null,!(!this.active||!a||a.id!==i.pointerId)&&(this.ignoreClick=!0,!a.moved&&(i.target.dispatchEvent(new PointerEvent("pointercancel",{bubbles:!0,pointerId:i.pointerId,pointerType:i.pointerType})),i.preventDefault(),i.stopImmediatePropagation(),this.exit()))},{capture:!0}),document.addEventListener("click",i=>{if(this.ignoreClick){this.ignoreClick=!1,i.preventDefault(),i.stopImmediatePropagation();return}this.active&&e()&&(i.preventDefault(),i.stopImmediatePropagation(),this.exit())},{capture:!0})}enter(){if(!(this.active||this.pending)){this.beforeEnter?.(),this.token=++this.sequence,this.ownsEntry=!1;try{let t=history.state;history.pushState({...t&&typeof t=="object"?t:{},__winterLetterClear:this.token},"",location.href),this.ownsEntry=!0}catch{}this.active=!0,document.body.classList.add("clear-screen-mode"),this.button.setAttribute("aria-pressed","true"),document.querySelector(document.body.dataset.scene==="card"?"#card-gl":"#tree-canvas")?.focus({preventScroll:!0})}}restore(t){this.active=!1,this.ownsEntry=!1,this.tap=null,document.body.classList.remove("clear-screen-mode"),this.button.setAttribute("aria-pressed","false"),t&&this.button.focus({preventScroll:!0})}exit(){if(!this.active)return;let t=this.ownsEntry&&history.state?.__winterLetterClear===this.token;if(this.restore(!0),t){this.pending=!0;try{history.back()}catch{this.pending=!1}setTimeout(()=>{this.pending=!1},350)}}getStats(){return{active:this.active,pending:this.pending}}};function Mo(n,t){return new Promise((e,i)=>n.toBlob(a=>a?e(a):i(Error("\u56FE\u7247\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")),t))}var it=class{constructor(){this.last=null;let t=document.querySelector("#png-btn span");t&&(t.textContent="PNG")}imageLabel(){return"PNG"}download(t,e){let i=URL.createObjectURL(t),a=document.createElement("a");a.href=i,a.download=e,document.body.append(a);try{a.click()}finally{a.remove(),setTimeout(()=>URL.revokeObjectURL(i),6e4)}return this.last={kind:"file",channel:"browser-download",confirmed:!1,bytes:t.size},{message:"\u5DF2\u53D1\u8D77\u6587\u4EF6\u4E0B\u8F7D"}}async image(t,e){this.last={kind:"image",stage:"preparing"};let i=this.download(await Mo(t,"image/png"),e);return this.last={...this.last,kind:"image",format:"png",stage:"requested",width:t.width,height:t.height},{message:i.message.replace("\u6587\u4EF6","\u56FE\u7247")}}errorMessage(t){return t?.name==="AbortError"?"\u5DF2\u53D6\u6D88\u4FDD\u5B58":t?.message||"\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"}getStats(){return this.last?{...this.last}:null}};var nt=n=>Math.max(0,Math.min(1,n));function Vt(n){let t=n.trim().replace(/^#/,"");return/^[\da-f]{6}$/i.test(t)?"#"+t.toLowerCase():/^[\da-f]{3}$/i.test(t)?"#"+[...t].map(e=>e+e).join("").toLowerCase():null}function wt(n){let t=[1,3,5].map(G=>parseInt(n.slice(G,G+2),16)/255),[e,i,a]=t,m=Math.max(...t),f=Math.min(...t),v=m-f,z=0;return v&&(z=m===e?((i-a)/v+6)%6:m===i?(a-e)/v+2:(e-i)/v+4),{h:z*60,s:m?v/m:0,v:m}}function Yt({h:n,s:t,v:e}){let i=n/60%6,a=e*t,m=a*(1-Math.abs(i%2-1)),f=e-a;return"#"+(i<1?[a,m,0]:i<2?[m,a,0]:i<3?[0,a,m]:i<4?[0,m,a]:i<5?[m,0,a]:[a,0,m]).map(z=>Math.round((z+f)*255).toString(16).padStart(2,"0")).join("")}var ko=`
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
`,at=class{constructor(){if(this.entries=[],this.input=null,!document.getElementById("color-picker-style")){let e=document.createElement("style");e.id="color-picker-style",e.textContent=ko,document.head.append(e)}this.dialog=document.createElement("dialog"),this.dialog.className="color-dialog",this.dialog.id="color-dialog",this.dialog.tabIndex=-1,this.dialog.setAttribute("aria-labelledby","color-dialog-title"),this.dialog.innerHTML=`<div class="color-heading"><h2 id="color-dialog-title">\u9009\u62E9\u989C\u8272</h2><button type="button" data-color-cancel>\u53D6\u6D88</button></div>
      <div class="color-plane" tabindex="0" role="group" aria-label="\u9009\u8272\u533A\u57DF\uFF0C\u5DE6\u53F3\u8C03\u6574\u9971\u548C\u5EA6\uFF0C\u4E0A\u4E0B\u8C03\u6574\u660E\u6697"><span class="color-cursor"></span></div>
      <label class="color-hue-label">\u8272\u76F8<input data-color-hue type="range" min="0" max="360" step="1" aria-label="\u8272\u76F8"></label>
      <label class="color-hex-label">\u8272\u53F7<span class="color-hex-row"><span class="color-preview" aria-hidden="true"></span><input data-color-hex type="text" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="7" aria-describedby="color-error"></span></label>
      <p id="color-error" class="color-error" role="status" hidden>\u8BF7\u8F93\u5165 3 \u4F4D\u6216 6 \u4F4D\u5341\u516D\u8FDB\u5236\u8272\u53F7</p>
      <div class="color-presets" role="group" aria-label="\u5E38\u7528\u989C\u8272"></div><button type="button" class="color-apply">\u5B8C\u6210</button>`,this.backdrop=document.createElement("div"),this.backdrop.className="color-picker-backdrop",this.backdrop.hidden=!0,document.body.append(this.backdrop,this.dialog);let t=e=>this.dialog.querySelector(e);this.plane=t(".color-plane"),this.cursor=t(".color-cursor"),this.hue=t("[data-color-hue]"),this.hex=t("[data-color-hex]"),this.preview=t(".color-preview"),this.apply=t(".color-apply"),this.error=t(".color-error"),this.cancel=t("[data-color-cancel]");for(let[e,i]of[["#08090d","\u591C\u8272"],["#faf9f7","\u7EB8\u767D"],["#d6edff","\u51B0\u84DD"],["#e5b8cf","\u6D45\u7C89"],["#dcb66b","\u6696\u91D1"]]){let a=document.createElement("button");a.type="button",a.dataset.colorPreset=e,a.setAttribute("aria-label",i+" "+e),a.setAttribute("aria-pressed","false");let m=document.createElement("span");m.style.backgroundColor=e,a.append(m),a.onclick=()=>{this.hsv=wt(e),this.update()},t(".color-presets").append(a)}for(let e of document.querySelectorAll('input[type="color"][data-field]')){let i=e.closest("label"),a=i?.textContent.trim()||"\u989C\u8272",m=document.createElement("button"),f=document.createElement("span");m.type="button",m.className="color-trigger",m.dataset.colorFor=e.id,m.setAttribute("aria-haspopup","dialog"),m.setAttribute("aria-controls",this.dialog.id),m.append(f);let v={input:e,button:m,swatch:f,title:a};e.hidden=!0,e.after(m),this.entries.push(v),(i||m).addEventListener("click",z=>{e.disabled||(z.preventDefault(),this.open(v))}),e.addEventListener("input",()=>this.sync()),e.addEventListener("change",()=>this.sync())}this.hue.oninput=()=>{this.hsv.h=Number(this.hue.value),this.update()},this.hex.oninput=()=>{let e=Vt(this.hex.value);this.apply.disabled=!e,this.hex.setAttribute("aria-invalid",String(!e)),e&&(this.hsv=wt(e),this.error.hidden=!0,this.update(!1))},this.hex.onblur=()=>{this.error.hidden=!!Vt(this.hex.value)},this.cancel.onclick=()=>this.close(!1),this.apply.onclick=()=>{this.apply.disabled||this.close(!0)},this.backdrop.onclick=()=>this.close(!1),this.dialog.addEventListener("cancel",e=>{e.preventDefault(),this.close(!1)}),this.dialog.addEventListener("click",e=>{if(e.target!==this.dialog)return;let i=this.dialog.getBoundingClientRect();(e.clientX<i.left||e.clientX>i.right||e.clientY<i.top||e.clientY>i.bottom)&&this.close(!1)}),this.dialog.addEventListener("keydown",e=>{if(e.stopPropagation(),e.key==="Escape"&&(e.preventDefault(),this.close(!1)),e.key==="Enter"&&e.target===this.hex&&!this.apply.disabled&&(e.preventDefault(),this.close(!0)),e.key==="Tab"){let i=[...this.dialog.querySelectorAll('button:not(:disabled),input,[tabindex="0"]')],a=i[0],m=i.at(-1);document.activeElement===this.dialog?(e.preventDefault(),(e.shiftKey?m:a).focus()):e.shiftKey&&document.activeElement===a?(e.preventDefault(),m.focus()):!e.shiftKey&&document.activeElement===m&&(e.preventDefault(),a.focus())}}),this.plane.addEventListener("pointerdown",e=>{e.button===0&&(e.preventDefault(),this.pointer=e.pointerId,this.plane.setPointerCapture(e.pointerId),this.move(e))}),this.plane.addEventListener("pointermove",e=>{e.pointerId===this.pointer&&this.move(e)});for(let e of["pointerup","pointercancel","lostpointercapture"])this.plane.addEventListener(e,()=>{this.pointer=null});this.plane.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();let i=e.shiftKey?.1:.01;this.hsv.s=nt(this.hsv.s+(e.key==="ArrowRight"?i:e.key==="ArrowLeft"?-i:0)),this.hsv.v=nt(this.hsv.v+(e.key==="ArrowUp"?i:e.key==="ArrowDown"?-i:0)),this.update()}),this.sync()}sync(){for(let t of this.entries)t.swatch.style.backgroundColor=t.input.value,t.button.disabled=t.input.disabled,t.button.setAttribute("aria-label",t.title+"\uFF0C"+t.input.value)}open(t){this.input||t.input.disabled||(this.input=t.input,this.trigger=t.button,this.original=this.input.value,this.hsv=wt(this.original),this.dialog.querySelector("h2").textContent=t.title,this.render(),this.modal=typeof this.dialog.showModal=="function",this.modal?this.dialog.showModal():(this.dialog.setAttribute("open",""),this.dialog.setAttribute("aria-modal","true"),this.backdrop.hidden=!1),this.dialog.scrollTop=0,this.dialog.focus({preventScroll:!0}))}render(t=!0){let e=Yt(this.hsv);this.plane.style.setProperty("--color-hue",this.hsv.h),this.cursor.style.left=this.hsv.s*100+"%",this.cursor.style.top=(1-this.hsv.v)*100+"%",this.hue.value=this.hsv.h,this.preview.style.backgroundColor=e,t&&(this.hex.value=e),this.hex.setAttribute("aria-invalid","false"),this.apply.disabled=!1,this.error.hidden=!0;for(let i of this.dialog.querySelectorAll("[data-color-preset]"))i.setAttribute("aria-pressed",String(i.dataset.colorPreset===e))}update(t=!0){this.render(t),this.setValue(Yt(this.hsv))}setValue(t){!this.input||this.input.value===t||(this.input.value=t,this.input.dispatchEvent(new Event("input",{bubbles:!0})),this.sync())}move(t){let e=this.plane.getBoundingClientRect();this.hsv.s=nt((t.clientX-e.left)/e.width),this.hsv.v=1-nt((t.clientY-e.top)/e.height),this.update()}close(t){this.input&&(t?this.input.dispatchEvent(new Event("change",{bubbles:!0})):this.setValue(this.original),this.input=null,this.pointer=null,this.modal?this.dialog.close():this.dialog.removeAttribute("open"),this.backdrop.hidden=!0,this.trigger.focus({preventScroll:!0}))}};var st=class{constructor(){this.probe=document.createElement("div"),this.probe.setAttribute("aria-hidden","true"),this.probe.style.cssText="position:fixed;bottom:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)",document.body.append(this.probe),this.schedule=()=>{this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.update()}))};for(let t of["resize","orientationchange","pageshow"])window.addEventListener(t,this.schedule,{passive:!0});for(let t of["resize","scroll"])window.visualViewport?.addEventListener(t,this.schedule,{passive:!0});document.fonts?.ready.then(this.schedule),this.update()}update(){let t=window.visualViewport,e=window.innerHeight,i=Number(t?.offsetTop)||0,a=Number(t?.height)||e,m=Math.min(e,i+a),f=matchMedia("(max-width:767px)").matches,v=getComputedStyle(this.probe),z=parseFloat(v.paddingBottom)||0,G=parseFloat(v.paddingTop)||0,H=Math.max(f?18:24,z),te=this.probe.getBoundingClientRect().bottom,Z=H+Math.max(0,te-m),N=document.documentElement.style;N.setProperty("--ui-dock-bottom",Z+"px"),N.setProperty("--ui-visible-height",Math.max(1,Math.min(a,m-i))+"px"),N.setProperty("--ui-visible-top",i+"px"),N.setProperty("--ui-safe-top",G+"px"),this.stats={height:e,visibleHeight:a,visibleBottom:m,dockBottom:Z,safeTop:G,safeBottom:z}}getStats(){return{...this.stats}}};return co(So);})();
