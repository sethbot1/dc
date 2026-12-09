var Lu=0,eh=1,Du=2;var Ls=1,Nu=2,Mr=3,ds=0,bn=1,Cn=2,$i=0,fs=1,zn=2,nh=3,ih=4,Uu=5;var Ds=100,Fu=101,Ou=102,Bu=103,zu=104,ku=200,Hu=201,Gu=202,Vu=203,sh=204,rh=205,Wu=206,Xu=207,qu=208,Yu=209,$u=210,Zu=211,Ju=212,Ku=213,Qu=214,Eo=0,Ao=1,Ro=2,ar=3,Co=4,Po=5,Io=6,Lo=7,rl=0,ju=1,td=2,Di=0,_a=1,va=2,ya=3,Ns=4,Ma=5,ba=6,Sa=7;var ah=300,Us=301,br=302,al=303,ol=304,as=1e3,Ai=1001,Do=1002,Rn=1003,ed=1004;var wa=1005;var Xn=1006,ll=1007;var Zi=1008;var Jn=1009,oh=1010,lh=1011,Sr=1012,cl=1013,yi=1014,hi=1015,Sn=1016,hl=1017,ul=1018,Fs=1020,ch=35902,hh=35899,uh=1021,dh=1022,Mi=1023,Xi=1026,Ji=1027,dl=1028,fl=1029,ps=1030,pl=1031;var ml=1033,Ta=33776,Ea=33777,Aa=33778,Ra=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37488,wl=37489,Ca=37490,Tl=37491,El=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Pa=36285,Xl=36286;var Wr=2300,No=2301,So=2302,qc=2303,Yc=2400,$c=2401,Zc=2402;var nd=3200;var Ia=0,id=1,bi="",In="srgb",Xr="srgb-linear",qr="linear",qe="srgb";var wo=7680;var sd=519,rd=512,ad=513,od=514,fh=515,ld=516,cd=517,ph=518,mh=519,gh=35044,ms=35048;var xh="300 es",li=2e3,or=2001;function Bf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hd(){let s=lr("canvas");return s.style.display="block",s}var Zh={},cr=null;function Yr(...s){let t="THREE."+s.shift();cr?cr("log",t,...s):console.log(t,...s)}function ud(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ue(...s){s=ud(s);let t="THREE."+s.shift();if(cr)cr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function me(...s){s=ud(s);let t="THREE."+s.shift();if(cr)cr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ws(...s){let t=s.join(" ");t in Zh||(Zh[t]=!0,ue(...s))}function dd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fd={[Eo]:Eo,[Ro]:Io,[Co]:Co,[ar]:Po,[Ao]:Ao,[Io]:Ro,[Lo]:Lo,[Po]:ar},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,$r=180/Math.PI;function Os(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function kf(s,t){return(s%t+t)%t}function yc(s,t,e){return(1-e)*s+e*t}function pd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ql(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(s,t){if(t.constructor===Float32Array)return s;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gd(s,t){if(t.constructor===Float32Array)return s;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Sh=class Sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sh.prototype.isVector2=!0;var Qt=Sh,Ci=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[a+0],u=r[a+1],d=r[a+2],m=r[a+3];if(f!==m||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+f*m;g<0&&(p=-p,u=-u,d=-d,m=-m,g=-g);let x=1-o;if(g<.9995){let w=Math.acos(g),I=Math.sin(w);x=Math.sin(x*w)/I,o=Math.sin(o*w)/I,l=l*x+p*o,c=c*x+u*o,h=h*x+d*o,f=f*x+m*o}else{l=l*x+p*o,c=c*x+u*o,h=h*x+d*o,f=f*x+m*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-o*u,t[e+2]=c*d+h*u+o*p-l*f,t[e+3]=h*d-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),p=l(n/2),u=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wh=class wh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wh.prototype.isVector3=!0;var Y=wh,Mc=new Y,Jh=new Ci,Th=class Th{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],d=n[8],m=i[0],g=i[3],x=i[6],w=i[1],I=i[4],A=i[7],D=i[2],C=i[5],v=i[8];return r[0]=a*m+o*w+l*D,r[3]=a*g+o*I+l*C,r[6]=a*x+o*A+l*v,r[1]=c*m+h*w+f*D,r[4]=c*g+h*I+f*C,r[7]=c*x+h*A+f*v,r[2]=p*m+u*w+d*D,r[5]=p*g+u*I+d*C,r[8]=p*x+u*A+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,d=e*f+n*p+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*a)*m,t[3]=p*m,t[4]=(h*e-i*l)*m,t[5]=(i*r-o*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Th.prototype.isMatrix3=!0;var _e=Th,bc=new _e,Kh=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hf(){let s={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xr]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:qe,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),s}var Be=Hf();function Wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=lr("canvas")),ks.width=t.width,ks.height=t.height;let i=ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gf=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sc(i[a].image)):r.push(Sc(i[a]))}else r=Sc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Vf=0,wc=new Y,On=class s extends Ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ai,i=Ai,r=Xn,a=Zi,o=Mi,l=Jn,c=s.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Os(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=ah;On.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,A=(u+1)/2,D=(x+1)/2,C=(h+p)/4,v=(f+m)/4,R=(d+g)/4;return I>A&&I>D?I<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(I),i=C/n,r=v/n):A>D?A<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(A),n=C/i,r=R/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=v/r,i=R/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-d)*(g-d)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(g-d)/w,this.y=(f-m)/w,this.z=(p-h)/w,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var cn=Eh,Fo=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,n,i,r,a,o,l,c,h,f,p,u,d,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,m,g)}set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=d,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-m*c,e[9]=-o*l,e[2]=m-p*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,m=c*f;e[0]=p+m*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=m+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,m=c*f;e[0]=p-m*o,e[4]=-a*f,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=m-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,d=o*h,m=o*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+m,e[1]=l*f,e[5]=m*c+p,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,d=o*l,m=o*c;e[0]=l*h,e[4]=m-p*f,e[8]=d*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-m*f}else if(t.order==="XZY"){let p=a*l,u=a*c,d=o*l,m=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+m,e[5]=a*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=o*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),es.crossVectors(n,jn),es.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),es.crossVectors(n,jn)),es.normalize(),$a.crossVectors(jn,es),i[0]=es.x,i[4]=$a.x,i[8]=jn.x,i[1]=es.y,i[5]=$a.y,i[9]=jn.y,i[2]=es.z,i[6]=$a.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],d=n[2],m=n[6],g=n[10],x=n[14],w=n[3],I=n[7],A=n[11],D=n[15],C=i[0],v=i[4],R=i[8],k=i[12],P=i[1],H=i[5],V=i[9],K=i[13],O=i[2],Q=i[6],it=i[10],et=i[14],yt=i[3],at=i[7],xt=i[11],wt=i[15];return r[0]=a*C+o*P+l*O+c*yt,r[4]=a*v+o*H+l*Q+c*at,r[8]=a*R+o*V+l*it+c*xt,r[12]=a*k+o*K+l*et+c*wt,r[1]=h*C+f*P+p*O+u*yt,r[5]=h*v+f*H+p*Q+u*at,r[9]=h*R+f*V+p*it+u*xt,r[13]=h*k+f*K+p*et+u*wt,r[2]=d*C+m*P+g*O+x*yt,r[6]=d*v+m*H+g*Q+x*at,r[10]=d*R+m*V+g*it+x*xt,r[14]=d*k+m*K+g*et+x*wt,r[3]=w*C+I*P+A*O+D*yt,r[7]=w*v+I*H+A*Q+D*at,r[11]=w*R+I*V+A*it+D*xt,r[15]=w*k+I*K+A*et+D*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],g=t[11],x=t[15],w=l*u-c*p,I=o*u-c*f,A=o*p-l*f,D=a*u-c*h,C=a*p-l*h,v=a*f-o*h;return e*(m*w-g*I+x*A)-n*(d*w-g*D+x*C)+i*(d*I-m*D+x*v)-r*(d*A-m*C+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],g=t[14],x=t[15],w=e*o-n*a,I=e*l-i*a,A=e*c-r*a,D=n*l-i*o,C=n*c-r*o,v=i*c-r*l,R=h*m-f*d,k=h*g-p*d,P=h*x-u*d,H=f*g-p*m,V=f*x-u*m,K=p*x-u*g,O=w*K-I*V+A*H+D*P-C*k+v*R;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/O;return t[0]=(o*K-l*V+c*H)*Q,t[1]=(i*V-n*K-r*H)*Q,t[2]=(m*v-g*C+x*D)*Q,t[3]=(p*C-f*v-u*D)*Q,t[4]=(l*P-a*K-c*k)*Q,t[5]=(e*K-i*P+r*k)*Q,t[6]=(g*A-d*v-x*I)*Q,t[7]=(h*v-p*A+u*I)*Q,t[8]=(a*V-o*P+c*R)*Q,t[9]=(n*P-e*V-r*R)*Q,t[10]=(d*C-m*A+x*w)*Q,t[11]=(f*A-h*C-u*w)*Q,t[12]=(o*k-a*H-l*R)*Q,t[13]=(e*H-n*k+i*R)*Q,t[14]=(m*I-d*D-g*w)*Q,t[15]=(h*D-f*I+p*w)*Q,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,d=r*f,m=a*h,g=a*f,x=o*f,w=l*c,I=l*h,A=l*f,D=n.x,C=n.y,v=n.z;return i[0]=(1-(m+x))*D,i[1]=(u+A)*D,i[2]=(d-I)*D,i[3]=0,i[4]=(u-A)*C,i[5]=(1-(p+x))*C,i[6]=(g+w)*C,i[7]=0,i[8]=(d+I)*v,i[9]=(g-w)*v,i[10]=(1-(p+m))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hs.set(i[0],i[1],i[2]).length(),o=Hs.set(i[4],i[5],i[6]).length(),l=Hs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=li,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),d,m;if(l)d=r/(a-r),m=a*r/(a-r);else if(o===li)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===or)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=li,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),d,m;if(l)d=1/(a-r),m=a/(a-r);else if(o===li)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===or)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sl.prototype.isMatrix4=!0;var $e=sl,Hs=new Y,mi=new $e,Wf=new Y(0,0,0),Xf=new Y(1,1,1),es=new Y,$a=new Y,jn=new Y,jh=new $e,tu=new Ci,Pi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qf=0,eu=new Y,Gs=new Ci,Bi=new $e,Za=new Y,Nr=new Y,Yf=new Y,$f=new Ci,nu=new Y(1,0,0),iu=new Y(0,1,0),su=new Y(0,0,1),ru={type:"added"},Zf={type:"removed"},Vs={type:"childadded",child:null},Tc={type:"childremoved",child:null},tn=class s extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new Y,e=new Pi,n=new Ci,i=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new _e}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Nr,Za,this.up):Bi.lookAt(Za,Nr,this.up),this.quaternion.setFromRotationMatrix(Bi),i&&(Bi.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,$f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new Y(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(c,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Ec(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Be.workingColorSpace){if(t=kf(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ec(a,r,t+1/3),this.g=Ec(a,r,t),this.b=Ec(a,r,t-1/3)}return Be.colorSpaceToWorking(this,i),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Be.workingToColorSpace(Un.copy(this),t),Math.round(Oe(Un.r*255,0,255))*65536+Math.round(Oe(Un.g*255,0,255))*256+Math.round(Oe(Un.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Un.copy(this),e);let n=Un.r,i=Un.g,r=Un.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=In){Be.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,i=Un.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Ja);let n=yc(ns.h,Ja.h,e),i=yc(ns.s,Ja.s,e),r=yc(ns.l,Ja.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Zt;Zt.NAMES=xd;var Kr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new Y,zi=new Y,Ac=new Y,ki=new Y,Ws=new Y,Xs=new Y,au=new Y,Rc=new Y,Cc=new Y,Pc=new Y,Ic=new cn,Lc=new cn,Dc=new cn,Vi=class s{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gi.subVectors(i,e),zi.subVectors(n,e),Ac.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(zi),l=gi.dot(Ac),c=zi.dot(zi),h=zi.dot(Ac),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),zi.subVectors(t,e),gi.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),gi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ws.subVectors(i,n),Xs.subVectors(r,n),Rc.subVectors(t,n);let l=Ws.dot(Rc),c=Xs.dot(Rc);if(l<=0&&c<=0)return e.copy(n);Cc.subVectors(t,i);let h=Ws.dot(Cc),f=Xs.dot(Cc);if(h>=0&&f<=h)return e.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ws,a);Pc.subVectors(t,r);let u=Ws.dot(Pc),d=Xs.dot(Pc);if(d>=0&&u<=d)return e.copy(r);let m=u*c-l*d;if(m<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Xs,o);let g=h*d-u*f;if(g<=0&&f-h>=0&&u-d>=0)return au.subVectors(r,i),o=(f-h)/(f-h+(u-d)),e.copy(i).addScaledVector(au,o);let x=1/(g+m+p);return a=m*x,o=p*x,e.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Qa.subVectors(this.max,Ur),qs.subVectors(t.a,Ur),Ys.subVectors(t.b,Ur),$s.subVectors(t.c,Ur),is.subVectors(Ys,qs),ss.subVectors($s,Ys),ys.subVectors(qs,$s);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-ys.z,ys.y,is.z,0,-is.x,ss.z,0,-ss.x,ys.z,0,-ys.x,-is.y,is.x,0,-ss.y,ss.x,0,-ys.y,ys.x,0];return!Nc(e,qs,Ys,$s,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,qs,Ys,$s,Qa))?!1:(ja.crossVectors(is,ss),e=[ja.x,ja.y,ja.z],Nc(e,qs,Ys,$s,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],xi=new Y,Ka=new Ii,qs=new Y,Ys=new Y,$s=new Y,is=new Y,ss=new Y,ys=new Y,Ur=new Y,Qa=new Y,ja=new Y,Ms=new Y;function Nc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ms.fromArray(s,r);let o=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new Y,to=new Qt,Kf=0,je=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}};var Es=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qf=new Ii,Fr=new Y,Uc=new Y,Li=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Uc)),this.expandByPoint(Fr.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jf=0,oi=new $e,Fc=new tn,Zs=new Y,ti=new Ii,Or=new Ii,An=new Y,Je=class s extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?As:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(ti.min,Or.min),ti.expandByPoint(An),An.addVectors(ti.max,Or.max),ti.expandByPoint(An)):(ti.expandByPoint(Or.min),ti.expandByPoint(Or.max))}ti.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)An.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(An));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),An.add(Zs)),i=Math.max(i,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new Y,l[k]=new Y;let h=new Y,f=new Y,p=new Y,u=new Qt,d=new Qt,m=new Qt,g=new Y,x=new Y;function w(k,P,H){c[k]=c[P]=c[H]=1,h.fromBufferAttribute(n,k),f.fromBufferAttribute(n,P),p.fromBufferAttribute(n,H),u.fromBufferAttribute(r,k),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,H),f.sub(h),p.sub(h),d.sub(u),m.sub(u);let V=1/(d.x*m.y-m.x*d.y);isFinite(V)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(p,-d.y).multiplyScalar(V),x.copy(p).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(V),o[k].add(g),o[P].add(g),o[H].add(g),l[k].add(x),l[P].add(x),l[H].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let k=0,P=I.length;k<P;++k){let H=I[k],V=H.start,K=H.count;for(let O=V,Q=V+K;O<Q;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let A=new Y,D=new Y,C=new Y,v=new Y;function R(k){C.fromBufferAttribute(i,k),v.copy(C);let P=o[k];A.copy(P),A.sub(C.multiplyScalar(C.dot(P))).normalize(),D.crossVectors(v,P);let V=D.dot(l[k])<0?-1:1;a.setXYZW(k,A.x,A.y,A.z,V)}for(let k=0,P=n.count;k<P;++k)c[k]&&R(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?u=l[m]*o.data.stride+o.offset:u=l[m]*h;for(let x=0;x<h;x++)p[d++]=c[u++]}return new je(p,h,f)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ou(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Os()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Wn=new Y,dr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.data.array)}},Oc=new Y,tp=new Y,ep=new _e,_i=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oc.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ep.getNormalMatrix(t),i=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},np=0,ci=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=fs,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fr=class extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Js,Br=new Y,Ks=new Y,Qs=new Y,js=new Qt,zr=new Qt,_d=new $e,eo=new Y,kr=new Y,no=new Y,lu=new Qt,Bc=new Qt,cu=new Qt,jr=class extends tn{constructor(t=new fr){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new dr(n,3,0,!1)),Js.setAttribute("uv",new dr(n,2,3,!1))}this.geometry=Js,this.material=t,this.center=new Qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),_d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Qs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;io(eo.set(-.5,-.5,0),Qs,a,Ks,i,r),io(kr.set(.5,-.5,0),Qs,a,Ks,i,r),io(no.set(.5,.5,0),Qs,a,Ks,i,r),lu.set(0,0),Bc.set(1,0),cu.set(1,1);let o=t.ray.intersectTriangle(eo,kr,no,!1,Br);if(o===null&&(io(kr.set(-.5,.5,0),Qs,a,Ks,i,r),Bc.set(0,1),o=t.ray.intersectTriangle(eo,no,kr,!1,Br),o===null))return;let l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:Vi.getInterpolation(Br,eo,kr,no,lu,Bc,cu,new Qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function io(s,t,e,n,i,r){js.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(zr.x=r*js.x-i*js.y,zr.y=i*js.x+r*js.y):zr.copy(js),s.copy(t),s.x+=zr.x,s.y+=zr.y,s.applyMatrix4(_d)}var Gi=new Y,zc=new Y,so=new Y,ro=new Y,pr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zc.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),f,p,u,d;if(h>0)if(f=a*l-o,p=a*o-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let m=1/h;f*=m,p*=m,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(zc).addScaledVector(so,p),u}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,u=t.z-a.z,d=e.x-a.x,m=e.y-a.y,g=e.z-a.z,x=n.x-a.x,w=n.y-a.y,I=n.z-a.z,A=Math.abs(l),D=Math.abs(c),C=Math.abs(h),v,R,k,P,H,V,K,O,Q,it,et,yt;if(A>=D&&A>=C?(k=l,V=f,Q=d,yt=x,l>=0?(v=c,R=h,P=p,H=u,K=m,O=g,it=w,et=I):(v=h,R=c,P=u,H=p,K=g,O=m,it=I,et=w)):D>=C?(k=c,V=p,Q=m,yt=w,c>=0?(v=h,R=l,P=u,H=f,K=g,O=d,it=I,et=x):(v=l,R=h,P=f,H=u,K=d,O=g,it=x,et=I)):(k=h,V=u,Q=g,yt=I,h>=0?(v=l,R=c,P=f,H=p,K=d,O=m,it=x,et=w):(v=c,R=l,P=p,H=f,K=m,O=d,it=w,et=x)),k===0)return null;let at=v/k,xt=R/k,wt=1/k,Ut=P-at*V,dt=H-xt*V,nt=K-at*Q,_t=O-xt*Q,Ct=it-at*yt,Mt=et-xt*yt,bt=Ct*_t-Mt*nt,Ht=Ut*Mt-dt*Ct,ge=nt*dt-_t*Ut;if(i){if(bt<0||Ht<0||ge<0)return null}else if((bt<0||Ht<0||ge<0)&&(bt>0||Ht>0||ge>0))return null;let It=bt+Ht+ge;if(It===0)return null;let Vt=wt*(bt*V+Ht*Q+ge*yt);return(It>0?Vt<0:Vt>0)?null:this.at(Vt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new $e,bs=new pr,ao=new Li,uu=new Y,oo=new Y,lo=new Y,co=new Y,kc=new Y,ho=new Y,du=new Y,uo=new Y,le=class extends tn{constructor(t=new Je,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(kc.fromBufferAttribute(f,t),a?ho.addScaledVector(kc,h):ho.addScaledVector(kc.sub(e),h))}e.add(ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(ao.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ao,uu)===null||bs.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let g=p[d],x=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let A=w,D=I;A<D;A+=3){let C=o.getX(A),v=o.getX(A+1),R=o.getX(A+2);i=fo(this,x,t,n,c,h,f,C,v,R),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let g=d,x=m;g<x;g+=3){let w=o.getX(g),I=o.getX(g+1),A=o.getX(g+2);i=fo(this,a,t,n,c,h,f,w,I,A),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,m=p.length;d<m;d++){let g=p[d],x=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let A=w,D=I;A<D;A+=3){let C=A,v=A+1,R=A+2;i=fo(this,x,t,n,c,h,f,C,v,R),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let g=d,x=m;g<x;g+=3){let w=g,I=g+1,A=g+2;i=fo(this,a,t,n,c,h,f,w,I,A),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function ip(s,t,e,n,i,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ds,o),l===null)return null;uo.copy(o),uo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:s}}function fo(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,oo),s.getVertexPosition(l,lo),s.getVertexPosition(c,co);let h=ip(s,t,e,n,oo,lo,co,du);if(h){let f=new Y;Vi.getBarycoord(du,oo,lo,co,f),i&&(h.uv=Vi.getInterpolatedAttribute(i,o,l,c,f,new Qt)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,o,l,c,f,new Qt)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,l,c,f,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Y,materialIndex:0};Vi.getNormal(oo,lo,co,p.normal),h.face=p,h.barycoord=f}return h}var ta=class extends On{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Rn,h=Rn,f,p){super(null,a,o,l,c,h,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new $e,fu=new $e,po=[],pu=new Ii,sp=new $e,Hr=new le,Gr=new Li,vi=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),pu.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Gr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,tr),fu.multiplyMatrices(n,tr),Hr.matrixWorld=fu,Hr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(i*this.count),i,this.count,dl,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new Li,rp=new Qt(.5,.5),mo=new Y,os=class{constructor(t=new _i,e=new _i,n=new _i,i=new _i,r=new _i,a=new _i){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],m=r[9],g=r[10],x=r[11],w=r[12],I=r[13],A=r[14],D=r[15];if(i[0].setComponents(c-a,u-h,x-d,D-w).normalize(),i[1].setComponents(c+a,u+h,x+d,D+w).normalize(),i[2].setComponents(c+o,u+f,x+m,D+I).normalize(),i[3].setComponents(c-o,u-f,x-m,D-I).normalize(),n)i[4].setComponents(l,p,g,A).normalize(),i[5].setComponents(c-l,u-p,x-g,D-A).normalize();else if(i[4].setComponents(c-l,u-p,x-g,D-A).normalize(),e===li)i[5].setComponents(c+l,u+p,x+g,D+A).normalize();else if(e===or)i[5].setComponents(l,p,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=rp.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new $e,Bo=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new os),n[i].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new os),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var zo=class extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new Y,Ho=new Y,gu=new $e,Vr=new pr,go=new Li,Hc=new Y,xu=new Y,Go=class extends tn{constructor(t=new Je,e=new zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ko.fromBufferAttribute(e,i-1),Ho.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Ho);t.setAttribute("lineDistance",new Ee(n,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;gu.copy(i).invert(),Vr.copy(t.ray).applyMatrix4(gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,g=d-1;m<g;m+=c){let x=h.getX(m),w=h.getX(m+1),I=xo(this,t,Vr,l,x,w,m);I&&e.push(I)}if(this.isLineLoop){let m=h.getX(d-1),g=h.getX(u),x=xo(this,t,Vr,l,m,g,d-1);x&&e.push(x)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let m=u,g=d-1;m<g;m+=c){let x=xo(this,t,Vr,l,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=xo(this,t,Vr,l,d-1,u,d-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(ko.fromBufferAttribute(o,i),Ho.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Ho,Hc,xu)>n)return;Hc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Hc);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var _u=new Y,vu=new Y,ea=class extends Go{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_u.fromBufferAttribute(e,i),vu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_u.distanceTo(vu);t.setAttribute("lineDistance",new Ee(n,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vo=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new $e,Jc=new pr,_o=new Li,vo=new Y,na=class extends tn{constructor(t=new Je,e=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;yu.copy(i).invert(),Jc.copy(t.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let d=p,m=u;d<m;d++){let g=c.getX(d);vo.fromBufferAttribute(f,g),Mu(vo,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let d=p,m=u;d<m;d++)vo.fromBufferAttribute(f,d),Mu(vo,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(s,t,e,n,i,r,a){let o=Jc.distanceSqToPoint(s);if(o<e){let l=new Y;Jc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ia=class extends On{constructor(t=[],e=Us,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rs=class extends On{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends On{constructor(t,e,n=yi,i,r,a,o=Rn,l=Rn,c,h=Xi,f=1){if(h!==Xi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends qi{constructor(t,e=yi,n=Us,i,r,a=Rn,o=Rn,l,c=Xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yi=class s extends Je{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function d(m,g,x,w,I,A,D,C,v,R,k){let P=A/v,H=D/R,V=A/2,K=D/2,O=C/2,Q=v+1,it=R+1,et=0,yt=0,at=new Y;for(let xt=0;xt<it;xt++){let wt=xt*H-K;for(let Ut=0;Ut<Q;Ut++){let dt=Ut*P-V;at[m]=dt*w,at[g]=wt*I,at[x]=O,c.push(at.x,at.y,at.z),at[m]=0,at[g]=0,at[x]=C>0?1:-1,h.push(at.x,at.y,at.z),f.push(Ut/v),f.push(1-xt/R),et+=1}}for(let xt=0;xt<R;xt++)for(let wt=0;wt<v;wt++){let Ut=p+wt+Q*xt,dt=p+wt+Q*(xt+1),nt=p+(wt+1)+Q*(xt+1),_t=p+(wt+1)+Q*xt;l.push(Ut,dt,_t),l.push(dt,nt,_t),yt+=6}o.addGroup(u,yt,k),u+=yt,p+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cs=class s extends Je{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Y,h=new Qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class s extends Je{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,m=[],g=n/2,x=0;w(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(u,2));function w(){let A=new Y,D=new Y,C=0,v=(e-t)/n;for(let R=0;R<=r;R++){let k=[],P=R/r,H=P*(e-t)+t;for(let V=0;V<=i;V++){let K=V/i,O=K*l+o,Q=Math.sin(O),it=Math.cos(O);D.x=H*Q,D.y=-P*n+g,D.z=H*it,f.push(D.x,D.y,D.z),A.set(Q,v,it).normalize(),p.push(A.x,A.y,A.z),u.push(K,1-P),k.push(d++)}m.push(k)}for(let R=0;R<i;R++)for(let k=0;k<r;k++){let P=m[k][R],H=m[k+1][R],V=m[k+1][R+1],K=m[k][R+1];(t>0||k!==0)&&(h.push(P,H,K),C+=3),(e>0||k!==r-1)&&(h.push(H,V,K),C+=3)}c.addGroup(x,C,0),x+=C}function I(A){let D=d,C=new Qt,v=new Y,R=0,k=A===!0?t:e,P=A===!0?1:-1;for(let V=1;V<=i;V++)f.push(0,g*P,0),p.push(0,P,0),u.push(.5,.5),d++;let H=d;for(let V=0;V<=i;V++){let O=V/i*l+o,Q=Math.cos(O),it=Math.sin(O);v.x=k*it,v.y=g*P,v.z=k*Q,f.push(v.x,v.y,v.z),p.push(0,P,0),C.x=Q*.5+.5,C.y=it*.5*P+.5,u.push(C.x,C.y),d++}for(let V=0;V<i;V++){let K=D+V,O=H+V;A===!0?h.push(O,O+1,K):h.push(O+1,O,K),R+=3}c.addGroup(x,R,A===!0?1:2),x+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Qt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,i=[],r=[],a=[],o=new Y,l=new $e;for(let u=0;u<=t;u++){let d=u/t;i[u]=this.getTangentAt(d,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Oe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Oe(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],u*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function _h(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var bu=new Y,Su=new Y,Gc=new _h,Vc=new _h,Wc=new _h,aa=class extends Wo{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Y){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Su.subVectors(i[0],i[1]).add(i[0]),c=Su);let f=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(bu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);m<1e-4&&(m=1),d<1e-4&&(d=m),g<1e-4&&(g=m),Gc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,m,g),Vc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,m,g),Wc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,m,g)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Vc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Wc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Gc.calc(l),Vc.calc(l),Wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var oa=class s extends Je{constructor(t=[new Qt(0,-.5),new Qt(.5,0),new Qt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Oe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new Y,p=new Qt,u=new Y,d=new Y,m=new Y,g=0,x=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,u.x=x*1,u.y=-g,u.z=x*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:g=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,u.x=x*1,u.y=-g,u.z=x*0,d.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(d)}for(let w=0;w<=e;w++){let I=n+w*h*i,A=Math.sin(I),D=Math.cos(I);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*A,f.y=t[C].y,f.z=t[C].x*D,a.push(f.x,f.y,f.z),p.x=w/e,p.y=C/(t.length-1),o.push(p.x,p.y);let v=l[3*C+0]*A,R=l[3*C+1],k=l[3*C+0]*D;c.push(v,R,k)}}for(let w=0;w<e;w++)for(let I=0;I<t.length-1;I++){let A=I+w*t.length,D=A,C=A+t.length,v=A+t.length+1,R=A+1;r.push(D,C,R),r.push(v,R,C)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Bn=class s extends Je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,p=e/l,u=[],d=[],m=[],g=[];for(let x=0;x<h;x++){let w=x*p-a;for(let I=0;I<c;I++){let A=I*f-r;d.push(A,-w,0),m.push(0,0,1),g.push(I/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let w=0;w<o;w++){let I=w+c*x,A=w+c*(x+1),D=w+1+c*(x+1),C=w+1+c*x;u.push(I,A,C),u.push(A,D,C)}this.setIndex(u),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},la=class s extends Je{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/i,u=new Y,d=new Qt;for(let m=0;m<=i;m++){for(let g=0;g<=n;g++){let x=r+g/n*a;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let m=0;m<i;m++){let g=m*(n+1);for(let x=0;x<n;x++){let w=x+g,I=w,A=w+n+1,D=w+n+2,C=w+1;o.push(I,A,C),o.push(A,D,C)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var gr=class s extends Je{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Y,p=new Y,u=[],d=[],m=[],g=[];for(let x=0;x<=n;x++){let w=[],I=x/n,A=a+I*o,D=t*Math.cos(A),C=Math.sqrt(t*t-D*D),v=0;x===0&&a===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let k=R/e,P=i+k*r;f.x=-C*Math.cos(P),f.y=D,f.z=C*Math.sin(P),d.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),g.push(k+v,1-I),w.push(c++)}h.push(w)}for(let x=0;x<n;x++)for(let w=0;w<e;w++){let I=h[x][w+1],A=h[x][w],D=h[x+1][w],C=h[x+1][w+1];(x!==0||a>0)&&u.push(I,A,C),(x!==n-1||l<Math.PI)&&u.push(A,D,C)}this.setIndex(u),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ps=class s extends Je{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],p=new Y,u=new Y,d=new Y;for(let m=0;m<=n;m++){let g=a+m/n*o;for(let x=0;x<=i;x++){let w=x/i*r;u.x=(t+e*Math.cos(g))*Math.cos(w),u.y=(t+e*Math.cos(g))*Math.sin(w),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(w),p.y=t*Math.sin(w),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(x/i),f.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let x=(i+1)*m+g-1,w=(i+1)*(m-1)+g-1,I=(i+1)*(m-1)+g,A=(i+1)*m+g;l.push(x,w,A),l.push(w,I,A)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(wu(i))i.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(wu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function kn(s){let t={};for(let e=0;e<s.length;e++){let n=Bs(s[e]);for(let i in n)t[i]=n[i]}return t}function wu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ap(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Ki={clone:Bs,merge:kn},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(i.value);break;case"v4":this.uniforms[n].value=new cn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xr=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ze=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ls=class extends Ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ca=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function yo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends cs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-n;break;case Zc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*n-e;break;case Zc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(n-e)/(i-e),m=d*d,g=m*d,x=-p*g+2*p*m-p*d,w=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*d+1,I=(-1-u)*g+(1.5+u)*m+.5*d,A=u*g-u*m;for(let D=0;D!==o;++D)r[D]=x*a[h+D]+w*a[c+D]+I*a[l+D]+A*a[f+D];return r}},$o=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Zo=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends cs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(i-e),m=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*d;return r}let p=o*2,u=t-1;for(let d=0;d!==o;++d){let m=a[c+d],g=a[l+d],x=u*p+d*2,w=f[x],I=f[x+1],A=t*p+d*2,D=h[A],C=h[A+1],v=hp(n,e,w,D,i);r[d]=vd(v,m,I,C,g)}return r}};function vd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function cp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function hp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=vd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=cp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),yo(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;yo(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;yo(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&zf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let d=0;d!==n;++d){let m=e[f+d];if(m!==e[p+d]||m!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,yo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Tu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Eu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=No;var hs=class extends ni{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Wr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};Ko.prototype.ValueTypeName="color";var Qo=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};Qo.prototype.ValueTypeName="number";var jo=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends ni{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Wr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};tl.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Au(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Au(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Au(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new el,_r=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=new WeakMap,nl=class extends _r{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=To.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=nr.get(a);f===void 0&&(f=[],nr.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=lr("img");function l(){h(),e&&e(this);let f=nr.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}nr.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),To.remove(`image:${t}`);let p=nr.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onError&&d.onError(f)}nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),To.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ua=class extends _r{constructor(t){super(t)}load(t,e,n,i){let r=new On,a=new nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},vr=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xc=new $e,Ru=new Y,Cu=new Y,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mo=new Y,bo=new Ci,Ei=new Y,pa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,bo,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Mo,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,bo,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new Y,Pu=new Qt,Iu=new Qt,Fn=class extends pa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Iu),e.subVectors(Iu,Pu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kc=class extends fa{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$r*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ma=class extends vr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Is=class extends pa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qc=class extends fa{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ir=-90,sr=1,yr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fn(ir,sr,t,e);i.layers=this.layers,this.add(i);let r=new Fn(ir,sr,t,e);r.layers=this.layers,this.add(r);let a=new Fn(ir,sr,t,e);a.layers=this.layers,this.add(a);let o=new Fn(ir,sr,t,e);o.layers=this.layers,this.add(o);let l=new Fn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new Fn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},il=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},xa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=up.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function up(){this._document.hidden===!1&&this.reset()}var yh="\\[\\]\\.:\\/",dp=new RegExp("["+yh+"]","g"),Mh="[^"+yh+"]",fp="[^"+yh.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Mh),mp=/(WCOD+)?/.source.replace("WCOD",fp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),_p=new RegExp("^"+pp+mp+gp+xp+"$"),vp=["material","materials","bones","map"],jc=class{constructor(t,e,n){let i=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(t){let e=_p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;me("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=jc;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var Ah=class Ah{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Ah.prototype.isMatrix2=!0;var th=Ah;function bh(s,t,e,n){let i=yp(n);switch(e){case uh:return s*t;case dl:return s*t/i.components*i.byteLength;case fl:return s*t/i.components*i.byteLength;case ps:return s*t*2/i.components*i.byteLength;case pl:return s*t*2/i.components*i.byteLength;case dh:return s*t*3/i.components*i.byteLength;case Mi:return s*t*4/i.components*i.byteLength;case ml:return s*t*4/i.components*i.byteLength;case Ta:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(s,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(s,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ca:case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case kl:case Hl:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Pa:case Xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(s){switch(s){case Jn:case oh:return{byteLength:1,components:1};case Sr:case lh:case Sn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case yi:case cl:case hi:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ep(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<f.length;u++){let d=f[p],m=f[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++p,f[p]=m)}f.length=p+1;for(let u=0,d=f.length;u<d;u++){let m=f[u];s.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,_m=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,wm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,j0=`#define TOON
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
}`,tg=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Ip,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:zp,iridescence_fragment:kp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:$p,color_vertex:Zp,common:Jp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Qp,displacementmap_vertex:jp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:_m,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Em,lights_fragment_end:Am,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:zm,morphcolor_vertex:km,morphnormal_vertex:Hm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:Ym,normal_vertex:$m,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:jm,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:_0,tonemapping_pars_fragment:v0,transmission_fragment:y0,transmission_pars_fragment:M0,uv_pars_fragment:b0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:T0,background_vert:E0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:I0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:z0,meshbasic_vert:k0,meshbasic_frag:H0,meshlambert_vert:G0,meshlambert_frag:V0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:Y0,meshphong_vert:$0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:Q0,meshtoon_frag:j0,points_vert:tg,points_frag:eg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},$t={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ui={basic:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:kn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:kn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:kn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:kn([$t.points,$t.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:kn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:kn([$t.common,$t.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:kn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:kn([$t.sprite,$t.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:kn([$t.common,$t.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:kn([$t.lights,$t.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ui.physical={uniforms:kn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Yl={r:0,b:0,g:0},ag=new $e,Vd=new _e;Vd.set(-1,0,0,0,1,0,0,0,1);function og(s,t,e,n,i,r){let a=new Zt(0),o=i===!0?0:1,l,c,h=null,f=0,p=null;function u(w){let I=w.isScene===!0?w.background:null;if(I&&I.isTexture){let A=w.backgroundBlurriness>0;I=t.get(I,A)}return I}function d(w){let I=!1,A=u(w);A===null?g(a,o):A&&A.isColor&&(g(A,1),I=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,I){let A=u(I);A&&A.isCubeTexture?(c===void 0&&(c=new le(new Yi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Bs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(I.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=Be.getTransfer(A.colorSpace)!==qe,(h!==A||f!==A.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,p=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new le(new Bn(2,2),new hn({name:"BackgroundMaterial",uniforms:Bs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Be.getTransfer(A.colorSpace)!==qe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,I){w.getRGB(Yl,vh(s)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,I,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,I=1){a.set(w),o=I,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,g(a,o)},render:d,addToRenderList:m,dispose:x}}function lg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(H,V,K,O,Q){let it=!1,et=f(H,O,K,V);r!==et&&(r=et,c(r.object)),it=u(H,O,K,Q),it&&d(H,O,K,Q),Q!==null&&t.update(Q,s.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,A(H,V,K,O),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return s.createVertexArray()}function c(H){return s.bindVertexArray(H)}function h(H){return s.deleteVertexArray(H)}function f(H,V,K,O){let Q=O.wireframe===!0,it=n[V.id];it===void 0&&(it={},n[V.id]=it);let et=H.isInstancedMesh===!0?H.id:0,yt=it[et];yt===void 0&&(yt={},it[et]=yt);let at=yt[K.id];at===void 0&&(at={},yt[K.id]=at);let xt=at[Q];return xt===void 0&&(xt=p(l()),at[Q]=xt),xt}function p(H){let V=[],K=[],O=[];for(let Q=0;Q<e;Q++)V[Q]=0,K[Q]=0,O[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:K,attributeDivisors:O,object:H,attributes:{},index:null}}function u(H,V,K,O){let Q=r.attributes,it=V.attributes,et=0,yt=K.getAttributes();for(let at in yt)if(yt[at].location>=0){let wt=Q[at],Ut=it[at];if(Ut===void 0&&(at==="instanceMatrix"&&H.instanceMatrix&&(Ut=H.instanceMatrix),at==="instanceColor"&&H.instanceColor&&(Ut=H.instanceColor)),wt===void 0||wt.attribute!==Ut||Ut&&wt.data!==Ut.data)return!0;et++}return r.attributesNum!==et||r.index!==O}function d(H,V,K,O){let Q={},it=V.attributes,et=0,yt=K.getAttributes();for(let at in yt)if(yt[at].location>=0){let wt=it[at];wt===void 0&&(at==="instanceMatrix"&&H.instanceMatrix&&(wt=H.instanceMatrix),at==="instanceColor"&&H.instanceColor&&(wt=H.instanceColor));let Ut={};Ut.attribute=wt,wt&&wt.data&&(Ut.data=wt.data),Q[at]=Ut,et++}r.attributes=Q,r.attributesNum=et,r.index=O}function m(){let H=r.newAttributes;for(let V=0,K=H.length;V<K;V++)H[V]=0}function g(H){x(H,0)}function x(H,V){let K=r.newAttributes,O=r.enabledAttributes,Q=r.attributeDivisors;K[H]=1,O[H]===0&&(s.enableVertexAttribArray(H),O[H]=1),Q[H]!==V&&(s.vertexAttribDivisor(H,V),Q[H]=V)}function w(){let H=r.newAttributes,V=r.enabledAttributes;for(let K=0,O=V.length;K<O;K++)V[K]!==H[K]&&(s.disableVertexAttribArray(K),V[K]=0)}function I(H,V,K,O,Q,it,et){et===!0?s.vertexAttribIPointer(H,V,K,Q,it):s.vertexAttribPointer(H,V,K,O,Q,it)}function A(H,V,K,O){m();let Q=O.attributes,it=K.getAttributes(),et=V.defaultAttributeValues;for(let yt in it){let at=it[yt];if(at.location>=0){let xt=Q[yt];if(xt===void 0&&(yt==="instanceMatrix"&&H.instanceMatrix&&(xt=H.instanceMatrix),yt==="instanceColor"&&H.instanceColor&&(xt=H.instanceColor)),xt!==void 0){let wt=xt.normalized,Ut=xt.itemSize,dt=t.get(xt);if(dt===void 0)continue;let nt=dt.buffer,_t=dt.type,Ct=dt.bytesPerElement,Mt=_t===s.INT||_t===s.UNSIGNED_INT||xt.gpuType===cl;if(xt.isInterleavedBufferAttribute){let bt=xt.data,Ht=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ge=xt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let It=0;It<at.locationSize;It++)x(at.location+It,bt.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let It=0;It<at.locationSize;It++)g(at.location+It);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let It=0;It<at.locationSize;It++)I(at.location+It,Ut/at.locationSize,_t,wt,Ht*Ct,(ge+Ut/at.locationSize*It)*Ct,Mt)}else{if(xt.isInstancedBufferAttribute){for(let bt=0;bt<at.locationSize;bt++)x(at.location+bt,xt.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let bt=0;bt<at.locationSize;bt++)g(at.location+bt);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let bt=0;bt<at.locationSize;bt++)I(at.location+bt,Ut/at.locationSize,_t,wt,Ut*Ct,Ut/at.locationSize*bt*Ct,Mt)}}else if(et!==void 0){let wt=et[yt];if(wt!==void 0)switch(wt.length){case 2:s.vertexAttrib2fv(at.location,wt);break;case 3:s.vertexAttrib3fv(at.location,wt);break;case 4:s.vertexAttrib4fv(at.location,wt);break;default:s.vertexAttrib1fv(at.location,wt)}}}}w()}function D(){k();for(let H in n){let V=n[H];for(let K in V){let O=V[K];for(let Q in O){let it=O[Q];for(let et in it)h(it[et].object),delete it[et];delete O[Q]}}delete n[H]}}function C(H){if(n[H.id]===void 0)return;let V=n[H.id];for(let K in V){let O=V[K];for(let Q in O){let it=O[Q];for(let et in it)h(it[et].object),delete it[et];delete O[Q]}}delete n[H.id]}function v(H){for(let V in n){let K=n[V];for(let O in K){let Q=K[O];if(Q[H.id]===void 0)continue;let it=Q[H.id];for(let et in it)h(it[et].object),delete it[et];delete Q[H.id]}}}function R(H){for(let V in n){let K=n[V],O=H.isInstancedMesh===!0?H.id:0,Q=K[O];if(Q!==void 0){for(let it in Q){let et=Q[it];for(let yt in et)h(et[yt].object),delete et[yt];delete Q[it]}delete K[O],Object.keys(K).length===0&&delete n[V]}}}function k(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:k,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:w}}function cg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Mi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let R=v===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Jn&&v!==hi&&!R&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:A,maxSamples:D,samples:C}}function ug(s){let t=this,e=null,n=0,i=!1,r=!1,a=new _i,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||i;return i=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,x=s.get(f);if(!i||d===null||d.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,I=w*4,A=x.clippingState||null;l.value=A,A=h(d,p,I,u);for(let D=0;D!==I;++D)A[D]=e[D];x.clippingState=A,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,d){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=l.value,d!==!0||g===null){let x=u+m*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<x)&&(g=new Float32Array(x));for(let I=0,A=u;I!==m;++I,A+=4)a.copy(f[I]).applyMatrix4(w,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var Na=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ia(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:$i});r.uniforms.tEquirect.value=e;let a=new le(i,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Xn),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Md=256,dg=3,fg=20,Wd=256,Xd=16,pg=3,mg=new Y,gg=new Zt,Tr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yr(1,10,null),this._boxMesh=new le(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=mg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(gg));let g=new yr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,pd(t))}_fromTexture(t,e){t.mapping===Us||t.mapping===br?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bd(t,!1,!1),n=Math.log2(t)-dg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Us||t.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xg(),this._integrationMaterial=_g());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-pg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function bd(s,t,e){return new Na(s,{minFilter:Zi,generateMipmaps:t,type:Sn,colorSpace:Xr,depthBuffer:e})}function Ua(s,t,e){return new hn({name:s,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:bn,blending:$i,depthTest:!1,depthWrite:!1})}function xg(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wd}u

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
	`)}function _g(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function vg(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`)}function Sd(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wd(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===al||u===ol)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let m=new Na(d.height);return m.fromEquirectangularTexture(s,p),t.set(p,m),p.addEventListener("dispose",c),o(m.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===al||u===ol,m=u===Us||u===br;if(d||m){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new Tr(s)),g=d?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let w=p.image;return d&&w&&w.height>0||m&&w&&l(w)?(n===null&&(n=new Tr(s)),g=d?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===al?p.mapping=Us:u===ol&&(p.mapping=br),p}function l(p){let u=0,d=6;for(let m=0;m<d;m++)p[m]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Mg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ws("WebGLRenderer: "+n+" extension not supported."),i}}}function bg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,m){return i[m.id]!==void 0||(m.addEventListener("dispose",o),i[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function h(d){let m=d.attributes;for(let g in m)t.update(m[g],s.ARRAY_BUFFER)}function f(d){let m=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let w=m!==null?m.array.length:g.array.length/3-1,I=g.count>=65535?As:Es,A=new I(Math.ceil(w/3)*6,1),D=A.array;if(m!==null){let v=m.array;x=m.version;for(let R=0,k=0;R<w;R+=3){let P=v[R+0],H=v[R+1],V=v[R+2];D[k++]=P,D[k++]=H,D[k++]=H,D[k++]=V,D[k++]=V,D[k++]=P}}else{x=g.version;for(let v=0,R=0;v<w;v+=3){let k=v+0,P=v+1,H=v+2;D[R++]=k,D[R++]=P,D[R++]=P,D[R++]=H,D[R++]=H,D[R++]=k}}A.version=x;let C=r.get(d);C&&t.remove(C),r.set(d,A)}function p(d){let m=r.get(d);if(m){let g=d.index;g!==null&&m.version<g.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in i){let m=i[d].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function Sg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,f*a,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let m=0;for(let g=0;g<u;g++)m+=p[g];e.update(m,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tg(s,t,e){let n=new WeakMap,i=new cn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let k=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",k)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;u===!0&&(I=1),d===!0&&(I=2),m===!0&&(I=3);let A=o.attributes.position.count*I,D=1;A>t.maxTextureSize&&(D=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*D*4*f),v=new Zr(C,A,D,f);v.type=hi,v.needsUpdate=!0;let R=I*4;for(let P=0;P<f;P++){let H=g[P],V=x[P],K=w[P],O=A*D*4*P;for(let Q=0;Q<H.count;Q++){let it=Q*R;u===!0&&(i.fromBufferAttribute(H,Q),C[O+it+0]=i.x,C[O+it+1]=i.y,C[O+it+2]=i.z,C[O+it+3]=0),d===!0&&(i.fromBufferAttribute(V,Q),C[O+it+4]=i.x,C[O+it+5]=i.y,C[O+it+6]=i.z,C[O+it+7]=0),m===!0&&(i.fromBufferAttribute(K,Q),C[O+it+8]=i.x,C[O+it+9]=i.y,C[O+it+10]=i.z,C[O+it+11]=K.itemSize===4?i.w:1)}}p={count:f,texture:v,size:new Qt(A,D)},n.set(o,p),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Eg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ag={[_a]:"LINEAR_TONE_MAPPING",[va]:"REINHARD_TONE_MAPPING",[ya]:"CINEON_TONE_MAPPING",[Ns]:"ACES_FILMIC_TONE_MAPPING",[ba]:"AGX_TONE_MAPPING",[Sa]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function Rg(s,t,e,n,i,r){let a=new _n(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Je;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let f=new xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new le(h,f),u=new Is(-1,1,1,-1,0,1),d=null,m=null,g=!1,x,w=null,I=[],A=!1;this.setSize=function(D,C){a.setSize(D,C),o!==null&&o.setSize(D,C),l!==null&&l.setSize(D,C);for(let v=0;v<I.length;v++){let R=I[v];R.setSize&&R.setSize(D,C)}},this.setEffects=function(D){I=D,A=I.length>0&&I[0].isRenderPass===!0;let C=a.width,v=a.height;I.length>0&&o===null&&(o=new _n(C,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(C,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&I.some(k=>k.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new qi(C,v),r===!0&&(c.format=Ji,c.type=Fs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let k=0;k<I.length;k++){let P=I[k];P.setSize&&P.setSize(C,v),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(D,C){if(g||D.toneMapping===Di&&I.length===0)return!1;if(w=C,C!==null){let v=C.width,R=C.height;(a.width!==v||a.height!==R)&&this.setSize(v,R)}return A===!1&&D.setRenderTarget(a),x=D.toneMapping,D.toneMapping=Di,!0},this.hasRenderPass=function(){return A},this.end=function(D,C){D.toneMapping=x,g=!0;let v=a,R=o;for(let k=0;k<I.length;k++){let P=I[k];P.enabled!==!1&&(P.render(D,R,v,C),P.needsSwap!==!1&&(v=R,R=R===o?l:o))}if(d!==D.outputColorSpace||m!==D.toneMapping){d=D.outputColorSpace,m=D.toneMapping,f.defines={},Be.getTransfer(d)===qe&&(f.defines.SRGB_TRANSFER="");let k=Ag[m];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,D.setRenderTarget(w),D.render(p,u),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var qd=new On,Yd=new qi(1,1),$d=new sa(1),Zd=new Zr,Jd=new Oo,Kd=new ia,Td=[],Ed=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Td[i];if(r===void 0&&(r=new Float32Array(i),Td[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function wn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Tn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Jl(s,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2fv(this.addr,t),Tn(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;s.uniform3fv(this.addr,t),Tn(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4fv(this.addr,t),Tn(e,t)}}function Dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Cd.set(n),s.uniformMatrix2fv(this.addr,!1,Cd),Tn(e,n)}}function Ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Rd.set(n),s.uniformMatrix3fv(this.addr,!1,Rd),Tn(e,n)}}function Ug(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Ad.set(n),s.uniformMatrix4fv(this.addr,!1,Ad),Tn(e,n)}}function Fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2iv(this.addr,t),Tn(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;s.uniform3iv(this.addr,t),Tn(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4iv(this.addr,t),Tn(e,t)}}function kg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2uiv(this.addr,t),Tn(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;s.uniform3uiv(this.addr,t),Tn(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4uiv(this.addr,t),Tn(e,t)}}function Kl(s){return s.version===0&&(s.compareFunction=mh,s.needsUpdate=!0),s}function Wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Kl(Yd):r=qd,e.setTexture2D(t||r,i)}function Xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jd,i)}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Kl($d):r=Kd,e.setTextureCube(t||r,i)}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zd,i)}function $g(s){switch(s){case 5126:return Cg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(s,t){s.uniform1fv(this.addr,t)}function Jg(s,t){let e=Er(t,this.size,2);s.uniform2fv(this.addr,e)}function Kg(s,t){let e=Er(t,this.size,3);s.uniform3fv(this.addr,e)}function Qg(s,t){let e=Er(t,this.size,4);s.uniform4fv(this.addr,e)}function jg(s,t){let e=Er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function tx(s,t){let e=Er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ex(s,t){let e=Er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function nx(s,t){s.uniform1iv(this.addr,t)}function ix(s,t){s.uniform2iv(this.addr,t)}function sx(s,t){s.uniform3iv(this.addr,t)}function rx(s,t){s.uniform4iv(this.addr,t)}function ax(s,t){s.uniform1uiv(this.addr,t)}function ox(s,t){s.uniform2uiv(this.addr,t)}function lx(s,t){s.uniform3uiv(this.addr,t)}function cx(s,t){s.uniform4uiv(this.addr,t)}function hx(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Kl(Yd):a=qd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ux(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Jd,r[a])}function dx(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Kl($d):a=Kd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function fx(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function px(s){switch(s){case 5126:return Zg;case 35664:return Jg;case 35665:return Kg;case 35666:return Qg;case 35674:return jg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Pd(s,t){s.seq.push(t),s.map[t.id]=t}function mx(s,t,e){let n=s.name,i=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),a=Rh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Pd(e,c===void 0?new Ph(o,s,t):new Ih(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Lh(o),Pd(e,f)),e=f}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);mx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Id(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var gx=37297,xx=0;function _x(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ld=new _e;function vx(s){Be._getMatrix(Ld,Be.workingColorSpace,s);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(s)){case qr:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Dd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_x(s.getShaderSource(t),o)}else return r}function yx(s,t){let e=vx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mx={[_a]:"Linear",[va]:"Reinhard",[ya]:"Cineon",[Ns]:"ACESFilmic",[ba]:"AgX",[Sa]:"Neutral",[Ma]:"Custom"};function bx(s,t){let e=Mx[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new Y;function Sx(){Be.getLuminanceCoefficients($l);let s=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Tx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Da(s){return s!==""}function Nd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(s){return s.replace(Ax,Rx)}function Rx(s,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(s){return s.replace(Cx,Px)}function Px(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Od(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ix={[Ls]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Lx(s){return Ix[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dx={[br]:"ENVMAP_MODE_REFRACTION"};function Nx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ux={[rl]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function Fx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ux[s.combine]||"ENVMAP_BLENDING_NONE"}function Ox(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nx(e),f=Fx(e),p=wx(e),u=Tx(r),d=i.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Da).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Da).join(`
`),g.length>0&&(g+=`
`)):(m=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),g=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Di?bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=Dh(a),a=Nd(a,e),a=Ud(a,e),o=Dh(o),o=Nd(o,e),o=Ud(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=x+m+a,I=x+g+o,A=Id(i,i.VERTEX_SHADER,w),D=Id(i,i.FRAGMENT_SHADER,I);i.attachShader(d,A),i.attachShader(d,D),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function C(P){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(d)||"",V=i.getShaderInfoLog(A)||"",K=i.getShaderInfoLog(D)||"",O=H.trim(),Q=V.trim(),it=K.trim(),et=!0,yt=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(et=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,A,D);else{let at=Dd(i,A,"vertex"),xt=Dd(i,D,"fragment");me("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+at+`
`+xt)}else O!==""?ue("WebGLProgram: Program Info Log:",O):(Q===""||it==="")&&(yt=!1);yt&&(P.diagnostics={runnable:et,programLog:O,vertexShader:{log:Q,prefix:m},fragmentShader:{log:it,prefix:g}})}i.deleteShader(A),i.deleteShader(D),v=new wr(i,d),R=Ex(i,d)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(d,gx)),k},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=A,this.fragmentShader=D,this}var Bx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uh(t),e.set(t,n)),n}},Uh=class{constructor(t){this.id=Bx++,this.code=t,this.usedTimes=0}};function zx(s){return s===ps||s===Ca||s===Pa}function kx(s,t,e,n,i,r){let a=new Jr,o=new Nh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,R,k,P,H,V){let K=P.fog,O=H.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,it=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,et=t.get(v.envMap||Q,it),yt=p[v.type],at=n.precision;v.precision!==null&&(at=n.getMaxPrecision(v.precision),at!==v.precision&&ue("WebGLProgram.getParameters:",v.precision,"not supported, using",at,"instead."));let xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,wt=xt!==void 0?xt.length:0,Ut=0;O.morphAttributes.position!==void 0&&(Ut=1),O.morphAttributes.normal!==void 0&&(Ut=2),O.morphAttributes.color!==void 0&&(Ut=3);let dt,nt,_t,Ct;if(yt){let Nt=Ui[yt];dt=Nt.vertexShader,nt=Nt.fragmentShader}else{dt=v.vertexShader,nt=v.fragmentShader;let Nt=o.getVertexShaderStage(v),ze=o.getFragmentShaderStage(v);o.update(v,Nt,ze),_t=Nt.id,Ct=ze.id}let Mt=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Ht=H.isInstancedMesh===!0,ge=H.isBatchedMesh===!0,It=!!v.map,Vt=!!v.matcap,se=!!et,jt=se&&et.isPMREMTexture===!0,Ce=!!v.aoMap,ve=!!v.lightMap,be=!!v.bumpMap&&v.wireframe===!1,we=!!v.normalMap,De=!!v.displacementMap,Ae=!!v.emissiveMap,zt=!!v.metalnessMap,Re=!!v.roughnessMap,xe=v.anisotropy>0,$=v.clearcoat>0,Mn=v.diffuseRoughness>0,Xe=v.dispersion>0,Ge=v.retroreflectivity>0,lt=v.iridescence>0,de=v.sheen>0,Kt=v.transmission>0,ne=xe&&!!v.anisotropyMap,L=$&&!!v.clearcoatMap,T=$&&!!v.clearcoatNormalMap,j=$&&!!v.clearcoatRoughnessMap,Lt=Mn&&!!v.diffuseRoughnessMap,gt=lt&&!!v.iridescenceMap,Bt=lt&&!!v.iridescenceThicknessMap,Rt=de&&!!v.sheenColorMap,W=de&&!!v.sheenRoughnessMap,ut=!!v.specularMap,Pt=!!v.specularColorMap,B=!!v.specularIntensityMap,mt=Kt&&!!v.transmissionMap,ft=Kt&&!!v.thicknessMap,kt=!!v.gradientMap,Ft=!!v.alphaMap,Gt=v.alphaTest>0,q=!!v.alphaHash,he=!!v.extensions,Et=Di;v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Et=s.toneMapping);let ie=jt?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,re={shaderID:yt,shaderType:v.type,shaderName:v.name,vertexShader:dt,fragmentShader:nt,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:at,batching:ge,batchingColor:ge&&H._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&H.instanceColor!==null,instancingMorph:Ht&&H.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:It,matcap:Vt,envMap:se,envMapMode:se&&et.mapping,envMapPMREM:jt,envMapMaxLod:jt?ie.length-1:null,envMapSize:jt?ie[0].width:null,aoMap:Ce,lightMap:ve,bumpMap:be,normalMap:we,displacementMap:De,emissiveMap:Ae,normalMapObjectSpace:we&&v.normalMapType===id,normalMapTangentSpace:we&&v.normalMapType===Ia,packedNormalMap:we&&v.normalMapType===Ia&&zx(v.normalMap.format),metalnessMap:zt,roughnessMap:Re,anisotropy:xe,anisotropyMap:ne,clearcoat:$,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Mn,diffuseRoughnessMap:Lt,dispersion:Xe,retroreflection:Ge,iridescence:lt,iridescenceMap:gt,iridescenceThicknessMap:Bt,sheen:de,sheenColorMap:Rt,sheenRoughnessMap:W,specularMap:ut,specularColorMap:Pt,specularIntensityMap:B,transmission:Kt,transmissionMap:mt,thicknessMap:ft,gradientMap:kt,opaque:v.transparent===!1&&v.blending===fs&&v.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Gt,alphaHash:q,combine:v.combine,mapUv:It&&u(v.map.channel),aoMapUv:Ce&&u(v.aoMap.channel),lightMapUv:ve&&u(v.lightMap.channel),bumpMapUv:be&&u(v.bumpMap.channel),normalMapUv:we&&u(v.normalMap.channel),displacementMapUv:De&&u(v.displacementMap.channel),emissiveMapUv:Ae&&u(v.emissiveMap.channel),metalnessMapUv:zt&&u(v.metalnessMap.channel),roughnessMapUv:Re&&u(v.roughnessMap.channel),anisotropyMapUv:ne&&u(v.anisotropyMap.channel),clearcoatMapUv:L&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Lt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:W&&u(v.sheenRoughnessMap.channel),specularMapUv:ut&&u(v.specularMap.channel),specularColorMapUv:Pt&&u(v.specularColorMap.channel),specularIntensityMapUv:B&&u(v.specularIntensityMap.channel),transmissionMapUv:mt&&u(v.transmissionMap.channel),thicknessMapUv:ft&&u(v.thicknessMap.channel),alphaMapUv:Ft&&u(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(we||xe),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!O.attributes.uv&&(It||Ft),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&we===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ut,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:V.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,decodeVideoTexture:It&&v.map.isVideoTexture===!0&&Be.getTransfer(v.map.colorSpace)===qe,decodeVideoTextureEmissive:Ae&&v.emissiveMap.isVideoTexture===!0&&Be.getTransfer(v.emissiveMap.colorSpace)===qe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Cn,flipSided:v.side===bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:he&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&v.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function m(v){let R=[];if(v.shaderID?R.push(v.shaderID):(R.push(v.customVertexShaderID),R.push(v.customFragmentShaderID)),v.defines!==void 0)for(let k in v.defines)R.push(k),R.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(g(R,v),x(R,v),R.push(s.outputColorSpace)),R.push(v.customProgramCacheKey),R.join()}function g(v,R){v.push(R.precision),v.push(R.outputColorSpace),v.push(R.envMapMode),v.push(R.envMapPMREM),v.push(R.envMapMaxLod),v.push(R.envMapSize),v.push(R.mapUv),v.push(R.alphaMapUv),v.push(R.lightMapUv),v.push(R.aoMapUv),v.push(R.bumpMapUv),v.push(R.normalMapUv),v.push(R.displacementMapUv),v.push(R.emissiveMapUv),v.push(R.metalnessMapUv),v.push(R.roughnessMapUv),v.push(R.anisotropyMapUv),v.push(R.clearcoatMapUv),v.push(R.clearcoatNormalMapUv),v.push(R.clearcoatRoughnessMapUv),v.push(R.diffuseRoughnessMapUv),v.push(R.iridescenceMapUv),v.push(R.iridescenceThicknessMapUv),v.push(R.sheenColorMapUv),v.push(R.sheenRoughnessMapUv),v.push(R.specularMapUv),v.push(R.specularColorMapUv),v.push(R.specularIntensityMapUv),v.push(R.transmissionMapUv),v.push(R.thicknessMapUv),v.push(R.combine),v.push(R.fogExp2),v.push(R.sizeAttenuation),v.push(R.morphTargetsCount),v.push(R.numSunLights),v.push(R.numDirLights),v.push(R.numPointLights),v.push(R.numSpotLights),v.push(R.numSpotLightMaps),v.push(R.numHemiLights),v.push(R.numRectAreaLights),v.push(R.numSunLightShadows),v.push(R.numDirLightShadows),v.push(R.numPointLightShadows),v.push(R.numSpotLightShadows),v.push(R.numSpotLightShadowsWithMaps),v.push(R.numLightProbes),v.push(R.numLightProbeGrids),v.push(R.shadowMapType),v.push(R.toneMapping),v.push(R.numClippingPlanes),v.push(R.numClipIntersection),v.push(R.depthPacking)}function x(v,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let R=p[v.type],k;if(R){let P=Ui[R];k=Ki.clone(P.uniforms)}else k=v.uniforms;return k}function I(v,R){let k=h.get(R);return k!==void 0?++k.usedTimes:(k=new Ox(s,R,v,i),c.push(k),h.set(R,k)),k}function A(v){if(--v.usedTimes===0){let R=c.indexOf(v);c[R]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function D(v){o.remove(v)}function C(){o.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:w,acquireProgram:I,releaseProgram:A,releaseShaderCache:D,programs:c,dispose:C}}function Hx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Gx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Bd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,d,m,g,x){let w=s[t];return w===void 0?(w={id:p.id,object:p,geometry:u,material:d,materialVariant:a(p),groupOrder:m,renderOrder:p.renderOrder,z:g,group:x},s[t]=w):(w.id=p.id,w.object=p,w.geometry=u,w.material=d,w.materialVariant=a(p),w.groupOrder=m,w.renderOrder=p.renderOrder,w.z=g,w.group=x),t++,w}function l(p,u,d,m,g,x,w){w.reversedDepth===!0&&(g=-g);let I=o(p,u,d,m,g,x);d.transmission>0?n.push(I):d.transparent===!0?i.push(I):e.push(I)}function c(p,u,d,m,g,x){let w=o(p,u,d,m,g,x);d.transmission>0?n.unshift(w):d.transparent===!0?i.unshift(w):e.unshift(w)}function h(p,u){e.length>1&&e.sort(p||Gx),n.length>1&&n.sort(u||Bd),i.length>1&&i.sort(u||Bd)}function f(){for(let p=t,u=s.length;p<u;p++){let d=s[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Vx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new zd,s.set(n,[a])):i>=r.length?(a=new zd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Zt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[t.id]=e,e}}}function Xx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var qx=0;function Yx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $x(s){let t=new Wx,e=Xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let i=new Y,r=new $e,a=new $e;function o(c){let h=0,f=0,p=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let u=0,d=0,m=0,g=0,x=0,w=0,I=0,A=0,D=0,C=0,v=0,R=0,k=0,P=0;c.sort(Yx);for(let V=0,K=c.length;V<K;V++){let O=c[V],Q=O.color,it=O.intensity,et=O.distance,yt=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ps?yt=O.shadow.map.texture:yt=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Q.r*it,f+=Q.g*it,p+=Q.b*it;else if(O.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(O.sh.coefficients[at],it);P++}else if(O.isSunLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let xt=O.shadow,wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[d]=wt,n.sunShadowMap[d]=yt;let Ut=xt.getViewportCount();for(let dt=0;dt<Ut;dt++)n.sunShadowMatrix[m+dt]=xt.getMatrix(dt),n.sunShadowCascade[m+dt]=xt._cascadeData[dt];m+=Ut,d++}n.sun[u]=at,u++}else if(O.isDirectionalLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let xt=O.shadow,wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize=xt.mapSize,n.directionalShadow[g]=wt,n.directionalShadowMap[g]=yt,n.directionalShadowMatrix[g]=O.shadow.matrix,D++}n.directional[g]=at,g++}else if(O.isSpotLight){let at=t.get(O);at.position.setFromMatrixPosition(O.matrixWorld),at.color.copy(Q).multiplyScalar(it),at.distance=et,at.coneCos=Math.cos(O.angle),at.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),at.decay=O.decay,n.spot[w]=at;let xt=O.shadow;if(O.map&&(n.spotLightMap[R]=O.map,R++,xt.updateMatrices(O),O.castShadow&&k++),n.spotLightMatrix[w]=xt.matrix,O.castShadow){let wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize=xt.mapSize,n.spotShadow[w]=wt,n.spotShadowMap[w]=yt,v++}w++}else if(O.isRectAreaLight){let at=t.get(O);at.color.copy(Q).multiplyScalar(it),at.halfWidth.set(O.width*.5,0,0),at.halfHeight.set(0,O.height*.5,0),n.rectArea[I]=at,I++}else if(O.isPointLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),at.distance=O.distance,at.decay=O.decay,O.castShadow){let xt=O.shadow,wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize=xt.mapSize,wt.shadowCameraNear=xt.camera.near,wt.shadowCameraFar=xt.camera.far,n.pointShadow[x]=wt,n.pointShadowMap[x]=yt,n.pointShadowMatrix[x]=O.shadow.matrix,C++}n.point[x]=at,x++}else if(O.isHemisphereLight){let at=t.get(O);at.skyColor.copy(O.color).multiplyScalar(it),at.groundColor.copy(O.groundColor).multiplyScalar(it),n.hemi[A]=at,A++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let H=n.hash;(H.sunLength!==u||H.directionalLength!==g||H.pointLength!==x||H.spotLength!==w||H.rectAreaLength!==I||H.hemiLength!==A||H.numSunShadows!==d||H.numDirectionalShadows!==D||H.numPointShadows!==C||H.numSpotShadows!==v||H.numSpotMaps!==R||H.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=g,n.spot.length=w,n.rectArea.length=I,n.point.length=x,n.hemi.length=A,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+R-k,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=P,H.sunLength=u,H.directionalLength=g,H.pointLength=x,H.spotLength=w,H.rectAreaLength=I,H.hemiLength=A,H.numSunShadows=d,H.numDirectionalShadows=D,H.numPointShadows=C,H.numSpotShadows=v,H.numSpotMaps=R,H.numLightProbes=P,n.version=qx++)}function l(c,h){let f=0,p=0,u=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let w=0,I=c.length;w<I;w++){let A=c[w];if(A.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(x),f++}else if(A.isDirectionalLight){let D=n.directional[p];D.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(x),p++}else if(A.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(x),d++}else if(A.isRectAreaLight){let D=n.rectArea[m];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(x),a.identity(),r.copy(A.matrixWorld),r.premultiply(x),a.extractRotation(r),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),m++}else if(A.isPointLight){let D=n.point[u];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(x),u++}else if(A.isHemisphereLight){let D=n.hemi[g];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function kd(s){let t=new $x(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new kd(s),t.set(i,[o])):r>=a.length?(o=new kd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],jx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Hd=new $e,La=new Y,Ch=new Y;function t_(s,t,e){let n=new os,i=new Qt,r=new Qt,a=new cn,o=new Xo,l=new qo,c={},h=e.maxTextureSize,f={[ds]:bn,[bn]:ds,[Cn]:Cn},p=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Jx,fragmentShader:Kx}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new Je;d.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new le(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let x=this.type;this.render=function(C,v,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Nu&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let k=s.getRenderTarget(),P=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),V=s.state;V.setBlending($i),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let K=x!==this.type;K&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(Q=>Q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,Q=C.length;O<Q;O++){let it=C[O],et=it.shadow;if(et===void 0){ue("WebGLShadowMap:",it,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;i.copy(et.mapSize);let yt=et.getFrameExtents();i.multiply(yt),r.copy(et.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/yt.x),i.x=r.x*yt.x,et.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/yt.y),i.y=r.y*yt.y,et.mapSize.y=r.y));let at=s.state.buffers.depth.getReversed();if(et.camera._reversedDepth=at,et.map===null||K===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===Mr){if(it.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new _n(i.x,i.y,{format:ps,type:Sn,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),et.map.texture.name=it.name+".shadowMap",et.map.depthTexture=new qi(i.x,i.y,hi),et.map.depthTexture.name=it.name+".shadowMapDepth",et.map.depthTexture.format=Xi,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=Rn,et.map.depthTexture.magFilter=Rn}else it.isPointLight?(et.map=new Na(i.x),et.map.depthTexture=new sa(i.x,yi)):(et.map=new _n(i.x,i.y),et.map.depthTexture=new qi(i.x,i.y,yi)),et.map.depthTexture.name=it.name+".shadowMap",et.map.depthTexture.format=Xi,this.type===Ls?(et.map.depthTexture.compareFunction=at?ph:fh,et.map.depthTexture.minFilter=Xn,et.map.depthTexture.magFilter=Xn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=Rn,et.map.depthTexture.magFilter=Rn);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==i.x||et.map.height!==i.y)&&et.map.setSize(i.x,i.y);let xt=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();it.isPointLight!==!0&&et.updateMatrices(it,R);let wt=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:R.layers;for(let Ut=0;Ut<xt;Ut++){let dt=et.getCamera(Ut);if(it.isPointLight){let nt=et.camera,_t=et.matrix,Ct=it.distance||nt.far;Ct!==nt.far&&(nt.far=Ct,nt.updateProjectionMatrix()),La.setFromMatrixPosition(it.matrixWorld),nt.position.copy(La),Ch.copy(nt.position),Ch.add(Qx[Ut]),nt.up.copy(jx[Ut]),nt.lookAt(Ch),nt.updateMatrixWorld(),_t.makeTranslation(-La.x,-La.y,-La.z),Hd.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),et._frustum.setFromProjectionMatrix(Hd,nt.coordinateSystem,nt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)s.setRenderTarget(et.map,Ut),s.clear();else{Ut===0&&(s.setRenderTarget(et.map),s.clear());let nt=et.getViewport(Ut);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),V.viewport(a)}n=et.getFrustum(Ut),A(v,R,dt,it,wt,this.type)}et.isPointLightShadow!==!0&&this.type===Mr&&w(et,R),et.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(k,P,H)};function w(C,v){let R=t.update(m);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new _n(i.x,i.y,{format:ps,type:Sn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(v,null,R,p,m,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(v,null,R,u,m,null)}function I(C,v,R,k){let P=null,H=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)P=H;else if(P=R.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=P.uuid,K=v.uuid,O=c[V];O===void 0&&(O={},c[V]=O);let Q=O[K];Q===void 0&&(Q=P.clone(),O[K]=Q,v.addEventListener("dispose",D)),P=Q}if(P.visible=v.visible,P.wireframe=v.wireframe,k===Mr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=s.properties.get(P);V.light=R}return P}function A(C,v,R,k,P,H){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&H===Mr)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let O=t.update(C),Q=C.material;if(Array.isArray(Q)){let it=O.groups;for(let et=0,yt=it.length;et<yt;et++){let at=it[et],xt=Q[at.materialIndex];if(xt&&xt.visible){let wt=I(C,xt,k,H);C.onBeforeShadow(s,C,v,R,O,wt,at),s.renderBufferDirect(R,null,O,wt,C,at),C.onAfterShadow(s,C,v,R,O,wt,at)}}}else if(Q.visible){let it=I(C,Q,k,H);C.onBeforeShadow(s,C,v,R,O,it,null),s.renderBufferDirect(R,null,O,it,C,null),C.onAfterShadow(s,C,v,R,O,it,null)}}let K=C.children;for(let O=0,Q=K.length;O<Q;O++)A(K[O],v,R,k,P,H)}function D(C){C.target.removeEventListener("dispose",D);for(let R in c){let k=c[R],P=C.target.uuid;P in k&&(k[P].dispose(),delete k[P])}}}function e_(s,t){function e(){let B=!1,mt=new cn,ft=null,kt=new cn(0,0,0,0);return{setMask:function(Ft){ft!==Ft&&!B&&(s.colorMask(Ft,Ft,Ft,Ft),ft=Ft)},setLocked:function(Ft){B=Ft},setClear:function(Ft,Gt,q,he,Et){Et===!0&&(Ft*=he,Gt*=he,q*=he),mt.set(Ft,Gt,q,he),kt.equals(mt)===!1&&(s.clearColor(Ft,Gt,q,he),kt.copy(mt))},reset:function(){B=!1,ft=null,kt.set(-1,0,0,0)}}}function n(){let B=!1,mt=!1,ft=null,kt=null,Ft=null;return{setReversed:function(Gt){if(mt!==Gt){let q=t.get("EXT_clip_control");Gt?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),mt=Gt;let he=Ft;Ft=null,this.setClear(he)}},getReversed:function(){return mt},setTest:function(Gt){Gt?bt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(Gt){ft!==Gt&&!B&&(s.depthMask(Gt),ft=Gt)},setFunc:function(Gt){if(mt&&(Gt=fd[Gt]),kt!==Gt){switch(Gt){case Eo:s.depthFunc(s.NEVER);break;case Ao:s.depthFunc(s.ALWAYS);break;case Ro:s.depthFunc(s.LESS);break;case ar:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Io:s.depthFunc(s.GREATER);break;case Lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}kt=Gt}},setLocked:function(Gt){B=Gt},setClear:function(Gt){Ft!==Gt&&(Ft=Gt,mt&&(Gt=1-Gt),s.clearDepth(Gt))},reset:function(){B=!1,ft=null,kt=null,Ft=null,mt=!1}}}function i(){let B=!1,mt=null,ft=null,kt=null,Ft=null,Gt=null,q=null,he=null,Et=null;return{setTest:function(ie){B||(ie?bt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!B&&(s.stencilMask(ie),mt=ie)},setFunc:function(ie,re,Nt){(ft!==ie||kt!==re||Ft!==Nt)&&(s.stencilFunc(ie,re,Nt),ft=ie,kt=re,Ft=Nt)},setOp:function(ie,re,Nt){(Gt!==ie||q!==re||he!==Nt)&&(s.stencilOp(ie,re,Nt),Gt=ie,q=re,he=Nt)},setLocked:function(ie){B=ie},setClear:function(ie){Et!==ie&&(s.clearStencil(ie),Et=ie)},reset:function(){B=!1,mt=null,ft=null,kt=null,Ft=null,Gt=null,q=null,he=null,Et=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],m=null,g=!1,x=null,w=null,I=null,A=null,D=null,C=null,v=null,R=new Zt(0,0,0),k=0,P=!1,H=null,V=null,K=null,O=null,Q=null,it=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,yt=0,at=s.getParameter(s.VERSION);at.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(at)[1]),et=yt>=1):at.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),et=yt>=2);let xt=null,wt={},Ut=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),nt=new cn().fromArray(Ut),_t=new cn().fromArray(dt);function Ct(B,mt,ft,kt){let Ft=new Uint8Array(4),Gt=s.createTexture();s.bindTexture(B,Gt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let q=0;q<ft;q++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,kt,0,s.RGBA,s.UNSIGNED_BYTE,Ft):s.texImage2D(mt+q,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ft);return Gt}let Mt={};Mt[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(s.DEPTH_TEST),a.setFunc(ar),be(!1),we(eh),bt(s.CULL_FACE),Ce($i);function bt(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function Ht(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function ge(B,mt){return p[B]!==mt?(s.bindFramebuffer(B,mt),p[B]=mt,B===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=mt),B===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function It(B,mt){let ft=d,kt=!1;if(B){ft=u.get(mt),ft===void 0&&(ft=[],u.set(mt,ft));let Ft=B.textures;if(ft.length!==Ft.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let Gt=0,q=Ft.length;Gt<q;Gt++)ft[Gt]=s.COLOR_ATTACHMENT0+Gt;ft.length=Ft.length,kt=!0}}else ft[0]!==s.BACK&&(ft[0]=s.BACK,kt=!0);kt&&s.drawBuffers(ft)}function Vt(B){return m!==B?(s.useProgram(B),m=B,!0):!1}let se={[Ds]:s.FUNC_ADD,[Fu]:s.FUNC_SUBTRACT,[Ou]:s.FUNC_REVERSE_SUBTRACT};se[Bu]=s.MIN,se[zu]=s.MAX;let jt={[ku]:s.ZERO,[Hu]:s.ONE,[Gu]:s.SRC_COLOR,[sh]:s.SRC_ALPHA,[$u]:s.SRC_ALPHA_SATURATE,[qu]:s.DST_COLOR,[Wu]:s.DST_ALPHA,[Vu]:s.ONE_MINUS_SRC_COLOR,[rh]:s.ONE_MINUS_SRC_ALPHA,[Yu]:s.ONE_MINUS_DST_COLOR,[Xu]:s.ONE_MINUS_DST_ALPHA,[Zu]:s.CONSTANT_COLOR,[Ju]:s.ONE_MINUS_CONSTANT_COLOR,[Ku]:s.CONSTANT_ALPHA,[Qu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ce(B,mt,ft,kt,Ft,Gt,q,he,Et,ie){if(B===$i){g===!0&&(Ht(s.BLEND),g=!1);return}if(g===!1&&(bt(s.BLEND),g=!0),B!==Uu){if(B!==x||ie!==P){if((w!==Ds||D!==Ds)&&(s.blendEquation(s.FUNC_ADD),w=Ds,D=Ds),ie)switch(B){case fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zn:s.blendFunc(s.ONE,s.ONE);break;case nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:me("WebGLState: Invalid blending: ",B);break}else switch(B){case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nh:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",B);break}I=null,A=null,C=null,v=null,R.set(0,0,0),k=0,x=B,P=ie}return}Ft=Ft||mt,Gt=Gt||ft,q=q||kt,(mt!==w||Ft!==D)&&(s.blendEquationSeparate(se[mt],se[Ft]),w=mt,D=Ft),(ft!==I||kt!==A||Gt!==C||q!==v)&&(s.blendFuncSeparate(jt[ft],jt[kt],jt[Gt],jt[q]),I=ft,A=kt,C=Gt,v=q),(he.equals(R)===!1||Et!==k)&&(s.blendColor(he.r,he.g,he.b,Et),R.copy(he),k=Et),x=B,P=!1}function ve(B,mt){B.side===Cn?Ht(s.CULL_FACE):bt(s.CULL_FACE);let ft=B.side===bn;mt&&(ft=!ft),be(ft),B.blending===fs&&B.transparent===!1?Ce($i):Ce(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let kt=B.stencilWrite;o.setTest(kt),kt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ae(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function be(B){H!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),H=B)}function we(B){B!==Lu?(bt(s.CULL_FACE),B!==V&&(B===eh?s.cullFace(s.BACK):B===Du?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),V=B}function De(B){B!==K&&(et&&s.lineWidth(B),K=B)}function Ae(B,mt,ft){B?(bt(s.POLYGON_OFFSET_FILL),(O!==mt||Q!==ft)&&(O=mt,Q=ft,a.getReversed()&&(mt=-mt,ft=-ft),s.polygonOffset(mt,ft))):Ht(s.POLYGON_OFFSET_FILL)}function zt(B){B?bt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function Re(B){B===void 0&&(B=s.TEXTURE0+it-1),xt!==B&&(s.activeTexture(B),xt=B)}function xe(B,mt,ft){ft===void 0&&(xt===null?ft=s.TEXTURE0+it-1:ft=xt);let kt=wt[ft];kt===void 0&&(kt={type:void 0,texture:void 0},wt[ft]=kt),(kt.type!==B||kt.texture!==mt)&&(xt!==ft&&(s.activeTexture(ft),xt=ft),s.bindTexture(B,mt||Mt[B]),kt.type=B,kt.texture=mt)}function $(){let B=wt[xt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Mn(){try{s.compressedTexImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function Xe(){try{s.compressedTexImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function Ge(){try{s.texSubImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function lt(){try{s.texSubImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function de(){try{s.compressedTexSubImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function ne(){try{s.texStorage2D(...arguments)}catch(B){me("WebGLState:",B)}}function L(){try{s.texStorage3D(...arguments)}catch(B){me("WebGLState:",B)}}function T(){try{s.texImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function j(){try{s.texImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function Lt(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function gt(B,mt){f[B]!==mt&&(s.pixelStorei(B,mt),f[B]=mt)}function Bt(B){nt.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),nt.copy(B))}function Rt(B){_t.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),_t.copy(B))}function W(B,mt){let ft=c.get(mt);ft===void 0&&(ft=new WeakMap,c.set(mt,ft));let kt=ft.get(B);kt===void 0&&(kt=s.getUniformBlockIndex(mt,B.name),s.uniformBlockBinding(mt,kt,kt),ft.set(B,kt))}function ut(B,mt,ft){let Ft=c.get(mt).get(B);l[Ft]!==ft&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ft,ft),l[Ft]=ft)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},xt=null,wt={},p={},l={},u=new WeakMap,d=[],m=null,g=!1,x=null,w=null,I=null,A=null,D=null,C=null,v=null,R=new Zt(0,0,0),k=0,P=!1,H=null,V=null,K=null,O=null,Q=null,nt.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Ht,bindFramebuffer:ge,drawBuffers:It,useProgram:Vt,setBlending:Ce,setMaterial:ve,setFlipSided:be,setCullFace:we,setLineWidth:De,setPolygonOffset:Ae,setScissorTest:zt,activeTexture:Re,bindTexture:xe,unbindTexture:$,compressedTexImage2D:Mn,compressedTexImage3D:Xe,texImage2D:T,texImage3D:j,pixelStorei:gt,getParameter:Lt,updateUBOMapping:W,uniformBlockBinding:ut,texStorage2D:ne,texStorage3D:L,texSubImage2D:Ge,texSubImage3D:lt,compressedTexSubImage2D:de,compressedTexSubImage3D:Kt,scissor:Bt,viewport:Rt,reset:Pt}}function n_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,m=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return g?new OffscreenCanvas(L,T):lr("canvas")}function w(L,T,j){let Lt=1,gt=ne(L);if((gt.width>j||gt.height>j)&&(Lt=j/Math.max(gt.width,gt.height)),Lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Bt=Math.floor(Lt*gt.width),Rt=Math.floor(Lt*gt.height);p===void 0&&(p=x(Bt,Rt));let W=T?x(Bt,Rt):p;return W.width=Bt,W.height=Rt,W.getContext("2d").drawImage(L,0,0,Bt,Rt),ue("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Bt+"x"+Rt+")."),W}else return"data"in L&&ue("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),L;return L}function I(L){return L.generateMipmaps}function A(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(L,T,j,Lt,gt,Bt=!1){if(L!==null){if(s[L]!==void 0)return s[L];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Rt;Lt&&(Rt=t.get("EXT_texture_norm16"),Rt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=T;if(T===s.RED&&(j===s.FLOAT&&(W=s.R32F),j===s.HALF_FLOAT&&(W=s.R16F),j===s.UNSIGNED_BYTE&&(W=s.R8),j===s.UNSIGNED_SHORT&&Rt&&(W=Rt.R16_EXT),j===s.SHORT&&Rt&&(W=Rt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(W=s.R8UI),j===s.UNSIGNED_SHORT&&(W=s.R16UI),j===s.UNSIGNED_INT&&(W=s.R32UI),j===s.BYTE&&(W=s.R8I),j===s.SHORT&&(W=s.R16I),j===s.INT&&(W=s.R32I)),T===s.RG&&(j===s.FLOAT&&(W=s.RG32F),j===s.HALF_FLOAT&&(W=s.RG16F),j===s.UNSIGNED_BYTE&&(W=s.RG8),j===s.UNSIGNED_SHORT&&Rt&&(W=Rt.RG16_EXT),j===s.SHORT&&Rt&&(W=Rt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(W=s.RG8UI),j===s.UNSIGNED_SHORT&&(W=s.RG16UI),j===s.UNSIGNED_INT&&(W=s.RG32UI),j===s.BYTE&&(W=s.RG8I),j===s.SHORT&&(W=s.RG16I),j===s.INT&&(W=s.RG32I)),T===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(W=s.RGB8UI),j===s.UNSIGNED_SHORT&&(W=s.RGB16UI),j===s.UNSIGNED_INT&&(W=s.RGB32UI),j===s.BYTE&&(W=s.RGB8I),j===s.SHORT&&(W=s.RGB16I),j===s.INT&&(W=s.RGB32I)),T===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),j===s.UNSIGNED_INT&&(W=s.RGBA32UI),j===s.BYTE&&(W=s.RGBA8I),j===s.SHORT&&(W=s.RGBA16I),j===s.INT&&(W=s.RGBA32I)),T===s.RGB&&(j===s.UNSIGNED_SHORT&&Rt&&(W=Rt.RGB16_EXT),j===s.SHORT&&Rt&&(W=Rt.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(W=s.R11F_G11F_B10F)),T===s.RGBA){let ut=Bt?qr:Be.getTransfer(gt);j===s.FLOAT&&(W=s.RGBA32F),j===s.HALF_FLOAT&&(W=s.RGBA16F),j===s.UNSIGNED_BYTE&&(W=ut===qe?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Rt&&(W=Rt.RGBA16_EXT),j===s.SHORT&&Rt&&(W=Rt.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(L,T){let j;return L?T===null||T===yi||T===Fs?j=s.DEPTH24_STENCIL8:T===hi?j=s.DEPTH32F_STENCIL8:T===Sr&&(j=s.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===Fs?j=s.DEPTH_COMPONENT24:T===hi?j=s.DEPTH_COMPONENT32F:T===Sr&&(j=s.DEPTH_COMPONENT16),j}function R(L,T){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function k(L){let T=new WeakRef(L);n.get(L).__ref=T,d.add(T),m.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(d.delete(T),m.unregister(T))}function H(L){K(L.target)}function V(L){O(L.target)}function K(L){L.removeEventListener("dispose",H),P(L),it(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function O(L){L.removeEventListener("dispose",V),P(L),yt(L)}function Q(){for(let L of d){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):K(T))}d.clear(),f.clear()}function it(L){let T=n.get(L);if(T.__webglInit===void 0)return;let j=L.source,Lt=u.get(j);if(Lt){let gt=Lt[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&et(L),Object.keys(Lt).length===0&&u.delete(j)}n.remove(L)}function et(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let j=L.source,Lt=u.get(j);delete Lt[T.__cacheKey],a.memory.textures--}function yt(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&K(j),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Bt=0;Bt<T.__webglFramebuffer[gt].length;Bt++)s.deleteFramebuffer(T.__webglFramebuffer[gt][Bt]);else s.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)s.deleteFramebuffer(T.__webglFramebuffer[gt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Lt=L.textures;for(let gt=0,Bt=Lt.length;gt<Bt;gt++){let Rt=n.get(Lt[gt]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(Lt[gt])}n.remove(L)}let at=0;function xt(){at=0}function wt(){return at}function Ut(L){at=L}function dt(){let L=at;return L>=i.maxTextures&&ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),at+=1,L}function nt(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function _t(L,T){let j=n.get(L);if(L.isVideoTexture&&de(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let Lt=L.image;if(Lt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Lt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(j,L,T);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+T)}function Ct(L,T){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ve(j,L,T);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+T)}function Mt(L,T){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ve(j,L,T);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+T)}function bt(L,T){let j=n.get(L);if(L.version>0&&j.__version!==L.version){be(j,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+T)}let Ht={[as]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[Do]:s.MIRRORED_REPEAT},ge={[Rn]:s.NEAREST,[ed]:s.NEAREST_MIPMAP_NEAREST,[wa]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[ll]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},It={[rd]:s.NEVER,[mh]:s.ALWAYS,[ad]:s.LESS,[fh]:s.LEQUAL,[od]:s.EQUAL,[ph]:s.GEQUAL,[ld]:s.GREATER,[cd]:s.NOTEQUAL};function Vt(L,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===ll||T.magFilter===wa||T.magFilter===Zi||T.minFilter===Xn||T.minFilter===ll||T.minFilter===wa||T.minFilter===Zi)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Ht[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ht[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ht[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ge[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rn||T.minFilter!==wa&&T.minFilter!==Zi||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(L,T){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",H),k(T));let Lt=T.source,gt=u.get(Lt);gt===void 0&&(gt={},u.set(Lt,gt));let Bt=nt(T);if(Bt!==L.__cacheKey){gt[Bt]===void 0&&(gt[Bt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),gt[Bt].usedTimes++;let Rt=gt[L.__cacheKey];Rt!==void 0&&(gt[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&et(T)),L.__cacheKey=Bt,L.__webglTexture=gt[Bt].texture}return j}function jt(L,T,j){return Math.floor(Math.floor(L/j)/T)}function Ce(L,T,j,Lt){let Bt=L.updateRanges;if(Bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,j,Lt,T.data);else{Bt.sort((B,mt)=>B.start-mt.start);let Rt=0;for(let B=1;B<Bt.length;B++){let mt=Bt[Rt],ft=Bt[B],kt=mt.start+mt.count,Ft=jt(ft.start,T.width,4),Gt=jt(mt.start,T.width,4);ft.start<=kt+1&&Ft===Gt&&jt(ft.start+ft.count-1,T.width,4)===Ft?mt.count=Math.max(mt.count,ft.start+ft.count-mt.start):(++Rt,Bt[Rt]=ft)}Bt.length=Rt+1;let W=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),Pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let B=0,mt=Bt.length;B<mt;B++){let ft=Bt[B],kt=Math.floor(ft.start/4),Ft=Math.ceil(ft.count/4),Gt=kt%T.width,q=Math.floor(kt/T.width),he=Ft,Et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,q),e.texSubImage2D(s.TEXTURE_2D,0,Gt,q,he,Et,j,Lt,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,W),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function ve(L,T,j){let Lt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Lt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Lt=s.TEXTURE_3D);let gt=se(L,T),Bt=T.source;e.bindTexture(Lt,L.__webglTexture,s.TEXTURE0+j);let Rt=n.get(Bt);if(Bt.version!==Rt.__version||gt===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=Be.getPrimaries(Be.workingColorSpace),ie=T.colorSpace===bi?null:Be.getPrimaries(T.colorSpace),re=T.colorSpace===bi||Et===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=w(T.image,!1,i.maxTextureSize);ut=Kt(T,ut);let Pt=r.convert(T.format,T.colorSpace),B=r.convert(T.type),mt=C(T.internalFormat,Pt,B,T.normalized,T.colorSpace,T.isVideoTexture);Vt(Lt,T);let ft,kt=T.mipmaps,Ft=T.isVideoTexture!==!0,Gt=Rt.__version===void 0||gt===!0,q=Bt.dataReady,he=R(T,ut);if(T.isDepthTexture)mt=v(T.format===Ji,T.type),Gt&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,mt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,mt,ut.width,ut.height,0,Pt,B,null));else if(T.isDataTexture)if(kt.length>0){Ft&&Gt&&e.texStorage2D(s.TEXTURE_2D,he,mt,kt[0].width,kt[0].height);for(let Et=0,ie=kt.length;Et<ie;Et++)ft=kt[Et],Ft?q&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Pt,B,ft.data):e.texImage2D(s.TEXTURE_2D,Et,mt,ft.width,ft.height,0,Pt,B,ft.data);T.generateMipmaps=!1}else Ft?(Gt&&e.texStorage2D(s.TEXTURE_2D,he,mt,ut.width,ut.height),q&&Ce(T,ut,Pt,B)):e.texImage2D(s.TEXTURE_2D,0,mt,ut.width,ut.height,0,Pt,B,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ft&&Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,he,mt,kt[0].width,kt[0].height,ut.depth);for(let Et=0,ie=kt.length;Et<ie;Et++)if(ft=kt[Et],T.format!==Mi)if(Pt!==null)if(Ft){if(q)if(T.layerUpdates.size>0){let re=bh(ft.width,ft.height,T.format,T.type);for(let Nt of T.layerUpdates){let ze=ft.data.subarray(Nt*re/ft.data.BYTES_PER_ELEMENT,(Nt+1)*re/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,Nt,ft.width,ft.height,1,Pt,ze)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ft.width,ft.height,ut.depth,Pt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,mt,ft.width,ft.height,ut.depth,0,ft.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?q&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ft.width,ft.height,ut.depth,Pt,B,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Et,mt,ft.width,ft.height,ut.depth,0,Pt,B,ft.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ft&&Gt&&e.texStorage2D(s.TEXTURE_2D,he,mt,kt[0].width,kt[0].height);for(let Et=0,ie=kt.length;Et<ie;Et++)ft=kt[Et],T.format!==Mi?Pt!==null?Ft?q&&e.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Et,mt,ft.width,ft.height,0,ft.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?q&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Pt,B,ft.data):e.texImage2D(s.TEXTURE_2D,Et,mt,ft.width,ft.height,0,Pt,B,ft.data)}else if(T.isDataArrayTexture)if(Ft){if(Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,he,mt,ut.width,ut.height,ut.depth),q)if(T.layerUpdates.size>0){let Et=bh(ut.width,ut.height,T.format,T.type);for(let ie of T.layerUpdates){let re=ut.data.subarray(ie*Et/ut.data.BYTES_PER_ELEMENT,(ie+1)*Et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,ut.width,ut.height,1,Pt,B,re)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,B,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,mt,ut.width,ut.height,ut.depth,0,Pt,B,ut.data);else if(T.isData3DTexture)Ft?(Gt&&e.texStorage3D(s.TEXTURE_3D,he,mt,ut.width,ut.height,ut.depth),q&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,B,ut.data)):e.texImage3D(s.TEXTURE_3D,0,mt,ut.width,ut.height,ut.depth,0,Pt,B,ut.data);else if(T.isFramebufferTexture){if(Gt)if(Ft)e.texStorage2D(s.TEXTURE_2D,he,mt,ut.width,ut.height);else{let Et=ut.width,ie=ut.height;for(let re=0;re<he;re++)e.texImage2D(s.TEXTURE_2D,re,mt,Et,ie,0,Pt,B,null),Et>>=1,ie>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let Et=s.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ut.parentNode!==Et){Et.appendChild(ut),f.add(T),Et.onpaint=ie=>{let re=ie.changedElements;for(let Nt of f)re.includes(Nt.image)&&(Nt.needsUpdate=!0)},Et.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ut);else{let re=s.RGBA,Nt=s.RGBA,ze=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,re,Nt,ze,ut)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Ft&&Gt){let Et=ne(kt[0]);e.texStorage2D(s.TEXTURE_2D,he,mt,Et.width,Et.height)}for(let Et=0,ie=kt.length;Et<ie;Et++)ft=kt[Et],Ft?q&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Pt,B,ft):e.texImage2D(s.TEXTURE_2D,Et,mt,Pt,B,ft);T.generateMipmaps=!1}else if(Ft){if(Gt){let Et=ne(ut);e.texStorage2D(s.TEXTURE_2D,he,mt,Et.width,Et.height)}q&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,B,ut)}else e.texImage2D(s.TEXTURE_2D,0,mt,Pt,B,ut);I(T)&&T.mipmapsAutoUpdate===!0&&A(Lt),Rt.__version=Bt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function be(L,T,j){if(T.image.length!==6)return;let Lt=se(L,T),gt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let Bt=n.get(gt);if(gt.version!==Bt.__version||Lt===!0){e.activeTexture(s.TEXTURE0+j);let Rt=Be.getPrimaries(Be.workingColorSpace),W=T.colorSpace===bi?null:Be.getPrimaries(T.colorSpace),ut=T.colorSpace===bi||Rt===W?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let Nt=0;Nt<6;Nt++)!Pt&&!B?mt[Nt]=w(T.image[Nt],!0,i.maxCubemapSize):mt[Nt]=B?T.image[Nt].image:T.image[Nt],mt[Nt]=Kt(T,mt[Nt]);let ft=mt[0],kt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),Gt=C(T.internalFormat,kt,Ft,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,he=Bt.__version===void 0||Lt===!0,Et=gt.dataReady,ie=R(T,ft);Vt(s.TEXTURE_CUBE_MAP,T);let re;if(T.isDepthTexture){if(Gt=v(T.format===Ji,T.type),he)if(q)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Gt,ft.width,ft.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Gt,ft.width,ft.height,0,kt,Ft,null)}else if(Pt){q&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Gt,ft.width,ft.height);for(let Nt=0;Nt<6;Nt++){re=mt[Nt].mipmaps;for(let ze=0;ze<re.length;ze++){let mn=re[ze];T.format!==Mi?kt!==null?q?Et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,0,0,mn.width,mn.height,kt,mn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,Gt,mn.width,mn.height,0,mn.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,0,0,mn.width,mn.height,kt,Ft,mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,Gt,mn.width,mn.height,0,kt,Ft,mn.data)}}}else{if(re=T.mipmaps,q&&he){re.length>0&&ie++;let Nt=ne(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Gt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(B){q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,mt[Nt].width,mt[Nt].height,kt,Ft,mt[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Gt,mt[Nt].width,mt[Nt].height,0,kt,Ft,mt[Nt].data);for(let ze=0;ze<re.length;ze++){let Pn=re[ze].image[Nt].image;q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,0,0,Pn.width,Pn.height,kt,Ft,Pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,Gt,Pn.width,Pn.height,0,kt,Ft,Pn.data)}}else{q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,kt,Ft,mt[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Gt,kt,Ft,mt[Nt]);for(let ze=0;ze<re.length;ze++){let mn=re[ze];q?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,0,0,kt,Ft,mn.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,Gt,kt,Ft,mn.image[Nt])}}}I(T)&&T.mipmapsAutoUpdate===!0&&A(s.TEXTURE_CUBE_MAP),Bt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function we(L,T,j,Lt,gt,Bt){let Rt=r.convert(j.format,j.colorSpace),W=r.convert(j.type),ut=C(j.internalFormat,Rt,W,j.normalized,j.colorSpace),Pt=n.get(T),B=n.get(j);if(B.__renderTarget=T,!Pt.__hasExternalTextures){let mt=Math.max(1,T.width>>Bt),ft=Math.max(1,T.height>>Bt);gt===s.TEXTURE_3D||gt===s.TEXTURE_2D_ARRAY?e.texImage3D(gt,Bt,ut,mt,ft,T.depth,0,Rt,W,null):e.texImage2D(gt,Bt,ut,mt,ft,0,Rt,W,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Lt,gt,B.__webglTexture,0,Ge(T)):(gt===s.TEXTURE_2D||gt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Lt,gt,B.__webglTexture,Bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function De(L,T,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let Lt=T.depthTexture,gt=Lt&&Lt.isDepthTexture?Lt.type:null,Bt=v(T.stencilBuffer,gt),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(T),Bt,T.width,T.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(T),Bt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Bt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,L)}else{let Lt=T.textures;for(let gt=0;gt<Lt.length;gt++){let Bt=Lt[gt],Rt=r.convert(Bt.format,Bt.colorSpace),W=r.convert(Bt.type),ut=C(Bt.internalFormat,Rt,W,Bt.normalized,Bt.colorSpace);lt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(T),ut,T.width,T.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(T),ut,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ut,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(L,T,j){let Lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(T.depthTexture);gt.__renderTarget=T;let Bt=Lt?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Bt.width!==T.width||Bt.height!==T.height)&&(Bt.width=T.width,Bt.height=T.height,T.depthTexture.needsUpdate=!0),Lt?bt(T.depthTexture,0):_t(T.depthTexture,0);let Rt=gt.__webglTexture,W=Ge(T),ut=Lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Pt=T.depthTexture.format===Ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xi)lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ut,Rt,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ut,Rt,0);else if(T.depthTexture.format===Ji)lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ut,Rt,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ut,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(L){let T=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Lt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Lt){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Lt.removeEventListener("dispose",gt)};Lt.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=Lt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let Lt=0;Lt<6;Lt++)Ae(T.__webglFramebuffer[Lt],L,Lt);else L.texture.mipmaps.length>0?Ae(T.__webglFramebuffer[0],L,0):Ae(T.__webglFramebuffer,L,0);else if(j){T.__webglDepthbuffer=[];for(let Lt=0;Lt<6;Lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Lt]),T.__webglDepthbuffer[Lt]===void 0)T.__webglDepthbuffer[Lt]=s.createRenderbuffer(),De(T.__webglDepthbuffer[Lt],L,!1);else{let gt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer[Lt];s.bindRenderbuffer(s.RENDERBUFFER,Bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,Bt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),De(T.__webglDepthbuffer,L,!1);else{let gt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,Bt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(L,T,j){let Lt=n.get(L);T!==void 0&&we(Lt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&zt(L)}function xe(L){let T=L.texture,j=n.get(L),Lt=n.get(T);L.addEventListener("dispose",V),k(L);let gt=L.textures,Bt=L.isWebGLCubeRenderTarget===!0,Rt=gt.length>1;if(Rt||(Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture()),Lt.__version=T.version,a.memory.textures++),Bt){j.__webglFramebuffer=[];for(let W=0;W<6;W++)if(T.mipmaps.length>0){j.__webglFramebuffer[W]=[];for(let ut=0;ut<T.mipmaps.length;ut++)j.__webglFramebuffer[W][ut]=s.createFramebuffer()}else j.__webglFramebuffer[W]=s.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let W=0;W<T.mipmaps.length;W++)j.__webglFramebuffer[W]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let W=0,ut=gt.length;W<ut;W++){let Pt=n.get(gt[W]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&lt(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let W=0;W<gt.length;W++){let ut=gt[W];j.__webglColorRenderbuffer[W]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[W]);let Pt=r.convert(ut.format,ut.colorSpace),B=r.convert(ut.type),mt=C(ut.internalFormat,Pt,B,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),ft=Ge(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,mt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,j.__webglColorRenderbuffer[W])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),De(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(s.TEXTURE_CUBE_MAP,Lt.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,T);for(let W=0;W<6;W++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)we(j.__webglFramebuffer[W][ut],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,ut);else we(j.__webglFramebuffer[W],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);I(T)?A(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let W=0,ut=gt.length;W<ut;W++){let Pt=gt[W],B=n.get(Pt),mt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,B.__webglTexture),Vt(mt,Pt),we(j.__webglFramebuffer,L,Pt,s.COLOR_ATTACHMENT0+W,mt,0),I(Pt)&&A(mt)}e.unbindTexture()}else{let W=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(W=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(W,Lt.__webglTexture),Vt(W,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)we(j.__webglFramebuffer[ut],L,T,s.COLOR_ATTACHMENT0,W,ut);else we(j.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,W,0);I(T)?A(W):T.mipmaps.length>0&&s.texParameteri(W,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&zt(L)}function $(L){let T=L.textures;for(let j=0,Lt=T.length;j<Lt;j++){let gt=T[j];if(I(gt)&&gt.mipmapsAutoUpdate===!0){let Bt=D(L),Rt=n.get(gt).__webglTexture;e.bindTexture(Bt,Rt),A(Bt),e.unbindTexture()}}}let Mn=[];function Xe(L){if(L.samples>0){if(lt(L)===!1){let T=L.textures,j=L.width,Lt=L.height,gt=s.COLOR_BUFFER_BIT,Bt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(L),W=T.length>1;if(W)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(gt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(gt|=s.STENCIL_BUFFER_BIT)),W){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,j,Lt,0,0,j,Lt,gt,s.NEAREST),l===!0&&(Mn.length=0,Mn.push(s.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Mn.push(Bt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),W)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,B,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ge(L){return Math.min(i.maxSamples,L.samples)}function lt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Kt(L,T){let j=L.colorSpace,Lt=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Xr&&j!==bi&&(Be.getTransfer(j)===qe?(Lt!==Mi||gt!==Jn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",j)),T}function ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=xt,this.getTextureUnits=wt,this.setTextureUnits=Ut,this.setTexture2D=_t,this.setTexture2DArray=Ct,this.setTexture3D=Mt,this.setTextureCube=bt,this.rebindTextures=Re,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=lt,this.dispose=Q}function i_(s,t){function e(n,i=bi){let r,a=Be.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===hl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return s.BYTE;if(n===lh)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===cl)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===Sn)return s.HALF_FLOAT;if(n===uh)return s.ALPHA;if(n===dh)return s.RGB;if(n===Mi)return s.RGBA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===dl)return s.RED;if(n===fl)return s.RED_INTEGER;if(n===ps)return s.RG;if(n===pl)return s.RG_INTEGER;if(n===ml)return s.RGBA_INTEGER;if(n===Ta||n===Ea||n===Aa||n===Ra)if(a===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Ca||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Hl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Pa||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Ri{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,m=typeof XRWebGLBinding<"u",g=new Fh,x={},w=e.getContextAttributes(),I=null,A=null,D=[],C=[],v=new Qt,R=null,k=null,P=new Fn;P.viewport=new cn;let H=new Fn;H.viewport=new cn;let V=[P,H],K=new il,O=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let _t=D[nt];return _t===void 0&&(_t=new ur,D[nt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(nt){let _t=D[nt];return _t===void 0&&(_t=new ur,D[nt]=_t),_t.getGripSpace()},this.getHand=function(nt){let _t=D[nt];return _t===void 0&&(_t=new ur,D[nt]=_t),_t.getHandSpace()};function it(nt){let _t=C.indexOf(nt.inputSource);if(_t===-1)return;let Ct=D[_t];Ct!==void 0&&(Ct.update(nt.inputSource,nt.frame,c||a),Ct.dispatchEvent({type:nt.type,data:nt.inputSource}))}function et(){i.removeEventListener("select",it),i.removeEventListener("selectstart",it),i.removeEventListener("selectend",it),i.removeEventListener("squeeze",it),i.removeEventListener("squeezestart",it),i.removeEventListener("squeezeend",it),i.removeEventListener("end",et),i.removeEventListener("inputsourceschange",yt);for(let nt=0;nt<D.length;nt++){let _t=C[nt];_t!==null&&(C[nt]=null,D[nt].disconnect(_t))}O=null,Q=null,g.reset();for(let nt in x)delete x[nt];if(t.setRenderTarget(I),u=null,p=null,f=null,i=null,A=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),k!==null){let nt=k.camera;nt.fov=k.fov,nt.zoom=k.zoom,nt.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",it),i.addEventListener("selectstart",it),i.addEventListener("selectend",it),i.addEventListener("squeeze",it),i.addEventListener("squeezestart",it),i.addEventListener("squeezeend",it),i.addEventListener("end",et),i.addEventListener("inputsourceschange",yt),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Mt=null,bt=null;w.depth&&(bt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=w.stencil?Ji:Xi,Mt=w.stencil?Fs:yi);let Ht={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ht),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),A=new _n(p.textureWidth,p.textureHeight,{format:Mi,type:Jn,depthTexture:new qi(p.textureWidth,p.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new _n(u.framebufferWidth,u.framebufferHeight,{format:Mi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function yt(nt){for(let _t=0;_t<nt.removed.length;_t++){let Ct=nt.removed[_t],Mt=C.indexOf(Ct);Mt>=0&&(C[Mt]=null,D[Mt].disconnect(Ct))}for(let _t=0;_t<nt.added.length;_t++){let Ct=nt.added[_t],Mt=C.indexOf(Ct);if(Mt===-1){for(let Ht=0;Ht<D.length;Ht++)if(Ht>=C.length){C.push(Ct),Mt=Ht;break}else if(C[Ht]===null){C[Ht]=Ct,Mt=Ht;break}if(Mt===-1)break}let bt=D[Mt];bt&&bt.connect(Ct)}}function at(nt,_t){_t===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(_t.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let _t=nt.near,Ct=nt.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),K.near=H.near=P.near=_t,K.far=H.far=P.far=Ct,(O!==K.near||Q!==K.far)&&(i.updateRenderState({depthNear:K.near,depthFar:K.far}),O=K.near,Q=K.far),K.layers.mask=nt.layers.mask|6,P.layers.mask=K.layers.mask&-5,H.layers.mask=K.layers.mask&-3;let Mt=nt.parent,bt=K.cameras;at(K,Mt);for(let Ht=0;Ht<bt.length;Ht++)at(bt[Ht],Mt);K.projectionMatrix.copy(P.projectionMatrix),K.projectionMatrixInverse.copy(P.projectionMatrixInverse),k===null&&nt.isPerspectiveCamera&&(k={camera:nt,fov:nt.fov,zoom:nt.zoom}),xt(nt,K,Mt)};function xt(nt,_t,Ct){Ct===null?nt.matrix.copy(_t.matrixWorld):(nt.matrix.copy(Ct.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(_t.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(_t.projectionMatrix),nt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=$r*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function(nt){return x[nt]};let wt=null;function Ut(nt,_t){if(h=_t.getViewerPose(c||a),d=_t,h!==null){let Ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(A,u.framebuffer),t.setRenderTarget(A));let Mt=!1;Ct.length!==K.cameras.length&&(K.cameras.length=0,Mt=!0);for(let It=0;It<Ct.length;It++){let Vt=Ct[It],se=null;if(u!==null)se=u.getViewport(Vt);else{let Ce=f.getViewSubImage(p,Vt);se=Ce.viewport,It===0&&(t.setRenderTargetTextures(A,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(A))}let jt=V[It];jt===void 0&&(jt=new Fn,jt.layers.enable(It),jt.viewport=new cn,V[It]=jt),jt.matrix.fromArray(Vt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Vt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(se.x,se.y,se.width,se.height),It===0&&(K.matrix.copy(jt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Mt===!0&&K.cameras.push(jt)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let It=f.getDepthInformation(Ct[0]);It&&It.isValid&&It.texture&&g.init(It,i.renderState)}if(bt&&bt.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let It=0;It<Ct.length;It++){let Vt=Ct[It].camera;if(Vt){let se=x[Vt];se||(se=new ra,x[Vt]=se);let jt=f.getCameraImage(Vt);se.sourceTexture=jt}}}}for(let Ct=0;Ct<D.length;Ct++){let Mt=C[Ct],bt=D[Ct];Mt!==null&&bt!==void 0&&bt.update(Mt,_t,c||a)}wt&&wt(nt,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),d=null}let dt=new Gd;dt.setAnimationLoop(Ut),this.setAnimationLoop=function(nt){wt=nt},this.dispose=function(){}}},a_=new $e,Qd=new _e;Qd.set(-1,0,0,0,1,0,0,0,1);function o_(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,vh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,w,I,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,A)):x.isMeshMatcapMaterial?(r(g,x),d(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,w,I):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===bn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===bn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let w=t.get(x),I=w.envMap,A=w.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,w,I){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*w,g.scale.value=I*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,w){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===bn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let w=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function l_(s,t,e,n){let i={},r={};function a(w,I){let A=I.program;n.uniformBlockBinding(w,A,i[w.id])}function o(w,I){let A=i[w.id];A===void 0&&(d(w),A=l(w),i[w.id]=A,w.addEventListener("dispose",g));let D=I.program;n.updateUBOMapping(w,D);let C=t.render.frame;r[w.id]!==C&&(c(w),r[w.id]=C)}function l(w){let I=s.createBuffer(),A=w.__size,D=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,A,D),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function c(w){let I=i[w.id],A=w.uniforms,D=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let C=0,v=A.length;C<v;C++){let R=A[C];if(Array.isArray(R))for(let k=0,P=R.length;k<P;k++)h(R[k],C,k,D);else h(R,C,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(w,I,A,D){if(p(w,I,A,D)===!0){let C=w.__offset,v=w.value;if(Array.isArray(v)){let R=0;for(let k=0;k<v.length;k++){let P=v[k],H=m(P,!0);f(P,w.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,w.__data)}}function f(w,I,A){typeof w=="number"||typeof w=="boolean"?I[A]=w:w.isMatrix3?(I[A]=w.elements[0],I[A+1]=w.elements[1],I[A+2]=w.elements[2],I[A+3]=0,I[A+4]=w.elements[3],I[A+5]=w.elements[4],I[A+6]=w.elements[5],I[A+7]=0,I[A+8]=w.elements[6],I[A+9]=w.elements[7],I[A+10]=w.elements[8],I[A+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-A),A):w.toArray(I,A)}function p(w,I,A,D){let C=w.value,v=I+"_"+A;if(Array.isArray(C)){D[v]===void 0&&(D[v]=[]);let R=D[v],k=!1;for(let P=0;P<C.length;P++)u(C[P],R,P)===!0&&(k=!0);return k}return u(C,D,v)}function u(w,I,A){if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:ArrayBuffer.isView(w)?I[A]=w.slice():I[A]=w.clone(),!0;{let D=I[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return I[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(D.equals(w)===!1)return D.copy(w),!0}}return!1}function d(w){let I=w.uniforms,A=0,D=16;for(let v=0,R=I.length;v<R;v++){let k=Array.isArray(I[v])?I[v]:[I[v]];for(let P=0,H=k.length;P<H;P++){let V=k[P],K=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(I[v])||Array.isArray(V.value),Q=A;for(let et=0,yt=K.length;et<yt;et++){let at=K[et],xt=m(at,O),wt=A%D,Ut=wt%xt.boundary,dt=wt+Ut;A+=Ut,dt!==0&&D-dt<xt.storage&&(A+=D-dt),et===0&&(Q=A),A+=xt.storage}let it=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new it((A-Q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q}}let C=A%D;return C>0&&(A+=D-C),w.__size=A,w.__cache={},this}function m(w,I){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(w){let I=w.target;I.removeEventListener("dispose",g),s.deleteBuffer(i[I.id]),delete i[I.id],delete r[I.id]}function x(){for(let w in i)s.deleteBuffer(i[w]);i={},r={}}return{bind:a,update:o,dispose:x}}var c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function h_(){return Ni===null&&(Ni=new ta(c_,16,16,ps,Sn),Ni.name="DFG_LUT",Ni.minFilter=Xn,Ni.magFilter=Xn,Ni.wrapS=Ai,Ni.wrapT=Ai,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Zl=class{constructor(t={}){let{canvas:e=hd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Jn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=u,g=new Set([ml,pl,fl]),x=new Set([Jn,yi,Sr,Fs,hl,ul]),w=new Uint32Array(4),I=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},D=null,C=null,v=[],R=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,H=!1,V=null,K=null,O=null,Q=null;this._outputColorSpace=In;let it=0,et=0,yt=null,at=-1,xt=null,wt=new cn,Ut=new cn,dt=null,nt=new Zt(0),_t=0,Ct=e.width,Mt=e.height,bt=1,Ht=null,ge=null,It=new cn(0,0,Ct,Mt),Vt=new cn(0,0,Ct,Mt),se=!1,jt=new os,Ce=new Bo,ve=!1,be=!1,we=new $e,De=new Y,Ae=new cn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function xe(){return yt===null?bt:1}let $=n;function Mn(E,_){return e.getContext(E,_)}let Xe,Ge,lt,de,Kt,ne,L,T,j,Lt,gt,Bt,Rt,W,ut,Pt,B,mt,ft,kt,Ft,Gt,q;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),$===null){let _="webgl2";if($=Mn(_,E),$===null)throw Mn(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(E){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),me("WebGLRenderer: "+E.message),E}function he(){Xe=new Mg($),Xe.init(),Ft=new i_($,Xe),Ge=new hg($,Xe,t,Ft),lt=new e_($,Xe),Ge.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),K=$.createFramebuffer(),O=$.createFramebuffer(),Q=$.createFramebuffer(),de=new wg($),Kt=new Hx,ne=new n_($,Xe,lt,Kt,Ge,Ft,de),L=new yg(P),T=new Ep($),Gt=new lg($,T),j=new bg($,T,de,Gt),Lt=new Eg($,j,T,Gt,de),mt=new Tg($,Ge,ne),ut=new ug(Kt),gt=new kx(P,L,Xe,Ge,Gt,ut),Bt=new o_(P,Kt),Rt=new Vx,W=new Zx(Xe),B=new og(P,L,lt,Lt,d,l),Pt=new t_(P,Lt,Ge),q=new l_($,de,Ge,lt),ft=new cg($,Xe,de),kt=new Sg($,Xe,de),de.programs=gt.programs,P.capabilities=Ge,P.extensions=Xe,P.properties=Kt,P.renderLists=Rt,P.shadowMap=Pt,P.state=lt,P.info=de}m!==Jn&&(k=new Rg(m,e.width,e.height,o,i,r));let Et=new Oh(P,$);this.xr=Et,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(E){E!==void 0&&(bt=E,this.setSize(Ct,Mt,!1))},this.getSize=function(E){return E.set(Ct,Mt)},this.setSize=function(E,_,y=!0){if(Et.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,Mt=_,e.width=Math.floor(E*bt),e.height=Math.floor(_*bt),y===!0&&(e.style.width=E+"px",e.style.height=_+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,E,_)},this.getDrawingBufferSize=function(E){return E.set(Ct*bt,Mt*bt).floor()},this.setDrawingBufferSize=function(E,_,y){Ct=E,Mt=_,bt=y,e.width=Math.floor(E*y),e.height=Math.floor(_*y),this.setViewport(0,0,E,_)},this.setEffects=function(E){if(m===Jn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let _=0;_<E.length;_++)if(E[_].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(wt)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,_,y,b){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,_,y,b),lt.viewport(wt.copy(It).multiplyScalar(xe()).round())},this.getScissor=function(E){return E.copy(Vt)},this.setScissor=function(E,_,y,b){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,_,y,b),lt.scissor(Ut.copy(Vt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){lt.setScissorTest(se=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,_=!0,y=!0){let b=0;if(E){let M=!1;if(yt!==null){let F=yt.texture.format;M=g.has(F)}if(M){let F=yt.texture.type,U=x.has(F),z=B.getClearColor(),G=B.getClearAlpha(),X=z.r,Z=z.g,rt=z.b;U?(w[0]=X,w[1]=Z,w[2]=rt,w[3]=G,$.clearBufferuiv($.COLOR,0,w)):(I[0]=X,I[1]=Z,I[2]=rt,I[3]=G,$.clearBufferiv($.COLOR,0,I))}else b|=$.COLOR_BUFFER_BIT}_&&(b|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),y&&(b|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&$.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),V=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),B.dispose(),Rt.dispose(),W.dispose(),ne.dispose(),Kt.dispose(),L.dispose(),Lt.dispose(),j.dispose(),Gt.dispose(),q.dispose(),gt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",xs),Et.removeEventListener("sessionend",Si),Vn.stop()};function ie(E){E.preventDefault(),Yr("WebGLRenderer: Context Lost."),H=!0}function re(){Yr("WebGLRenderer: Context Restored."),H=!1;let E=de.autoReset,_=Pt.enabled,y=Pt.autoUpdate,b=Pt.needsUpdate,M=Pt.type;he(),de.autoReset=E,Pt.enabled=_,Pt.autoUpdate=y,Pt.needsUpdate=b,Pt.type=M}function Nt(E){me("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){let _=E.target;_.removeEventListener("dispose",ze),mn(_)}function mn(E){Pn(E),Kt.remove(E)}function Pn(E){let _=Kt.get(E).programs;_!==void 0&&(_.forEach(function(y){gt.releaseProgram(y)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,_,y,b,M,F){_===null&&(_=zt);let U=M.isMesh&&M.matrixWorld.determinantAffine()<0,z=_s(E,_,y,b,M);lt.setMaterial(b,U);let G=y.index,X=1;if(b.wireframe===!0){if(G=j.getWireframeAttribute(y),G===void 0)return;X=2}let Z=y.drawRange,rt=y.attributes.position,st=Z.start*X,St=(Z.start+Z.count)*X;F!==null&&(st=Math.max(st,F.start*X),St=Math.min(St,(F.start+F.count)*X)),G!==null?(st=Math.max(st,0),St=Math.min(St,G.count)):rt!=null&&(st=Math.max(st,0),St=Math.min(St,rt.count));let vt=St-st;if(vt<0||vt===1/0)return;Gt.setup(M,b,z,y,G);let ot,At=ft;if(G!==null&&(ot=T.get(G),At=kt,At.setIndex(ot)),M.isMesh)b.wireframe===!0?(lt.setLineWidth(b.wireframeLinewidth*xe()),At.setMode($.LINES)):At.setMode($.TRIANGLES);else if(M.isLine){let Tt=b.linewidth;Tt===void 0&&(Tt=1),lt.setLineWidth(Tt*xe()),M.isLineSegments?At.setMode($.LINES):M.isLineLoop?At.setMode($.LINE_LOOP):At.setMode($.LINE_STRIP)}else M.isPoints?At.setMode($.POINTS):M.isSprite&&At.setMode($.TRIANGLES);if(M.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))At.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let Tt=M._multiDrawStarts,pt=M._multiDrawCounts,Xt=M._multiDrawCount,Wt=G?T.get(G).bytesPerElement:1,te=Kt.get(b).currentProgram.getUniforms();for(let Yt=0;Yt<Xt;Yt++)te.setValue($,"_gl_DrawID",Yt),At.render(Tt[Yt]/Wt,pt[Yt])}else if(M.isInstancedMesh)At.renderInstances(st,vt,M.count);else if(y.isInstancedBufferGeometry){let Tt=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,pt=Math.min(y.instanceCount,Tt);At.renderInstances(st,vt,pt)}else At.render(st,vt)};function ui(E,_,y,b){V!==null&&E.isNodeMaterial&&V.setObject(b,E),ve===!0&&ut.setState(E,y,!1),E.transparent===!0&&E.side===Cn&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,xn(E,_,b),E.side=ds,E.needsUpdate=!0,xn(E,_,b),E.side=Cn):xn(E,_,b)}this.compile=function(E,_,y=null){y===null&&(y=E),V!==null&&V.renderStart(E,_,y),C=W.get(y),C.init(_),R.push(C),y.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),E!==y&&E.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),C.setupLights(),V!==null&&V.updateLights(C.state.lightsArray),be=this.localClippingEnabled,ve=ut.init(this.clippingPlanes,be),ve===!0&&ut.setGlobalState(this.clippingPlanes,_),V!==null&&Pt.render(C.state.shadowsArray,y,_);let b=new Set;return E.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let F=M.material;if(F)if(Array.isArray(F))for(let U=0;U<F.length;U++){let z=F[U];ui(z,y,_,M),b.add(z)}else ui(F,y,_,M),b.add(F)}),C=R.pop(),V!==null&&V.renderEnd(),b},this.compileAsync=function(E,_,y=null){let b=this.compile(E,_,y);return new Promise(M=>{function F(){if(b.forEach(function(U){let G=Kt.get(U).currentProgram;(G===void 0||G.isReady())&&b.delete(U)}),b.size===0){M(E);return}setTimeout(F,10)}Xe.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let En=null;function $n(E){En&&En(E)}function xs(){Vn.stop()}function Si(){Vn.start()}let Vn=new Gd;Vn.setAnimationLoop($n),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(E){En=E,Et.setAnimationLoop(E),E===null?Vn.stop():Vn.start()},Et.addEventListener("sessionstart",xs),Et.addEventListener("sessionend",Si),this.render=function(E,_){if(_!==void 0&&_.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(E,_);let y=Et.enabled===!0&&Et.isPresenting===!0,b=k!==null&&(yt===null||y)&&k.begin(P,yt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(_),_=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,_,yt),C=W.get(E,R.length),C.init(_),C.state.textureUnits=ne.getTextureUnits(),R.push(C),we.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?Ce.setFromArrayCamera(_):jt.setFromProjectionMatrix(we,li,_.reversedDepth),be=this.localClippingEnabled,ve=ut.init(this.clippingPlanes,be),D=Rt.get(E,v.length),D.init(),v.push(D),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let U=P.xr.getDepthSensingMesh();U!==null&&ji(U,_,-1/0,P.sortObjects)}ji(E,_,0,P.sortObjects),D.finish(),V!==null&&V.updateLights(C.state.lightsArray),P.sortObjects===!0&&D.sort(Ht,ge),Re=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Re&&B.addToRenderList(D,E),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ut.beginShadows();let M=C.state.shadowsArray;if(Pt.render(M,E,_),ve===!0&&ut.endShadows(),(b&&k.hasRenderPass())===!1){let U=D.opaque,z=D.transmissive;if(C.setupLights(),_.isArrayCamera){let G=_.cameras;if(z.length>0)for(let X=0,Z=G.length;X<Z;X++){let rt=G[X];nn(U,z,E,rt)}Re&&B.render(E);for(let X=0,Z=G.length;X<Z;X++){let rt=G[X];Kn(D,E,rt,rt.viewport)}}else z.length>0&&nn(U,z,E,_),Re&&B.render(E),Kn(D,E,_)}yt!==null&&et===0&&(ne.updateMultisampleRenderTarget(yt),ne.updateRenderTargetMipmap(yt)),b&&k.end(P),E.isScene===!0&&E.onAfterRender(P,E,_),Gt.resetDefaultState(),at=-1,xt=null,R.pop(),R.length>0?(C=R[R.length-1],ne.setTextureUnits(C.state.textureUnits),ve===!0&&ut.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?D=v[v.length-1]:D=null,V!==null&&V.renderEnd()};function ji(E,_,y,b){if(E.visible===!1)return;if(E.layers.test(_.layers)){if(E.isGroup)y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(_);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){let U=_.isArrayCamera?Ce:jt;if(!E.frustumCulled||E.intersectsFrustum(U)){b&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(we);let z=Lt.update(E),G=E.material;G.visible&&D.push(E,z,G,y,Ae.z,null,_)}}else if(E.isMesh||E.isLine||E.isPoints){let U=_.isArrayCamera?Ce:jt;if(!E.frustumCulled||E.intersectsFrustum(U)){let z=Lt.update(E),G=E.material;if(b&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(z.boundingSphere===null&&z.computeBoundingSphere(),Ae.copy(z.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(we)),Array.isArray(G)){let X=z.groups;for(let Z=0,rt=X.length;Z<rt;Z++){let st=X[Z],St=G[st.materialIndex];St&&St.visible&&D.push(E,z,St,y,Ae.z,st,_)}}else G.visible&&D.push(E,z,G,y,Ae.z,null,_)}}}let F=E.children;for(let U=0,z=F.length;U<z;U++)ji(F[U],_,y,b)}function Kn(E,_,y,b){let{opaque:M,transmissive:F,transparent:U}=E;C.setupLightsView(y),ve===!0&&ut.setGlobalState(P.clippingPlanes,y),b&&lt.viewport(wt.copy(b)),M.length>0&&Ke(M,_,y),F.length>0&&Ke(F,_,y),U.length>0&&Ke(U,_,y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function nn(E,_,y,b){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[b.id]===void 0){let st=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[b.id]=new _n(1,1,{generateMipmaps:!0,type:st?Sn:Jn,minFilter:Zi,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let F=C.state.transmissionRenderTarget[b.id],U=b.viewport||wt;F.setSize(U.z*P.transmissionResolutionScale,U.w*P.transmissionResolutionScale);let z=P.getRenderTarget(),G=P.getActiveCubeFace(),X=P.getActiveMipmapLevel();P.setRenderTarget(F),P.getClearColor(nt),_t=P.getClearAlpha(),_t<1&&P.setClearColor(16777215,.5),P.clear(),Re&&B.render(y);let Z=P.toneMapping;P.toneMapping=Di;let rt=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),C.setupLightsView(b),ve===!0&&ut.setGlobalState(P.clippingPlanes,b),Ke(E,y,b),ne.updateMultisampleRenderTarget(F),ne.updateRenderTargetMipmap(F),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let St=0,vt=_.length;St<vt;St++){let ot=_[St],{object:At,geometry:Tt,material:pt,group:Xt}=ot;if(pt.side===Cn&&At.layers.test(b.layers)){let Wt=pt.side;pt.side=bn,pt.needsUpdate=!0,Zn(At,y,b,Tt,pt,Xt),pt.side=Wt,pt.needsUpdate=!0,st=!0}}st===!0&&(ne.updateMultisampleRenderTarget(F),ne.updateRenderTargetMipmap(F))}P.setRenderTarget(z,G,X),P.setClearColor(nt,_t),rt!==void 0&&(b.viewport=rt),P.toneMapping=Z}function Ke(E,_,y){let b=_.isScene===!0?_.overrideMaterial:null;for(let M=0,F=E.length;M<F;M++){let U=E[M],{object:z,geometry:G,group:X}=U,Z=U.material;Z.allowOverride===!0&&b!==null&&(Z=b),z.layers.test(y.layers)&&Zn(z,_,y,G,Z,X)}}function Zn(E,_,y,b,M,F){V!==null&&M.isNodeMaterial&&V.setObject(E,M),E.onBeforeRender(P,_,y,b,M,F),E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),M.onBeforeRender(P,_,y,b,E,F),M.transparent===!0&&M.side===Cn&&M.forceSinglePass===!1?(M.side=bn,M.needsUpdate=!0,P.renderBufferDirect(y,_,b,M,E,F),M.side=ds,M.needsUpdate=!0,P.renderBufferDirect(y,_,b,M,E,F),M.side=Cn):P.renderBufferDirect(y,_,b,M,E,F),E.onAfterRender(P,_,y,b,M,F)}function wi(E){let _=0;for(let y of E)y.texture!==null&&_++;return _}function xn(E,_,y){_.isScene!==!0&&(_=zt);let b=Kt.get(E),M=C.state.lights,F=C.state.shadowsArray,U=M.state.version,z=gt.getParameters(E,M.state,F,_,y,C.state.lightProbeGridArray),G=gt.getProgramCacheKey(z),X=b.programs;b.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?_.environment:null,b.fog=_.fog;let Z=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;b.envMap=L.get(E.envMap||b.environment,Z),b.envMapRotation=b.environment!==null&&E.envMap===null?_.environmentRotation:E.envMapRotation,X===void 0&&(E.addEventListener("dispose",ze),X=new Map,b.programs=X,b.programVariants=new Map);let rt=X.get(G);if(rt!==void 0){if(b.currentProgram===rt&&b.lightsStateVersion===U)return Fi(E,z),rt}else z.uniforms=gt.getUniforms(E),V!==null&&E.isNodeMaterial&&V.build(E,y,z),E.onBeforeCompile(z,P),rt=gt.acquireProgram(z,G),X.set(G,rt),b.uniforms=z.uniforms;let st=b.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(st.clippingPlanes=ut.uniform),Fi(E,z),b.needsLights=di(E),b.lightsStateVersion=U,b.needsLights&&(st.ambientLightColor.value=M.state.ambient,st.lightProbe.value=M.state.probe,st.sunLights.value=M.state.sun,st.sunLightShadows.value=M.state.sunShadow,st.directionalLights.value=M.state.directional,st.directionalLightShadows.value=M.state.directionalShadow,st.spotLights.value=M.state.spot,st.spotLightShadows.value=M.state.spotShadow,st.rectAreaLights.value=M.state.rectArea,st.ltc_1.value=M.state.rectAreaLTC1,st.ltc_2.value=M.state.rectAreaLTC2,st.pointLights.value=M.state.point,st.pointLightShadows.value=M.state.pointShadow,st.hemisphereLights.value=M.state.hemi,st.sunShadowMatrix.value=M.state.sunShadowMatrix,st.sunShadowCascade.value=M.state.sunShadowCascade,st.directionalShadowMatrix.value=M.state.directionalShadowMatrix,st.spotLightMatrix.value=M.state.spotLightMatrix,st.spotLightMap.value=M.state.spotLightMap,st.pointShadowMatrix.value=M.state.pointShadowMatrix),b.numLightProbeGrids=wi(C.state.lightProbeGridArray),b.currentProgram=rt,b.uniformsList=null,rt}function sn(E,_,y,b,M){let F=Kt.get(E),U=F.currentProgram.id+","+b+","+M,z=F.programVariants.get(U);return z===void 0?(z=xn(E,_,y),F.programVariants.set(U,z)):(F.currentProgram=z,F.uniformsList=null,F.outputColorSpace=b,F.toneMapping=M),z}function Lr(E){if(E.uniformsList===null){let _=E.currentProgram.getUniforms();E.uniformsList=wr.seqWithValue(_.seq,E.uniforms)}return E.uniformsList}function Fi(E,_){let y=Kt.get(E);y.outputColorSpace=_.outputColorSpace,y.batching=_.batching,y.batchingColor=_.batchingColor,y.instancing=_.instancing,y.instancingColor=_.instancingColor,y.instancingMorph=_.instancingMorph,y.skinning=_.skinning,y.morphTargets=_.morphTargets,y.morphNormals=_.morphNormals,y.morphColors=_.morphColors,y.morphTargetsCount=_.morphTargetsCount,y.numClippingPlanes=_.numClippingPlanes,y.numIntersection=_.numClipIntersection,y.vertexAlphas=_.vertexAlphas,y.vertexTangents=_.vertexTangents,y.toneMapping=_.toneMapping}function _s(E,_,y,b,M){_.isScene!==!0&&(_=zt),ne.resetTextureUnits();let F=_.fog,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?_.environment:null,z=yt===null?P.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Be.workingColorSpace,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,X=L.get(b.envMap||U,G),Z=b.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,rt=!!y.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),st=!!y.morphAttributes.position,St=!!y.morphAttributes.normal,vt=!!y.morphAttributes.color,ot=Di;b.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(ot=P.toneMapping);let At=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,Tt=At!==void 0?At.length:0,pt=Kt.get(b),Xt=C.state.lights;if(ve===!0&&(be===!0||E!==xt)){let ke=E===xt&&b.id===at;ut.setState(b,E,ke)}let Wt=!1,te=!1;b.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==Xt.state.version||M.isBatchedMesh&&pt.batching===!1||!M.isBatchedMesh&&pt.batching===!0||M.isBatchedMesh&&pt.batchingColor===!0&&M._colorsTexture===null||M.isBatchedMesh&&pt.batchingColor===!1&&M._colorsTexture!==null||M.isInstancedMesh&&pt.instancing===!1||!M.isInstancedMesh&&pt.instancing===!0||M.isSkinnedMesh&&pt.skinning===!1||!M.isSkinnedMesh&&pt.skinning===!0||M.isInstancedMesh&&pt.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&pt.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&pt.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&pt.instancingMorph===!1&&M.morphTexture!==null||pt.envMap!==X||b.fog===!0&&pt.fog!==F||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==ut.numPlanes||pt.numIntersection!==ut.numIntersection)||pt.vertexAlphas!==Z||pt.vertexTangents!==rt||pt.morphTargets!==st||pt.morphNormals!==St||pt.morphColors!==vt||pt.morphTargetsCount!==Tt||pt.numLightProbeGrids!==wi(C.state.lightProbeGridArray)?Wt=!0:(pt.outputColorSpace!==z||pt.toneMapping!==ot)&&(te=!0):(Wt=!0,pt.__version=b.version);let Yt=pt.currentProgram;(Wt===!0||te===!0)&&(Yt=te===!0?sn(b,_,M,z,ot):xn(b,_,M),V&&b.isNodeMaterial&&V.onUpdateProgram(b,Yt,pt));let ye=!1,fe=!1,Ne=!1,ee=Yt.getUniforms(),Ve=pt.uniforms;if(lt.useProgram(Yt.program)&&(ye=!0,fe=!0,Ne=!0),b.id!==at&&(at=b.id,fe=!0),ye||xt!==E){lt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ee.setValue($,"projectionMatrix",E.projectionMatrix),ee.setValue($,"viewMatrix",E.matrixWorldInverse);let Se=ee.map.cameraPosition;Se!==void 0&&Se.setValue($,De.setFromMatrixPosition(E.matrixWorld)),Ge.logarithmicDepthBuffer&&ee.setValue($,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&ee.setValue($,"isOrthographic",E.isOrthographicCamera===!0),xt!==E&&(xt=E,fe=!0,Ne=!0)}if(pt.needsLights&&(Xt.state.sunShadowMap.length>0&&ee.setValue($,"sunShadowMap",Xt.state.sunShadowMap,ne),Xt.state.directionalShadowMap.length>0&&ee.setValue($,"directionalShadowMap",Xt.state.directionalShadowMap,ne),Xt.state.spotShadowMap.length>0&&ee.setValue($,"spotShadowMap",Xt.state.spotShadowMap,ne),Xt.state.pointShadowMap.length>0&&ee.setValue($,"pointShadowMap",Xt.state.pointShadowMap,ne)),M.isSkinnedMesh){ee.setOptional($,M,"bindMatrix"),ee.setOptional($,M,"bindMatrixInverse");let ke=M.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ee.setValue($,"boneTexture",ke.boneTexture,ne))}M.isBatchedMesh&&(ee.setOptional($,M,"batchingTexture"),ee.setValue($,"batchingTexture",M._matricesTexture,ne),ee.setOptional($,M,"batchingIdTexture"),ee.setValue($,"batchingIdTexture",M._indirectTexture,ne),ee.setOptional($,M,"batchingColorTexture"),M._colorsTexture!==null&&ee.setValue($,"batchingColorTexture",M._colorsTexture,ne));let gn=y.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&mt.update(M,y,Yt),(fe||pt.receiveShadow!==M.receiveShadow)&&(pt.receiveShadow=M.receiveShadow,ee.setValue($,"receiveShadow",M.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&_.environment!==null&&(Ve.envMapIntensity.value=_.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=h_()),fe){if(ee.setValue($,"toneMappingExposure",P.toneMappingExposure),pt.needsLights&&Oi(Ve,Ne),F&&b.fog===!0&&Bt.refreshFogUniforms(Ve,F),Bt.refreshMaterialUniforms(Ve,b,bt,Mt,C.state.transmissionRenderTarget[E.id]),pt.needsLights&&pt.numLightProbeGrids>0){let ke=A,Se=0;for(let Pe of C.state.lightProbeGridArray)Pe.texture!==null&&(ke.textures[Se]=Pe.texture,ke.min[Se]=Pe.boundingBox.min,ke.max[Se]=Pe.boundingBox.max,ke.resolution[Se]=Pe.resolution,Se++);for(let Pe in ke)ke[Pe].length=Se;Ve.probesSH.value=ke.textures,Ve.probesMin.value=ke.min,Ve.probesMax.value=ke.max,Ve.probesResolution.value=ke.resolution}wr.upload($,Lr(pt),Ve,ne)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(wr.upload($,Lr(pt),Ve,ne),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&ee.setValue($,"center",M.center),ee.setValue($,"modelViewMatrix",M.modelViewMatrix),ee.setValue($,"normalMatrix",M.normalMatrix),ee.setValue($,"modelMatrix",M.matrixWorld),b.uniformsGroups!==void 0){let ke=b.uniformsGroups;for(let Se=0,Pe=ke.length;Se<Pe;Se++){let Dn=ke[Se];q.update(Dn,Yt),q.bind(Dn,Yt)}}return Yt}function Oi(E,_){E.ambientLightColor.needsUpdate=_,E.lightProbe.needsUpdate=_,E.sunLights.needsUpdate=_,E.sunLightShadows.needsUpdate=_,E.directionalLights.needsUpdate=_,E.directionalLightShadows.needsUpdate=_,E.pointLights.needsUpdate=_,E.pointLightShadows.needsUpdate=_,E.spotLights.needsUpdate=_,E.spotLightShadows.needsUpdate=_,E.rectAreaLights.needsUpdate=_,E.hemisphereLights.needsUpdate=_}function di(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return yt},this.setRenderTargetTextures=function(E,_,y){let b=Kt.get(E);b.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Kt.get(E.texture).__webglTexture=_,Kt.get(E.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:y,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,_){let y=Kt.get(E);y.__webglFramebuffer=_,y.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(E,_=0,y=0){yt=E,it=_,et=y;let b=null,M=!1,F=!1;if(E){let z=Kt.get(E);if(z.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer($.FRAMEBUFFER,z.__webglFramebuffer),wt.copy(E.viewport),Ut.copy(E.scissor),dt=E.scissorTest,lt.viewport(wt),lt.scissor(Ut),lt.setScissorTest(dt),at=-1;return}else if(z.__webglFramebuffer===void 0)ne.setupRenderTarget(E);else if(z.__hasExternalTextures)ne.rebindTextures(E,Kt.get(E.texture).__webglTexture,Kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Z=E.depthTexture;if(z.__boundDepthTexture!==Z){if(Z!==null&&Kt.has(Z)&&(E.width!==Z.image.width||E.height!==Z.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(E)}}let G=E.texture;(G.isData3DTexture||G.isDataArrayTexture||G.isCompressedArrayTexture)&&(F=!0);let X=Kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(X[_])?b=X[_][y]:b=X[_],M=!0):E.samples>0&&ne.useMultisampledRTT(E)===!1?b=Kt.get(E).__webglMultisampledFramebuffer:Array.isArray(X)?b=X[y]:b=X,wt.copy(E.viewport),Ut.copy(E.scissor),dt=E.scissorTest}else wt.copy(It).multiplyScalar(bt).floor(),Ut.copy(Vt).multiplyScalar(bt).floor(),dt=se;if(y!==0&&(b=K),lt.bindFramebuffer($.FRAMEBUFFER,b)&&lt.drawBuffers(E,b),lt.viewport(wt),lt.scissor(Ut),lt.setScissorTest(dt),M){let z=Kt.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+_,z.__webglTexture,y)}else if(F){let z=_;for(let G=0;G<E.textures.length;G++){let X=Kt.get(E.textures[G]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+G,X.__webglTexture,y,z)}}else if(E!==null&&y!==0){let z=Kt.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,z.__webglTexture,y)}at=-1};function Qn(E){let _=Kt.get(E);return(_.__readFormat!==E.format||_.__readType!==E.type)&&(_.__readFormat=E.format,_.__readType=E.type,_.__formatReadable=Ge.textureFormatReadable(E.format),_.__typeReadable=Ge.textureTypeReadable(E.type)),_}this.readRenderTargetPixels=function(E,_,y,b,M,F,U,z=0){if(!(E&&E.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let G=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&U!==void 0&&(G=G[U],Array.isArray(G)&&(G=G[0])),G){lt.bindFramebuffer($.FRAMEBUFFER,G);try{let X=E.textures[z],Z=X.format,rt=X.type;E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+z);let st=Qn(X);if(st.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=E.width-b&&y>=0&&y<=E.height-M&&$.readPixels(_,y,b,M,Ft.convert(Z),Ft.convert(rt),F)}finally{let X=yt!==null?Kt.get(yt).__webglFramebuffer:null;lt.bindFramebuffer($.FRAMEBUFFER,X)}}},this.readRenderTargetPixelsAsync=async function(E,_,y,b,M,F,U,z=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let G=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&U!==void 0&&(G=G[U],Array.isArray(G)&&(G=G[0])),G)if(_>=0&&_<=E.width-b&&y>=0&&y<=E.height-M){lt.bindFramebuffer($.FRAMEBUFFER,G);let X=E.textures[z],Z=X.format,rt=X.type;E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+z);let st=Qn(X);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,St),$.bufferData($.PIXEL_PACK_BUFFER,F.byteLength,$.STREAM_READ),$.readPixels(_,y,b,M,Ft.convert(Z),Ft.convert(rt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let vt=yt!==null?Kt.get(yt).__webglFramebuffer:null;lt.bindFramebuffer($.FRAMEBUFFER,vt);let ot=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await dd($,ot,4),$.bindBuffer($.PIXEL_PACK_BUFFER,St),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,F),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(St),$.deleteSync(ot),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,_=null,y=0){let b=Math.pow(2,-y),M=Math.floor(E.image.width*b),F=Math.floor(E.image.height*b),U=_!==null?_.x:0,z=_!==null?_.y:0;ne.setTexture2D(E,0),$.copyTexSubImage2D($.TEXTURE_2D,y,0,0,U,z,M,F),lt.unbindTexture()},this.copyTextureToTexture=function(E,_,y=null,b=null,M=0,F=0){let U,z,G,X,Z,rt,st,St,vt,ot=E.isCompressedTexture?E.mipmaps[F]:E.image;if(y!==null)U=y.max.x-y.min.x,z=y.max.y-y.min.y,G=y.isBox3?y.max.z-y.min.z:1,X=y.min.x,Z=y.min.y,rt=y.isBox3?y.min.z:0;else{let ee=Math.pow(2,-M);U=Math.floor(ot.width*ee),z=Math.floor(ot.height*ee),E.isDataArrayTexture?G=ot.depth:E.isData3DTexture?G=Math.floor(ot.depth*ee):G=1,X=0,Z=0,rt=0}b!==null?(st=b.x,St=b.y,vt=b.z):(st=0,St=0,vt=0);let At=Ft.convert(_.format),Tt=Ft.convert(_.type),pt;_.isData3DTexture?(ne.setTexture3D(_,0),pt=$.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(ne.setTexture2DArray(_,0),pt=$.TEXTURE_2D_ARRAY):(ne.setTexture2D(_,0),pt=$.TEXTURE_2D),lt.activeTexture($.TEXTURE0),lt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,_.flipY),lt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),lt.pixelStorei($.UNPACK_ALIGNMENT,_.unpackAlignment);let Xt=lt.getParameter($.UNPACK_ROW_LENGTH),Wt=lt.getParameter($.UNPACK_IMAGE_HEIGHT),te=lt.getParameter($.UNPACK_SKIP_PIXELS),Yt=lt.getParameter($.UNPACK_SKIP_ROWS),ye=lt.getParameter($.UNPACK_SKIP_IMAGES);lt.pixelStorei($.UNPACK_ROW_LENGTH,ot.width),lt.pixelStorei($.UNPACK_IMAGE_HEIGHT,ot.height),lt.pixelStorei($.UNPACK_SKIP_PIXELS,X),lt.pixelStorei($.UNPACK_SKIP_ROWS,Z),lt.pixelStorei($.UNPACK_SKIP_IMAGES,rt);let fe=E.isDataArrayTexture||E.isData3DTexture,Ne=_.isDataArrayTexture||_.isData3DTexture;if(E.isDepthTexture){let ee=Kt.get(E),Ve=Kt.get(_),gn=Kt.get(ee.__renderTarget),ke=Kt.get(Ve.__renderTarget);lt.bindFramebuffer($.READ_FRAMEBUFFER,gn.__webglFramebuffer),lt.bindFramebuffer($.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Se=0;Se<G;Se++)fe&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Kt.get(E).__webglTexture,M,rt+Se),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Kt.get(_).__webglTexture,F,vt+Se)),$.blitFramebuffer(X,Z,X+U,Z+z,st,St,st+U,St+z,$.DEPTH_BUFFER_BIT,$.NEAREST);lt.bindFramebuffer($.READ_FRAMEBUFFER,null),lt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(M!==0||E.isRenderTargetTexture||Kt.has(E)){let ee=Kt.get(E),Ve=Kt.get(_);lt.bindFramebuffer($.READ_FRAMEBUFFER,O),lt.bindFramebuffer($.DRAW_FRAMEBUFFER,Q);for(let gn=0;gn<G;gn++)fe?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.__webglTexture,M,rt+gn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ee.__webglTexture,M),Ne?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ve.__webglTexture,F,vt+gn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ve.__webglTexture,F),M!==0?$.blitFramebuffer(X,Z,X+U,Z+z,st,St,st+U,St+z,$.COLOR_BUFFER_BIT,$.NEAREST):Ne?$.copyTexSubImage3D(pt,F,st,St,vt+gn,X,Z,U,z):$.copyTexSubImage2D(pt,F,st,St,X,Z,U,z);lt.bindFramebuffer($.READ_FRAMEBUFFER,null),lt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ne?E.isDataTexture||E.isData3DTexture?$.texSubImage3D(pt,F,st,St,vt,U,z,G,At,Tt,ot.data):_.isCompressedArrayTexture?$.compressedTexSubImage3D(pt,F,st,St,vt,U,z,G,At,ot.data):$.texSubImage3D(pt,F,st,St,vt,U,z,G,At,Tt,ot):E.isDataTexture?$.texSubImage2D($.TEXTURE_2D,F,st,St,U,z,At,Tt,ot.data):E.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,F,st,St,ot.width,ot.height,At,ot.data):$.texSubImage2D($.TEXTURE_2D,F,st,St,U,z,At,Tt,ot);lt.pixelStorei($.UNPACK_ROW_LENGTH,Xt),lt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Wt),lt.pixelStorei($.UNPACK_SKIP_PIXELS,te),lt.pixelStorei($.UNPACK_SKIP_ROWS,Yt),lt.pixelStorei($.UNPACK_SKIP_IMAGES,ye),F===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&$.generateMipmap(pt),lt.unbindTexture()},this.initRenderTarget=function(E){Kt.get(E).__webglFramebuffer===void 0&&ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ne.setTextureCube(E,0):E.isData3DTexture?ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ne.setTexture2DArray(E,0):ne.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){it=0,et=0,yt=null,lt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},u_=new Is(-1,1,1,-1,0,1),Bh=class extends Je{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},d_=new Bh,gs=class{constructor(t){this._mesh=new le(d_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ql=class extends ii{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ki.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new gs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oa=class extends ii{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},jl=class extends ii{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var tc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Qt);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ql(Ar),this.copyPass.material.blending=$i,this.timer=new xa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oa!==void 0&&(a instanceof Oa?n=!0:a instanceof jl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ec=class extends ii{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Zt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var jd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Rr=class s extends ii{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Qt(t.x,t.y):new Qt(256,256),this.clearColor=new Zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new _n(r,a,{type:Sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new _n(r,a,{type:Sn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=jd;this.highPassUniforms=Ki.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Qt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ki.clone(Ar.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:Ar.vertexShader,fragmentShader:Ar.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Zt,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new gs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Qt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new hn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Qt(.5,.5)},direction:{value:new Qt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new hn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Rr.BlurDirectionX=new Qt(1,0);Rr.BlurDirectionY=new Qt(0,1);var Ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var nc=class extends ii{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ki.clone(Ba.uniforms),this.material=new xr({name:Ba.name,uniforms:this.uniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader}),this._fsQuad=new gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ma&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ce=(s,t,e)=>s<t?t:s>e?e:s,He=(s,t,e)=>s+(t-s)*e,dn=(s,t,e)=>{let n=ce((e-s)/(t-s),0,1);return n*n*(3-2*n)},Le=Math.PI*2,Cr=(s,t)=>{let e=(t-s)%Le;return e>Math.PI&&(e-=Le),e<-Math.PI&&(e+=Le),e},Qi=Math.hypot;function si(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function sc(s){let t=si(s),e=new Uint8Array(512),n=new Float32Array(256);for(let o=0;o<256;o++)e[o]=o,n[o]=t()*2-1;for(let o=255;o>0;o--){let l=t()*(o+1)|0,c=e[o];e[o]=e[l],e[l]=c}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*o*(o*(o*6-15)+10);function r(o,l){let c=Math.floor(o),h=Math.floor(l),f=o-c,p=l-h,u=c&255,d=h&255,m=n[e[e[u]+d]],g=n[e[e[u+1]+d]],x=n[e[e[u]+d+1]],w=n[e[e[u+1]+d+1]],I=i(f),A=i(p);return He(He(m,g,I),He(x,w,I),A)}function a(o,l,c=4,h=2.03,f=.5){let p=0,u=1,d=1,m=0;for(let g=0;g<c;g++)p+=r(o*d+g*17.3,l*d-g*9.1)*u,m+=u,u*=f,d*=h;return p/m}return{n2:r,fbm:a}}var ic=new Zt;function un(s){return ic.set(s),[ic.r,ic.g,ic.b]}var Qe=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}get vc(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=0,c=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o[0],o[1],o[2]),this.uv.push(l,c),this.vc-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}box(t,e,n,i,r,a,o,l,c=0){let h=typeof l=="string"?un(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2,d=r/2,m=a/2,g=(I,A,D)=>[t+I*f+D*p,e+A,n-I*p+D*f],x=(I,A,D)=>[I*f+D*p,A,-I*p+D*f],w=[[[u,-d,-m],[u,-d,m],[u,d,m],[u,d,-m],[1,0,0],a,r],[[-u,-d,m],[-u,-d,-m],[-u,d,-m],[-u,d,m],[-1,0,0],a,r],[[-u,d,-m],[u,d,-m],[u,d,m],[-u,d,m],[0,1,0],i,a],[[-u,-d,m],[u,-d,m],[u,-d,-m],[-u,-d,-m],[0,-1,0],i,a],[[u,-d,m],[-u,-d,m],[-u,d,m],[u,d,m],[0,0,1],i,r],[[-u,-d,-m],[u,-d,-m],[u,d,-m],[-u,d,-m],[0,0,-1],i,r]];for(let[I,A,D,C,v,R,k]of w){let P=x(...v),H=c?1/c:0,V=[I,A,D,C].map((K,O)=>{let Q=g(...K);return this.vert(Q[0],Q[1],Q[2],P[0],P[1],P[2],h,[0,R*H,R*H,0][O],[0,0,k*H,k*H][O])});this.quad(V[0],V[3],V[2],V[1])}}cyl(t,e,n,i,r,a,o,l,c=!0){let h=typeof l=="string"?un(l):l,f=this.vc,p=(i-r)/a,u=1/Math.hypot(1,p);for(let d=0;d<=o;d++){let m=d/o*Le,g=Math.cos(m),x=Math.sin(m);this.vert(t+g*i,e,n+x*i,g*u,p*u,x*u,h,d/o,0),this.vert(t+g*r,e+a,n+x*r,g*u,p*u,x*u,h,d/o,1)}for(let d=0;d<o;d++){let m=f+d*2;this.quad(m,m+2,m+3,m+1)}if(c&&r>.001){let d=this.vert(t,e+a,n,0,1,0,h);for(let m=0;m<o;m++){let g=m/o*Le,x=(m+1)/o*Le,w=this.vert(t+Math.cos(g)*r,e+a,n+Math.sin(g)*r,0,1,0,h),I=this.vert(t+Math.cos(x)*r,e+a,n+Math.sin(x)*r,0,1,0,h);this.tri(d,I,w)}}}blob(t,e,n,i,r,a,o,l=1,c=7,h=.22){let f=typeof o=="string"?un(o):o,p=si(l*977+13),u=Math.max(3,c-2),d=this.vc,m=[];for(let g=0;g<=u;g++)for(let x=0;x<c;x++){let w=g/u*Math.PI,I=x/c*Le,A=1+(p()-.5)*h*(g===0||g===u?0:1);m.push([t+Math.sin(w)*Math.cos(I)*i*A,e+Math.cos(w)*r*A,n+Math.sin(w)*Math.sin(I)*a*A])}for(let g=0;g<u;g++)for(let x=0;x<c;x++){let w=g*c+x,I=g*c+(x+1)%c,A=(g+1)*c+(x+1)%c,D=(g+1)*c+x,C=[m[w],m[I],m[A],m[D]],v=[C[1][0]-C[0][0],C[1][1]-C[0][1],C[1][2]-C[0][2]],R=[C[3][0]-C[0][0],C[3][1]-C[0][1],C[3][2]-C[0][2]],k=v[1]*R[2]-v[2]*R[1],P=v[2]*R[0]-v[0]*R[2],H=v[0]*R[1]-v[1]*R[0],V=Math.hypot(k,P,H)||1;k/=V,P/=V,H/=V;let K=(m[w][0]-t)*k+(m[w][1]-e)*P+(m[w][2]-n)*H;K<0&&(k=-k,P=-P,H=-H);let O=C.map(Q=>this.vert(Q[0],Q[1],Q[2],k,P,H,f));K<0?this.quad(O[3],O[2],O[1],O[0]):this.quad(O[0],O[1],O[2],O[3])}}roof(t,e,n,i,r,a,o,l,c=.5){let h=typeof l=="string"?un(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2+c,d=r/2+c,m=i>=r,g=(k,P,H)=>[t+k*f+H*p,e+P,n-k*p+H*f],x=m?[-u,a,0]:[0,a,-d],w=m?[u,a,0]:[0,a,d],I=[-u,0,-d],A=[u,0,-d],D=[u,0,d],C=[-u,0,d],v=[t,e+a/3,n],R=(k,P,H)=>{let V=g(...k),K=g(...P),O=g(...H),Q=(K[1]-V[1])*(O[2]-V[2])-(K[2]-V[2])*(O[1]-V[1]),it=(K[2]-V[2])*(O[0]-V[0])-(K[0]-V[0])*(O[2]-V[2]),et=(K[0]-V[0])*(O[1]-V[1])-(K[1]-V[1])*(O[0]-V[0]);if(Q*(V[0]-v[0])+it*(V[1]-v[1])+et*(V[2]-v[2])<0){let at=K;K=O,O=at,Q=-Q,it=-it,et=-et}let yt=Math.hypot(Q,it,et)||1;Q/=yt,it/=yt,et/=yt,this.tri(this.vert(V[0],V[1],V[2],Q,it,et,h),this.vert(K[0],K[1],K[2],Q,it,et,h),this.vert(O[0],O[1],O[2],Q,it,et,h))};m?(R(I,A,w),R(I,w,x),R(C,x,w),R(C,w,D),R(I,x,C),R(A,D,w)):(R(I,x,w),R(I,w,C),R(A,w,x),R(A,D,w),R(I,A,x),R(C,w,D))}build(t={}){let e=new Je;return e.setAttribute("position",new Ee(this.p,3)),e.setAttribute("normal",new Ee(this.n,3)),e.setAttribute("color",new Ee(this.c,3)),e.setAttribute("uv",new Ee(this.uv,2)),e.setIndex(this.vc>65535?new As(this.i,1):new Es(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function qn(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new Rs(i);return a.colorSpace=n.linear?bi:In,n.repeat!==!1&&(a.wrapS=a.wrapT=as),a.anisotropy=n.aniso||4,a.needsUpdate=!0,a}var rc=0,f_=1500,Pr=()=>new Promise(s=>setTimeout(s,0));async function tf(s={}){let t=s.progress||(()=>{}),e=s.quality||"high",n=sc(20260),i={roads:[],ramps:[],plateaus:[],colliders:new Map,group:new Ln,mats:{},items:{},loops:{}};function r(_,y){let b=Qi(_,y)/f_,M=Math.atan2(y,_),F=1+.16*n.n2(Math.cos(M)*1.7+3,Math.sin(M)*1.7)+.07*n.n2(Math.cos(M)*5,Math.sin(M)*5+9),U=b*F,z=dn(1.02,.72,U),G=Math.pow(dn(.62,.04,U),1.25),X=n.fbm(_*.0016+10,y*.0016+4,4)*.5+.5,Z=n.fbm(_*.008,y*.008,3)*.5+.5,rt=1-Math.abs(n.fbm(_*.0021+3,y*.0021,4)),st=z*(13+X*40+Z*9)+G*(110+230*rt*rt);return st-=(1-z)*46,st}i.baseH=r;let a=(_,y,b,M)=>{let F=Math.max(6,r(_,y)*.7+4);return i.plateaus.push({x:_,z:y,r:b,fade:M,y:F}),F},o={x:330,z:-560,rot:-.35};o.y=a(o.x,o.z,330,190);let l={x:360,z:640,rot:.2};l.y=a(l.x,l.z,330,160),i.AUTO=o,i.TOWN=l;let c=(_,y)=>{let b=r(_,y);for(let M of i.plateaus){let F=Qi(_-M.x,y-M.z);F<M.r+M.fade&&(b=He(b,M.y,1-dn(M.r,M.r+M.fade,F)))}return b};function h(_,y,b={}){let M=!!b.closed,F=new aa(y.map(vt=>new Y(vt[0],0,vt[1])),M,"centripetal"),U=F.getLength(),z=Math.max(12,Math.round(U/4)),G=F.getSpacedPoints(z);M&&G.pop();let X=G.length,Z=new Float32Array(X),rt=b.flat!=null?X:Math.max(2,Math.round((b.smoothLen||90)/4));for(let vt=0;vt<X;vt++){if(b.flat!=null){Z[vt]=b.flat;continue}let ot=0,At=0;for(let Tt=-rt;Tt<=rt;Tt++){let pt=vt+Tt;M?pt=(pt%X+X)%X:pt=ce(pt,0,X-1),ot+=c(G[pt].x,G[pt].z),At++}Z[vt]=Math.max(b.minY!=null?b.minY:3,ot/At)}let st=(b.grade||.16)*4;for(let vt=0;vt<3;vt++){for(let ot=1;ot<X;ot++)Z[ot]=ce(Z[ot],Z[ot-1]-st,Z[ot-1]+st);for(let ot=X-2;ot>=0;ot--)Z[ot]=ce(Z[ot],Z[ot+1]-st,Z[ot+1]+st);M&&(Z[0]=(Z[0]+Z[X-1])/2,Z[X-1]=Z[0])}if(b.flat==null){let ot=Float32Array.from(Z),At=!M;for(let Tt=0;Tt<8;Tt++){let pt=Float32Array.from(Z);for(let Xt=0;Xt<X;Xt++){if(At&&(Xt<2||Xt>X-3))continue;let Wt=0;for(let te=-5;te<=5;te++){let Yt=Xt+te;Yt=M?(Yt%X+X)%X:ce(Yt,0,X-1),Wt+=pt[Yt]}Z[Xt]=Wt/11}}}if(b.pin){let vt=Math.min(40,X>>1);for(let ot=0;ot<vt;ot++){let At=1-ot/vt,Tt=At*At;b.pin[0]!=null&&(Z[ot]=He(Z[ot],b.pin[0],Tt)),b.pin[1]!=null&&(Z[X-1-ot]=He(Z[X-1-ot],b.pin[1],Tt))}}let St={id:_,name:b.name||_,closed:M,width:b.width||12,shoulder:b.shoulder||26,surface:b.surface||"asphalt",pts:G,ys:Z,m:X,len:U,kerbs:!!b.kerbs,lines:b.lines!==!1,idx:i.roads.length,s:new Float32Array(X)};for(let vt=1;vt<X;vt++)St.s[vt]=St.s[vt-1]+Math.hypot(G[vt].x-G[vt-1].x,G[vt].z-G[vt-1].z);return i.roads.push(St),St}function f(_){for(let y=1700;y>300;y-=5)if(r(Math.cos(_)*y,Math.sin(_)*y)>=18)return y;return 900}let p=84,u=Array.from({length:p},(_,y)=>f(y/p*Le)-55);for(let _=0;_<4;_++)u=u.map((y,b)=>(u[(b+p-1)%p]+y*2+u[(b+1)%p])/4);let d=h("hwy",u.map((_,y)=>{let b=y/p*Le,M=28*n.n2(y*.33,7.7);return[Math.cos(b)*(_+M),Math.sin(b)*(_+M)]}),{closed:!0,width:13,name:"Autostrada del Mare",smoothLen:140,grade:.12}),m=[];for(let _=0;_<=46;_++){let y=_/46,b=230+(u[0]-200)*Math.pow(Math.abs(2*y-1),1.15),M=(214+161*y+13*Math.sin(y*Math.PI*9)*(.4+.6*Math.sin(y*Math.PI)))*Math.PI/180;m.push([Math.cos(M)*b,Math.sin(M)*b])}let g=(_,y)=>{let b=1e9,M=0;for(let F=0;F<d.m;F++){let U=(d.pts[F].x-_)**2+(d.pts[F].z-y)**2;U<b&&(b=U,M=F)}return M};{let _=g(m[0][0],m[0][1]),y=g(m[m.length-1][0],m[m.length-1][1]);m.unshift([d.pts[_].x,d.pts[_].z]),m.push([d.pts[y].x,d.pts[y].z])}let x=h("pass",m,{width:11,name:"Passo del Fulmine",smoothLen:70,grade:.17,pin:[d.ys[g(m[0][0],m[0][1])],d.ys[g(m[m.length-1][0],m[m.length-1][1])]]}),w=(_,y,b,M)=>M.map(([F,U])=>[_+F*Math.cos(b)-U*Math.sin(b),y+F*Math.sin(b)+U*Math.cos(b)]),I=[];for(let _=0;_<40;_++){let y=_/40*Le,b=1+.3*Math.sin(2*y+.6)+.17*Math.sin(3*y+2.1)+.09*Math.sin(5*y+.3)+.05*Math.sin(7*y);I.push([Math.cos(y)*250*b*1.55,Math.sin(y)*250*b*.95])}let A=h("auto",w(o.x,o.z,o.rot,I),{closed:!0,width:15,flat:o.y,kerbs:!0,name:"Autodromo di Porto Dueck",shoulder:34}),D=300,C=210,v=55,R=[[-D+v,-C],[D-v,-C],[D,-C+v],[D,C-v],[D-v,C],[-D+v,C],[-D,C-v],[-D,-C+v]],k=h("town",w(l.x,l.z,l.rot,R),{closed:!0,width:13,flat:l.y,name:"Centro Storico",shoulder:22}),P=[h("townH",w(l.x,l.z,l.rot,[[-D,0],[-D/2,0],[D/2,0],[D,0]]),{width:12,flat:l.y,shoulder:20}),h("townV",w(l.x,l.z,l.rot,[[-60,-C],[-60,0],[-60,C]]),{width:12,flat:l.y,shoulder:20}),h("townV2",w(l.x,l.z,l.rot,[[170,-C],[170,0],[170,C]]),{width:11,flat:l.y,shoulder:20})],H={x:-560,z:-150},V=[];for(let _=0;_<28;_++){let y=_/28*Le,b=1+.32*Math.sin(2*y+1)+.2*Math.sin(3*y+.4)+.12*Math.sin(6*y);V.push([H.x+Math.cos(y)*185*b*1.2,H.z+Math.sin(y)*185*b])}let K=h("rally",V,{closed:!0,width:9,surface:"dirt",name:"Sterrato del Bosco",smoothLen:100,grade:.14,shoulder:18,lines:!1}),O=(_,y,b)=>{let M=1e18,F=0,U=0;for(let z=0;z<_.m;z+=3)for(let G=0;G<y.m;G+=3){if(b&&Math.hypot(y.pts[G].x-b[0],y.pts[G].z-b[1])<500)continue;let X=(_.pts[z].x-y.pts[G].x)**2+(_.pts[z].z-y.pts[G].z)**2;X<M&&(M=X,F=z,U=G)}return[F,U]};function Q(_,y,b,M={}){let[F,U]=O(y,b,M.avoid),z=y.pts[F],G=b.pts[U],X=G.x-z.x,Z=G.z-z.z,rt=Math.hypot(X,Z)||1,st=-Z/rt,St=X/rt,vt=[[z.x,z.z],[z.x+X*.33+st*rt*.06,z.z+Z*.33+St*rt*.06],[z.x+X*.66-st*rt*.05,z.z+Z*.66-St*rt*.05],[G.x,G.z]];return h(_,vt,{width:11,name:M.name||_,smoothLen:60,pin:[y.ys[F],b.ys[U]],shoulder:22})}Q("spurAuto",A,d,{name:"Via dell'Autodromo"}),Q("spurTown",k,d,{name:"Via del Centro"}),Q("spurRally",K,d,{name:"Via del Bosco"}),Q("spurTown2",k,d,{name:"Via del Porto",avoid:[d.pts[O(k,d)[1]].x,d.pts[O(k,d)[1]].z]}),i.loops={hwy:d,pass:x,auto:A,town:k,rally:K};let it=i.roads.reduce((_,y)=>_+y.m,0),et=new Float32Array(it),yt=new Float32Array(it),at=new Float32Array(it),xt=new Float32Array(it),wt=new Float32Array(it),Ut=new Uint8Array(it),dt=new Int32Array(it),nt=new Float32Array(it);{let _=0;for(let y of i.roads){y.base=_;for(let b=0;b<y.m;b++,_++)et[_]=y.pts[b].x,yt[_]=y.pts[b].z,at[_]=y.ys[b],xt[_]=y.width/2,wt[_]=y.shoulder,Ut[_]=y.idx,nt[_]=y.s[b],dt[_]=b<y.m-1?_+1:y.closed?y.base:-1}}let _t=48,Ct=new Map,Mt=(_,y)=>_*4096+y;for(let _=0;_<it;_++){let y=Math.floor(et[_]/_t),b=Math.floor(yt[_]/_t);for(let M=-1;M<=1;M++)for(let F=-1;F<=1;F++){let U=Mt(y+M,b+F),z=Ct.get(U);z||Ct.set(U,z=[]),z.push(_)}}let bt={d:1e9,y:0,hw:6,sh:20,road:-1,s:0,t:0,tx:0,tz:1};function Ht(_,y){let b=Ct.get(Mt(Math.floor(_/_t),Math.floor(y/_t)));if(!b)return bt.d=1e9,bt.road=-1,bt;let M=1e18,F=-1,U=0;for(let X=0;X<b.length;X++){let Z=b[X],rt=dt[Z],st=et[Z],St=yt[Z],vt=0,ot=st,At=St;if(rt>=0){let pt=et[rt]-st,Xt=yt[rt]-St,Wt=pt*pt+Xt*Xt||1;vt=ce(((_-st)*pt+(y-St)*Xt)/Wt,0,1),ot=st+pt*vt,At=St+Xt*vt}let Tt=(ot-_)**2+(At-y)**2;Tt<M&&(M=Tt,F=Z,U=vt)}let z=dt[F],G=z>=0?He(at[F],at[z],U):at[F];if(bt.d=Math.sqrt(M),bt.y=G,bt.hw=xt[F],bt.sh=wt[F],bt.road=Ut[F],bt.s=nt[F]+(z>=0?(nt[z]>nt[F]?nt[z]-nt[F]:4)*U:0),z>=0){let X=et[z]-et[F],Z=yt[z]-yt[F],rt=Math.hypot(X,Z)||1;bt.tx=X/rt,bt.tz=Z/rt}else bt.tx=0,bt.tz=1;return bt}i.near=Ht;function ge(_,y){let b=0;for(let M of i.ramps){let F=_-M.x,U=y-M.z,z=F*M.fx+U*M.fz,G=-F*M.fz+U*M.fx;z<0||z>M.len||Math.abs(G)>M.w||(b=Math.max(b,M.h*Math.pow(z/M.len,1.25)*dn(M.w,M.w*.78,Math.abs(G))))}return b}i.ramps.length=0,i.rampH=ge;function It(_,y){let b=r(_,y);for(let F of i.plateaus){let U=Qi(_-F.x,y-F.z);U<F.r+F.fade&&(b=He(b,F.y,1-dn(F.r,F.r+F.fade,U)))}let M=Ht(_,y);return M.road>=0&&M.d<M.hw+M.sh&&(b=He(b,M.y,1-dn(M.hw+.6,M.hw+M.sh,M.d))),i.ramps.length&&!i.skipRamps&&(b+=ge(_,y)),b}i.H=It,i.roadAt=Ht;function Vt(_,y,b=2.6,M=16,F=5.5){let U=Math.floor(y*_.m)%_.m,z=_.pts[U],G=_.pts[(U+2)%_.m],X=G.x-z.x,Z=G.z-z.z,rt=Math.hypot(X,Z),st={x:z.x,z:z.z,fx:X/rt,fz:Z/rt,len:M,h:b,w:F,y:_.ys[U],road:_.id,i:U};return i.ramps.push(st),st}Vt(d,.08),Vt(d,.52,3,18),Vt(A,.02,2.4,14),Vt(x,.5,2.4,14),i.items.jumps=i.ramps.map((_,y)=>({id:"j"+y,x:_.x,z:_.z,fx:_.fx,fz:_.fz,name:["Coast Leap","Long Hop","Grandstand Gap","Pass Pounce"][y]})),t(.08,"Shaping the island"),await Pr(),i.skipRamps=!0;let se=e==="low"?300:e==="med"?360:420,jt=3300,Ce=jt/se,ve=new Bn(jt,jt,se,se);ve.rotateX(-Math.PI/2);let be=ve.attributes.position,we=new Float32Array(be.count*3),De=new Float32Array(be.count),Ae=sc(99),zt={sand:un("#dccb97"),wet:un("#b8a374"),g1:un("#6a9a3a"),g2:un("#527f30"),g3:un("#7aa044"),dry:un("#a3a352"),rock:un("#837c72"),rock2:un("#6a645c"),snow:un("#eef3f6"),grav:un("#8b8374"),shallow:un("#2fa7a8"),deep:un("#0a3d5e"),dirt:un("#7d6446"),plaza:un("#a39b8e")},Re=(_,y,b,M)=>(M[0]=He(_[0],y[0],b),M[1]=He(_[1],y[1],b),M[2]=He(_[2],y[2],b),M),xe=[0,0,0],$=[0,0,0];for(let _=0;_<be.count;_++){let y=be.getX(_),b=be.getZ(_),M=It(y,b),F=bt.road>=0?bt:null,U=0;F&&F.d<F.hw+9&&(U=1-dn(F.hw+1,F.hw+9,F.d)),De[_]=M,be.setY(_,M-.5*U*(M>rc+1?1:0))}ve.computeVertexNormals();let Mn=ve.attributes.normal;for(let _=0;_<be.count;_++){let y=be.getX(_),b=be.getZ(_),M=De[_],F=1-Mn.getY(_),U=Ae.fbm(y*.012,b*.012,3)*.5+.5,z=Ae.n2(y*.05,b*.05)*.5+.5,G;M<rc-14?G=zt.deep:M<rc?G=Re(zt.shallow,zt.deep,dn(0,-14,M)*1,xe):M<4.5?G=Re(zt.wet,zt.sand,dn(0,2.2,M),xe):(G=Re(zt.g1,zt.g2,U,xe),Re(G,zt.g3,z*.5,xe),G=xe,M>30&&Re(xe,zt.dry,dn(30,120,M)*.8,xe),Re(xe,zt.sand,(1-dn(4.5,11,M))*.7,xe),(F>.12||M>150)&&Re(xe,U>.5?zt.rock:zt.rock2,Math.max(dn(.1,.32,F),dn(140,220,M)),xe),M>250&&Re(xe,zt.snow,dn(250,290,M)*(1-dn(.2,.5,F)*.6),xe));let X=i.near(y,b);if(X.road>=0){let st=1-dn(X.hw+.5,X.hw+5,X.d);st>0&&(Re(G,X.road===i.loops.rally.idx?zt.dirt:zt.grav,st*.85,$),G=$)}let Z=i.plateaus[1];if(Z&&Qi(y-Z.x,b-Z.z)<300){let st=1-dn(230,320,Qi(y-Z.x,b-Z.z));Re(G,zt.plaza,st*.5,$),G=$}let rt=.93+z*.14;we[_*3]=G[0]*rt,we[_*3+1]=G[1]*rt,we[_*3+2]=G[2]*rt}ve.setAttribute("color",new je(we,3));let Xe=ve.attributes.uv;for(let _=0;_<Xe.count;_++)Xe.setXY(_,be.getX(_)/14,be.getZ(_)/14);let Ge=qn(256,256,(_,y,b)=>{_.fillStyle="#fff",_.fillRect(0,0,y,b);let M=si(5);for(let F=0;F<4200;F++){let U=200+M()*55|0,z=M()*y,G=M()*b;_.fillStyle=`rgba(${U-40},${U-20},${U-60},.35)`,_.fillRect(z,G,1+M()*2,2+M()*4)}for(let F=0;F<1500;F++)_.fillStyle=`rgba(255,255,255,${M()*.4})`,_.fillRect(M()*y,M()*b,1+M()*3,1+M()*3)}),lt=new Ze({vertexColors:!0,map:Ge,roughness:.96,metalness:0}),de=new le(ve,lt);de.receiveShadow=!0,de.name="terrain",i.group.add(de),i.mats.terrain=lt,i.skipRamps=!1,t(.3,"Paving the roads"),await Pr();let Kt=qn(256,512,(_,y,b)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,y,b);let M=si(11);for(let F=0;F<9e3;F++){let U=40+M()*40|0;_.fillStyle=`rgb(${U},${U},${U+3})`,_.fillRect(M()*y,M()*b,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.18)",_.fillRect(y*.28,0,y*.12,b),_.fillRect(y*.6,0,y*.12,b),_.fillStyle="#e8e8e2",_.fillRect(y*.03,0,y*.022,b),_.fillRect(y*.948,0,y*.022,b),_.fillStyle="#e8e8e2";for(let F=0;F<2;F++)_.fillRect(y*.494,F*b/2,y*.014,b*.24)}),ne=qn(256,512,(_,y,b)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,y,b);let M=si(12);for(let F=0;F<9e3;F++){let U=40+M()*40|0;_.fillStyle=`rgb(${U},${U},${U+3})`,_.fillRect(M()*y,M()*b,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.16)",_.fillRect(y*.28,0,y*.12,b),_.fillRect(y*.6,0,y*.12,b)}),L=qn(256,512,(_,y,b)=>{_.fillStyle="#7a5f42",_.fillRect(0,0,y,b);let M=si(13);for(let F=0;F<9e3;F++){let U=90+M()*60|0;_.fillStyle=`rgba(${U+20},${U},${U-30},.55)`,_.fillRect(M()*y,M()*b,1+M()*3,1+M()*3)}_.fillStyle="rgba(40,25,10,.35)",_.fillRect(y*.26,0,y*.13,b),_.fillRect(y*.61,0,y*.13,b),_.fillStyle="rgba(110,130,60,.25)",_.fillRect(y*.46,0,y*.08,b)}),T=qn(16,64,(_,y,b)=>{_.fillStyle="#d8232a",_.fillRect(0,0,y,b/2),_.fillStyle="#f4f4f0",_.fillRect(0,b/2,y,b/2)});for(let _ of[Kt,ne,L])_.anisotropy=8;let j={asphalt:new Ze({map:Kt,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),plain:new Ze({map:ne,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dirt:new Ze({map:L,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new Ze({map:T,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})};i.mats.road=j;function Lt(_,y,b,M,F,U){let z=_.m,G=_.closed?z+1:z,X=new Float32Array(G*6),Z=new Float32Array(G*4),rt=[];for(let ot=0;ot<G;ot++){let At=ot%z,Tt=_.pts[At],pt=_.pts[(At+1)%z],Xt=_.pts[(At-1+z)%z],Wt=pt.x-Xt.x,te=pt.z-Xt.z;!_.closed&&At===0&&(Wt=pt.x-Tt.x,te=pt.z-Tt.z),!_.closed&&At===z-1&&(Wt=Tt.x-Xt.x,te=Tt.z-Xt.z);let Yt=Math.hypot(Wt,te)||1;Wt/=Yt,te/=Yt;let ye=-te,fe=Wt,Ne=_.ys[At]+M;X.set([Tt.x+ye*y,Ne,Tt.z+fe*y,Tt.x+ye*b,Ne,Tt.z+fe*b],ot*6);let ee=ot<z?_.s[ot]:_.s[z-1]+Math.hypot(_.pts[0].x-_.pts[z-1].x,_.pts[0].z-_.pts[z-1].z);if(Z.set([0,ee/U,1,ee/U],ot*4),ot<G-1){let Ve=ot*2;rt.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}}let st=new Je;st.setAttribute("position",new je(X,3)),st.setAttribute("uv",new je(Z,2)),st.setIndex(rt),st.computeVertexNormals();let St=st.attributes.normal;for(let ot=0;ot<St.count;ot++)St.getY(ot)<0&&St.setXYZ(ot,-St.getX(ot),-St.getY(ot),-St.getZ(ot));let vt=new le(st,F);return vt.receiveShadow=!0,vt}i.roadMeshes=[];for(let _ of i.roads){let y=_.width/2,b=_.surface==="dirt"?j.dirt:_.lines?j.asphalt:j.plain,M=Lt(_,-y,y,.06+_.idx*.004,b,12);i.group.add(M),i.roadMeshes.push(M),_.kerbs&&(i.group.add(Lt(_,-y-1.5,-y,.07,j.kerb,3)),i.group.add(Lt(_,y,y+1.5,.07,j.kerb,3)))}{let _=new Qe;for(let y of i.ramps){let b=Math.atan2(y.fx,y.fz),M=y.fx,F=y.fz,U=-y.fz,z=y.fx,G=y.w*.78,X=y.y+.06,Z=8,rt=(vt,ot,At)=>[y.x+M*vt+U*ot,X+At,y.z+F*vt+z*ot],st=vt=>y.h*Math.pow(vt/y.len,1.25),St=(vt,ot,At,Tt,pt)=>{let Xt=[ot[0]-vt[0],ot[1]-vt[1],ot[2]-vt[2]],Wt=[Tt[0]-vt[0],Tt[1]-vt[1],Tt[2]-vt[2]],te=[Xt[1]*Wt[2]-Xt[2]*Wt[1],Xt[2]*Wt[0]-Xt[0]*Wt[2],Xt[0]*Wt[1]-Xt[1]*Wt[0]],Yt=Math.hypot(...te)||1;te=te.map(fe=>fe/Yt);let ye=[vt,ot,At,Tt].map(fe=>_.vert(fe[0],fe[1],fe[2],te[0],te[1],te[2],pt));_.quad(ye[0],ye[1],ye[2],ye[3])};for(let vt=0;vt<Z;vt++){let ot=y.len*vt/Z,At=y.len*(vt+1)/Z,Tt=vt%2?un("#1c1c20"):un("#ffc21a");St(rt(ot,-G,st(ot)),rt(ot,G,st(ot)),rt(At,G,st(At)),rt(At,-G,st(At)),Tt),St(rt(ot,G,0),rt(At,G,0),rt(At,G,st(At)),rt(ot,G,st(ot)),un("#2a2a30")),St(rt(At,-G,0),rt(ot,-G,0),rt(ot,-G,st(ot)),rt(At,-G,st(At)),un("#2a2a30"))}St(rt(y.len,G,0),rt(y.len,-G,0),rt(y.len,-G,y.h),rt(y.len,G,y.h),un("#c9252b"))}if(_.vc){let y=new le(_.build(),new Ze({vertexColors:!0,roughness:.6}));y.castShadow=!0,y.receiveShadow=!0,i.group.add(y)}}{let _=new Qe;_.box(0,.45,0,.12,.9,.12,0,"#eeeeee"),_.box(0,.7,.07,.1,.12,.02,0,"#ff9a20");let y=new Qe;y.cyl(0,0,0,.12,.08,7.2,6,"#3a3d44"),y.box(.9,7.1,0,2,.12,.3,0,"#3a3d44"),y.box(1.7,6.98,0,.7,.1,.4,0,"#fff4d0");let b=[],M=[];for(let z of i.roads){if(z.surface==="dirt")continue;let G=z.width/2+1.2;for(let X=0;X<z.m;X+=6){let Z=z.pts[X],rt=z.pts[(X+1)%z.m],st=rt.x-Z.x,St=rt.z-Z.z,vt=Math.hypot(st,St)||1,ot=-St/vt,At=st/vt;for(let Tt of[-1,1])b.push([Z.x+ot*G*Tt,It(Z.x+ot*G*Tt,Z.z+At*G*Tt)-.05,Z.z+At*G*Tt,Math.atan2(-At*Tt,ot*Tt)]);X%24===0&&(z.id.startsWith("town")||z.id==="auto"||z.id==="hwy"&&X%48===0)&&M.push([Z.x+ot*(G+.8),It(Z.x+ot*(G+.8),Z.z+At*(G+.8))-.05,Z.z+At*(G+.8),Math.atan2(At,-ot)])}}let F=(z,G,X,Z)=>{let rt=new vi(z.build(),X,G.length),st=new tn;return G.forEach((St,vt)=>{st.position.set(St[0],St[1],St[2]),st.rotation.set(0,St[3],0),st.updateMatrix(),rt.setMatrixAt(vt,st.matrix)}),rt.castShadow=Z,rt.frustumCulled=!1,i.group.add(rt),rt},U=new Ze({vertexColors:!0,roughness:.7,metalness:.2});F(_,b,U,!1),i.lampMesh=F(y,M,U,!1),i.lamps=M}t(.45,"Planting trees"),await Pr();let gt=24,Bt=(_,y)=>Math.floor(_/gt)*8192+Math.floor(y/gt);function Rt(_,y,b,M){let F=Bt(_,y),U=i.colliders.get(F);U||i.colliders.set(F,U=[]),U.push([_,y,b,M?1:0])}i.collide=function(_,y,b,M){M.n=0;for(let F=-1;F<=1;F++)for(let U=-1;U<=1;U++){let z=i.colliders.get(Bt(_+F*gt,y+U*gt));if(z)for(let G of z){let X=_-G[0],Z=y-G[1],rt=Math.hypot(X,Z),st=G[2]+b;if(rt<st&&rt>.001)return M.n++,M.x=X/rt,M.z=Z/rt,M.pen=st-rt,M.tree=G[3],!0}}return!1};let W=si(777),ut=new Qe,Pt=new Qe,B=new Qe,mt=new Qe,ft=new Qe,kt=new Qe;ut.cyl(0,0,0,.35,.22,4,6,"#5a3d27");for(let _=0;_<4;_++)ut.cyl(0,1.6+_*1.9,0,2.5-_*.5,.15,3.6,7,_%2?"#2e5a34":"#386840");Pt.cyl(0,0,0,.42,.3,3.6,6,"#6a4a2e"),Pt.blob(0,5.1,0,3,2.5,3,"#5d9a3c",1,8),Pt.blob(1.5,4,.8,2,1.6,2,"#4f8a35",2,7),Pt.blob(-1.3,4.2,-1,2.1,1.7,2.1,"#6aa845",3,7),B.cyl(0,0,0,.3,.2,7.5,6,"#8d7552");for(let _=0;_<7;_++){let y=_/7*Le;for(let b=0;b<3;b++){let M=.8+b*.9,F=7.4-b*.45;B.box(Math.cos(y)*M,F,Math.sin(y)*M,1.8,.07,.5,-y,"#3f8a3f")}}kt.cyl(0,0,0,.25,.2,1.2,5,"#5a3d27"),kt.cyl(0,1,0,1.15,.05,7.5,7,"#2c5c30"),mt.blob(0,.5,0,1,.75,1,"#5c9a3a",5,6),mt.blob(.7,.4,.3,.7,.55,.7,"#4a8a32",6,6),ft.blob(0,.5,0,1.4,1,1.2,"#8a857c",9,6,.35),ft.blob(1,.3,.4,.8,.6,.8,"#77726a",10,6,.35);let Ft=new Ze({vertexColors:!0,roughness:.92,metalness:0}),Gt={value:0};i.treeTime=Gt,Ft.onBeforeCompile=_=>{_.uniforms.uTime=Gt,_.vertexShader=`uniform float uTime;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`)},i.mats.tree=Ft;let q={pine:[ut,1],broad:[Pt,.9],palm:[B,1],cyp:[kt,1],bush:[mt,1],rock:[ft,1]},he=400,Et=new Map,ie=e==="low"?.45:e==="med"?.75:1;function re(_,y,b,M,F,U){let z=Math.floor((y+1650)/he),G=Math.floor((b+1650)/he),X=z*100+G,Z=Et.get(X);Z||Et.set(X,Z={}),(Z[_]=Z[_]||[]).push([y,b,M,F,U])}let Nt=(_,y,b)=>{let M=Ht(_,y);return M.road>=0&&M.d<M.hw+b},ze=Math.round(14e3*ie),mn=0;for(let _=0;_<ze;_++){let y=(W()*2-1)*1550,b=(W()*2-1)*1550,M=It(y,b);if(M<1.6||Nt(y,b,8))continue;let F=!0;for(let st of i.plateaus)if(Qi(y-st.x,b-st.z)<st.r*.8&&W()<.96){F=!1;break}if(!F)continue;let U=It(y+3,b);if(Math.abs(U-M)/3>.7){W()<.5&&M>20&&re("rock",y,b,.8+W()*1.6,W()*Le,.8+W()*.4);continue}let G=n.fbm(y*.004+40,b*.004,3)*.5+.5,X=W(),Z=null;if(M<11)X<.08*(1.2-M/11)?Z="palm":X<.2&&(Z="bush");else if(M<120){let st=dn(.42,.62,G);X<.62*st+.03?Z=G>.55&&X<.18?"cyp":W()<.45?"pine":"broad":X<.62*st+.12?Z="bush":X>.995&&(Z="rock")}else M<230&&(X<.22*dn(230,120,M)+.02?Z="pine":X>.97&&(Z="rock"));if(!Z)continue;let rt=Z==="bush"?.7+W()*.9:Z==="rock"?.7+W()*1.8:.85+W()*.65;re(Z,y,b,rt,W()*Le,.82+W()*.3),mn++,Z==="pine"||Z==="broad"||Z==="palm"||Z==="cyp"?Rt(y,b,.55*rt,!0):Z==="rock"&&Rt(y,b,1.2*rt,!1)}let Pn=(_,y,b)=>{for(let M of Ke){let F=_-M[0],U=y-M[1];if(Math.abs(F)>30||Math.abs(U)>30)continue;let z=Math.cos(M[4]),G=Math.sin(M[4]);if(Math.abs(F*z-U*G)<M[2]/2+b&&Math.abs(F*G+U*z)<M[3]/2+b)return!0}return!1};function ui(){let _=new tn,y=new Zt,b={};for(let[M,F]of Et)for(let U in F){let z=F[U].filter(Z=>!Nt(Z[0],Z[1],1.6)&&!Pn(Z[0],Z[1],4)),[G]=q[U],X=new vi(b[U]||(b[U]=G.build()),Ft,z.length);z.forEach((Z,rt)=>{let[st,St,vt,ot,At]=Z;_.position.set(st,It(st,St)-.15,St),_.rotation.set(0,ot,0),_.scale.set(vt,vt*(.9+(At-.8)*.5),vt),_.updateMatrix(),X.setMatrixAt(rt,_.matrix),y.setRGB(At,At*(.95+ot%1*.1),At*.95),X.setColorAt(rt,y)}),X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),X.computeBoundingSphere(),X.castShadow=U!=="bush",X.receiveShadow=!1,i.group.add(X)}}i.treeCount=mn,t(.62,"Building the town"),await Pr();let En=qn(128,128,(_,y,b)=>{_.fillStyle="#fff",_.fillRect(0,0,y,b);for(let M=0;M<2;M++)for(let F=0;F<2;F++)_.fillStyle="#34445a",_.fillRect(14+M*56,22+F*56,34,34),_.fillStyle="#4a6080",_.fillRect(16+M*56,24+F*56,30,14),_.fillStyle="#e8e4da",_.fillRect(12+M*56,56+F*56-1,38,4)}),$n=qn(128,128,(_,y,b)=>{_.fillStyle="#000",_.fillRect(0,0,y,b);let M=si(3);for(let F=0;F<2;F++)for(let U=0;U<2;U++)M()<.55&&(_.fillStyle="#ffd68a",_.fillRect(16+F*56,24+U*56,30,30))}),xs=new Ze({vertexColors:!0,map:En,emissiveMap:$n,emissive:new Zt("#ffcf88"),emissiveIntensity:0,roughness:.85}),Si=new Ze({vertexColors:!0,roughness:.8});i.mats.windows=xs;let Vn=["#e9d3a8","#d9b88a","#e3a57a","#cfc2a8","#e8c9b0","#c9a37f","#efe3c6","#d98f6a"],ji=["#b4533a","#a64a34","#c0603f","#8c4030"];i.items.land=[];let Kn=new Qe,nn=new Qe,Ke=[];function Zn(_,y,b,M,F,U){{let At=Math.cos(U),Tt=Math.sin(U),pt=4;for(let Xt=-1;Xt<=1;Xt+=.5)for(let Wt=-1;Wt<=1;Wt+=.5){let te=Xt*(b/2+pt),Yt=Wt*(M/2+pt),ye=i.near(_+te*At+Yt*Tt,y-te*Tt+Yt*At);if(ye.road>=0&&ye.d<ye.hw+2.5)return!1}}let z=-1e9,G=1e9;{let At=Math.cos(U),Tt=Math.sin(U);for(let pt=-1;pt<=1;pt+=.5)for(let Xt=-1;Xt<=1;Xt+=.5){let Wt=pt*b/2,te=Xt*M/2,Yt=It(_+Wt*At+te*Tt,y-Wt*Tt+te*At);Yt>z&&(z=Yt),Yt<G&&(G=Yt)}}if(z-G>3.2)return!1;let X=z,Z=F*3.3+.6,rt=Vn[W()*Vn.length|0],st=ji[W()*ji.length|0],St=G-.7,vt=X+Z-.3;Kn.box(_,(St+vt)/2,y,b,vt-St,M,U,rt,6.6),nn.roof(_,X+Z-.35,y,b,M,2+W()*1.4,U,st,.45),Ke.push([_,y,b,M,U]);{let At=Math.cos(U),Tt=Math.sin(U),pt=(Yt,ye)=>[_+Yt*At+ye*Tt,y-Yt*Tt+ye*At],Xt=["#c9252b","#2f6fb0","#2e8b57","#e0a21b","#8a3cff"],Wt=Xt[W()*Xt.length|0];if(b>11&&F>=1)for(let Yt of[-1,1]){let[ye,fe]=pt(0,Yt*(M/2+.9));nn.box(ye,X+3.3,fe,b*.8,.22,1.9,U,Wt)}let te=pt(b*.22,M*.12);if(nn.box(te[0],X+Z+.9,te[1],1.1,3.2,1.1,U,"#6b5a50"),F>=3){let Yt=pt(-b*.2,-M*.15);nn.box(Yt[0],X+Z+.7,Yt[1],2.6,1.6,2.6,U,"#7d7f86"),nn.cyl(Yt[0]+2.4,X+Z,Yt[1],1.1,1.1,2.2,10,"#9a7a52")}}let ot=Math.max(1,Math.round(Math.max(b,M)/8));for(let At=0;At<ot;At++){let Tt=(At+.5)/ot-.5,pt=Math.cos(U)*(b>=M?Tt*b:0)+Math.sin(U)*(b>=M?0:Tt*M),Xt=-Math.sin(U)*(b>=M?Tt*b:0)+Math.cos(U)*(b>=M?0:Tt*M);Rt(_+pt,y+Xt,Math.min(b,M)*.5+1.5,!1)}}{let _=Math.cos(l.rot),y=Math.sin(l.rot),b=(X,Z)=>[l.x+X*_-Z*y,l.z+X*y+Z*_],M=[-D,-60,170,D],F=[-C,0,C];for(let X=0;X<M.length-1;X++)for(let Z=0;Z<F.length-1;Z++){let rt=M[X]+15,st=M[X+1]-15,St=F[Z]+15,vt=F[Z+1]-15;for(let ot=rt;ot<st-14;ot+=24+W()*8)for(let At of[St+8,vt-8]){if(W()<.12)continue;let[Tt,pt]=b(ot+11,At);Zn(Tt,pt,16+W()*6,12+W()*5,1+(W()*4|0),-l.rot)}for(let ot=St+28;ot<vt-30;ot+=24+W()*8)for(let At of[rt+8,st-8]){if(W()<.15)continue;let[Tt,pt]=b(At,ot+11);Zn(Tt,pt,12+W()*4,16+W()*6,1+(W()*4|0),-l.rot)}if(W()<.7){let[ot,At]=b((rt+st)/2,(St+vt)/2);for(let Tt=0;Tt<5;Tt++){let pt=ot+(W()-.5)*30,Xt=At+(W()-.5)*20;re("broad",pt,Xt,.8+W()*.4,W()*Le,.9),Rt(pt,Xt,.6,!0)}}}let[U,z]=b(55,108),G=It(U,z);Kn.box(U,G+17,z,8,34,8,0,"#e4d4b2",8),nn.roof(U,G+34,z,8,8,7,0,"#9a3f2c",.6),nn.box(U,G+30.5,z,5,3,5,0,"#b8a888"),Rt(U,z,6,!1),i.items.tower=[U,z]}for(let _=0;_<26;_++)for(let y=0;y<30;y++){let b=W()*Le,M=300+W()*950,F=Math.cos(b)*M,U=Math.sin(b)*M,z=It(F,U);if(!(z<9||z>90||Nt(F,U,20))&&!i.plateaus.some(G=>Qi(F-G.x,U-G.z)<G.r+40)&&!(Math.abs(It(F+6,U)-z)>2||Math.abs(It(F,U+6)-z)>2)){Zn(F,U,11+W()*4,8+W()*3,1+(W()<.3?1:0),W()*Le);for(let G=0;G<4;G++)re("cyp",F+12+G*4,U+12,1,0,1);break}}{let _=Math.cos(l.rot),y=Math.sin(l.rot),b=(U,z)=>[l.x+U*_-z*y,l.z+U*y+z*_],M=[-D,-60,170,D],F=[-C,0,C];for(let U=0;U<3;U++)for(let z=0;z<2;z++){let G=M[U]+50,X=M[U+1]-50,Z=F[z]+55,rt=F[z+1]-55,st=U===1?1:0;for(let St=G;St<X-10;St+=34+W()*8)for(let vt=Z;vt<rt-10;vt+=36+W()*8){if(W()<.15)continue;let[ot,At]=b(St+8,vt+8);Math.hypot(ot-i.items.tower[0],At-i.items.tower[1])<26||Zn(ot,At,15+W()*8,14+W()*8,st?3+(W()*6|0):1+(W()*4|0),-l.rot)}}{let[U,z]=b(55,-108),G=It(U,z);nn.cyl(U,G,z,7.5,7.5,.9,24,"#bdb6a6"),nn.cyl(U,G+.9,z,6.4,6.4,.2,24,"#4a9bd0"),nn.cyl(U,G,z,1.6,1,3.6,12,"#cfc8b8"),nn.cyl(U,G+3.4,z,3.2,3.2,.4,16,"#cfc8b8"),nn.cyl(U,G+3.8,z,.5,.2,1.6,8,"#cfc8b8"),Rt(U,z,8.5,!1),i.items.land.push({id:"fountain",name:"Piazza della Fontana",x:U,z})}for(let U of i.roads)if(U.id.startsWith("town"))for(let z=4;z<U.m-2;z+=6){let G=U.pts[z],X=U.pts[(z+1)%U.m],Z=X.x-G.x,rt=X.z-G.z,st=Math.hypot(Z,rt)||1,St=-rt/st,vt=Z/st,ot=U.width/2+4.2;for(let At of[-1,1]){let Tt=G.x+St*ot*At,pt=G.z+vt*ot*At;Ke.some(Xt=>Math.abs(Xt[0]-Tt)<14&&Math.abs(Xt[1]-pt)<14&&(()=>{let Wt=Tt-Xt[0],te=pt-Xt[1],Yt=Math.cos(Xt[4]),ye=Math.sin(Xt[4]);return Math.abs(Wt*Yt-te*ye)<Xt[2]/2+1.5&&Math.abs(Wt*ye+te*Yt)<Xt[3]/2+1.5})())||(W()<.7?(re("broad",Tt,pt,.65+W()*.25,W()*Le,.9),Rt(Tt,pt,.5,!0)):nn.box(Tt,It(Tt,pt)+.5,pt,.5,.9,2.2,Math.atan2(St,vt),"#6b4a2e"))}}}{let _=[.07,.19,.31,.46,.62,.78,.9];for(let y of _){let b=Math.floor(y*d.m),M=d.pts[b],F=d.pts[(b+3)%d.m],U=F.x-M.x,z=F.z-M.z,G=Math.hypot(U,z)||1,X=U/G,Z=z/G,rt=-M.x,st=-M.z,St=Math.hypot(rt,st)||1,vt=-Z,ot=X;vt*rt+ot*st<0&&(vt=-vt,ot=-ot);let At=Math.atan2(X,Z),Tt=0;for(let pt=-4;pt<=4&&Tt<12;pt++)for(let Xt of[0,1]){let Wt=24+Xt*22+W()*6,te=M.x+X*pt*17+vt*Wt,Yt=M.z+Z*pt*17+ot*Wt,ye=It(te,Yt);if(ye<4||ye>95||i.plateaus.some(Ne=>Qi(te-Ne.x,Yt-Ne.z)<Ne.r+30)||Math.abs(It(te+7,Yt)-ye)>2.4||Math.abs(It(te,Yt+7)-ye)>2.4||W()<.18)continue;let fe=Ke.length;Zn(te,Yt,8+W()*5,8+W()*4,1+(W()<.35?1:0),At+(W()-.5)*.25),Ke.length>fe&&(Tt++,W()<.6&&re("cyp",te+6,Yt+6,.9,0,1))}Tt>2&&i.items.land.push({id:"vil"+y,name:["Borgo Rosa","San Dueck","Porto Vecchio","Casa Mare","Le Dune","Villa Sole","Monte Alto"][_.indexOf(y)],x:M.x+vt*40,z:M.z+ot*40})}}{let _=new Qe;for(let rt of[.14,.4,.68,.86]){let st=Math.floor(rt*d.m),St=d.pts[st],vt=d.pts[(st+3)%d.m],ot=vt.x-St.x,At=vt.z-St.z,Tt=Math.hypot(ot,At)||1,pt=ot/Tt,Xt=At/Tt,Wt=Math.atan2(pt,Xt),te=-Xt,Yt=pt;te*-St.x+Yt*-St.z<0&&(te=-te,Yt=-Yt);let ye=d.width/2+16,fe=St.x+te*ye,Ne=St.z+Yt*ye,ee=It(fe,Ne);if(ee<4||Math.abs(It(fe+8,Ne)-ee)>2||Math.abs(It(fe,Ne+8)-ee)>2)continue;let Ve=Math.cos(Wt),gn=Math.sin(Wt),ke=(Se,Pe)=>[fe+Se*Ve+Pe*gn,Ne-Se*gn+Pe*Ve];{let Se=d.width/2,Pe=Se+(ye-Se)/2+4,Dn=St.x+te*Pe,fi=St.z+Yt*Pe;_.box(Dn,ee-1.2,fi,ye-Se+8,2.9,24,Wt,"#4a4c52")}for(let[Se,Pe]of[[-7,-3],[7,-3],[-7,3],[7,3]]){let[Dn,fi]=ke(Se,Pe);_.box(Dn,ee+2.6,fi,.5,5.2,.5,Wt,"#e8e8e8")}_.box(fe,ee+5.4,Ne,17,.5,9,Wt,"#e8e8e8"),_.box(fe,ee+5.75,Ne,17.2,.3,9.2,Wt,"#c9252b");for(let Se of[-3.5,3.5]){let[Pe,Dn]=ke(Se,0);_.box(Pe,ee+.6,Dn,.9,1.2,1.8,Wt,"#d8d8d8"),_.box(Pe,ee+1,Dn,.95,.5,1.4,Wt,"#e0a21b")}{let[Se,Pe]=ke(0,11);_.box(Se,ee+2,Pe,14,4,6,Wt,"#e9e1cc"),_.box(Se,ee+4.2,Pe,14.6,.5,6.6,Wt,"#c9252b"),_.box(Se,ee+1.4,Pe-0,12,1.6,.2+6.05,Wt,"#4a6a88"),Rt(Se,Pe,6,!1)}{let[Se,Pe]=ke(-12,0);_.box(Se,ee+5,Pe,.5,10,.5,Wt,"#555"),_.box(Se,ee+10,Pe,3,3.4,.5,Wt,"#c9252b")}i.items.land.push({id:"gas"+rt,name:"Stazione di servizio",x:fe,z:Ne})}let y=["puffs-tennis","boing-shampoo","grape-expectations","shirt-happens","duecks-cars"],b=18,M=b*640/1840,F={},U=new ua,z=[4,2,0,3,1],G=rt=>F[rt]||(F[rt]=(()=>{let st=U.load(new URL("img/billboards/"+rt+".webp",document.baseURI).href);return st.colorSpace=In,st.anisotropy=8,new Ze({map:st,emissiveMap:st,emissive:16777215,emissiveIntensity:.55,roughness:.85,metalness:0})})()),X=0;for(let rt=0;rt<18;rt++){let st=(rt+.37)/18,St=Math.floor(st*d.m),vt=d.pts[St],ot=d.pts[(St+3)%d.m],At=ot.x-vt.x,Tt=ot.z-vt.z,pt=Math.hypot(At,Tt)||1,Xt=At/pt,Wt=Tt/pt,te=-Wt,Yt=Xt;W()<.5&&(te=-te,Yt=-Yt);let ye=d.width/2+15+W()*3,fe=vt.x+te*ye,Ne=vt.z+Yt*ye,ee=It(fe,Ne);if(ee<3||Nt(fe,Ne,8))continue;W();let Ve=Math.cos(.45),gn=Math.sin(.45),ke=-Xt*Ve-te*gn,Se=-Wt*Ve-Yt*gn,Pe=Math.atan2(ke,Se),Dn=Se,fi=-ke,pi=[-1,1].map(ri=>It(fe+Dn*b/2*ri,Ne+fi*b/2*ri));if(Math.abs(pi[0]-ee)>4||Math.abs(pi[1]-ee)>4||Nt(fe+Dn*b/2,Ne+fi*b/2,6)||Nt(fe-Dn*b/2,Ne-fi*b/2,6))continue;let Ha=Math.max(ee,pi[0],pi[1]),vs=Ha+5.2+M/2,Ga=y[z[X%5]%5];X++;for(let ri of[-1,1]){let Ti=fe+Dn*5.6*ri,Dr=Ne+fi*5.6*ri;_.box(Ti,(vs-M/2+It(Ti,Dr)-1)/2,Dr,.55,vs-M/2-It(Ti,Dr)+1,.55,Pe,"#3b3e46")}_.box(fe,vs,Ne,b+.9,M+.9,.5,Pe,"#23262c"),_.box(fe,vs-M/2-.55,Ne,b+.9,.3,1.4,Pe,"#4a4d55");for(let ri of[1,-1]){let Ti=new le(new Bn(b,M),G(Ga));Ti.position.set(fe+ke*.27*ri,vs,Ne+Se*.27*ri),Ti.rotation.y=Pe+(ri>0?0:Math.PI),i.group.add(Ti)}Rt(fe,Ne,1.2,!1)}{let rt=Math.PI*.55,st=1700;for(;st>300&&!(r(Math.cos(rt)*st,Math.sin(rt)*st)>=1);st-=3);let St=Math.cos(rt)*(st-60),vt=Math.sin(rt)*(st-60),ot=rt+Math.PI/2,At=["#c9252b","#2f6fb0","#e0a21b","#2e8b57","#d8d8d0","#8a3cff"],Tt=Math.cos(ot),pt=Math.sin(ot),Xt=(te,Yt)=>[St+te*Tt+Yt*pt,vt-te*pt+Yt*Tt],Wt=It(St,vt);if(Wt>1&&!Nt(St,vt,40)){for(let ye=0;ye<6;ye++)for(let fe=0;fe<3;fe++){let Ne=(W()*3|0)+1;for(let ee=0;ee<Ne;ee++){let[Ve,gn]=Xt(ye*6.4-16,fe*2.9-8);_.box(Ve,Wt+1.4+ee*2.7,gn,6.1,2.6,2.5,ot,At[W()*At.length|0])}}Rt(...Xt(0,-6),14,!1);for(let ye of[-1,1]){let[fe,Ne]=Xt(-22,ye*9);_.box(fe,Wt+9,Ne,1,18,1,ot,"#f2c230")}let[te,Yt]=Xt(-22,0);_.box(te,Wt+18,Yt,1.2,1.2,28,ot+Math.PI/2,"#f2c230"),i.items.land.push({id:"harbour",name:"Porto Container",x:St,z:vt})}}let Z=new le(_.build(),new Ze({vertexColors:!0,roughness:.7}));Z.castShadow=!0,Z.receiveShadow=!0,i.group.add(Z)}let wi=new le(Kn.build(),xs);wi.castShadow=!0,wi.receiveShadow=!0,i.group.add(wi),Si.side=Cn;let xn=new le(nn.build(),Si);xn.castShadow=!0,i.group.add(xn),ui(),t(.75,"Raising landmarks"),await Pr();let sn=new Qe,Lr=[];{let y=1700;for(;y>300&&!(r(Math.cos(.25)*y,Math.sin(.25)*y)>=5);y-=3);let b=Math.cos(.25)*(y-6),M=Math.sin(.25)*(y-6),F=Math.max(It(b,M),3);for(let U=0;U<6;U++)sn.cyl(b,F+U*6.5,M,5.2-U*.42,4.8-U*.42,6.5,12,U%2?"#f4f4f0":"#c9252b");sn.cyl(b,F+39,M,4.2,4.2,1,12,"#2a2a30"),sn.cyl(b,F+40,M,2.6,2.6,4,12,"#ffe9a0"),sn.cyl(b,F+44,M,4,.2,2.4,12,"#c9252b"),Rt(b,M,5.5,!1),i.items.lighthouse=[b,F+42,M],i.items.land.push({id:"lighthouse",name:"The Lighthouse",x:b,z:M})}{let _=0,y=0,b=-1;for(let F=0;F<4e3;F++){let U=(W()-.5)*700,z=(W()-.5)*700,G=r(U,z);G>b&&(b=G,_=U,y=z)}let M=b;for(let F=0;F<10;F++){let U=6-F*.45;sn.box(_,M+F*5+2.5,y,U,5,U,0,F%2?"#dcdcdc":"#c9252b")}sn.cyl(_,M+50,y,.4,.1,14,6,"#aaaaaa"),sn.box(_+6,M+1.5,y,7,3,7,.3,"#8a8478"),Rt(_,y,4,!1),i.items.tower2=[_,M+62,y],i.items.land.push({id:"summit",name:"Monte Dueck summit",x:_,z:y}),i.items.summit=[_,M,y]}for(let _=0;_<400;_++){let y=W()*Le,b=500+W()*600,M=Math.cos(y)*b,F=Math.sin(y)*b,U=It(M,F);if(!(U<25||U>80||Nt(M,F,25)||Math.abs(It(M+8,F)-U)>3)){sn.cyl(M,U,F,4.2,2.6,11,10,"#efe6d2"),sn.cyl(M,U+11,F,3.2,.1,3.2,10,"#8c4030"),Rt(M,F,4.5,!1),i.items.windmill=[M,U+9,F],i.items.land.push({id:"windmill",name:"Il Mulino",x:M,z:F});break}}{for(let U=0;U<600;U++){let z=W()*Le,G=700+W()*400,X=Math.cos(z)*G,Z=Math.sin(z)*G,rt=It(X,Z);if(!(rt<30||rt>70||Nt(X,Z,30)||Math.abs(It(X+14,Z)-rt)>2||Math.abs(It(X,Z+14)-rt)>2)){Zn(X,Z,26,14,3,.4),sn.box(X+17,rt+1,Z+6,8,2,8,.4,"#8f8a80"),i.items.land.push({id:"villa",name:"Villa Dueck",x:X,z:Z});break}}let _=Math.PI*.55,y=1700;for(;y>300&&!(r(Math.cos(_)*y,Math.sin(_)*y)>=1);y-=3);let b=Math.cos(_)*y,M=Math.sin(_)*y,F=Math.atan2(Math.sin(_),Math.cos(_));for(let U=0;U<14;U++)sn.box(b+Math.cos(_)*U*3,1,M+Math.sin(_)*U*3,3,.4,5,-F+Math.PI/2,"#8a6a46"),U%3===0&&sn.cyl(b+Math.cos(_)*U*3+2,-1,M+Math.sin(_)*U*3+2,.3,.3,3,6,"#5a432c");i.items.land.push({id:"pier",name:"Il Molo",x:b,z:M})}let Fi=new le(sn.build(),new Ze({vertexColors:!0,roughness:.75}));if(Fi.castShadow=!0,Fi.receiveShadow=!0,i.group.add(Fi),i.items.windmill){let _=new Qe;for(let U=0;U<4;U++){let z=U*Math.PI/2;_.box(Math.cos(z)*5,Math.sin(z)*5,0,1.2,9,.15,0,"#f3ecd8")}let y=new le(_.build(),new Ze({vertexColors:!0})),[b,M,F]=i.items.windmill;y.position.set(b,M,F+3.4),i.group.add(y),i.windmillBlades=y}{let _=new Qe,y=A.pts[0],b=A.pts[3],M=b.x-y.x,F=b.z-y.z,U=Math.atan2(M,F),z=A.ys[0],G=Math.cos(U),X=-Math.sin(U),Z=A.width/2+3;for(let Tt of[-1,1])_.box(y.x+G*Z*Tt,z+4.5,y.z+X*Z*Tt,1.2,9,1.2,U,"#2a2d34");_.box(y.x,z+9.2,y.z,Z*2+1.2,1.8,1.4,U,"#c9252b"),_.box(y.x,z+8.2,y.z,Z*2+1,.4,1.2,U,"#f4f4f0");for(let Tt=0;Tt<3;Tt++){let pt=A.pts[12+Tt*9].x,Xt=A.pts[12+Tt*9].z}let rt=A.pts[10],st=A.pts[11],St=Math.atan2(st.x-rt.x,st.z-rt.z),vt=Math.cos(St),ot=-Math.sin(St);for(let Tt=0;Tt<6;Tt++)_.box(rt.x+vt*(-Z-12-Tt*2.2),z+1+Tt*1.3,rt.z+ot*(-Z-12-Tt*2.2),2.2,2+Tt*1.3,46,St,Tt%2?"#2f5fa8":"#c9252b");let At=new le(_.build(),new Ze({vertexColors:!0,roughness:.6}));At.castShadow=!0,i.group.add(At),i.startGantry=[y.x,z,y.z];for(let Tt=0;Tt<6;Tt++)for(let pt=0;pt<46;pt+=2);Rt(rt.x+vt*(-Z-16),rt.z+ot*(-Z-16),6,!1)}let _s=(()=>{let y=new Float32Array(65536),b=sc(31);for(let G=0;G<256;G++)for(let X=0;X<256;X++){let Z=X/256*Le,rt=G/256*Le;y[G*256+X]=b.fbm(Math.cos(Z)*2.2+5,Math.sin(Z)*2.2+Math.cos(rt)*2.2,4)+b.fbm(Math.sin(rt)*2.6,Math.cos(rt)*2.6+Math.sin(Z)*1.7,3)*.6}let M=document.createElement("canvas");M.width=M.height=256;let F=M.getContext("2d"),U=F.createImageData(256,256);for(let G=0;G<256;G++)for(let X=0;X<256;X++){let Z=y[G*256+(X+1)%256]-y[G*256+(X+256-1)%256],rt=y[(G+1)%256*256+X]-y[(G+256-1)%256*256+X],st=Math.hypot(Z*6,rt*6,1),St=(G*256+X)*4;U.data[St]=(Z*6/st*.5+.5)*255,U.data[St+1]=(rt*6/st*.5+.5)*255,U.data[St+2]=(1/st*.5+.5)*255,U.data[St+3]=255}F.putImageData(U,0,0);let z=new Rs(M);return z.wrapS=z.wrapT=as,z.repeat.set(220,220),z.anisotropy=8,z})(),Oi=_s.clone();Oi.repeat.set(70,70),Oi.needsUpdate=!0;let di=new ls({color:744568,roughness:.12,metalness:.05,transparent:!0,opacity:.86,normalMap:_s,normalScale:new Qt(.45,.45),envMapIntensity:1.4,clearcoat:.6,clearcoatRoughness:.15}),Qn=new le(new Bn(14e3,14e3),di);Qn.rotation.x=-Math.PI/2,Qn.position.y=rc,Qn.receiveShadow=!0,i.group.add(Qn),i.sea=Qn,i.mats.sea=di,i.seaTex=[_s,Oi];let E=new le(new Bn(14e3,14e3),new an({color:535360}));E.rotation.x=-Math.PI/2,E.position.y=-60,i.group.add(E),t(.9,"Placing the events"),await Pr();{let _=Math.floor(d.m*.285),y=d.pts[_],b=d.pts[_+3];i.spawn={x:y.x,z:y.z,yaw:Math.atan2(b.x-y.x,b.z-y.z)}}i.size=jt,i.near=Ht;{let _={};for(let[y,b]of i.colliders){let M=b.filter(F=>{let U=i.near(F[0],F[1]);return!(U.road>=0&&U.d<U.hw+F[2]+2.2)});M.length?_[y]=M:i.colliders.delete(y),M.length&&i.colliders.set(y,M)}}return i.addCollider=Rt,i}var en=s=>new Zt(s),p_="varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }",m_=`
varying vec3 vDir;
uniform vec3 uSun, uMoon, uZen, uHor, uCloudLit, uCloudDark, uSunCol;
uniform float uNight, uTime, uCloud, uRain;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for(int i=0;i<5;i++){ s += a * vn(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float hh = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uHor, uZen, pow(hh, 0.5));
  float sd = max(dot(d, uSun), 0.0);
  c += uSunCol * pow(sd, 6.0) * 0.28 * (1.0 - uNight);
  c += uSunCol * pow(sd, 90.0) * 0.8 * (1.0 - uNight);
  float disc = smoothstep(0.99955, 0.99985, sd);
  c += uSunCol * disc * 6.0 * (1.0 - uRain * 0.9);
  float md = max(dot(d, uMoon), 0.0);
  c += vec3(0.75, 0.82, 1.0) * smoothstep(0.9992, 0.9996, md) * 2.2 * uNight;
  c += vec3(0.25, 0.3, 0.5) * pow(md, 40.0) * 0.4 * uNight;
  vec3 q = floor(d * 260.0);
  float st = fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  c += vec3(1.0, 0.95, 0.9) * step(0.9972, st) * uNight * smoothstep(0.02, 0.35, d.y) * (0.6 + 0.4 * sin(uTime * 3.0 + st * 80.0));
  // clouds on a flat layer overhead
  if(d.y > 0.0){
    vec2 cp = d.xz / (d.y + 0.14) * 0.85 + vec2(uTime * 0.012, uTime * 0.004);
    float n = fbm(cp * 1.15);
    float cov = mix(0.62, 0.36, uCloud);
    float cl = smoothstep(cov, cov + 0.28, n) * smoothstep(0.0, 0.2, d.y);
    float lit = smoothstep(0.0, 0.5, fbm(cp * 1.15 + uSun.xz * 0.35) - n + 0.5);
    vec3 cc = mix(uCloudDark, uCloudLit, clamp(lit + sd * 0.4, 0.0, 1.0));
    cc = mix(cc, uCloudDark * 0.8, uRain * 0.7);
    c = mix(c, cc, cl * (0.55 + 0.4 * uCloud));
  }
  c = mix(c, uHor, smoothstep(0.0, -0.12, d.y));
  gl_FragColor = vec4(c, 1.0);
}`;function ef(s,t){let e={uSun:{value:new Y(0,1,0)},uMoon:{value:new Y(0,-1,0)},uZen:{value:en("#2f6fc4")},uHor:{value:en("#9cc7ee")},uCloudLit:{value:en("#ffffff")},uCloudDark:{value:en("#8a94a8")},uSunCol:{value:en("#fff1d0")},uNight:{value:0},uTime:{value:0},uCloud:{value:.3},uRain:{value:0}},n=new hn({uniforms:e,vertexShader:p_,fragmentShader:m_,side:bn,depthWrite:!1,depthTest:!1,fog:!1}),i=new le(new gr(900,32,16),n);i.frustumCulled=!1,i.renderOrder=-10,s.add(i);let r=new Ts,a=new le(new gr(100,32,16),n);r.add(a);let o=new Tr(t),l=null,c="",h={night:[en("#03050d"),en("#080d1c")],dusk:[en("#27386a"),en("#ff8a52")],day:[en("#2a68c0"),en("#a6cdf0")]};function f(p,u,d,m,g,x){e.uTime.value+=m;let w=(p-6)/24*Le,I=Math.cos(w),A=Math.sin(w),D=new Y(I*.82,A,I*.57).normalize(),C=D.y;e.uSun.value.copy(D),e.uMoon.value.copy(D).multiplyScalar(-1);let v=dn(-.06,.32,C),R=ce(1-Math.abs(C-.02)/.2,0,1),k=1-dn(-.22,.02,C),P=new Zt().copy(h.night[0]).lerp(h.dusk[0],1-k).lerp(h.day[0],v),H=new Zt().copy(h.night[1]).lerp(h.dusk[1],ce(1-k,0,1)*(1-v*.55)).lerp(h.day[1],v);H.lerp(en("#ff7f45"),R*.45*(1-d*.7));let V=en("#7d8794").multiplyScalar(.25+.75*v);P.lerp(V,d*.75),H.lerp(V.clone().multiplyScalar(1.15),d*.8),e.uZen.value.copy(P),e.uHor.value.copy(H),e.uNight.value=k,e.uCloud.value=u,e.uRain.value=d,e.uSunCol.value.copy(en("#ffe6b8")).lerp(en("#ff9a55"),ce(1-C*3.2,0,1)),e.uCloudLit.value.copy(en("#ffffff")).lerp(en("#ffb27a"),R*.8).multiplyScalar(.15+.85*v+.12*k),e.uCloudDark.value.copy(en("#7e889c")).lerp(en("#6a4a5a"),R*.5).multiplyScalar(.12+.88*v+.05*k),i.position.copy(g);let K=Math.round(p*3)+"|"+Math.round(d*4)+"|"+Math.round(u*3);if(x||K!==c){c=K;let O=l;l=o.fromScene(r,0,.1,400),s.environment=l.texture,O&&O.dispose()}return{sun:D,e:C,day:v,dusk:R,night:k,zen:P,hor:H}}return{update:f,uniforms:e,dome:i}}function nf(s,t,e){let n=new ga(16777215,3);n.castShadow=e!=="low";let i=e==="high"?3072:2048;n.shadow.mapSize.set(i,i);let r=n.shadow.camera;r.left=-75,r.right=75,r.top=75,r.bottom=-75,r.near=1,r.far=520,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.radius=2.4,s.add(n),s.add(n.target);let a=new da(11192575,4866096,.35);s.add(a),s.fog=new Kr(10274798,150,2600),t.shadowMap.enabled=e!=="low",t.shadowMap.type=Ls;let o=150/i,l=new Y;function c(h,f,p){let u=h.e>-.1,d=u?h.sun:h.sun.clone().multiplyScalar(-1),m=3.4*dn(-.04,.3,h.e)*(1-f*.65),g=.95*h.night*(1-f*.4);n.intensity=Math.max(m,g)+1e-4,n.color.copy(en("#fff0d6")).lerp(en("#ff9d5c"),ce(1-h.e*3.4,0,1)*(u?1:0)).lerp(en("#ff7a3a"),ce(1-h.e*7,0,1)*(u?.6:0)).lerp(en("#9db6ff"),h.night*.8),l.copy(p),l.x=Math.round(l.x/o)*o,l.z=Math.round(l.z/o)*o,l.y=Math.round(l.y/o)*o,n.target.position.copy(l),n.position.copy(l).addScaledVector(d,260),n.target.updateMatrixWorld(),a.intensity=(.2+.42*h.day)*(1-f*.2)+.4*h.night+.25*h.dusk,a.color.copy(h.zen).lerp(en("#ffffff"),.45*(1-h.dusk)).lerp(en("#ff9a6a"),h.dusk*.55),a.groundColor.copy(en("#4a4030")).lerp(en("#6a3a24"),h.dusk*.6).multiplyScalar(.4+.6*h.day),s.environmentIntensity=.4+.85*h.day*(1-f*.35)+.55*h.night+.2*h.dusk,s.fog.color.copy(h.hor),s.fog.near=He(150,40,f),s.fog.far=He(2600,700,f)*(.75+.25*h.day),t.toneMappingExposure=.9+.2*h.day+.25*h.night+.1*h.dusk}return{update:c,sun:n,hemi:a}}var g_=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`,x_="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }",za=class{constructor(t,e,n){this.max=e,this.n=0,this.head=0,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max_=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new Je;i.setAttribute("position",new je(this.pos,3).setUsage(ms)),i.setAttribute("aSize",new je(this.size,1).setUsage(ms)),i.setAttribute("aAlpha",new je(this.alpha,1).setUsage(ms)),i.setAttribute("aColor",new je(this.color,3).setUsage(ms)),this.uniforms={uScale:{value:600}},this.mat=new hn({uniforms:this.uniforms,vertexShader:g_,fragmentShader:x_,transparent:!0,depthWrite:!1,blending:n?zn:fs}),this.pts=new na(i,this.mat),this.pts.frustumCulled=!1,this.geo=i,t.add(this.pts),this.life.fill(0)}emit(t,e,n,i,r,a,o,l,c,h,f,p=0,u=1){let d=this.head;this.head=(this.head+1)%this.max,this.pos[d*3]=t,this.pos[d*3+1]=e,this.pos[d*3+2]=n,this.vel[d*3]=i,this.vel[d*3+1]=r,this.vel[d*3+2]=a,this.life[d]=o,this.max_[d]=o,this.s0[d]=l,this.s1[d]=c,this.a0[d]=f,this.grav[d]=p,this.drag[d]=u,this.color[d*3]=h[0],this.color[d*3+1]=h[1],this.color[d*3+2]=h[2]}update(t,e,n){this.uniforms.uScale.value=n*.5/Math.tan(e*Math.PI/180/2);for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0,this.size[i]=0;continue}this.life[i]-=t;let r=1-this.life[i]/this.max_[i],a=Math.pow(this.drag[i],t*60);this.vel[i*3]*=a,this.vel[i*3+1]=this.vel[i*3+1]*a-this.grav[i]*t,this.vel[i*3+2]*=a,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=He(this.s0[i],this.s1[i],r),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8+.2)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}},ac=class{constructor(t,e=1600){this.max=e,this.head=0,this.p=new Float32Array(e*4*3),this.c=new Float32Array(e*4*4);let n=[];for(let r=0;r<e;r++){let a=r*4;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new Je;i.setAttribute("position",new je(this.p,3).setUsage(ms)),i.setAttribute("color",new je(this.c,4).setUsage(ms)),i.setIndex(n),this.geo=i,this.mesh=new le(i,new an({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last={}}mark(t,e,n,i,r,a,o,l){let c=this.last[t];if(!c){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}if(Math.hypot(e-c.x,i-c.z)<.25)return;if(Math.hypot(e-c.x,i-c.z)>6){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}let h=this.head,f=h*12,p=h*16;this.head=(h+1)%this.max;let u=-c.hz*o,d=c.hx*o,m=-a*o,g=r*o;this.p.set([c.x-u,c.y+.04,c.z-d,c.x+u,c.y+.04,c.z+d,e-m,n+.04,i-g,e+m,n+.04,i+g],f);for(let x=0;x<4;x++)this.c[p+x*4]=.02,this.c[p+x*4+1]=.02,this.c[p+x*4+2]=.03,this.c[p+x*4+3]=l;this.last[t]={x:e,y:n,z:i,hx:r,hz:a},this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}release(t){delete this.last[t]}};function sf(s,t=2600){let e=new Float32Array(t*6),n=new Float32Array(t*2),i=si(5);for(let c=0;c<t;c++){let h=i()*44,f=i()*44,p=i()*44;e.set([h,f,p,h,f,p],c*6),n[c*2]=0,n[c*2+1]=1}let r=new Je;r.setAttribute("position",new je(e,3)),r.setAttribute("aEnd",new je(n,1));let a={uTime:{value:0},uCam:{value:new Y},uRain:{value:0},uVel:{value:new Y}},o=new hn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:"uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }"}),l=new ea(r,o);return l.frustumCulled=!1,l.visible=!1,s.add(l),{lines:l,update(c,h,f,p){a.uTime.value=c,a.uCam.value.copy(h),a.uRain.value=f,a.uVel.value.copy(p),l.visible=f>.03}}}function af(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Je;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<s.length;++p){let u=s[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=s[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=rf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let m=0;m<a[h].length;++m)u.push(a[h][m][p]);let d=rf(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function rf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new je(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let m=h.getComponent(p,d);o.setComponent(p+f,d,m)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Hn=[{id:"pico",name:"Pico",kind:"City hatch",speed:38,acc:9,grip:1,gk:7.5,drift:.9,brake:28,price:[0,0],L:3.7,W:1.74,H:1,cab:.56,cabLen:1.9,hood:.7,tail:.88,wheel:.31,spoiler:0,color:"#f2c230"},{id:"vento",name:"Vento",kind:"Sport coupe",speed:52,acc:14,grip:1.05,gk:8.5,drift:1,brake:31,price:[4e3,240],L:4.2,W:1.82,H:.98,cab:.5,cabLen:1.75,hood:.78,tail:.84,wheel:.33,spoiler:1,color:"#d63a3a"},{id:"drago",name:"Drago",kind:"Muscle drifter",speed:60,acc:19,grip:.9,gk:7,drift:1.35,brake:31,price:[2e4,900],L:4.7,W:1.9,H:1.02,cab:.5,cabLen:1.8,hood:.88,tail:.72,wheel:.35,spoiler:2,color:"#e8641c"},{id:"fulmine",name:"Fulmine",kind:"Super GT",speed:72,acc:23,grip:1.18,gk:10,drift:.95,brake:36,price:[8e4,2800],L:4.5,W:1.94,H:.92,cab:.44,cabLen:1.6,hood:.85,tail:.8,wheel:.35,spoiler:3,color:"#2f6bff"},{id:"spettro",name:"Spettro",kind:"Hypercar",speed:84,acc:27,grip:1.25,gk:11,drift:.85,brake:40,price:[4e5,9e3],L:4.6,W:2,H:.86,cab:.4,cabLen:1.45,hood:.92,tail:.74,wheel:.36,spoiler:4,color:"#14e0b8"}],lf=["#f2c230","#d63a3a","#e8641c","#2f6bff","#14e0b8","#f4f4f4","#18181c","#8a3cff","#ff4fa3","#3aa84a","#9aa4b2","#0b2a6b"],cf=[{id:"eng",name:"Engine",desc:"+7% power & top speed per level"},{id:"tyr",name:"Tyres",desc:"+8% grip per level"},{id:"nit",name:"Nitro",desc:"+30% tank & stronger boost per level"}],ka=s=>({eng:1+.07*(s[0]||0),tyr:1+.08*(s[1]||0),nit:1+.3*(s[2]||0)}),kh=(s,t)=>s.speed*ka(t||[]).eng;var fn={};function __(){if(fn.ok)return fn;let s=(e,n)=>{let i=new ei(e,e,n,22,1);return i.rotateZ(Math.PI/2),i};fn.tireM=new Ze({color:1381655,roughness:.92,metalness:0}),fn.rimM=new Ze({color:9344931,roughness:.32,metalness:.85,envMapIntensity:.9}),fn.discM=new Ze({color:526346,roughness:.5,metalness:.4}),fn.glassM=new ls({color:659480,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}),fn.trimM=new ca({vertexColors:!0}),fn.headM=new an({color:new Zt(1.6,1.55,1.3),toneMapped:!1}),fn.arch=new an({color:328966}),fn.wg={};let t=(e,n,i=30)=>{let r=e.map(([o,l])=>new Qt(o,l*n));n<0&&r.reverse();let a=new oa(r,i);return a.rotateZ(-Math.PI/2),a};return fn.getWheel=(e,n,i,r)=>{let a=e+"|"+n+"|"+i+"|"+r;if(fn.wg[a])return fn.wg[a];let o=e*.64,l=n/2,c=t([[o*.98,-l*.92],[e*.8,-l*1.02],[e*.93,-l*.95],[e*.985,-l*.62],[e,-l*.25],[e,l*.25],[e*.985,l*.62],[e*.93,l*.95],[e*.8,l*1.02],[o*.98,l*.92]],i),f=[t([[o*1.02,-l*.7],[o*1.03,l*.95],[o*.98,l*1],[o*.9,l*.92],[o*.86,l*.4],[o*.3,l*.55],[o*.16,l*.75],[.001,l*.78]],i,28)],p=r?5:6;for(let g=0;g<p;g++){let x=new Yi(l*.34,o*.82,o*(r?.2:.14));x.translate(i*l*.72,o*.5,0),x.rotateX(g/p*Le),f.push(x)}let u=new ei(o*.2,o*.2,l*.3,14);u.rotateZ(Math.PI/2),u.translate(i*l*.9,0,0),f.push(u);let d=af(f.map(g=>{let x=g.index?g.toNonIndexed():g;return x.deleteAttribute("uv"),x})),m=new ei(o*.82,o*.82,.035,26);return m.rotateZ(Math.PI/2),m.translate(-i*l*.1,0,0),fn.wg[a]={tire:c,rim:d,disc:m},fn.wg[a]},fn.rubber=new Ze({color:1710620,roughness:.9,metalness:0}),fn.alloy=new Ze({color:12173514,roughness:.22,metalness:.95,side:Cn}),fn.caliper=new Ze({color:14163996,roughness:.5,metalness:.2}),fn.discM=new Ze({color:5593182,roughness:.45,metalness:.8}),fn.archIn=new an({color:328966,side:bn}),fn.glow=qn(128,128,(e,n,i)=>{let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)},{repeat:!1}),fn.beam=qn(64,128,(e,n,i)=>{let r=e.createLinearGradient(0,i,0,0);r.addColorStop(0,"rgba(255,245,215,0.9)"),r.addColorStop(.4,"rgba(255,240,200,0.25)"),r.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=a,e.fillRect(0,0,n,i)},{repeat:!1}),fn.ok=!0,fn}function lc(s,t,e={}){let n=__(),i=new Ln,r=s.L,a=r/2,o=s.W/2,l=s.H,c=s.wheel,h=.27,f=!!e.ghost,p=f?new an({color:6746367,transparent:!0,opacity:.38,depthWrite:!1}):new ls({color:new Zt(t).multiplyScalar(.92),metalness:.35,roughness:.5,clearcoat:0}),u=c*.86,d=l*.56,m=s.spoiler>=3,g=(Vt,se,jt)=>{let Ce=(ve,be,we,De)=>{let Ae=se[ve],zt=se[be],Re=se[we],xe=se[De],$=zt[0]-Ae[0],Mn=zt[1]-Ae[1],Xe=zt[2]-Ae[2],Ge=xe[0]-Ae[0],lt=xe[1]-Ae[1],de=xe[2]-Ae[2],Kt=Mn*de-Xe*lt,ne=Xe*Ge-$*de,L=$*lt-Mn*Ge,T=Math.hypot(Kt,ne,L)||1;Kt/=T,ne/=T,L/=T;let j=(Ae[0]+Re[0])/2,Lt=(Ae[1]+Re[1])/2,gt=(Ae[2]+Re[2])/2,Bt=se.reduce((Pt,B)=>Pt+B[0],0)/8,Rt=se.reduce((Pt,B)=>Pt+B[1],0)/8,W=se.reduce((Pt,B)=>Pt+B[2],0)/8;(j-Bt)*Kt+(Lt-Rt)*ne+(gt-W)*L<0&&(Kt=-Kt,ne=-ne,L=-L,[be,De]=[De,be]);let ut=[ve,be,we,De].map(Pt=>Vt.vert(se[Pt][0],se[Pt][1],se[Pt][2],Kt,ne,L,jt));Vt.quad(ut[0],ut[1],ut[2],ut[3])};Ce(0,1,2,3),Ce(4,5,6,7),Ce(0,1,5,4),Ce(1,2,6,5),Ce(2,3,7,6),Ce(3,0,4,7)},x=(Vt,se,jt,Ce,ve,be,we,De,Ae=0)=>[[-jt,we,Vt],[jt,we,Vt],[jt,we,se],[-jt,we,se],[-be,De,Ce],[be,De,Ce],[be,De,ve],[-be,De,ve]],w=new Qe,I="#ffffff";g(w,x(-a,a,o*.98,-a,a-.07,o*.94,u,d),I),g(w,x(a*.35,a,o*.97,a*.35,a-.05,o*.9,d-.02,d+.05-(m?.12:.03)),I);let A=-a*.08-(m?.1:0),D=s.cabLen/2,C=l,v=d+.04,R=new Qe;g(R,x(A-D-.18,A+D+.42,o*.9,A-D+.12,A+D-.28-(m?.25:0),o*.74,v,C),"#0d1118");let P=new Qe;P.box(0,C+.025,A-.05-(m?.05:0),o*1.42,.06,A+D-.28-(m?.25:0)-(A-D+.12)+.28,0,I);let H=new le(w.build(),p);H.geometry.deleteAttribute("color"),H.castShadow=!f,i.add(H);let V=new le(R.build(),f?p:n.glassM);V.geometry.deleteAttribute("color"),V.castShadow=!f,i.add(V);let K=new le(P.build(),p);K.geometry.deleteAttribute("color"),K.castShadow=!f,i.add(K);let O=f?p:n.trimM,Q=new Qe,it="#0e0f12",et="#2a2d33",yt="#b8bec8",at=d;Q.box(0,u+.05,a-.06,o*1.96,.13,.16,0,it),Q.box(0,u+.08,-a+.06,o*1.96,.16,.16,0,it),Q.box(0,u-.02,a+.02,o*1.9,.05,.3,0,et),Q.box(0,u+.04,0,o*2,.1,r*.78,0,it),Q.box(0,d-.17,a+.005,o*.8,.16,.04,0,et);for(let Vt=0;Vt<3;Vt++)Q.box(0,d-.2+Vt*.05,a+.025,o*.7,.012,.01,0,yt);for(let Vt of[-1,1])Q.box(Vt*o*.7,u+.05,-a-.05,.12,.12,.2,0,yt),Q.box(Vt*(o*.88+.06),v+.02,A+D*.82,.13,.1,.17,0,it);if(s.spoiler>=1){let Vt=s.spoiler===1?.12:.34+.04*s.spoiler,se=o*(s.spoiler===1?1.5:1.9);for(let jt of[-1,1])Q.box(jt*o*.62,d+Vt*.45,-a+.3,.07,Vt,.18,0,it);Q.box(0,d+Vt*.9,-a+.3,se,.05,.3,0,it)}let xt=new le(Q.build(),O);i.add(xt);let wt=new Qe;for(let Vt of[-1,1])wt.box(Vt*o*.66,d-.07,a+.012,o*.5,.075,.05,0,I),wt.box(Vt*o*.66,d-.17,a+.01,o*.34,.03,.05,0,I);m&&wt.box(0,d-.07,a+.015,o*.5,.025,.04,0,I);let Ut=new le(wt.build(),f?p:n.headM);i.add(Ut);let dt=f?p:new an({color:new Zt(.7,.02,.02),toneMapped:!1}),nt=new Qe;nt.box(0,d-.05,-a-.012,o*1.7,.06,.04,0,I);for(let Vt of[-1,1])nt.box(Vt*o*.72,d-.12,-a-.012,o*.46,.1,.04,0,I);let _t=new le(nt.build(),dt);i.add(_t);let Ct=new Qe;Ct.box(0,u+.26,-a-.02,.4,.1,.02,0,"#e8e8e8"),i.add(new le(Ct.build(),O));let Mt=[];if(!f){let Vt=(jt,Ce,ve,be,we,De,Ae,zt)=>{let Re=new le(new Bn(ve,be),new an({map:jt,color:Ce,transparent:!0,opacity:0,depthWrite:!1,blending:zn,toneMapped:!1,side:Cn,fog:!1}));return Re.position.set(we,De,Ae),Re.rotation.set(zt,0,0),Re.renderOrder=3,i.add(Re),Re},se=new Zt(t).multiplyScalar(1.6);Mt.push([Vt(n.glow,se,o*2.9,r*1.25,0,.07,0,-Math.PI/2),.75]);for(let jt of[-1,1])Mt.push([Vt(n.beam,new Zt(1,.96,.82),2.6,15,jt*o*.58,.55,a+7.2,-Math.PI/2),.5]),Mt.push([Vt(n.glow,new Zt(1,.95,.8),1.2,1.2,jt*o*.62,at-.36,a+.2,0),.8]),Mt.push([Vt(n.glow,new Zt(1,.08,.05),1.4,.9,jt*o*.7,at-.15,-a-.15,0),.9,1])}let bt=[],Ht=r*.34,ge=o*.99-h*.5+.09;for(let Vt of[1,-1])for(let se of[1,-1]){let jt=se*Ht*(se>0?1.04:1),Ce=new Ln,ve=new Ln;Ce.position.set(Vt*ge,c,jt),Ce.add(ve);let be=n.getWheel(c,h,Vt,s.spoiler>=2),we=new le(be.tire,f?p:n.rubber),De=new le(be.rim,f?p:n.alloy);if(we.castShadow=!f,ve.add(we,De),!f){ve.add(new le(be.disc,n.discM));let Ae=new le(new Yi(.07,c*.55,c*.5),n.caliper);Ae.position.set(-Vt*h*.1,0,c*.42),Ce.add(Ae);let zt=new le(new Cs(c*1.2,28),n.arch);zt.rotation.y=Vt*Math.PI/2,zt.position.set(Vt*(o*.99+.012),c,jt),i.add(zt)}i.add(Ce),bt.push({pivot:Ce,spin:ve,front:se>0,x:Vt*ge,z:jt,r:c})}return{group:i,wheels:bt,wr:c,body:p,tail:dt,def:s,setBrake(Vt){f||dt.color.setRGB(.55+Vt*2.4,.02+Vt*.05,.02+Vt*.05)},setLights(Vt){f||n.headM.color.setScalar(Vt?2.6:.9)},setNight(Vt,se){for(let[jt,Ce,ve]of Mt)jt.material.opacity=Vt*Ce*(ve?.5+se:1)},setColor(Vt){f||p.color.set(Vt).multiplyScalar(.92)},dispose(){}}}var of={asphalt:[1,0],dirt:[.74,.55],grass:[.52,1.5],sand:[.44,2.4],snow:[.4,1]},zh=26,oc=class{constructor(t,e,n){this.def=t,this.model=e,this.lv=n||[0,0,0],this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vy=0,this.yr=0,this.steer=0,this.nitro=1,this.boost=!1,this.grounded=!0,this.pitch=0,this.rampT=0,this.roll=0,this.surf="asphalt",this.onRoad=!0,this.slip=0,this.impact=0,this.landed=0,this.water=!1,this.airT=0,this.rampT=0,this.rpm=.2,this.gear=1,this.brakeOn=0,this.wspin=0,this.drifting=!1,this.drift=!1,this.slipA=0,this.dT=0,this.driftAng=0,this.accel=0,this.latG=0,this.hp=0,this.spf=0,this.wh=[0,0,0,0],this.lastSafe={x:0,z:0,yaw:0,y:0},this.safeT=0,this.rq={n:0}}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setUpgrades(t){this.lv=t||[0,0,0]}reset(t,e,n,i,r){this.x=e,this.z=n,this.y=t.H(e,n),this.yaw=i,r||(this.vx=this.vz=this.vy=0),this.yr=0,this.steer=0,this.grounded=!0,this.water=!1,this.pitch=this.roll=0,this.airT=0,this.lastSafe={x:e,z:n,yaw:i,y:this.y},this.safeT=0,this.sync()}respawn(t){let e=this.lastSafe;this.reset(t,e.x,e.z,e.yaw)}step(t,e,n,i){let r=t>.01818181818181818?Math.ceil(t*55):1,a=t/r;for(let o=0;o<r;o++)this.sub(a,e,n,i);this.sync(t)}sub(t,e,n,i){let r=this.def,a=ka(this.lv),o=r.speed*a.eng,l=r.acc*(.85+.15*a.eng)*a.eng**.8,c=Math.sin(this.yaw),h=Math.cos(this.yaw),f=this.vx*c+this.vz*h,p=this.vx*h-this.vz*c,u=Math.hypot(f,p),d=n.near(this.x,this.z),m=d.road>=0&&d.d<d.hw+1.3;this.onRoad=m;let g="grass";m?g=n.roads[d.road].surface:this.y<2.3&&this.grounded&&(g="sand"),this.surf=g;let x=of[g]||of.grass,w=x[0]*r.grip*a.tyr;(g==="asphalt"||g==="dirt")&&i.rain&&(w*=1-.3*i.rain),this.grounded||(w=.04);let I=!!e.hand,A=e.thr||0,D=e.brk||0,C=A-D,v=r.gk*a.tyr*x[0]*(this.grounded?1:.05)*((g==="asphalt"||g==="dirt")&&i.rain?1-.28*i.rain:1),R=o*(this.boost?1.18:1)*(g==="grass"?.9:g==="sand"?.8:1);this.boost=!1;let k=Math.sin(this.yaw),P=Math.cos(this.yaw),H=r.L*.36,V=r.W*.45,K=n.H(this.x+k*H,this.z+P*H),O=n.H(this.x-k*H,this.z-P*H),Q=n.H(this.x+P*V,this.z-k*V),it=n.H(this.x-P*V,this.z+k*V),et=(K-O)/(2*H),yt=(Q-it)/(2*V),at=Math.hypot(f,p),xt=0;if(e.nitro&&this.nitro>.01&&C>.1&&this.grounded&&!i.noNitro?(this.boost=!0,xt=1,this.nitro=Math.max(0,this.nitro-t*.22/a.nit)):this.nitro=Math.min(1,this.nitro+t*.025),!this.drift&&this.grounded&&f>9&&Math.abs(e.steer)>.2&&(g==="asphalt"||g==="dirt")&&(I||A>0&&Math.abs(e.steer)>.9&&at>R*.6)){this.drift=!0,this.dT=0;let Mt=Math.atan2(this.vx,this.vz);this.slipA=Cr(Mt,this.yaw)-e.steer*.18}let wt=ce(v/r.gk*1.1+.1,.3,1);if(this.drift){let Mt=at,bt=Math.atan2(this.vx,this.vz);this.dT+=t,this.steer+=(e.steer-this.steer)*Math.min(1,t*6);let Ht=-this.steer*1.25*ce(Mt/10,0,1);bt+=Ht*t;let ge=-this.steer*.7;this.slipA+=(ge-this.slipA)*Math.min(1,t*(Math.abs(ge)>Math.abs(this.slipA)?3.2:4.5)),this.yaw=bt+this.slipA,this.yr=Ht,C>0?Mt+=(r.acc*.6+xt*8)*C*Math.max(0,1-Mt/R)*t:C<0&&(Mt-=14*-C*t),Mt-=(1+Math.abs(this.slipA)*2)*t,I&&(Mt-=2.5*t),Mt=Math.max(0,Mt),this.vx=Math.sin(bt)*Mt,this.vz=Math.cos(bt)*Mt,(Mt<6||!this.grounded||!I&&Math.abs(e.steer)<.15&&Math.abs(this.slipA)<.12&&this.dT>.3)&&(this.drift=!1),k=Math.sin(this.yaw),P=Math.cos(this.yaw),f=this.vx*k+this.vz*P,p=this.vx*P-this.vz*k,this.driftAng=Math.abs(this.slipA)}else{C>0?f<-.5?f+=22*C*t:f+=r.acc*(this.boost?1.5:1)*wt*C*t*Math.max(0,1-f/R)*(1.3-.3*ce(f/R,0,1))+xt*10*t*ce(1-f/R,0,1):C<0?f>.5?f+=r.brake*.8*C*t*ce(wt+.3,.5,1):f=Math.max(-10,f+6*C*t):f*=Math.max(0,1-.5*t),I&&(f*=Math.max(0,1-1.4*t)),f-=f*(.04+x[1]*.12)*t,f-=Math.sign(f)*Math.min(Math.abs(f),(this.grounded?et*zh*.5:0)*t*Math.sign(f||1))*0,this.grounded&&(f-=et*zh*.45*t),this.steer+=(e.steer-this.steer)*Math.min(1,t*(Math.abs(e.steer)>Math.abs(this.steer)?5:9));let Mt=Math.abs(f),bt=-this.steer*ce(f/6,-1,1)*2.1*(1-.5*ce(Mt/R,0,1))*(I?1.35:1);this.grounded?(this.yr=bt,this.yaw+=bt*t):this.yaw+=this.yr*t*.6,k=Math.sin(this.yaw),P=Math.cos(this.yaw),this.grounded&&(p*=Math.exp(-(I?1.1:r.gk*a.tyr*x[0]*(i.rain&&g!=="grass"?1-.28*i.rain:1))*t)),this.vx=f*k+p*P,this.vz=f*P-p*k}let Ut=k*et+P*yt,dt=P*et-k*yt,nt=Math.hypot(Ut,dt);if(nt>.85&&this.grounded){let Mt=(nt-.85)*40*t/nt;this.vx-=Ut*Mt,this.vz-=dt*Mt}this.accel=C>0?r.acc*C*Math.max(0,1-f/R):C<0?-20:0,this.slip=p,this.latG=p,this.x+=this.vx*t,this.z+=this.vz*t;let _t=this.rq;this.impact=0;for(let Mt=0;Mt<2;Mt++)if(n.collide(this.x,this.z,r.W*.5+.05,_t)){this.x+=_t.x*_t.pen,this.z+=_t.z*_t.pen;let bt=this.vx*_t.x+this.vz*_t.z;if(bt<0){let Ht=_t.tree?.12:.28;this.vx-=(1+Ht)*bt*_t.x,this.vz-=(1+Ht)*bt*_t.z,this.vx*=.93,this.vz*=.93,this.impact=Math.max(this.impact,-bt),this.yr+=(Math.random()-.5)*Math.min(2,-bt*.08)}}let Ct=n.H(this.x,this.z);if(n.rampH&&n.rampH(this.x,this.z)>.05?this.rampT=.5:this.rampT>0&&(this.rampT-=t),this.vy-=zh*t,this.y+=this.vy*t,this.y<=Ct){!this.grounded&&this.vy<-6&&(this.landed=-this.vy,this.vx*=.985,this.vz*=.985);let Mt=(Ct-this.gPrev)/t||0;isFinite(Mt)||(Mt=0),this.y=Ct,this.vy=Mt>4&&this.rampT>0?Math.min(Mt*.9,26):0,this.grounded=!0,this.airT=0}else(this.rampT>0?this.y>Ct+.5||this.y>Ct+.2&&this.vy>4:this.y>Ct+2.5)?(this.grounded&&(this.grounded=!1,this.airT=0),this.airT+=t):this.grounded&&(this.vy<5||!(this.rampT>0))?(this.y=Ct,this.vy=0):this.grounded=!0;if(this.gPrev=Ct,this.wh[0]=K,this.wh[1]=O,this.wh[2]=Q,this.wh[3]=it,this.sl=et,this.sw=yt,Ct<-.35&&this.y<.2&&(this.water=!0),m&&this.grounded&&!this.water&&(this.safeT+=t,this.safeT>.8)){this.safeT=0;let Mt=Math.atan2(d.tx,d.tz);this.lastSafe={x:this.x,z:this.z,yaw:Math.cos(this.yaw-Mt)<0?Mt+Math.PI:Mt,y:Ct}}this.drifting=this.grounded&&(this.drift||this.speed>12&&Math.abs(this.slip)>3.4)&&(g==="asphalt"||g==="dirt"),this.rpm=ce(Math.abs(f)/o,0,1.1)}sync(t=.016){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.def,r=Math.min(1,t*7),a=this.grounded?-Math.atan(this.sl||0):-Math.atan2(this.vy,Math.max(8,this.speed))*.7,o=this.grounded?Math.atan(this.sw||0)*-1:0,l=ce(-this.yr*this.fwd*.004,-.05,.05),c=ce(-this.accel*.0015,-.03,.03);this.pitch+=(a+c-this.pitch)*r,this.roll+=(o+l-this.roll)*r;let h=this.model.group;h.position.set(this.x,this.y,this.z),h.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");let f=this.fwd,p=f/this.model.wr;this.wspin=(this.wspin+p*t)%Le;for(let u of this.model.wheels)u.spin.rotation.x=this.wspin,u.front&&(u.pivot.rotation.y=-this.steer*.42*(1-Math.min(.6,this.speed/130)));this.model.setBrake(this.brakeOn)}pt(t,e,n,i){let r=Math.cos(this.yaw),a=Math.sin(this.yaw);return i.x=this.x+t*r+n*a,i.z=this.z-t*a+n*r,i.y=this.y+e,i}};var hf=[{id:"auto",name:"Autodromo Grand Prix",blurb:"Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.",road:"auto",type:"circuit",laps:3,f0:0,pay:40,tier:1,tod:14},{id:"coast",name:"Coast Sprint",blurb:"Flat out along the sea road, over the Long Hop, to the line.",road:"hwy",type:"sprint",f0:.42,f1:.74,pay:50,tier:1,tod:17.5},{id:"town",name:"Centro Storico Circuit",blurb:"Tight street racing round the old town. Three laps, no room for mistakes.",road:"town",type:"circuit",laps:3,f0:0,pay:60,tier:2,tod:20.5},{id:"pass",name:"Passo del Fulmine Climb",blurb:"Up the mountain pass from the sea to the clouds. Every hairpin counts.",road:"pass",type:"sprint",f0:0,f1:1,pay:80,tier:2,tod:9},{id:"rally",name:"Sterrato del Bosco",blurb:"Two laps of loose dirt through the pine forest. Slide it.",road:"rally",type:"circuit",laps:2,f0:0,pay:100,tier:3,tod:11},{id:"grand",name:"The Grand Loop",blurb:"The whole coast, once round the island. The longest race there is.",road:"hwy",type:"circuit",laps:1,f0:.27,pay:160,tier:3,tod:6.6}],fc=[{id:"easy",name:"Easy",pace:.86,mult:.6},{id:"norm",name:"Normal",pace:.95,mult:1},{id:"hard",name:"Hard",pace:1.03,mult:1.6}];function Hh(s,t){let e=s.roads.find(m=>m.id===t.road),n=e.m,i=t.type==="circuit",r=[];if(i){let m=Math.floor(t.f0*n);for(let g=0;g<n;g++)r.push((m+g)%n);r.push(r[0])}else{let m=Math.floor(t.f0*n),g=Math.min(n-1,Math.floor(t.f1*n));for(let x=m;x<=g;x++)r.push(x)}let a=r.length,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a),p=new Float32Array(a);for(let m=0;m<a;m++){let g=e.pts[r[m]];o[m]=g.x,l[m]=g.z,c[m]=e.ys[r[m]],m&&(h[m]=h[m-1]+Math.hypot(o[m]-o[m-1],l[m]-l[m-1]))}for(let m=0;m<a;m++){let g=Math.max(0,m-1),x=Math.min(a-1,m+1),w=o[x]-o[g],I=l[x]-l[g];i&&(m===0||m===a-1)&&(w=o[1]-o[a-2],I=l[1]-l[a-2]);let A=Math.hypot(w,I)||1;f[m]=w/A,p[m]=I/A}let u={road:e,n:a,X:o,Z:l,Y:c,S:h,TX:f,TZ:p,len:h[a-1],closed:i,laps:i?t.laps:1,hw:e.width/2,def:t,v:null},d=Math.max(4,Math.round(u.len/(t.type==="circuit"?260:340)));u.K=d,u.cps=[];for(let m=0;m<d;m++){let g=(m+1)/d*u.len,x=Yn(u,g,0);u.cps.push({x:x.x,z:x.z,y:x.y,yaw:x.yaw,tx:Math.sin(x.yaw),tz:Math.cos(x.yaw)})}if(u.total=d*u.laps,u.s0=0,u.endS=u.len*u.laps,!i){u.s0=45,u.endS=u.len;let m=(u.len-u.s0)/d;u.cps=[];for(let g=0;g<d;g++){let x=Yn(u,u.s0+(g+1)*m,0);u.cps.push({x:x.x,z:x.z,y:x.y,yaw:x.yaw,tx:Math.sin(x.yaw),tz:Math.cos(x.yaw)})}}return u.seg=(u.endS-u.s0)/u.total,u}function Yn(s,t,e,n){s.closed?t=(t%s.len+s.len)%s.len:t=ce(t,0,s.len);let i=n??0;if((i>=s.n-1||s.S[i]>t)&&(i=0),n==null||s.S[i+1]<t){let u=0,d=s.n-1;for(;d-u>1;){let m=u+d>>1;s.S[m]<=t?u=m:d=m}i=u}let r=Math.min(s.n-1,i+1),a=s.S[r]-s.S[i]||1,o=ce((t-s.S[i])/a,0,1),l=He(s.TX[i],s.TX[r],o),c=He(s.TZ[i],s.TZ[r],o),h=Math.hypot(l,c)||1,f=-c/h,p=l/h;return{x:He(s.X[i],s.X[r],o)+f*e,z:He(s.Z[i],s.Z[r],o)+p*e,y:He(s.Y[i],s.Y[r],o),yaw:Math.atan2(l,c),i,s:t}}function Gh(s,t,e,n,i){let r=s.n,a=new Float32Array(r),o=new Float32Array(r),l=5;for(let h=0;h<r;h++){let f=s.closed?(h-l+r-1)%(r-1):Math.max(0,h-l),p=s.closed?(h+l)%(r-1):Math.min(r-1,h+l),u=Math.atan2(s.TX[f],s.TZ[f]),d=Math.atan2(s.TX[p],s.TZ[p]),m=Math.abs(d-u);m>Math.PI&&(m=Le-m);let g=s.S[p]-s.S[f];g<0&&(g+=s.len),g=g||1,o[h]=m/g}for(let h=0;h<r;h++)a[h]=Math.min(t,Math.sqrt(e/Math.max(o[h],1e-4)));let c=s.closed?2:1;for(let h=0;h<c;h++){for(let f=r-2;f>=0;f--){let p=s.S[f+1]-s.S[f];a[f]=Math.min(a[f],Math.sqrt(a[f+1]*a[f+1]+2*i*p))}s.closed&&h===0&&(a[r-1]=Math.min(a[r-1],a[0])),s.closed||(a[0]=Math.min(a[0],1e9));for(let f=1;f<r;f++){let p=s.S[f]-s.S[f-1];a[f]=Math.min(a[f],Math.sqrt(a[f-1]*a[f-1]+2*n*p))}s.closed&&(a[0]=Math.min(a[0],a[r-1]))}if(!s.closed){a[0]=Math.min(a[0],4);for(let h=1;h<r;h++){let f=s.S[h]-s.S[h-1];a[h]=Math.min(a[h],Math.sqrt(a[h-1]*a[h-1]+2*n*f))}}return s.v=a,a}function v_(s,t){let e=0;for(let n=1;n<s.n;n++){let i=s.S[n]-s.S[n-1],r=Math.max(3,(t[n]+t[n-1])/2);e+=i/r}return e*s.laps+(s.closed?3:0)}function uf(s,t){let e=Hh(s,t),n=e.road.surface==="dirt",i=Gh(e,n?42:66,n?22:38,17,30),r=v_(e,i);return{gold:r*1.04,silver:r*1.14,bronze:r*1.3}}var cc=class{constructor(t,e,n){this.P=t,this.model=e,this.name=n.name,this.skill=n.skill,this.lane=n.lane,this.s=n.s0||0,this.v=0,this.hint=0,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.pace=1,this.hit=0,this.done=!1,this.t=0,this.off=n.lane,this.wspin=0,this.laneT=Math.random()*6,this.color=n.color,this.def=n.def,this.place(0)}total(){return this.P.endS}place(t){let e=this.P,n=Yn(e,this.s,this.off,this.hint);this.hint=n.i;let i=(n.yaw-this.yaw+Math.PI*3)%Le-Math.PI;this.yaw=t?this.yaw+i*Math.min(1,t*9):n.yaw;let r=Yn(e,this.s+3,this.off,n.i);this.pitch+=(-Math.atan2(r.y-n.y,3)-this.pitch)*Math.min(1,(t||1)*8),this.x=n.x,this.z=n.z,this.y=t?this.y+(n.y-this.y)*Math.min(1,t*14):n.y}step(t,e,n,i){let r=this.P;if(i&&!this.done){let o=(this.s%r.len+r.len)%r.len,l=Yn(r,o,0,this.hint).i,c=(r.v[l]||20)*this.skill*this.pace*n*(this.hit>0?.82:1),h=17,f=28;this.v+=ce(c-this.v,-f*t,h*t),this.s+=this.v*t,this.t+=t,this.hit>0&&(this.hit-=t),this.s>=this.total()&&(this.done=!0,this.s=this.total(),this.finish=this.t)}else this.done&&(this.v*=Math.exp(-.5*t),this.s+=this.v*t);i?(this.laneT+=t,this.off+=(this.lane+Math.sin(this.laneT*.35)*1.3-this.off)*Math.min(1,t*.8)):this.off=this.lane,this.place(t);let a=this.model.group;a.position.set(this.x,this.y,this.z),a.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.wspin=(this.wspin+this.v/this.model.wr*t)%Le;for(let o of this.model.wheels)o.spin.rotation.x=this.wspin;this.model.setBrake(0)}},hc=8,uc=class{constructor(){this.a=[],this.t=0,this.n=0}start(){this.a=[],this.t=0,this.n=0}tick(t,e,n,i){for(this.t+=t;this.t>=this.n/hc;)this.a.push(Math.round(e*10),Math.round(n*10),Math.round(i*100)),this.n++}data(t,e,n){return{v:1,hz:hc,ms:t,car:e,color:n,p:this.a.slice()}}},dc=class{constructor(t,e){this.d=t,this.model=e,this.on=!1,this.wspin=0,this.px=0,this.pz=0}pos(t,e){let n=this.d.p,i=this.d.hz||hc,r=n.length/3,a=t*i,o=Math.floor(a);if(o>=r-1)return e.x=n[(r-1)*3]/10,e.z=n[(r-1)*3+1]/10,e.yaw=n[(r-1)*3+2]/100,e.end=!0,e;if(o<0)return e.x=n[0]/10,e.z=n[1]/10,e.yaw=n[2]/100,e.end=!1,e;let l=a-o,c=o*3,h=c+3;e.x=He(n[c],n[h],l)/10,e.z=He(n[c+1],n[h+1],l)/10;let f=n[c+2]/100,u=n[h+2]/100-f;return u=(u+Math.PI*3)%Le-Math.PI,e.yaw=f+u*l,e.end=!1,e}update(t,e,n){let i=this._o||(this._o={});this.pos(t,i);let r=this.model.group,a=n.H(i.x,i.z);r.position.set(i.x,a,i.z),r.rotation.set(0,i.yaw,0,"YXZ"),r.visible=!i.end||t<this.d.ms/1e3+2;let o=Math.hypot(i.x-this.px,i.z-this.pz)/Math.max(e,.001);this.px=i.x,this.pz=i.z,this.wspin=(this.wspin+o/this.model.wr*e)%Le;for(let l of this.model.wheels)l.spin.rotation.x=this.wspin;return i}};function df(s,t){if(!s||!Array.isArray(s.p)||s.p.length<12||s.p.length>24e3||s.p.length%3)return!1;let e=s.hz||hc,n=s.p.length/3;if(Math.abs(n/e-t/1e3)>3)return!1;for(let i=1;i<n;i++){let r=s.p[i*3]-s.p[i*3-3],a=s.p[i*3+1]-s.p[i*3-2];if(Math.hypot(r,a)/10*e>140)return!1}return!0}function ff(s){let t=si(4242),e={coins:[],traps:[],zones:[],marks:[]},n=(m,g,x)=>{let w=s.near(m,g);return!(w.d<w.hw+x)},i=s.roads.find(m=>m.id==="hwy"),r=s.roads.find(m=>m.id==="pass"),a=s.roads.find(m=>m.id==="auto"),o=s.roads.find(m=>m.id==="town"),l=s.roads.find(m=>m.id==="rally"),c=(m,g,x=0)=>{let w=Math.floor(g*m.m)%m.m,I=m.pts[w],A=m.pts[(w+1)%m.m],D=A.x-I.x,C=A.z-I.z,v=Math.hypot(D,C)||1;return[I.x-C/v*x,I.z+D/v*x]},h=(m,g,x)=>e.coins.push({x:m,z:g,y:s.H(m,g)+1.3,tag:x});for(let m=0;m<8;m++){let[g,x]=c(i,.03+m*.12,m%2?2:-2);h(g,x,"coast")}for(let m=0;m<5;m++){let[g,x]=c(r,.1+m*.19,0);h(g,x,"pass")}for(let m=0;m<3;m++){let[g,x]=c(l,.1+m*.3,0);h(g,x,"rally")}for(let m=0;m<3;m++){let[g,x]=c(a,.15+m*.3,0);h(g,x,"auto")}for(let m=0;m<3;m++){let[g,x]=c(o,.12+m*.3,0);h(g,x,"town")}let f=0;for(;e.coins.length<36&&f++<3e3;){let m=t()*Le,g=250+t()*1300,x=Math.cos(m)*g,w=Math.sin(m)*g,I=s.H(x,w);I<3||I>120||!n(x,w,14)||h(x,w,"wild")}let p=[[i,.06,"Harbour Trap"],[i,.31,"Cypress Trap"],[i,.58,"Lighthouse Trap"],[i,.87,"Sunset Trap"],[r,.42,"Pass Trap"],[a,.3,"Pit Straight"]];for(let[m,g,x]of p){let w=Math.floor(g*m.m),I=m.pts[w],A=m.pts[w+1],D=A.x-I.x,C=A.z-I.z,v=Math.hypot(D,C);e.traps.push({id:"t"+e.traps.length,name:x,x:I.x,z:I.z,y:m.ys[w],tx:D/v,tz:C/v,hw:m.width/2})}let u=(m,g,x,w)=>{let I=null,A=-1;for(let D=0;D<400;D++){let C=t()*Le,v=Math.sqrt(t())*x,R=m+Math.cos(C)*v,k=g+Math.sin(C)*v,P=s.H(R,k),H=!0,V=1e9;for(let O=0;O<8;O++){let Q=s.H(R+Math.cos(O*.785)*w,k+Math.sin(O*.785)*w);Math.abs(Q-P)>1.3&&(H=!1);let it=s.near(R+Math.cos(O*.785)*w,k+Math.sin(O*.785)*w);V=Math.min(V,it.d-it.hw)}if(!H)continue;let K=V;K>A&&P>3&&(A=K,I=[R,k])}return I},d=[[s.AUTO.x,s.AUTO.z,150,36,"Infield Skidpad"],[s.TOWN.x+120,s.TOWN.z-20,240,26,"Piazza Drift"],[s.AUTO.x-140,s.AUTO.z+380,300,28,"Harbour Lot"]];for(let[m,g,x,w,I]of d){let A=u(m,g,x,w);A&&e.zones.push({id:"z"+e.zones.length,name:I,x:A[0],z:A[1],r:w,y:s.H(A[0],A[1])})}for(let m of s.items.land||[])e.marks.push({id:m.id,name:m.name,x:m.x,z:m.z});return e}function pf(){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let t=new s,e=t.createGain();e.gain.value=.8,e.connect(t.destination);let n=t.createGain(),i=t.createGain();n.connect(e),i.connect(e),i.gain.value=.5;let r=t.createDynamicsCompressor();r.connect(e),n.disconnect(),n.connect(r);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let dt=0;dt<o.length;dt++)o[dt]=Math.random()*2-1;let l=()=>{let dt=t.createBufferSource();return dt.buffer=a,dt.loop=!0,dt.start(),dt},c=t.createOscillator(),h=t.createOscillator(),f=t.createOscillator(),p=t.createBiquadFilter(),u=t.createGain();c.type="sawtooth",h.type="square",f.type="triangle",p.type="lowpass",p.frequency.value=600,p.Q.value=2,u.gain.value=0;let d=t.createGain(),m=t.createGain(),g=t.createGain();d.gain.value=.5,m.gain.value=.22,g.gain.value=.5,c.connect(d).connect(p),h.connect(m).connect(p),f.connect(g).connect(p),p.connect(u).connect(n),c.start(),h.start(),f.start();let x=l(),w=t.createBiquadFilter(),I=t.createGain();w.type="bandpass",w.frequency.value=1500,w.Q.value=3,I.gain.value=0,x.connect(w).connect(I).connect(n);let A=l(),D=t.createBiquadFilter(),C=t.createGain();D.type="lowpass",D.frequency.value=400,C.gain.value=0,A.connect(D).connect(C).connect(n);let v=l(),R=t.createBiquadFilter(),k=t.createGain();R.type="highpass",R.frequency.value=1800,k.gain.value=0,v.connect(R).connect(k).connect(n);let P=l(),H=t.createBiquadFilter(),V=t.createGain();H.type="lowpass",H.frequency.value=220,V.gain.value=0,P.connect(H).connect(V).connect(n);let K={ac:t,muted:!1,resume(){t.state!=="running"&&t.resume()},setMute(dt){K.muted=dt,e.gain.setTargetAtTime(dt?0:.8,t.currentTime,.05)},setMusic(dt){i.gain.setTargetAtTime(dt*.6,t.currentTime,.1)},setSfx(dt){n.gain.setTargetAtTime(dt,t.currentTime,.1)},update(dt,nt,_t,Ct,Mt,bt,Ht,ge){let It=t.currentTime,Vt=(46+dt*150)*(ge||1);c.frequency.setTargetAtTime(Vt,It,.03),h.frequency.setTargetAtTime(Vt*.5,It,.03),f.frequency.setTargetAtTime(Vt*1.5,It,.03),p.frequency.setTargetAtTime(380+dt*1300+nt*900,It,.05),u.gain.setTargetAtTime(Ht?.13+nt*.1:0,It,.06),I.gain.setTargetAtTime(Ht?Math.min(.22,Ct*.25):0,It,.04),w.frequency.setTargetAtTime(1100+Ct*900,It,.1),C.gain.setTargetAtTime(Ht?Math.min(.2,_t*_t*45e-6):0,It,.1),D.frequency.setTargetAtTime(300+_t*18,It,.1),k.gain.setTargetAtTime(Mt?.12:0,It,.05),V.gain.setTargetAtTime(Ht&&bt!=="asphalt"?Math.min(.25,_t*.005):Ht?Math.min(.06,_t*.0012):0,It,.1),H.frequency.setTargetAtTime(bt==="asphalt"?160:420,It,.2)},tone(dt,nt=.15,_t="sine",Ct=.25,Mt=0,bt=0){let Ht=t.currentTime+bt,ge=t.createOscillator(),It=t.createGain();ge.type=_t,ge.frequency.setValueAtTime(dt,Ht),Mt&&ge.frequency.exponentialRampToValueAtTime(Math.max(30,dt+Mt),Ht+nt),It.gain.setValueAtTime(Ct,Ht),It.gain.exponentialRampToValueAtTime(.001,Ht+nt),ge.connect(It).connect(n),ge.start(Ht),ge.stop(Ht+nt+.05)},hit(dt){let nt=t.currentTime,_t=t.createBufferSource(),Ct=t.createBiquadFilter(),Mt=t.createGain();_t.buffer=a,Ct.type="lowpass",Ct.frequency.value=600+dt*60,Mt.gain.setValueAtTime(Math.min(.7,.1+dt*.04),nt),Mt.gain.exponentialRampToValueAtTime(.001,nt+.35),_t.connect(Ct).connect(Mt).connect(n),_t.start(nt,Math.random()),_t.stop(nt+.4),K.tone(90,.25,"sine",Math.min(.5,.1+dt*.03),-50)},coin(){K.tone(1318,.09,"square",.12),K.tone(1760,.22,"square",.12,0,.08)},cp(){K.tone(880,.12,"triangle",.22),K.tone(1320,.18,"triangle",.18,0,.07)},beep(dt){K.tone(dt?1100:600,dt?.5:.18,"square",.22)},medal(){[523,659,784,1046].forEach((dt,nt)=>K.tone(dt,.25,"triangle",.2,0,nt*.11))},splash(){let dt=t.currentTime,nt=t.createBufferSource(),_t=t.createBiquadFilter(),Ct=t.createGain();nt.buffer=a,_t.type="bandpass",_t.frequency.value=900,Ct.gain.setValueAtTime(.4,dt),Ct.gain.exponentialRampToValueAtTime(.001,dt+.8),nt.connect(_t).connect(Ct).connect(n),nt.start(dt,Math.random()),nt.stop(dt+.9)},land(dt){K.tone(70,.3,"sine",Math.min(.5,dt*.03),-30)}},O=[{name:"Radio Dueck FM",bpm:112,root:57,prog:[0,-4,-2,-5],scale:[0,3,7,10,12,15],wave:"sawtooth",kick:!0},{name:"Costa Chill",bpm:84,root:52,prog:[0,-5,-3,-7],scale:[0,4,7,11,14],wave:"triangle",kick:!1},{name:"Nitro Night 99",bpm:136,root:55,prog:[0,0,-2,-4],scale:[0,3,7,12,15,19],wave:"square",kick:!0}],Q=-1,it=0,et=0,yt=0,at=dt=>440*Math.pow(2,(dt-69)/12);function xt(dt,nt,_t,Ct,Mt,bt){let Ht=t.createOscillator(),ge=t.createGain(),It=t.createBiquadFilter();Ht.type=Ct,Ht.frequency.value=dt,It.type="lowpass",It.frequency.value=2200,ge.gain.setValueAtTime(1e-4,nt),ge.gain.linearRampToValueAtTime(Mt,nt+.01),ge.gain.exponentialRampToValueAtTime(1e-4,nt+_t),Ht.connect(It).connect(ge).connect(bt),Ht.start(nt),Ht.stop(nt+_t+.05)}function wt(dt,nt){let _t=t.createBufferSource(),Ct=t.createBiquadFilter(),Mt=t.createGain();_t.buffer=a,nt==="k"?(Ct.type="lowpass",Ct.frequency.value=140,Mt.gain.setValueAtTime(.8,dt),Mt.gain.exponentialRampToValueAtTime(.001,dt+.18),xt(60,dt,.16,"sine",.6,i)):(Ct.type="highpass",Ct.frequency.value=7e3,Mt.gain.setValueAtTime(.15,dt),Mt.gain.exponentialRampToValueAtTime(.001,dt+.05)),_t.connect(Ct).connect(Mt).connect(i),_t.start(dt,Math.random()),_t.stop(dt+.25)}function Ut(){if(Q<0)return;let dt=O[Q],nt=60/dt.bpm/4;for(;et<t.currentTime+.2;){let _t=Math.floor(it/16)%4,Ct=dt.prog[_t],Mt=it%16,bt=dt.root+Ct;dt.kick&&Mt%4===0&&wt(et,"k"),(Mt%2===1||dt.bpm>100&&Mt%2===0)&&wt(et,"h"),(Mt%4===0||Mt%8===6)&&xt(at(bt-12),et,nt*3,"sawtooth",.22,i);let Ht=[0,2,1,3,2,4,3,1][Mt%8]%dt.scale.length;if(Mt%2===0&&xt(at(bt+12+dt.scale[Ht]),et,nt*1.8,dt.wave,.07,i),Mt===0)for(let ge of[0,7,12])xt(at(bt+ge),et,nt*15,"triangle",.05,i);et+=nt,it++}}return K.station=()=>Q,K.stations=O.map(dt=>dt.name),K.tune=dt=>{Q=dt,it=0,et=t.currentTime+.1,clearInterval(yt),dt>=0&&(yt=setInterval(Ut,40))},K.dispose=()=>{clearInterval(yt);try{t.close().catch(()=>{})}catch{}},K}var y_=`
#drv{position:fixed;inset:0;z-index:2147483000;background:#05070d;color:#fff;font-family:"Segoe UI",system-ui,sans-serif;user-select:none;-webkit-user-select:none;overflow:hidden}
#drv canvas.main{position:absolute;inset:0;width:100%;height:100%;display:block}
#drv *{box-sizing:border-box}
#drv .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%);opacity:.35;transition:opacity .2s}
#drv .nitrofx{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(60,140,255,0) 45%,rgba(80,170,255,.38) 100%);opacity:0;transition:opacity .15s}
#drv .hud{position:absolute;inset:0;pointer-events:none}
#drv .hud.off{display:none}
#drv .speedo{position:absolute;right:22px;bottom:18px;width:300px;height:200px;filter:drop-shadow(0 2px 8px rgba(0,0,0,.6))}
#drv .mini{position:absolute;right:20px;top:18px;width:196px;height:196px;border-radius:50%;border:3px solid rgba(255,255,255,.85);box-shadow:0 0 0 3px rgba(0,0,0,.45),0 6px 24px rgba(0,0,0,.6);overflow:hidden;background:#0a1824}
#drv .mini canvas{width:100%;height:100%;display:block}
#drv .topl{position:absolute;left:20px;top:16px;display:flex;flex-direction:column;gap:8px}
#drv .chip{background:rgba(8,12,22,.66);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px 14px;font-weight:700;font-size:15px;letter-spacing:.3px;min-width:150px}
#drv .chip small{display:block;font-size:11px;opacity:.65;font-weight:600;letter-spacing:1.2px;text-transform:uppercase}
#drv .chip b{font-size:26px;font-style:italic;font-weight:900;line-height:1.05}
#drv .chip .d{font-size:14px}
#drv .good{color:#6dffa0}#drv .bad{color:#ff7b7b}
#drv .center{position:absolute;left:0;right:0;top:20%;text-align:center;pointer-events:none}
#drv .big{font-size:96px;font-weight:900;font-style:italic;text-shadow:0 4px 24px rgba(0,0,0,.7);transform-origin:center;animation:drvpop .5s ease-out}
#drv .big.sm{font-size:44px}
#drv .sub{font-size:20px;font-weight:700;opacity:.92;text-shadow:0 2px 10px rgba(0,0,0,.8);margin-top:4px}
@keyframes drvpop{0%{transform:scale(1.8);opacity:0}30%{opacity:1}100%{transform:scale(1)}}
#drv .toasts{position:absolute;left:50%;transform:translateX(-50%);top:92px;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none}
#drv .tt{background:rgba(8,12,22,.78);border:1px solid rgba(255,255,255,.18);border-left:4px solid #ffcc33;border-radius:10px;padding:8px 16px;font-weight:700;font-size:15px;animation:drvin .25s ease-out;white-space:nowrap}
#drv .tt.gold{border-left-color:#ffd24a}#drv .tt.cyan{border-left-color:#5ae6ff}#drv .tt.red{border-left-color:#ff5a5a}
@keyframes drvin{from{transform:translateY(-10px);opacity:0}to{transform:none;opacity:1}}
#drv .botl{position:absolute;left:20px;bottom:16px;font-size:12px;opacity:.78;line-height:1.7;text-shadow:0 1px 4px #000;transition:opacity 1s}
#drv .botl kbd{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);border-bottom-width:2px;border-radius:5px;padding:0 6px;font-family:inherit;font-weight:700;margin-right:4px}
#drv .top{position:absolute;left:50%;top:14px;transform:translateX(-50%);display:flex;gap:10px;pointer-events:none}
#drv .top .chip{min-width:0;padding:6px 14px}
#drv .menu{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:linear-gradient(180deg,rgba(4,8,16,.55),rgba(4,8,16,.8));backdrop-filter:blur(3px)}
#drv .menu.on{display:flex}
#drv .menu.clear{background:linear-gradient(90deg,rgba(4,8,16,.88) 0,rgba(4,8,16,.55) 38%,rgba(4,8,16,0) 70%);backdrop-filter:none;justify-content:flex-start}
#drv .panel{background:rgba(12,17,30,.88);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:22px 26px;max-width:min(1060px,94vw);max-height:92vh;overflow:auto;box-shadow:0 20px 70px rgba(0,0,0,.6)}
#drv h1{margin:0;font-size:60px;font-style:italic;font-weight:900;letter-spacing:1px;line-height:1;background:linear-gradient(180deg,#fff,#ffcc33 60%,#ff8a1f);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 14px rgba(0,0,0,.55))}
#drv h2{margin:0 0 4px;font-size:26px;font-style:italic;font-weight:900;letter-spacing:.5px}
#drv h3{margin:14px 0 6px;font-size:13px;letter-spacing:2px;text-transform:uppercase;opacity:.65}
#drv .tag{opacity:.7;font-size:13px;margin:6px 0 20px;letter-spacing:.5px}
#drv .btn{display:block;width:100%;text-align:left;border:0;cursor:pointer;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:12px 18px;font-size:18px;font-weight:800;font-style:italic;margin:0 0 9px;transition:all .12s;font-family:inherit}
#drv .btn:hover,#drv .btn:focus{background:#ffcc33;color:#111;transform:translateX(6px);outline:none}
#drv .btn.sm{display:inline-block;width:auto;font-size:14px;padding:8px 14px;margin:0 6px 6px 0;font-style:normal}
#drv .btn.sm:hover{transform:none}
#drv .btn.go{background:#ffcc33;color:#111}
#drv .btn.go:hover{background:#fff}
#drv .btn.off{opacity:.4;pointer-events:none}
#drv .btn.sel{border-color:#ffcc33;box-shadow:0 0 0 2px rgba(255,204,51,.4) inset}
#drv .home{padding:34px 40px;width:430px}
#drv .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
#drv .card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:14px 16px;position:relative;overflow:hidden}
#drv .card .t{font-weight:900;font-style:italic;font-size:19px}
#drv .card p{margin:4px 0 10px;font-size:13px;opacity:.78;line-height:1.4}
#drv .meta{display:flex;gap:12px;font-size:12px;opacity:.85;margin-bottom:8px;flex-wrap:wrap}
#drv .medal{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:3px;vertical-align:-2px;border:2px solid rgba(255,255,255,.25)}
#drv .m1{background:#cd7f32}#drv .m2{background:#cfd6df}#drv .m3{background:#ffd24a}
#drv .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin:3px 0 7px}
#drv .bar i{display:block;height:100%;background:linear-gradient(90deg,#ffcc33,#ff8a1f)}
#drv .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#drv .sw{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer;display:inline-block;margin:0 4px 4px 0}
#drv .sw.sel{border-color:#fff;box-shadow:0 0 0 2px #ffcc33}
#drv table{width:100%;border-collapse:collapse;font-size:15px}
#drv td,#drv th{padding:6px 10px;text-align:left;border-bottom:1px solid rgba(255,255,255,.08)}
#drv th{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;opacity:.6}
#drv tr.me td{background:rgba(255,204,51,.14);font-weight:800}
#drv tr.gh{cursor:pointer}#drv tr.gh:hover td{background:rgba(90,230,255,.14)}
#drv .x{position:absolute;right:14px;top:10px;font-size:26px;cursor:pointer;opacity:.7;background:none;border:0;color:#fff}
#drv label.opt{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:7px 0;font-size:15px;border-bottom:1px solid rgba(255,255,255,.07)}
#drv select,#drv input[type=range]{font-family:inherit;background:#1a2236;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:5px 8px}
#drv .load{position:absolute;inset:0;background:#05070d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;z-index:5}
#drv .load .lb{width:min(420px,70vw);height:8px;border-radius:5px;background:rgba(255,255,255,.12);overflow:hidden}
#drv .load .lb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffcc33,#ff8a1f);transition:width .15s}
#drv .tl{position:absolute;left:0;right:0;bottom:0;pointer-events:none}
#drv .fade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .35s}
#drv .bigmap{position:relative}
#drv .bigmap canvas{display:block;border-radius:12px;max-width:88vw;max-height:78vh;cursor:crosshair}
@media (max-width:900px){#drv .speedo{transform:scale(.7);transform-origin:right bottom}#drv .mini{width:130px;height:130px}#drv h1{font-size:40px}}
`;function mf(){if(document.getElementById("drvcss"))return;let s=document.createElement("style");s.id="drvcss",s.textContent=y_,document.head.appendChild(s)}function gf(s){s.innerHTML=`<canvas class="main"></canvas><div class="vig"></div><div class="nitrofx"></div>
  <div class="hud off"><div class="topl"></div><div class="top"></div><div class="mini"><canvas width="392" height="392"></canvas></div><canvas class="speedo" width="600" height="400"></canvas>
  <div class="center"></div><div class="toasts"></div><div class="botl"></div></div>
  <div class="menu"></div><div class="fade"></div><div class="load"><h1>DUECK DRIVE</h1><div class="lb"><i></i></div><div class="lt" style="opacity:.7;font-size:14px">Warming up the island\u2026</div></div>`;let t=e=>s.querySelector(e);return{canvas:t("canvas.main"),vig:t(".vig"),nfx:t(".nitrofx"),hud:t(".hud"),topl:t(".topl"),top:t(".top"),mini:t(".mini canvas"),speedo:t(".speedo"),center:t(".center"),toasts:t(".toasts"),botl:t(".botl"),menu:t(".menu"),fade:t(".fade"),load:t(".load"),lb:t(".load .lb i"),lt:t(".load .lt")}}var Gn=s=>{if(s==null||!isFinite(s))return"--:--.---";s=Math.max(0,Math.round(s));let t=Math.floor(s/6e4),e=Math.floor(s/1e3)%60,n=s%1e3;return t+":"+String(e).padStart(2,"0")+"."+String(n).padStart(3,"0")},xf=s=>(s>=0?"+":"\u2212")+(Math.abs(s)/1e3).toFixed(2),pn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),M_=s=>[1,2,3].map(t=>`<span class="medal ${t<=s?"m"+t:""}" style="${t<=s?"":"opacity:.25"}"></span>`).join("");function _f(s,t){let e=s.getContext("2d"),n=s.width,i=s.height;e.clearRect(0,0,n,i);let r=n-200,a=i-190,o=170,l=Math.PI*.78,c=Math.PI*2.22,h=Math.min(1,t.rpm/1.05);e.lineCap="round",e.lineWidth=22,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o,l,c),e.stroke();let f=e.createLinearGradient(r-o,a,r+o,a);f.addColorStop(0,"#ffcc33"),f.addColorStop(.7,"#ff8a1f"),f.addColorStop(1,"#ff3b3b"),e.strokeStyle=t.boost?"#5ae6ff":f,e.beginPath(),e.arc(r,a,o,l,l+(c-l)*h),e.stroke(),e.lineWidth=3,e.strokeStyle="rgba(255,255,255,.35)";for(let p=0;p<=20;p++){let u=l+(c-l)*p/20;e.beginPath(),e.moveTo(r+Math.cos(u)*(o-20),a+Math.sin(u)*(o-20)),e.lineTo(r+Math.cos(u)*(o-(p%5?27:34)),a+Math.sin(u)*(o-(p%5?27:34))),e.stroke()}e.lineWidth=10,e.strokeStyle="rgba(8,12,22,.7)",e.beginPath(),e.arc(r,a,o-50,l,c),e.stroke(),e.strokeStyle=t.boost?"#fff":"#3aa0ff",e.beginPath(),e.arc(r,a,o-50,l,l+(c-l)*Math.max(.001,t.nitro)),e.stroke(),e.fillStyle="#fff",e.textAlign="center",e.font='italic 900 112px "Segoe UI",system-ui,sans-serif',e.shadowColor="rgba(0,0,0,.7)",e.shadowBlur=12,e.fillText(Math.round(t.speed),r,a+22),e.shadowBlur=0,e.font='700 26px "Segoe UI",system-ui,sans-serif',e.fillStyle="rgba(255,255,255,.7)",e.fillText(t.unit,r,a+56),e.font='italic 900 52px "Segoe UI",system-ui,sans-serif',e.fillStyle=t.gear==="R"?"#ff7b7b":"#ffcc33",e.fillText(t.gear,r,a-76),t.drift&&(e.font='italic 900 34px "Segoe UI"',e.fillStyle="#fff",e.textAlign="right",e.fillText(t.drift,n-20,50),e.font='700 16px "Segoe UI"',e.fillStyle="#ffcc33",e.fillText("DRIFT",n-20,72))}function vf(s){return`<div class="panel home"><h1>DUECK<br>DRIVE</h1><div class="tag">Open-world racing \xB7 Isola Dueck</div>
  <button class="btn go" data-act="roam">\u25B6 Free Roam</button><button class="btn" data-act="events">\u{1F3C1} Events &amp; Races</button><button class="btn" data-act="garage">\u{1F527} Garage</button><button class="btn" data-act="progress">\u2B50 Progress &amp; Stats</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button>
  <div style="font-size:12px;opacity:.6;margin-top:10px">${pn(s.line)}</div></div>`}function yf(s,t){let e=s.map(n=>`<div class="card"><div class="t">${pn(n.name)}</div><div class="meta"><span>${n.km.toFixed(1)} km${n.laps>1?" \xB7 "+n.laps+" laps":""}</span><span>${n.type==="circuit"?"Circuit":"Sprint"}</span><span>${M_(n.medal)}</span><span>Best ${Gn(n.best)}</span></div><p>${pn(n.blurb)}</p>
    <div class="row"><button class="btn sm go" data-act="race" data-id="${n.id}">\u{1F3C1} Race ${t.diffName}</button><button class="btn sm" data-act="tt" data-id="${n.id}">\u23F1 Time Trial</button><button class="btn sm" data-act="travel" data-id="${n.id}">\u{1F4CD} Go to start</button></div></div>`).join("");return`<div class="panel" style="width:1000px"><button class="x" data-act="back">\u2715</button><h2>Events</h2><div class="tag">Pick a race against the bots, or chase the clock in a time trial with ghosts from you and the world.</div>
  <div class="row" style="margin-bottom:12px"><span style="opacity:.7;font-size:13px;letter-spacing:1px">BOT DIFFICULTY</span>${t.diffs.map(n=>`<button class="btn sm ${n.id===t.diff?"sel":""}" data-act="diff" data-id="${n.id}">${n.name}</button>`).join("")}<span style="margin-left:auto;font-size:13px;opacity:.8">Your car: <b>${pn(t.carName)}</b></span></div>
  <div class="grid">${e}</div></div>`}function Mf(s,t,e){let n=(t.rows||[]).map((i,r)=>`<tr class="gh ${i.me?"me":""}" data-act="ghost" data-pid="${i.pid}"><td>${r+1}</td><td>${pn(i.name)}</td><td>${pn(i.car)}</td><td>${Gn(i.ms)}</td><td style="opacity:.6">\u{1F47B} race</td></tr>`).join("");return`<div class="panel" style="width:780px"><button class="x" data-act="events">\u2715</button><h2>${pn(s.name)} \u2014 Time Trial</h2>
  <div class="tag">Medals: <span class="medal m3"></span>${Gn(s.par.gold)} &nbsp; <span class="medal m2"></span>${Gn(s.par.silver)} &nbsp; <span class="medal m1"></span>${Gn(s.par.bronze)}</div>
  <h3>Ghost to race</h3><div class="row"><button class="btn sm ${e.ghost==="none"?"sel":""}" data-act="ghostsel" data-id="none">No ghost</button><button class="btn sm ${e.ghost==="mine"?"sel":""} ${s.hasLocal?"":"off"}" data-act="ghostsel" data-id="mine">My best (${Gn(s.best)})</button><button class="btn sm ${e.ghost==="world"?"sel":""} ${t.rows&&t.rows.length?"":"off"}" data-act="ghostsel" data-id="world">World #1 ${t.rows&&t.rows[0]?"("+Gn(t.rows[0].ms)+")":""}</button></div>
  <h3>World leaderboard ${t.state==="load"?"\xB7 loading\u2026":t.state==="off"?"\xB7 sign in to the online games to see it":t.state==="err"?"\xB7 couldn't reach the server":""}</h3>
  <table><tr><th>#</th><th>Driver</th><th>Car</th><th>Time</th><th></th></tr>${n||'<tr><td colspan="5" style="opacity:.6">No times yet \u2014 set the first one!</td></tr>'}</table>
  <div style="margin-top:16px" class="row"><button class="btn go sm" data-act="ttgo" data-id="${s.id}">\u25B6 Start time trial</button><button class="btn sm" data-act="events">Back</button></div></div>`}function bf(s){let t=Hn.map((a,o)=>{let l=s.owned[a.id],c=s.car===a.id,h=(f,p)=>`<div class="bar"><i style="width:${Math.round(100*f/p)}%"></i></div>`;return`<div class="card" style="${c?"border-color:#ffcc33":""}"><div class="t">${pn(a.name)} <span style="font-size:12px;opacity:.6;font-weight:600">${pn(a.kind)}</span></div>
      <div style="font-size:11px;letter-spacing:1px;opacity:.6;margin-top:6px">SPEED</div>${h(a.speed,80)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">ACCEL</div>${h(a.acc,32)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">GRIP</div>${h(a.grip,1.3)}
      ${l?c?'<button class="btn sm sel">\u2714 Driving</button>':`<button class="btn sm go" data-act="drive" data-id="${a.id}">Drive</button>`:`<button class="btn sm ${s.money>=s.prices[o]?"go":"off"}" data-act="buy" data-id="${a.id}">Buy \xB7 ${s.fmt(s.prices[o])}</button>`}</div>`}).join(""),e=Hn.find(a=>a.id===s.car),n=s.lv,i=cf.map((a,o)=>`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div><b>${a.name}</b> <span style="opacity:.6;font-size:12px">${a.desc}</span><br>${[0,1,2].map(l=>`<span class="medal ${l<n[o]?"m3":""}" style="${l<n[o]?"":"opacity:.25"}"></span>`).join("")}</div>${n[o]>=3?'<span style="opacity:.6">MAX</span>':`<button class="btn sm ${s.money>=s.upPrice[o]?"go":"off"}" data-act="upgrade" data-id="${o}">${s.fmt(s.upPrice[o])}</button>`}</div>`).join(""),r=lf.map(a=>`<span class="sw ${s.color===a?"sel":""}" style="background:${a}" data-act="paint" data-id="${a}"></span>`).join("");return`<div class="panel" style="width:1060px"><button class="x" data-act="back">\u2715</button><h2>Garage</h2><div class="tag">Cash: <b>${s.fmt(s.money)}</b> \xB7 Earn it racing, drifting, jumping and finding things.</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${t}</div>
  <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="card"><h3 style="margin-top:0">Upgrades \xB7 ${pn(e.name)}</h3>${i}</div><div class="card"><h3 style="margin-top:0">Paint</h3>${r}<div style="font-size:12px;opacity:.6;margin-top:8px">Paint is free. Your car is shown behind this menu.</div></div></div></div>`}function Sf(s,t){let e=(n,i)=>`<select data-set="${n}">${i.map(([r,a])=>`<option value="${r}" ${String(s[n])===String(r)?"selected":""}>${a}</option>`).join("")}</select>`;return`<div class="panel" style="width:560px"><button class="x" data-act="back">\u2715</button><h2>Settings</h2>
  <label class="opt">Graphics quality ${e("q",[["auto","Auto"],["low","Low"],["med","Medium"],["high","High"]])}</label>
  <label class="opt">Time of day ${e("tod",[["auto","Cycle"],["6.5","Sunrise"],["12","Midday"],["17.5","Golden hour"],["21.5","Night"]])}</label>
  <label class="opt">Weather ${e("weather",[["auto","Changing"],["0","Always clear"],["1","Always raining"]])}</label>
  <label class="opt">Speed units ${e("units",[["kmh","km/h"],["mph","mph"]])}</label>
  <label class="opt">Camera shake ${e("shake",[["1","On"],["0","Off"]])}</label>
  <label class="opt">Steering assist ${e("assist",[["1","On (smoother)"],["0","Off"]])}</label>
  <label class="opt">Music volume <input type="range" min="0" max="1" step="0.05" value="${s.music}" data-set="music"></label>
  <label class="opt">Effects volume <input type="range" min="0" max="1" step="0.05" value="${s.sfx}" data-set="sfx"></label>
  <label class="opt">Radio station ${e("station",[["-1","Off"],["0","Radio Dueck FM"],["1","Costa Chill"],["2","Nitro Night 99"]])}</label>
  <div style="margin-top:14px;font-size:12px;opacity:.7;line-height:1.7"><b>Controls</b><br><kbd>W</kbd><kbd>\u2191</kbd> gas \xB7 <kbd>S</kbd><kbd>\u2193</kbd> brake/reverse \xB7 <kbd>A</kbd><kbd>D</kbd> steer \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>R</kbd> reset car \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>H</kbd> hide HUD \xB7 <kbd>P</kbd> photo mode \xB7 <kbd>N</kbd> radio \xB7 <kbd>Esc</kbd> pause<br>Gamepads work too.</div>
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`}function Ir(s){return`<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">\u25B6 Resume</button>${s?'<button class="btn" data-act="restart">\u21BA Restart event</button><button class="btn" data-act="abandon">\u2715 Abandon event</button>':'<button class="btn" data-act="events">\u{1F3C1} Events</button><button class="btn" data-act="garage">\u{1F527} Garage</button>'}<button class="btn" data-act="map">\u{1F5FA} Map</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button></div>`}function wf(s){let t=s.rows?s.rows.map((e,n)=>`<tr class="${e.me?"me":""}"><td>${n+1}</td><td>${pn(e.name)}</td><td>${e.ms==null?"DNF":Gn(e.ms)}</td></tr>`).join(""):"";return`<div class="panel" style="width:640px"><h2>${pn(s.title)}</h2><div class="tag">${pn(s.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${s.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${s.lines.map(pn).join("<br>")}</div>
  ${t?`<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${t}</table>`:""}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">\u21BA Again</button>${s.next?`<button class="btn sm" data-act="${s.next}">Next</button>`:""}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`}function Tf(s){return`<div class="panel" style="width:720px"><button class="x" data-act="back">\u2715</button><h2>Progress</h2><div class="tag">${s.total} of ${s.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${s.items.map(t=>`<div class="card"><div class="t" style="font-size:16px">${pn(t.name)}</div><div class="bar"><i style="width:${Math.round(100*t.n/t.of)}%"></i></div><div style="font-size:13px;opacity:.8">${t.n} / ${t.of}${t.note?" \xB7 "+pn(t.note):""}</div></div>`).join("")}</div></div>`}var b_={q:"auto",tod:"auto",weather:"auto",units:"kmh",shake:"1",assist:"1",music:.6,sfx:.8,station:0},S_=[.3,.6,1.2],w_=[1,.55,.32,.18,.1,.05],Ef="dueckDriveGhosts1",Af=["Marco","Giulia","Luca","Sofia","Enzo","Bianca","Rocco","Chiara"];async function Ub(s,t){mf();let e=document.createElement("div");e.id="drv",t.appendChild(e);let n=gf(e),i=s.data();i.car=i.car||"pico",i.cars=i.cars||{},i.cars.pico||(i.cars.pico={lv:[0,0,0],color:Hn[0].color}),i.best=i.best||{},i.medals=i.medals||{},i.wins=i.wins||{},i.coins=i.coins||[],i.found=i.found||[],i.traps=i.traps||{},i.zones=i.zones||{},i.jumps=i.jumps||{},i.odo=i.odo||0,i.races=i.races||0,i.set=Object.assign({},b_,i.set||{}),i.driftBest=i.driftBest||0;let a=()=>i.set,o=(N,S)=>{n.lb.style.width=Math.round(N*100)+"%",S&&(n.lt.textContent=S)},l=Math.min(window.devicePixelRatio||1,2),c=navigator.hardwareConcurrency||4,h=a().q==="auto"?c<=4?"med":"high":a().q,f=1,p=new Zl({canvas:n.canvas,antialias:!1,powerPreference:"high-performance"});p.toneMapping=Ns,p.setClearColor(10274798);let u=new Ts,d=new Fn(62,1.7,.4,5200);o(.02,"Building the island\u2026"),await new Promise(N=>setTimeout(N,30));let m=await tf({quality:h,progress:(N,S)=>o(.05+N*.6,S)});u.add(m.group),o(.7,"Painting the sky\u2026"),await new Promise(N=>setTimeout(N,10));let g=ef(u,p),x=nf(u,p,h),w=new tc(p,new _n(4,4,{type:Sn,samples:h==="high"?4:h==="med"?2:0})),I=new ec(u,d),A=new Rr(new Qt(256,256),.5,.55,.88),D=new nc;w.addPass(I),w.addPass(A),w.addPass(D);let C=h!=="low",v=0,R=()=>{let N=e.clientWidth||innerWidth,S=e.clientHeight||innerHeight,J=(h==="low"?Math.min(l,1)*.8:h==="med"?Math.min(l,1.25):l)*f;p.setPixelRatio(J),p.setSize(N,S,!1),w.setPixelRatio(J),w.setSize(N,S),d.aspect=N/S,d.updateProjectionMatrix()};R(),addEventListener("resize",R),o(.78,"Wheeling out the cars\u2026");let k=N=>Hn.find(S=>S.id===N)||Hn[0],P=null,H=null,V=()=>{H&&u.remove(H.group);let N=k(i.car),S=i.cars[N.id]||i.cars.pico;H=lc(N,S.color||N.color),u.add(H.group);let J=P;return P=new oc(N,H,S.lv),J&&P.reset(m,J.x,J.z,J.yaw),P};V(),P.reset(m,m.spawn.x,m.spawn.z,m.spawn.yaw);let K=new ma(16773328,0,120,.5,.65,1.4);K.position.set(0,.8,1.5),u.add(K),u.add(K.target);let O=qn(128,128,(N,S,J)=>{let ct=N.createRadialGradient(S/2,J/2,0,S/2,J/2,S/2);ct.addColorStop(0,"rgba(255,230,170,0.9)"),ct.addColorStop(.35,"rgba(255,200,120,0.28)"),ct.addColorStop(1,"rgba(255,190,100,0)"),N.fillStyle=ct,N.fillRect(0,0,S,J)},{repeat:!1}),Q=(m.lamps||[]).length,it=null,et=null;if(Q){let N=new vi(new Bn(1.2,.7).rotateX(Math.PI/2),new an({color:new Zt(3.2,2.6,1.6),toneMapped:!1,fog:!0}),Q),S=new vi(new Bn(1,1).rotateX(-Math.PI/2),new an({map:O,transparent:!0,depthWrite:!1,blending:zn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),Q),J=new tn;m.lamps.forEach((ct,Jt)=>{let Ot=ct[0]+Math.cos(ct[3])*1.7,tt=ct[2]-Math.sin(ct[3])*1.7;J.position.set(Ot,ct[1]+6.9,tt),J.rotation.set(0,ct[3],0),J.scale.set(1,1,1),J.updateMatrix(),N.setMatrixAt(Jt,J.matrix),J.position.set(Ot,ct[1]+.1,tt),J.scale.set(26,1,26),J.rotation.set(0,0,0),J.updateMatrix(),S.setMatrixAt(Jt,J.matrix)}),N.frustumCulled=!1,S.frustumCulled=!1,N.visible=!1,S.visible=!1,u.add(N,S),it=N,et=S}let yt=new za(u,700,!1),at=new za(u,500,!0),xt=new ac(u,2200),wt=sf(u,h==="low"?1200:2600),Ut={x:0,y:0,z:0};o(.84,"Hiding coins\u2026");let dt=ff(m),nt=new ei(.62,.62,.13,20).rotateX(Math.PI/2),_t=new vi(nt,new Ze({color:16761898,emissive:16751104,emissiveIntensity:.7,metalness:1,roughness:.25}),dt.coins.length);_t.frustumCulled=!1,u.add(_t);let Ct=new vi(new ei(.1,.1,40,6,1,!0),new an({color:16764992,transparent:!0,opacity:.22,depthWrite:!1,blending:zn}),dt.coins.length);Ct.frustumCulled=!1,u.add(Ct);let Mt=(N,S=.5)=>new hn({transparent:!0,depthWrite:!1,blending:zn,side:Cn,uniforms:{uC:{value:new Zt(N)},uO:{value:S},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }"});{let N=new Qe;for(let J of dt.traps){let ct=-J.tz,Jt=J.tx,Ot=Math.atan2(J.tx,J.tz);for(let tt of[-1,1])N.box(J.x+ct*tt*(J.hw+1.6),J.y+3.6,J.z+Jt*tt*(J.hw+1.6),.5,7.2,.5,Ot,"#3b4252");N.box(J.x,J.y+7.1,J.z,(J.hw+1.6)*2+.6,.9,.7,Ot,"#2b303c"),N.box(J.x,J.y+7.1,J.z,(J.hw+1.6)*2-1,.5,.78,Ot,"#ffb020")}let S=new le(N.build(),new Ze({vertexColors:!0,roughness:.6,metalness:.3,emissive:3349504,emissiveIntensity:.6}));S.castShadow=!0,u.add(S)}let bt=new an({color:16742938,transparent:!0,opacity:.8,blending:zn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let N of dt.zones){let S=new le(new la(N.r-.7,N.r,72).rotateX(-Math.PI/2),bt);S.position.set(N.x,N.y+.1,N.z),u.add(S);let J=new le(new Cs(N.r-.7,48).rotateX(-Math.PI/2),new an({color:16742938,transparent:!0,opacity:.08,depthWrite:!1,blending:zn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));J.position.set(N.x,N.y+.08,N.z),u.add(J);let ct=Mt(16742938,.35);for(let Jt=0;Jt<4;Jt++){let Ot=Jt*Math.PI/2,tt=new le(new ei(.5,.5,60,8,1,!0).translate(0,30,0),ct);tt.position.set(N.x+Math.cos(Ot)*N.r,N.y,N.z+Math.sin(Ot)*N.r),u.add(tt)}}o(.9,"Laying out the events\u2026");let Ht=hf.map(N=>{let S=Hh(m,N),J=uf(m,N),ct=Yn(S,S.closed?0:S.s0,0);return{def:N,P:S,par:J,start:ct,km:(S.closed?S.len*S.laps:S.len-S.s0)/1e3,laps:S.closed?N.laps:1,type:N.type}}),ge=(N,S)=>{let J=qn(512,128,(Jt,Ot,tt)=>{Jt.clearRect(0,0,Ot,tt),Jt.fillStyle="rgba(8,12,22,.78)",Jt.fillRect(0,20,Ot,88),Jt.fillStyle=S,Jt.fillRect(0,20,10,88),Jt.font="italic 900 40px Segoe UI,system-ui,sans-serif",Jt.fillStyle="#fff",Jt.textAlign="center",Jt.fillText(N,Ot/2+6,76)},{repeat:!1}),ct=new jr(new fr({map:J,depthTest:!1,transparent:!0,fog:!1}));return ct.scale.set(26,6.5,1),ct.renderOrder=20,ct},It=Ht.map(N=>{let S=new Ln,J=N.def.tier===3?16734778:N.def.tier===2?16753194:3790591,ct=Mt(J,.6),Jt=new le(new ei(1.3,1.3,220,18,1,!0).translate(0,110,0),ct);S.add(Jt);let Ot=new le(new Ps(N.P.hw+1.5,.45,8,48),new an({color:J,toneMapped:!1}));Ot.rotation.y=N.start.yaw,Ot.position.y=0,S.add(Ot);let tt=ge(N.def.name,"#"+new Zt(J).getHexString());return tt.position.y=24,S.add(tt),S.position.set(N.start.x,N.start.y,N.start.z),u.add(S),{g:S,bm:ct,ring:Ot,lb:tt,e:N}}),Vt=N=>{let S=new Ln,J=Mt(N,.7);S.add(new le(new ei(1.2,1.2,150,12,1,!0).translate(0,75,0),J));let ct=new le(new Ps(8,.5,8,48),new an({color:N,toneMapped:!1}));return S.add(ct),S.visible=!1,u.add(S),{g:S,ring:ct,bm:J,c:N}},se=qn(128,128,(N,S,J)=>{N.clearRect(0,0,S,J),N.lineJoin="miter";for(let[ct,Jt]of[[34,"rgba(40,120,255,0.35)"],[22,"rgba(70,160,255,0.8)"],[9,"rgba(235,250,255,1)"]])N.strokeStyle=Jt,N.lineWidth=ct,N.beginPath(),N.moveTo(34,18),N.lineTo(88,64),N.lineTo(34,110),N.stroke()}),jt=Array.from({length:8},()=>new an({map:se,transparent:!0,depthWrite:!1,blending:zn,toneMapped:!1,side:Cn,opacity:0})),Ce=new Bn(6.4,6.4),ve=[0,1].map(()=>{let N=new Ln;N.visible=!1;let S=[];for(let J=0;J<8;J++){let ct=new le(Ce,jt[J]);ct.frustumCulled=!1,N.add(ct),S.push(ct)}return u.add(N),{g:N,arr:S}});function be(N){let S=[],Jt=Math.floor(N.len/6),Ot=null,tt=ht=>Yn(N,ht,0).yaw;for(let ht=0;ht<=Jt;ht++){let Dt=ht*6,qt=Cr(tt(Dt-28),tt(Dt+28)),ae=Math.abs(qt);ae>.34?((!Ot||Math.sign(qt)!==Ot.sg)&&(Ot&&S.push(Ot),Ot={sg:Math.sign(qt),best:0,s:Dt}),ae>Ot.best&&(Ot.best=ae,Ot.s=Dt)):Ot&&(S.push(Ot),Ot=null)}return Ot&&S.push(Ot),S.map(ht=>{let Dt=Yn(N,ht.s,0),qt=Yn(N,ht.s-24,0),ae=[Math.sin(qt.yaw),Math.cos(qt.yaw)];return{s:ht.s,x:Dt.x,z:Dt.z,din:ae,left:ht.sg>0,mag:ht.best}})}function we(){if(!q||q.state==="done"||!q.P){for(let Ot of ve)Ot.g.visible=!1;return}let N=q.P;N.corners||(N.corners=be(N));let S=N.s0+q.prog,J=N.closed?(S%N.len+N.len)%N.len:S,ct=[];for(let Ot of N.corners){let tt=Ot.s-J;N.closed&&tt<-20&&(tt+=N.len),tt>-12&&tt<230&&ct.push([tt,Ot])}ct.sort((Ot,tt)=>Ot[0]-tt[0]);let Jt=Rt*1.3;for(let Ot=0;Ot<2;Ot++){let tt=ve[Ot],ht=ct[Ot];if(!ht){tt.g.visible=!1;continue}let Dt=ht[1],qt=ht[0],ae=N.hw,oe=Dt.left,Te=Dt.din[0],Ue=Dt.din[1],Fe=oe?Ue:-Ue,Me=oe?-Te:Te,pe=Math.min(8,Math.ceil((ae*2+8)/6.4)),Ye=(Ot===0?1:.6)*ce((230-qt)/80,0,1)*ce((qt+12)/14,0,1);tt.g.visible=!0;for(let rn=0;rn<8;rn++){let on=tt.arr[rn];if(rn>=pe){on.visible=!1;continue}on.visible=!0;let We=-ae+1.6+rn*6.4,vn=Dt.x+Te*(ae+3)+Fe*We,ai=Dt.z+Ue*(ae+3)+Me*We,qa=m.H(vn,ai)+4.2;on.position.set(vn,qa,ai),on.rotation.set(0,Math.atan2(-Te,-Ue),0),on.scale.set(oe?-1:1,1,1);let Ya=((Jt-rn*.15)%1+1)%1;jt[rn].opacity=Ye*(.55+.7*Math.pow(1-Ya,2.5))}}}let De=[Vt(16765754),Vt(3790591),Vt(3790591),Vt(16777215)],Ae=(N,S,J,ct)=>{if(!S){N.g.visible=!1;return}N.g.visible=!0,N.g.position.set(S.x,S.y,S.z),N.ring.rotation.y=S.yaw+Math.PI/2*0,N.ring.geometry.dispose(),N.ring.geometry=new Ps(J+1.5,.45,8,48),ct!=null&&(N.ring.material.color.set(ct),N.bm.uniforms.uC.value.set(ct))},zt=null,Re=()=>{zt?zt.resume():(zt=pf(),zt&&(zt.setMusic(a().music),zt.setSfx(a().sfx),zt.tune(+a().station)))};o(.94,"Drawing the map\u2026"),await new Promise(N=>setTimeout(N,10));let xe=512,$=document.createElement("canvas");$.width=$.height=xe;{let N=$.getContext("2d"),S=N.createImageData(xe,xe),J=m.size,ct=S.data;for(let Ot=0;Ot<xe;Ot++)for(let tt=0;tt<xe;tt++){let ht=(tt/xe-.5)*J,Dt=(Ot/xe-.5)*J,qt=m.H(ht,Dt),ae=m.H(ht+14,Dt)-m.H(ht-14,Dt),oe=ce(1+ae*.05,.6,1.4),Te,Ue,Fe;if(qt<0){let pe=ce(-qt/40,0,1);Te=He(40,10,pe),Ue=He(110,40,pe),Fe=He(150,80,pe)}else if(qt<3)Te=206,Ue=190,Fe=140;else if(qt<140){let pe=qt/140;Te=He(80,60,pe)*oe,Ue=He(130,96,pe)*oe,Fe=He(70,62,pe)*oe}else{let pe=ce((qt-140)/200,0,1);Te=He(110,235,pe)*oe,Ue=He(105,235,pe)*oe,Fe=He(98,240,pe)*oe}let Me=(Ot*xe+tt)*4;ct[Me]=Te,ct[Me+1]=Ue,ct[Me+2]=Fe,ct[Me+3]=255}N.putImageData(S,0,0);let Jt=(Ot,tt)=>[(Ot/J+.5)*xe,(tt/J+.5)*xe];for(let Ot of m.roads)N.beginPath(),Ot.pts.forEach((tt,ht)=>{let[Dt,qt]=Jt(tt.x,tt.z);ht?N.lineTo(Dt,qt):N.moveTo(Dt,qt)}),Ot.closed&&N.closePath(),N.lineWidth=Ot.id==="hwy"?3.2:2.2,N.strokeStyle=Ot.surface==="dirt"?"#b58a50":Ot.id==="hwy"?"#ffffff":"#e8e8e8",N.lineJoin="round",N.stroke()}let Mn=n.mini.getContext("2d"),Xe=n.mini.width,Ge=(N,S)=>[(N/m.size+.5)*xe,(S/m.size+.5)*xe],lt="menu",de="home",Kt="roam",ne=!1,L=null,T=a().tod==="auto"?17.2:+a().tod,j=0,Lt=a().weather==="auto"?0:+a().weather,gt=120,Bt=0,Rt=0,W=0,ut=P.yaw,Pt=62,B=new Y,mt=new Y,ft=.8,kt={thr:0,brk:0,steer:0,hand:0,nitro:0},Ft={},Gt={on:!1},q=null,he={rows:[],state:"load"},Et={diff:"norm",ghost:"none",ttEvent:null},ie=null,re=null,Nt=0,ze=0,mn=0,Pn=0,ui=null,En=0,$n=null,xs=0,Si=0,Vn=14,ji=0,Kn=new Set(i.found),nn=new Set(i.coins),Ke=(N,S="")=>{let J=document.createElement("div");for(J.className="tt "+S,J.innerHTML=N,n.toasts.appendChild(J),setTimeout(()=>J.remove(),3800);n.toasts.children.length>4;)n.toasts.firstChild.remove()},Zn=(N,S,J,ct=1400)=>{n.center.innerHTML=`<div class="big ${J?"sm":""}">${N}</div>${S?`<div class="sub">${S}</div>`:""}`,Si=ct/1e3},wi=()=>a().units==="mph"?["mph",2.23694]:["km/h",3.6],xn=N=>s.fmt(N),sn=()=>{i.coins=[...nn],i.found=[...Kn],s.save()},Lr=(N,S)=>{S>(i[N]||0)&&(i[N]=S)},Fi=()=>{try{return JSON.parse(localStorage.getItem(Ef)||"{}")}catch{return{}}},_s=(N,S)=>{try{let J=Fi();J[N]=S,localStorage.setItem(Ef,JSON.stringify(J))}catch{}},Oi=N=>Fi()[N]||null,di=s.net,Qn=()=>!!(di&&di.ready&&di.ready());async function E(N){if(he={rows:[],state:Qn()?"load":"off"},!Qn())return he;try{he={rows:((await di.call("GET","/api/drive/board?track="+encodeURIComponent(N))).rows||[]).map(J=>({pid:J.pid,name:J.name,car:J.car,ms:J.ms,me:!!J.me})),state:"ok"}}catch{he={rows:[],state:"err"}}return he}let _=n.menu;function y(N,S,J){lt=lt==="menu"||lt==="paused"?lt:"menu",de=N,_.className="menu on"+(J?" clear":""),_.innerHTML=S}function b(){_.className="menu",_.innerHTML="",de=""}let M=()=>`Cash ${xn(s.money())} \xB7 ${i.coins.length}/${dt.coins.length} coins \xB7 ${Object.values(i.medals).filter(Boolean).length} medals \xB7 ${((i.odo||0)/1e3).toFixed(1)} km driven`,F=()=>{lt="menu",ot(!1),y("home",vf({line:M()}),!0)},U=()=>{let N=Ht.map(S=>({id:S.def.id,name:S.def.name,blurb:S.def.blurb,km:S.km,laps:S.laps,type:S.type,medal:i.medals[S.def.id]||0,best:i.best[S.def.id+":tt"]}));y("events",yf(N,{diff:Et.diff,diffs:fc,diffName:fc.find(S=>S.id===Et.diff).name,carName:k(i.car).name}))},z=async N=>{let S=Ht.find(ct=>ct.def.id===N);Et.ttEvent=N;let J=()=>y("tt",Mf({id:N,name:S.def.name,par:S.par,best:i.best[N+":tt"],hasLocal:!!Oi(N)},he,Et));he={rows:[],state:Qn()?"load":"off"},J(),await E(N),de==="tt"&&J()},G=()=>{let N=k(i.car),S=i.cars[N.id];return{owned:Object.fromEntries(Hn.map(J=>[J.id,!!i.cars[J.id]])),car:i.car,money:s.money(),prices:Hn.map(J=>s.price(J.price)),fmt:xn,lv:S.lv,upPrice:[0,1,2].map(J=>s.price([3e3*(1+N.price[1]/400),60+180*(S.lv[J]+1)**1.6*(1+N.price[1]/800)])),color:S.color}},X=()=>y("garage",bf(G()),!1),Z=()=>y("settings",Sf(a())),rt=()=>{let N=Object.values(i.medals).reduce((J,ct)=>J+ct,0),S=[{name:"Event medals",n:N,of:Ht.length*3},{name:"Coins",n:i.coins.length,of:dt.coins.length},{name:"Landmarks found",n:Kn.size,of:dt.marks.length},{name:"Speed traps",n:Object.keys(i.traps).length,of:dt.traps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.traps))*3.6)+" km/h"},{name:"Drift zones",n:Object.keys(i.zones).length,of:dt.zones.length},{name:"Jumps",n:Object.keys(i.jumps).length,of:m.items.jumps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.jumps)))+" m"},{name:"Cars owned",n:Object.keys(i.cars).length,of:Hn.length},{name:"Races won",n:Object.values(i.wins).reduce((J,ct)=>J+ct,0),of:Math.max(Ht.length,1),note:i.races+" started"}];S.forEach(J=>{J.of=Math.max(J.of,J.n,1)}),y("progress",Tf({items:S,total:S.reduce((J,ct)=>J+ct.n,0),max:S.reduce((J,ct)=>J+ct.of,0)}))},st=()=>{lt="paused",y("map",'<div class="panel"><button class="x" data-act="back">\u2715</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');let N=_.querySelector("canvas"),S=N.getContext("2d"),J=720/xe;S.drawImage($,0,0,720,720);let ct=(tt,ht)=>{let[Dt,qt]=Ge(tt,ht);return[Dt*J,qt*J]};S.font="700 13px Segoe UI",S.textAlign="center";for(let tt of Ht){let[ht,Dt]=ct(tt.start.x,tt.start.z);S.fillStyle=tt.def.tier===3?"#ff5a3a":tt.def.tier===2?"#ffa22a":"#39d6ff",S.beginPath(),S.arc(ht,Dt,7,0,Le),S.fill(),S.strokeStyle="#fff",S.lineWidth=2,S.stroke(),S.fillStyle="#fff",S.strokeStyle="#000",S.lineWidth=3,S.strokeText(tt.def.name,ht,Dt-12),S.fillText(tt.def.name,ht,Dt-12)}for(let tt of dt.marks){let[ht,Dt]=ct(tt.x,tt.z);S.fillStyle=Kn.has(tt.id)?"#9cff9c":"#ffffff55",S.fillRect(ht-4,Dt-4,8,8),Kn.has(tt.id)&&(S.fillStyle="#fff",S.strokeStyle="#000",S.strokeText(tt.name,ht,Dt-8),S.fillText(tt.name,ht,Dt-8))}for(let tt of dt.zones){let[ht,Dt]=ct(tt.x,tt.z);S.fillStyle="#ff7a1a",S.beginPath(),S.arc(ht,Dt,5,0,Le),S.fill()}dt.coins.forEach((tt,ht)=>{if(nn.has(ht))return;let[Dt,qt]=ct(tt.x,tt.z);S.fillStyle="#ffd24a",S.fillRect(Dt-2,qt-2,4,4)});let[Jt,Ot]=ct(P.x,P.z);S.save(),S.translate(Jt,Ot),S.rotate(-P.yaw+Math.PI),S.fillStyle="#ff2d55",S.strokeStyle="#fff",S.lineWidth=2,S.beginPath(),S.moveTo(0,-11),S.lineTo(8,9),S.lineTo(0,5),S.lineTo(-8,9),S.closePath(),S.fill(),S.stroke(),S.restore()},St=()=>{lt==="menu"||lt==="paused"||(Kt=lt,lt="paused",y("pause",Ir(lt==="paused"&&!!q),!0),_.classList.remove("clear"),_.innerHTML=Ir(!!q))},vt=()=>{b(),lt=Kt||"roam",ot(!0)},ot=N=>{n.hud.classList.toggle("off",!N||ne)};function At(N){n.fade.style.opacity=1,setTimeout(()=>{N(),n.fade.style.opacity=0},380)}function Tt(){Re(),b(),At(()=>{Xt(),lt="roam",ot(!0),Vn=14})}function pt(N){Re();let S=Ht.find(J=>J.def.id===N);b(),At(()=>{Xt();let J=Yn(S.P,S.P.closed?-14:S.P.s0-14,0);P.reset(m,J.x,J.z,J.yaw),te(),lt="roam",ot(!0)})}function Xt(){if(q){for(let N of q.bots)u.remove(N.model.group);q.gh&&u.remove(q.gh.model.group),q=null}for(let N of De)N.g.visible=!1;n.topl.innerHTML="",n.top.innerHTML=""}function Wt(){}let te=()=>{ut=P.yaw,B.set(P.x-Math.sin(ut)*7,P.y+3,P.z-Math.cos(ut)*7)};async function Yt(N,S){Re();let J=Ht.find(We=>We.def.id===N),ct=J.P,Jt=fc.find(We=>We.id===Et.diff),Ot=J.def;b();let tt=null;if(S==="tt"&&Et.ghost!=="none"){if(Et.ghost==="mine")tt=Oi(N);else if(Et.ghost==="world"||/^pid:/.test(Et.ghost))try{let We=Et.ghost==="world"?(he.rows[0]||{}).pid:Et.ghost.slice(4);We!=null&&(tt=(await di.call("GET","/api/drive/ghost?track="+encodeURIComponent(N)+"&pid="+encodeURIComponent(We))).data||null)}catch{Ke("Couldn't fetch that ghost","red")}tt&&!(tt.p&&tt.p.length>12)&&(tt=null)}n.fade.style.opacity=1,await new Promise(We=>setTimeout(We,380)),Xt(),i.races++,Ot.tod!=null&&a().tod==="auto"&&(T=Ot.tod),a().weather==="auto"&&(Lt=0);let ht=kh(k(i.car),P.lv),Dt=ct.road.surface==="dirt",qt=S==="race"?5:0,ae=[];q={def:Ot,e:J,P:ct,kind:S,state:"count",cd:4.2,t:0,cp:0,lastCp:0,bots:ae,gh:null,rec:new uc,lapT:0,laps:[],splits:[],diff:Jt,prog:0,rank:1,over:0,ghT:null,ghData:tt};let oe=Dt?22:38,Te=Gh(ct,ht*.97*(Dt?.8:1),oe,k(i.car).acc*.9,30),Ue=Hn.filter(We=>We.speed<=kh(k(i.car),P.lv)*1.2),Fe=6,Me=3,pe=0,Ye=We=>{let vn=We>>1,ai=We&1?2.7:-2.7;return{s:ct.s0-8-vn*9.5,off:ai}};for(let We=0;We<Fe;We++){if(We===Me)continue;if(ae.length>=qt)break;let vn=Ye(We),ai=Ue[Math.floor(Math.random()*Ue.length)]||Hn[0],qa=["#d63a3a","#2f6bff","#f4f4f4","#18181c","#8a3cff","#3aa84a","#ff4fa3","#e8641c"],Ya=qa[(pe*3+1)%qa.length],$h=lc(ai,Ya);u.add($h.group);let Of=new cc(ct,$h,{name:Af[pe%Af.length],skill:Jt.pace*(1-pe*.012)*(.985+Math.random()*.02),lane:vn.off,s0:vn.s,color:Ya,def:ai});ae.push(Of),pe++}q.bots=ae;let rn=Ye(Me),on=Yn(ct,rn.s,rn.off);if(P.reset(m,on.x,on.z,on.yaw),P.nitro=1,te(),tt){let We=lc(k(Hn[tt.car]?Hn[tt.car].id:i.car),"#66f0ff",{ghost:!0});u.add(We.group),q.gh=new dc(tt,We),q.ghT=ye(tt,ct),We.group.visible=!0}Ae(De[3],Yn(ct,ct.closed?0:ct.s0,0),ct.hw,16777215),lt="event",ot(!0),n.fade.style.opacity=0,re={id:N,kind:S},n.topl.innerHTML='<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>',fe(),zt&&zt.beep(!1)}function ye(N,S){let J=[],ct=N.p.length/3,Jt=N.hz||8,Ot=0;for(let tt=0;tt<S.total;tt++){let ht=S.cps[tt%S.K],Dt=S.hw+9,qt=-1;for(let ae=Ot;ae<ct;ae++)if(Math.hypot(N.p[ae*3]/10-ht.x,N.p[ae*3+1]/10-ht.z)<Dt){qt=ae;break}qt<0?J.push(null):(J.push(qt/Jt),Ot=qt+1)}return J}function fe(){if(!q)return;let N=q.P,S=N.hw,J=q.cp<N.total?N.cps[q.cp%N.K]:null,ct=q.cp+1<N.total?N.cps[(q.cp+1)%N.K]:null;Ae(De[0],J,S,q.cp===N.total-1?16777215:16765754),Ae(De[1],ct,S,q.cp+1===N.total-1?16777215:3790591),De[2].g.visible=!1,q.state!=="count"&&(De[3].g.visible=!1),J&&De[0].ring.scale.setScalar(1)}function Ne(N){let S=q.P;if(q.state==="count"){let J=Math.ceil(q.cd);q.cd-=N;let ct=Math.ceil(q.cd);q.cd<=0?(q.state="go",q.t=0,q.rec.start(),De[3].g.visible=!1,Zn("GO!",""),zt&&zt.beep(!0)):ct!==J&&ct<=3&&ct>0&&(Zn(String(ct),q.def.name,!1,900),zt&&zt.beep(!1));for(let Jt of q.bots)Jt.step(N,m,1,!1);return q.gh&&q.gh.update(0,N,m),!1}if(q.state==="go"||q.state==="done"){q.state==="go"&&(q.t+=N);let J=q.prog;for(let ct of q.bots){let Jt=ct.s-S.s0,Ot=Jt-J,tt=q.diff.id==="hard"?1:ce(1-Ot/700,.94,1.07);ct.step(N,m,q.kind==="race"?tt:1,q.state==="go"||!0)}if(q.state==="go"){q.rec.tick(N,P.x,P.z,P.yaw),q.gh&&q.gh.update(q.t,N,m);for(let oe of q.bots){let Te=P.x-oe.x,Ue=P.z-oe.z,Fe=Math.hypot(Te,Ue);if(Fe<3.1&&Fe>.01&&Math.abs(P.y-oe.y)<2){let Me=Te/Fe,pe=Ue/Fe,Ye=3.1-Fe;P.x+=Me*Ye*.75,P.z+=pe*Ye*.75;let rn=(P.vx-Math.sin(oe.yaw)*oe.v)*Me+(P.vz-Math.cos(oe.yaw)*oe.v)*pe;if(rn<0){P.vx-=1.25*rn*Me*.55,P.vz-=1.25*rn*pe*.55,oe.hit=.7,rn<-3&&zt&&zt.hit(-rn),W=Math.max(W,Math.min(.6,-rn*.05));for(let on=0;on<6;on++)at.emit(oe.x+Me*1.5,oe.y+.6,oe.z+pe*1.5,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.4,.5,.1,[1.6,1,.4],1,9,.98)}}}let ct=S.cps[q.cp%S.K],Jt=S.hw+9;if(Math.hypot(P.x-ct.x,P.z-ct.z)<Jt){q.cp++;let oe=q.t;zt&&zt.cp();let Te=null;if(q.ghT&&q.ghT[q.cp-1]!=null&&(Te=(oe-q.ghT[q.cp-1])*1e3),q.splits.push(oe),q.cp%S.K===0&&S.closed&&q.cp<S.total){let Ue=oe-q.lapT;q.lapT=oe,q.laps.push(Ue),Ke(`Lap ${q.cp/S.K} \xB7 ${Gn(Ue*1e3)}`,"cyan")}else q.cp<S.total&&Zn(Te!=null?`<span class="${Te<=0?"good":"bad"}">${xf(Te)}</span>`:"Checkpoint","",!0,1e3);if(q.cp>=S.total)return ee(),!0;fe()}let tt=S.cps[q.cp%S.K],ht=q.cp?S.cps[(q.cp-1)%S.K]:{x:Yn(S,S.closed?0:S.s0,0).x,z:Yn(S,S.closed?0:S.s0,0).z},Dt=Math.hypot(tt.x-ht.x,tt.z-ht.z)||1,qt=Math.hypot(P.x-tt.x,P.z-tt.z);q.prog=q.cp*S.seg+ce(1-qt/Dt,0,1)*S.seg;let ae=1;for(let oe of q.bots)(!oe.done&&oe.s-S.s0>q.prog||oe.done)&&ae++;q.rank=ae}}return!1}function ee(){let N=q.P,S=q.def,J=Math.round(q.t*1e3);q.state="done",q.finalMs=J,De[0].g.visible=De[1].g.visible=!1;let ct=[],Jt,Ot=S.name,tt=q.kind==="race"?"Race \xB7 "+q.diff.name:"Time trial",ht=S.id+":"+q.kind,Dt=i.best[ht],qt=Dt==null||J<Dt;qt&&(i.best[ht]=J);let ae=null,oe=0;if(q.kind==="race"){let Te=q.bots.map(Me=>({name:Me.name,ms:Me.done?Math.round(Me.finish*1e3):null,est:Math.round((q.t+Math.max(0,N.endS-Me.s)/Math.max(12,Me.v||20))*1e3)})),Ue=[{name:"You",ms:J,me:!0},...Te.map(Me=>({name:Me.name,ms:Me.ms!=null&&Me.ms<J?Me.ms:Me.est>J?Me.est:Me.est+J}))].sort((Me,pe)=>Me.ms-pe.ms),Fe=Ue.findIndex(Me=>Me.me)+1;ae=Ue.map(Me=>({name:Me.name,ms:Me.ms,me:Me.me})),Jt=["1st","2nd","3rd","4th","5th","6th"][Fe-1]+(Fe===1?" \u{1F3C6}":""),oe=s.pay(S.pay*(w_[Fe-1]||.03)*q.diff.mult),ct.push(`Time ${Gn(J)}${qt&&Dt!=null?" \xB7 personal best!":""}`,`Prize ${xn(oe)}`),Fe===1&&(i.wins[S.id]=(i.wins[S.id]||0)+1)}else{let Te=q.e.par,Ue=J<=Te.gold?3:J<=Te.silver?2:J<=Te.bronze?1:0,Fe=i.medals[S.id]||0;Jt=Gn(J),ct.push(Ue?["Bronze","Silver","Gold"][Ue-1]+" medal"+(qt&&Dt!=null?" \xB7 new personal best!":""):"No medal \u2014 bronze is "+Gn(Te.bronze));let Me=0;for(let pe=Fe+1;pe<=Ue;pe++)Me+=S_[pe-1]*S.pay;if(Ue>Fe&&(i.medals[S.id]=Ue),oe=s.pay(S.pay*.12+Me),ct.push(`Reward ${xn(oe)}${Ue>Fe?" (medal bonus!)":""}`),Ue>Fe&&zt&&zt.medal(),qt){let pe=q.rec.data(J,Math.max(0,Hn.findIndex(Ye=>Ye.id===i.car)),i.cars[i.car].color);df(pe,J)&&(_s(S.id,pe),Ve(S.id,J,pe))}if(q.ghT&&q.gh){let pe=q.gh.d.ms;ct.push(J<pe?`Beat the ghost by ${((pe-J)/1e3).toFixed(2)}s`:`Ghost won by ${((J-pe)/1e3).toFixed(2)}s`)}}s.save(),sn(),ie={title:Ot,sub:tt,big:Jt,lines:ct,rows:ae},setTimeout(()=>{lt==="event"&&q&&q.state==="done"&&(lt="paused",Kt="roam",y("results",wf(Object.assign({next:null},ie)),!1))},1800),Zn(q.kind==="race"?"FINISH!":Gn(J),"")}async function Ve(N,S,J){if(Qn())try{let ct=await di.call("POST","/api/drive/ghost",{track:N,ms:S,car:k(i.car).name,data:J});ct&&ct.improved&&Ke(`\u{1F30D} World rank #${ct.rank} on ${pn(Ht.find(Jt=>Jt.def.id===N).def.name)}`,"gold")}catch{}}let gn=N=>{if(["INPUT","SELECT","TEXTAREA"].includes(N.target.tagName))return;let S=N.key.toLowerCase();Ft[S]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(S)&&N.preventDefault(),!N.repeat&&Pe(S)},ke=N=>{Ft[N.key.toLowerCase()]=!1};addEventListener("keydown",gn,!0),addEventListener("keyup",ke,!0);let Se=()=>{for(let N in Ft)Ft[N]=!1;(lt==="roam"||lt==="event")&&St()};addEventListener("blur",Se);function Pe(N){if(Re(),N==="escape"){lt==="menu"?de!=="home"&&F():lt==="paused"?de==="pause"||de==="results"?de==="pause"&&vt():(de==="map"||de==="settings"||de==="events"||de==="garage"||de==="progress"||de==="tt")&&(q||lt==="paused")&&(y("pause",Ir(!!q),!0),_.classList.remove("clear")):lt==="roam"||lt==="event"?St():lt==="photo"&&fi();return}if(lt==="roam"||lt==="event")if(N==="c")Bt=(Bt+1)%3,Ke(["Chase camera","Close camera","Hood camera"][Bt]);else if(N==="m")Kt=lt,lt="paused",st();else if(N==="h")ne=!ne,ot(!0);else if(N==="p")Dn();else if(N==="n"){if(zt){let S=(zt.station()+2)%4-1;zt.tune(S),a().station=S,Ke(S<0?"Radio off":"\u{1F4FB} "+zt.stations[S],"cyan")}}else if(N==="r"){if(lt==="event"&&q&&q.state==="count")return;P.respawn(m),P.vx=P.vz=0,te()}else N==="enter"&&lt==="roam"&&Ga()&&(Kt="roam",lt="paused",U());else lt==="photo"?N==="p"&&fi():lt==="paused"&&N==="m"&&de==="map"&&y("pause",Ir(!!q),!0)}function Dn(){L={a:ut+Math.PI,e:.18,d:7},Kt=lt,lt="photo",ot(!1),Ke("Photo mode \xB7 drag to orbit \xB7 scroll to zoom \xB7 P to exit","cyan")}function fi(){L=null,lt=Kt==="event"&&q?"event":"roam",ot(!0)}let pi=null;n.canvas.addEventListener("mousedown",N=>{pi=[N.clientX,N.clientY]}),addEventListener("mouseup",()=>{pi=null}),addEventListener("mousemove",N=>{pi&&L&&(L.a-=(N.clientX-pi[0])*.005,L.e=ce(L.e+(N.clientY-pi[1])*.004,-.05,1.3),pi=[N.clientX,N.clientY])}),n.canvas.addEventListener("wheel",N=>{L&&(L.d=ce(L.d+N.deltaY*.01,3,24),N.preventDefault())},{passive:!1});let Ha={};function vs(N){let S=Ft,J=S.w||S.arrowup?1:0,ct=S.s||S.arrowdown?1:0,Jt=(S.a||S.arrowleft?-1:0)+(S.d||S.arrowright?1:0),Ot=S[" "]?1:0,tt=S.shift?1:0,ht=(navigator.getGamepads&&navigator.getGamepads()||[]).find(Dt=>Dt&&Dt.connected);if(ht){let Dt=ht.axes[0]||0;Math.abs(Dt)>.12&&(Jt=ce(Dt*1.15,-1,1));let qt=ht.buttons[7]?ht.buttons[7].value:0,ae=ht.buttons[6]?ht.buttons[6].value:0;qt>.05&&(J=qt),ae>.05&&(ct=ae),ht.buttons[0]&&ht.buttons[0].pressed&&(Ot=1),(ht.buttons[2]&&ht.buttons[2].pressed||ht.buttons[5]&&ht.buttons[5].pressed)&&(tt=1);let oe=(Te,Ue)=>{let Fe=ht.buttons[Te]&&ht.buttons[Te].pressed;Fe&&!Ha[Te]&&Ue(),Ha[Te]=Fe};oe(9,()=>Pe("escape")),oe(3,()=>Pe("r")),oe(4,()=>Pe("c")),oe(8,()=>Pe("m"))}if(a().assist==="1"&&!ht){let Dt=P.speed;Jt*=1/(1+Dt*.006)}kt.thr=J,kt.brk=ct,kt.steer=Jt,kt.hand=Ot,kt.nitro=tt}let Ga=()=>{for(let N of It)if(Math.hypot(P.x-N.e.start.x,P.z-N.e.start.z)<16)return N;return null},ri=(N,S,J)=>{switch(N){case"roam":Tt();break;case"events":Re(),U();break;case"garage":Re(),X();break;case"settings":Z();break;case"progress":rt();break;case"quit":Yh(),s.close();break;case"back":lt==="paused"&&(Kt==="roam"||Kt==="event")&&de!=="home"?(y("pause",Ir(!!q),!0),_.classList.remove("clear")):F();break;case"diff":Et.diff=S.id,U();break;case"race":Yt(S.id,"race");break;case"tt":Et.ghost=Oi(S.id)?"mine":"none",z(S.id);break;case"ghostsel":Et.ghost=S.id,z(Et.ttEvent);break;case"ghost":Et.ghost="pid:"+S.pid,Ke("Ghost selected","cyan"),Yt(Et.ttEvent,"tt");break;case"ttgo":Yt(S.id,"tt");break;case"travel":pt(S.id);break;case"resume":vt();break;case"restart":re&&Yt(re.id,re.kind);break;case"retry":re&&Yt(re.id,re.kind);break;case"abandon":b(),Xt(),lt="roam",ot(!0);break;case"map":st();break;case"drive":{i.car=S.id;let ct=i.cars[S.id];V(),P.setUpgrades(ct.lv),sn(),X();break}case"buy":{let ct=Hn.find(Ot=>Ot.id===S.id),Jt=s.price(ct.price);s.spend(Jt)&&(i.cars[ct.id]={lv:[0,0,0],color:ct.color},i.car=ct.id,V(),sn(),zt&&zt.medal(),Ke("\u{1F697} "+ct.name+" is yours!","gold")),X();break}case"upgrade":{let ct=+S.id,Jt=G(),Ot=i.cars[i.car];Ot.lv[ct]<3&&s.spend(Jt.upPrice[ct])&&(Ot.lv[ct]++,P.setUpgrades(Ot.lv),sn(),zt&&zt.cp()),X();break}case"paint":{i.cars[i.car].color=S.id,H.setColor(S.id),sn(),X();break}}};_.addEventListener("click",N=>{let S=N.target.closest("[data-act]");S&&(Re(),ri(S.dataset.act,S.dataset,S))}),_.addEventListener("input",Ti),_.addEventListener("change",Ti);function Ti(N){let S=N.target.dataset&&N.target.dataset.set;if(!S)return;let J=N.target.value;(S==="music"||S==="sfx")&&(J=+J),a()[S]=J,S==="music"&&zt&&zt.setMusic(J),S==="sfx"&&zt&&zt.setSfx(J),S==="station"&&(a().station=+J,zt&&zt.tune(+J)),S==="tod"&&(T=J==="auto"?T:+J),S==="weather"&&(Lt=J==="auto"?0:+J),S==="q"&&Dr(J),s.save()}function Dr(N){h=N==="auto"?c<=4?"med":"high":N,C=h!=="low"&&pc,f=1,R(),p.shadowMap.enabled=h!=="low",x.sun.castShadow=h!=="low",u.traverse(S=>{S.material&&(Array.isArray(S.material)?S.material:[S.material]).forEach(ct=>ct.needsUpdate=!0)})}let pc=!0,mc=new Y,T_=new Y(0,1,0),Va=0,gc=0,Wa=0,Xa=0;function Rf(N){if(P.boost)for(let S of[-1,1]){P.pt(S*P.def.W*.36,.3,-P.def.L/2-.1,Ut);let J=-1,ct=Math.sin(P.yaw),Jt=Math.cos(P.yaw);at.emit(Ut.x,Ut.y,Ut.z,ct*J*14+(Math.random()-.5)*2+P.vx*.7,(Math.random()-.3)*1.5,Jt*J*14+(Math.random()-.5)*2+P.vz*.7,.22,.9,.1,[.4,.7,2],.9,0,.9)}}function Cf(N){let S=P,J=Math.sin(S.yaw),ct=Math.cos(S.yaw),Jt=S.speed,Ot=S.def.W*.46,tt=-S.def.L*.3,ht=Math.abs(S.slip),Dt=S.grounded&&S.surf!=="asphalt"&&Jt>6;for(let qt=0;qt<2;qt++){let ae=qt?1:-1;S.pt(ae*Ot,.05,tt,Ut);let oe="r"+qt;if(S.grounded&&ht>2.6&&Jt>8&&(S.surf==="asphalt"||S.surf==="dirt")?xt.mark(oe,Ut.x,Ut.y,Ut.z,J,ct,.17,S.surf==="dirt"?.35:ce(ht*.1,.25,.7)):xt.release(oe),S.grounded&&(ht>3&&Jt>8&&S.surf==="asphalt"||xc&&Jt>10)&&Math.random()<N*60*ce(ht*.12,.2,.8)&&yt.emit(Ut.x,Ut.y+.2,Ut.z,(Math.random()-.5)*2-S.vx*.05,.8+Math.random(),(Math.random()-.5)*2-S.vz*.05,1.3,.8,3.4,[.9,.9,.92],.35,-.1,.97),Dt&&Math.random()<N*60*ce(Jt/40,.2,1)){let Te=S.surf==="sand"?[.85,.75,.55]:S.surf==="dirt"?[.62,.5,.36]:[.35,.5,.25];yt.emit(Ut.x,Ut.y+.2,Ut.z,(Math.random()-.5)*3-S.vx*.08,1+Math.random()*1.5,(Math.random()-.5)*3-S.vz*.08,1.1,.7,2.8,Te,.4,-.2,.96)}j>.3&&S.grounded&&Jt>12&&S.surf==="asphalt"&&Math.random()<N*40&&yt.emit(Ut.x,Ut.y+.1,Ut.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,.7,.6,1.6,[.8,.85,.9],.18,0,.97)}if(S.impact>5){for(let qt=0;qt<10;qt++)at.emit(S.x,S.y+.7,S.z,(Math.random()-.5)*9,Math.random()*5,(Math.random()-.5)*9,.45,.45,.1,[1.7,1.1,.4],1,10,.98);zt&&zt.hit(S.impact),W=Math.max(W,Math.min(.9,S.impact*.07))}if(S.landed>6){zt&&zt.land(S.landed),W=Math.max(W,Math.min(.7,S.landed*.03));for(let qt=0;qt<8;qt++)yt.emit(S.x+(Math.random()-.5)*3,S.y+.2,S.z+(Math.random()-.5)*3,(Math.random()-.5)*4,1,(Math.random()-.5)*4,.9,1,3,[.8,.8,.75],.3,0,.96);S.landed=0}Rf(N)}let xc=!1;function Pf(N){let S=P,J=Rt,ct=If,Jt=0;for(let tt=0;tt<dt.coins.length;tt++){let ht=dt.coins[tt];if(nn.has(tt))ct.position.set(0,-999,0),ct.scale.setScalar(1e-4);else{ct.position.set(ht.x,ht.y+Math.sin(J*2+tt)*.15,ht.z),ct.rotation.set(0,J*2.4+tt,0),ct.scale.setScalar(1);let qt=S.x-ht.x,ae=S.z-ht.z;if(qt*qt+ae*ae<16&&Math.abs(S.y+1-ht.y)<4){nn.add(tt);let oe=s.pay(1.5);if(ji=1,zt&&zt.coin(),Ke(`\u{1FA99} Coin ${nn.size}/${dt.coins.length} \xB7 +${xn(oe)}`,"gold"),nn.size===dt.coins.length){let Te=s.pay(120);Ke(`\u{1F3C6} All coins found! +${xn(Te)}`,"gold"),zt&&zt.medal()}sn()}}ct.updateMatrix(),_t.setMatrixAt(tt,ct.matrix);let Dt=ct.scale.x;ct.rotation.set(0,0,0),ct.position.y+=20,ct.scale.set(Dt,Dt,Dt),ct.updateMatrix(),Ct.setMatrixAt(tt,ct.matrix),Jt++}_t.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0;for(let tt of dt.marks)if(!Kn.has(tt.id)&&Math.hypot(S.x-tt.x,S.z-tt.z)<75){Kn.add(tt.id);let ht=s.pay(14);zt&&zt.medal(),Ke(`\u{1F4CD} Discovered ${pn(tt.name)} \xB7 +${xn(ht)}`,"gold"),sn()}xs-=N;for(let tt of dt.traps){let ht=S.x-tt.x,Dt=S.z-tt.z,qt=ht*tt.tx+Dt*tt.tz;if(Math.abs(-ht*tt.tz+Dt*tt.tx)<tt.hw+1&&Math.abs(qt)<2.2&&S.grounded&&!tt.hit){tt.hit=!0;let oe=S.speed,Te=i.traps[tt.id]||0,Ue=oe*3.6,Fe=Ue>=230?3:Ue>=190?2:Ue>=150?1:0,Me=Te*3.6>=230?3:Te*3.6>=190?2:Te*3.6>=150?1:0;n.nfx.style.opacity=0,Lf();let pe=0;Fe>Me&&(pe=s.pay(10*(Fe-Me))),oe>Te&&(i.traps[tt.id]=oe),Ke(`\u{1F4F8} ${pn(tt.name)}: ${Math.round(oe*wi()[1])} ${wi()[0]} ${"\u2605".repeat(Fe)}${"\u2606".repeat(3-Fe)}${pe?" \xB7 +"+xn(pe):""}`,"cyan"),zt&&zt.cp(),sn()}Math.abs(qt)>12&&(tt.hit=!1)}if(S.drifting)ze+=N,Nt+=N*Math.abs(S.slip)*Math.min(S.speed,40)*(1+ze*.3)*.9,Pn=0,S.nitro=Math.min(1,S.nitro+N*.06);else if(Nt>0){if(Pn+=N,S.impact>4||!S.grounded&&Pn>.4)Nt=0,ze=0,Pn=0;else if(Pn>1.1){if(Nt>250){if(mn+=Nt,ui)En+=Nt;else{let tt=s.pay(Nt/500);Ke(`\u{1F300} Drift ${Math.round(Nt)} pts \xB7 +${xn(tt)}`,"cyan")}Lr("driftBest",Math.round(Nt))}Nt=0,ze=0,Pn=0}}let Ot=null;for(let tt of dt.zones)Math.hypot(S.x-tt.x,S.z-tt.z)<tt.r&&(Ot=tt);if(Ot&&!ui)ui=Ot,En=0,Ke(`\u{1F300} ${pn(Ot.name)} \u2014 drift for points! Best ${Math.round(i.zones[Ot.id]||0)}`,"cyan");else if(!Ot&&ui){let tt=ui;ui=null,Nt>250&&(En+=Nt,Nt=0);let ht=i.zones[tt.id]||0;if(En>300){let Dt=En>=16e3?3:En>=8e3?2:En>=3e3?1:0,qt=ht>=16e3?3:ht>=8e3?2:ht>=3e3?1:0,ae=s.pay(En/600+20*Math.max(0,Dt-qt));En>ht&&(i.zones[tt.id]=Math.round(En)),Ke(`\u{1F300} ${pn(tt.name)}: ${Math.round(En)} pts ${"\u2605".repeat(Dt)}${"\u2606".repeat(3-Dt)} \xB7 +${xn(ae)}`,"gold"),sn()}En=0}if(!S.grounded&&!$n&&S.airT>.12&&($n={x:S.x,z:S.z,t:0}),$n&&($n.t+=N,S.grounded)){let tt=Math.hypot(S.x-$n.x,S.z-$n.z);if($n.t>.7&&tt>22){let ht=null,Dt=60;for(let qt of m.items.jumps){let ae=Math.hypot($n.x-qt.x,$n.z-qt.z);ae<Dt&&(Dt=ae,ht=qt)}if(ht){let qt=i.jumps[ht.id]||0,ae=0;tt>qt+3&&(i.jumps[ht.id]=tt,ae=s.pay(6+tt/8)),Ke(`\u{1F680} ${pn(ht.name)}: ${Math.round(tt)} m air${ae?" \xB7 +"+xn(ae):""}`,"gold"),sn()}else Ke(`\u{1F680} ${Math.round(tt)} m air`,"cyan")}$n=null}}let If=new tn,zs=document.createElement("div");zs.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s",e.appendChild(zs);let Lf=()=>{zs.style.transition="none",zs.style.opacity=.7,requestAnimationFrame(()=>{zs.style.transition="opacity .45s",zs.style.opacity=0})},ts=new Y;function Df(N){let S=P,J=S.speed;if(lt==="menu"||lt==="paused"&&(de==="garage"||de==="home"||de==="events"||de==="tt"||de==="results"&&!1)){ft+=N*.28;let Dt=7.2+(de==="garage"?.6:.8),qt=ft+(de==="garage"?.9:0);ts.set(S.x+Math.sin(qt)*Dt,S.y+1.9+Math.sin(ft*.5)*.35,S.z+Math.cos(qt)*Dt),B.lerp(ts,Math.min(1,N*3)),mt.set(S.x,S.y+.7,S.z),d.position.copy(B),d.lookAt(mt),Pt+=(48-Pt)*Math.min(1,N*4),d.fov=Pt,d.updateProjectionMatrix();return}if(lt==="photo"&&L){ts.set(S.x+Math.sin(L.a)*Math.cos(L.e)*L.d,S.y+1+Math.sin(L.e)*L.d,S.z+Math.cos(L.a)*Math.cos(L.e)*L.d),B.lerp(ts,Math.min(1,N*8)),d.position.copy(B),d.lookAt(S.x,S.y+.8,S.z),Pt+=(45-Pt)*Math.min(1,N*5),d.fov=Pt,d.updateProjectionMatrix();return}let ct=J>4?Math.atan2(S.vx,S.vz):S.yaw,Jt=S.yaw+Cr(S.yaw,ct)*(S.fwd>0?.5:0);ut+=Cr(ut,Jt)*Math.min(1,N*(J>5?4.2:2));let Ot=S.boost?1:0,tt=(Bt===2?74:60)+ce(J,0,90)*.26+Ot*11;Pt+=(tt-Pt)*Math.min(1,N*3);let ht=0;if(a().shake==="1"&&(ht=W*.35+(S.grounded?ce(J/80,0,1)*(S.surf==="asphalt"?.008:.05):0)+Ot*.02),W=Math.max(0,W-N*2.2),Bt===2){S.pt(0,S.def.H*.95,S.def.L*.12,Ut),d.position.set(Ut.x,Ut.y,Ut.z);let Dt=mc.set(Math.sin(S.yaw)*30,0,Math.cos(S.yaw)*30).add(d.position);Dt.y+=-S.pitch*14,d.lookAt(Dt),d.rotateZ(-S.roll*.6),H.group.visible=!1}else{H.group.visible=!0;let Dt=(Bt===1?5:6.6)+ce(J*.018,0,1.6)+Ot*.6,qt=(Bt===1?1.7:2.3)+ce(J*.004,0,.5);ts.set(S.x-Math.sin(ut)*Dt,S.y+qt,S.z-Math.cos(ut)*Dt),B.x+=(ts.x-B.x)*Math.min(1,N*14),B.z+=(ts.z-B.z)*Math.min(1,N*14),B.y+=(ts.y-B.y)*Math.min(1,N*6);let ae=m.H(B.x,B.z)+.9;B.y<ae&&(B.y=ae),d.position.copy(B),mt.set(S.x+Math.sin(ut)*3.5,S.y+1.1+(Bt===1?.2:.5),S.z+Math.cos(ut)*3.5),d.lookAt(mt)}ht>.001&&(d.position.x+=(Math.random()-.5)*ht,d.position.y+=(Math.random()-.5)*ht,d.position.z+=(Math.random()-.5)*ht),d.fov=Pt,d.updateProjectionMatrix()}function Nf(N){let S=P,[J,ct]=wi(),Jt=ce(S.speed/(S.def.speed*ka(S.lv).eng),0,1.1)*5.4,Ot=Math.min(6,1+Math.floor(Jt));_f(n.speedo,{speed:S.speed*ct,unit:J,rpm:Jt%1*.8+.2+(S.boost?.1:0),nitro:S.nitro,boost:S.boost,gear:S.fwd<-.6?"R":S.speed<.6?"N":String(Ot),drift:Nt>60?Math.round(Nt):0}),n.nfx.style.opacity=S.boost?1:0,n.vig.style.opacity=.3+ce(S.speed/90,0,.5);let tt=Mn,ht=Xe,Dt=ht/2/330*(xe/m.size)*(m.size/1)/1;tt.setTransform(1,0,0,1,0,0),tt.clearRect(0,0,ht,ht),tt.save(),tt.translate(ht/2,ht/2),tt.rotate(S.yaw+Math.PI);let qt=ht/2/330,ae=xe/m.size;tt.scale(qt/ae,qt/ae);let[oe,Te]=Ge(S.x,S.z);tt.translate(-oe,-Te),tt.drawImage($,0,0);let Ue=1/(qt/ae),Fe=(Ye,rn,on,We)=>{let[vn,ai]=Ge(Ye,rn);tt.fillStyle=We,tt.beginPath(),tt.arc(vn,ai,on*Ue*1,0,Le),tt.fill()};if(q&&q.state!=="done"){let Ye=q.P;tt.beginPath();for(let on=0;on<Ye.n;on+=2){let[We,vn]=Ge(Ye.X[on],Ye.Z[on]);on?tt.lineTo(We,vn):tt.moveTo(We,vn)}tt.lineWidth=6*Ue,tt.strokeStyle="rgba(255,214,58,.9)",tt.stroke();let rn=Ye.cps[q.cp%Ye.K];q.cp<Ye.total&&Fe(rn.x,rn.z,8,"#fff");for(let on of q.bots)Fe(on.x,on.z,6,"#ff4d4d");q.gh&&q.gh._o&&Fe(q.gh._o.x,q.gh._o.z,6,"#66f0ff")}else{for(let Ye of It)Fe(Ye.e.start.x,Ye.e.start.z,9,Ye.e.def.tier===3?"#ff5a3a":Ye.e.def.tier===2?"#ffa22a":"#39d6ff");dt.coins.forEach((Ye,rn)=>{!nn.has(rn)&&Math.hypot(Ye.x-S.x,Ye.z-S.z)<330&&Fe(Ye.x,Ye.z,4,"#ffd24a")})}if(tt.restore(),tt.fillStyle="#ff2d55",tt.strokeStyle="#fff",tt.lineWidth=2,tt.beginPath(),tt.moveTo(ht/2,ht/2-14),tt.lineTo(ht/2+10,ht/2+11),tt.lineTo(ht/2,ht/2+6),tt.lineTo(ht/2-10,ht/2+11),tt.closePath(),tt.fill(),tt.stroke(),q&&q.state!=="count"||q&&q.state==="count"){let Ye=n.topl.querySelector(".pos b"),rn=n.topl.querySelector(".lap b"),on=n.topl.querySelector(".tim b"),We=n.topl.querySelector(".tim .d");if(Ye){let vn=q.P;Ye.textContent=q.kind==="race"?q.rank+" / "+(q.bots.length+1):"\u2014",n.topl.querySelector(".pos small").textContent=q.kind==="race"?"Position":"Time trial",rn.textContent=vn.closed?Math.min(vn.laps,Math.floor(q.cp/vn.K)+1)+" / "+vn.laps:"CP "+Math.min(q.cp+1,vn.total)+"/"+vn.total,on.textContent=Gn(q.state==="done"?q.finalMs:q.t*1e3);let ai=i.best[q.def.id+":"+q.kind];We.innerHTML=ai!=null?"Best "+Gn(ai):"No best yet"}}n.top.innerHTML=`<div class="chip">\u{1F4B0} ${xn(s.money())}</div><div class="chip">\u{1FA99} ${nn.size}/${dt.coins.length}</div>`+(zt&&zt.station()>=0?`<div class="chip">\u{1F4FB} ${zt.stations[zt.station()]}</div>`:"");let Me=lt==="roam"?Ga():null,pe="";Me?pe=`<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open \u201C${pn(Me.e.def.name)}\u201D</div>`:Vn>0&&lt==="roam"&&(pe="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>R</kbd> reset \xB7 <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks."),n.botl.dataset.h!==pe&&(n.botl.dataset.h=pe,n.botl.innerHTML=pe),n.botl.style.opacity=pe?1:0}function Vh(N){a().tod==="auto"?T=(T+N*(24/900))%24:T=+a().tod,a().weather==="auto"?(gt-=N,gt<=0&&(gt=80+Math.random()*160,Lt=Math.random()<.3?.4+Math.random()*.6:0)):Lt=+a().weather,j+=(Lt-j)*Math.min(1,N*.25)}let Wh=performance.now(),Xh=!0,_c=0,Uf=0;function qh(N){if(!Xh)return;_c=requestAnimationFrame(qh);let S=Math.min(.05,(N-Wh)/1e3);if(Wh=N,Rt+=S,Uf++,Va+=S,gc++,Va>4){let ht=gc/Va;Va=0,gc=0,a().q==="auto"&&lt!=="menu"&&(ht<30?(Wa++,Wa>=2&&(Wa=0,f>.65?(f=Math.max(.6,f-.15),R()):C?C=!1:p.shadowMap.enabled&&(p.shadowMap.enabled=!1,x.sun.castShadow=!1,u.traverse(Dt=>{Dt.material&&(Array.isArray(Dt.material)?Dt.material:[Dt.material]).forEach(ae=>ae.needsUpdate=!0)})))):Wa=0)}let J=lt==="roam"||lt==="event";vs(S);let ct=lt==="event"&&q&&(q.state==="count"||q.state==="done");if(Vh(S),J||lt==="menu"||lt==="paused"||lt==="photo"){if(J){let ht=ct?q.state==="done"?{thr:0,brk:.3,steer:0,hand:0,nitro:0}:{thr:0,brk:0,steer:0,hand:1,nitro:0}:kt;if(P.brakeOn=ht.brk>0&&P.fwd>1||ht.hand?1:0,xc=ht.brk>.8&&P.fwd>20&&P.grounded,lt==="event"&&q&&q.state==="count")P.sync(S);else{let Dt=P.x,qt=P.z;P.step(S,ht,m,{rain:j,noNitro:!1}),i.odo+=Math.hypot(P.x-Dt,P.z-qt)}if(P.water){zt&&zt.splash();for(let qt=0;qt<24;qt++)at.emit(P.x,.2,P.z,(Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8,1,.8,.2,[.7,.85,1.2],.8,14,.99);Ke("\u{1F30A} Splash! Back on the road","cyan");let Dt=P.lastSafe;P.reset(m,Dt.x,Dt.z,Dt.yaw),te()}if(lt==="event"&&q&&Ne(S),Pf(S),Cf(S),Vn>0&&(Vn-=S*(P.speed>5?1:.2)),Si>0&&(Si-=S,Si<=0&&(n.center.innerHTML="")),Xa+=S,Xa>.033&&(Xa=0,ne||Nf(S)),zt){let Dt=ce(P.speed/(P.def.speed*ka(P.lv).eng),0,1.1)*5.4;zt.update(Dt%1*.8+.2+(P.boost?.12:0),kt.thr,P.speed,P.grounded?ce((Math.abs(P.slip)-2)/8,0,1)+(xc?.4:0):0,P.boost,P.surf,!ct||!0,1)}}else if(lt==="paused"||lt==="menu"){if(P.sync(S),zt&&zt.update(.2,0,0,0,!1,"asphalt",!1),lt==="paused"&&q&&q.state==="done")for(let ht of q.bots)ht.step(S,m,1,!0);lt==="menu"&&Xa++}lt==="photo"&&P.sync(S)}let Jt=.28+j*.55,Ot=g.update(T,Jt,j,S,d.position,!1);x.update(Ot,j,mc.set(P.x,P.y,P.z));let tt=Ot.night;m.mats.windows&&"emissiveIntensity"in m.mats.windows&&(m.mats.windows.emissiveIntensity=tt*1.4),it&&(it.visible=et.visible=tt>.25,et.material.opacity=ce((tt-.2)*.9,0,.7));{let ht=ce((tt-.15)*1.5+(j>.5?.4:0),0,1);if(H.setLights(ht>.3),H.setNight(ht,P.brakeOn),q)for(let Dt of q.bots)Dt.model.setLights(ht>.3),Dt.model.setNight(ht,0)}K.intensity=ce((tt-.2)*1.4,0,1)*1800,K.intensity>0&&(P.pt(0,.7,2,Ut),K.position.set(Ut.x,Ut.y,Ut.z),P.pt(0,.2,40,Ut),K.target.position.set(Ut.x,Ut.y,Ut.z),K.target.updateMatrixWorld()),m.seaTex&&m.seaTex.forEach((ht,Dt)=>{ht.offset.x=Rt*(Dt?-.004:.003),ht.offset.y=Rt*(Dt?.002:.004)}),m.treeTime.value=Rt,m.windmillBlades&&(m.windmillBlades.rotation.z=Rt*.6);for(let ht of It)ht.bm.uniforms.uT.value=Rt,ht.ring.rotation.z=Rt*.5,ht.g.visible=(lt!=="event"||!q)&&lt!=="menu",ht.lb.visible=Math.hypot(P.x-ht.e.start.x,P.z-ht.e.start.z)<1400,ht.lb.scale.setScalar(Math.max(1,Math.hypot(d.position.x-ht.e.start.x,d.position.z-ht.e.start.z)/160));for(let ht of De)ht.bm.uniforms.uT.value=Rt;if(we(),Df(S),yt.update(S,d.fov,p.domElement.height),at.update(S,d.fov,p.domElement.height),wt.update(Rt,d.position,j,mc.set(P.vx,P.vy,P.vz)),C&&pc){if(w.render(),v<4&&(v++,v===4)){let ht=p.getContext(),Dt=new Uint8Array(8);ht.readPixels(Math.floor(ht.drawingBufferWidth/2),Math.floor(ht.drawingBufferHeight/2),1,1,ht.RGBA,ht.UNSIGNED_BYTE,Dt),Dt[3]===0&&(pc=!1,C=!1)}}else p.render(u,d)}let Ff=()=>{o(1,"Ready!"),setTimeout(()=>{n.load.style.display="none"},250),F(),lt="menu"};Vh(0),g.update(T,.3,0,0,d.position,!0),te(),d.position.copy(B);try{p.compile(u,d)}catch{}_c=requestAnimationFrame(qh),Ff();function Yh(){Xh=!1,cancelAnimationFrame(_c),removeEventListener("keydown",gn,!0),removeEventListener("keyup",ke,!0),removeEventListener("resize",R),removeEventListener("blur",Se),zt&&zt.dispose();try{p.dispose(),w.dispose()}catch{}e.remove(),s.save()}return{destroy:Yh,debug:{W:m,scene:u,camera:d,player:P,renderer:p,comp:w,get ev(){return q},startEvent:Yt,startRoam:Tt,act:ri,EV:Ht,COL:dt,setTod:N=>{T=N,a().tod=String(N)},get mode(){return lt},keys:Ft,openGarage:X,openEvents:U,sky:g,lights:x,onKey:Pe,get photo(){return L}}}}export{Ub as boot};
