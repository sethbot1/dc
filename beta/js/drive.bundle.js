var Lu=0,eh=1,Du=2;var Ds=1,Nu=2,br=3,ds=0,bn=1,Cn=2,$i=0,fs=1,zn=2,nh=3,ih=4,Uu=5;var Ns=100,Fu=101,Ou=102,Bu=103,zu=104,ku=200,Hu=201,Gu=202,Vu=203,sh=204,rh=205,Wu=206,Xu=207,qu=208,Yu=209,$u=210,Zu=211,Ju=212,Ku=213,Qu=214,Eo=0,Ao=1,Ro=2,or=3,Co=4,Po=5,Io=6,Lo=7,rl=0,ju=1,td=2,Di=0,_a=1,va=2,ya=3,Us=4,Ma=5,ba=6,Sa=7;var ah=300,Fs=301,Sr=302,al=303,ol=304,as=1e3,Ai=1001,Do=1002,Rn=1003,ed=1004;var wa=1005;var Xn=1006,ll=1007;var Zi=1008;var Jn=1009,oh=1010,lh=1011,wr=1012,cl=1013,yi=1014,hi=1015,Sn=1016,hl=1017,ul=1018,Os=1020,ch=35902,hh=35899,uh=1021,dh=1022,Mi=1023,Xi=1026,Ji=1027,dl=1028,fl=1029,ps=1030,pl=1031;var ml=1033,Ta=33776,Ea=33777,Aa=33778,Ra=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37488,wl=37489,Ca=37490,Tl=37491,El=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Pa=36285,Xl=36286;var Xr=2300,No=2301,So=2302,qc=2303,Yc=2400,$c=2401,Zc=2402;var nd=3200;var Ia=0,id=1,bi="",In="srgb",qr="srgb-linear",Yr="linear",qe="srgb";var wo=7680;var sd=519,rd=512,ad=513,od=514,fh=515,ld=516,cd=517,ph=518,mh=519,gh=35044,ms=35048;var xh="300 es",li=2e3,lr=2001;function Bf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hd(){let s=cr("canvas");return s.style.display="block",s}var Zh={},hr=null;function $r(...s){let t="THREE."+s.shift();hr?hr("log",t,...s):console.log(t,...s)}function ud(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ue(...s){s=ud(s);let t="THREE."+s.shift();if(hr)hr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function me(...s){s=ud(s);let t="THREE."+s.shift();if(hr)hr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ws(...s){let t=s.join(" ");t in Zh||(Zh[t]=!0,ue(...s))}function dd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fd={[Eo]:Eo,[Ro]:Io,[Co]:Co,[or]:Po,[Ao]:Ao,[Io]:Ro,[Lo]:Lo,[Po]:or},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,Zr=180/Math.PI;function Bs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function kf(s,t){return(s%t+t)%t}function yc(s,t,e){return(1-e)*s+e*t}function pd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ql(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(s,t){if(t.constructor===Float32Array)return s;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gd(s,t){if(t.constructor===Float32Array)return s;let e=ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Sh=class Sh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sh.prototype.isVector2=!0;var Qt=Sh,Ci=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[a+0],u=r[a+1],d=r[a+2],x=r[a+3];if(f!==x||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+f*x;g<0&&(p=-p,u=-u,d=-d,x=-x,g=-g);let m=1-o;if(g<.9995){let w=Math.acos(g),I=Math.sin(w);m=Math.sin(m*w)/I,o=Math.sin(o*w)/I,l=l*m+p*o,c=c*m+u*o,h=h*m+d*o,f=f*m+x*o}else{l=l*m+p*o,c=c*m+u*o,h=h*m+d*o,f=f*m+x*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-o*u,t[e+2]=c*d+h*u+o*p-l*f,t[e+3]=h*d-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),p=l(n/2),u=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wh=class wh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wh.prototype.isVector3=!0;var Y=wh,Mc=new Y,Jh=new Ci,Th=class Th{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],d=n[8],x=i[0],g=i[3],m=i[6],w=i[1],I=i[4],A=i[7],D=i[2],C=i[5],y=i[8];return r[0]=a*x+o*w+l*D,r[3]=a*g+o*I+l*C,r[6]=a*m+o*A+l*y,r[1]=c*x+h*w+f*D,r[4]=c*g+h*I+f*C,r[7]=c*m+h*A+f*y,r[2]=p*x+u*w+d*D,r[5]=p*g+u*I+d*C,r[8]=p*m+u*A+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,d=e*f+n*p+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=p*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Th.prototype.isMatrix3=!0;var _e=Th,bc=new _e,Kh=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hf(){let s={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:qe,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),s}var Be=Hf();function Wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hs,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=cr("canvas")),Hs.width=t.width,Hs.height=t.height;let i=Hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gf=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sc(i[a].image)):r.push(Sc(i[a]))}else r=Sc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Vf=0,wc=new Y,On=class s extends Ri{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ai,i=Ai,r=Xn,a=Zi,o=Mi,l=Jn,c=s.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Bs(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=ah;On.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,A=(u+1)/2,D=(m+1)/2,C=(h+p)/4,y=(f+x)/4,R=(d+g)/4;return I>A&&I>D?I<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(I),i=C/n,r=y/n):A>D?A<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(A),n=C/i,r=R/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=y/r,i=R/r),this.set(n,i,r,e),this}let w=Math.sqrt((g-d)*(g-d)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(g-d)/w,this.y=(f-x)/w,this.z=(p-h)/w,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var cn=Eh,Fo=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sl=class sl{constructor(t,e,n,i,r,a,o,l,c,h,f,p,u,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,x,g)}set(t,e,n,i,r,a,o,l,c,h,f,p,u,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=p,m[3]=u,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,x=c*f;e[0]=p+x*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,x=c*f;e[0]=p-x*o,e[4]=-a*f,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-p*f,e[8]=d*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-x*f}else if(t.order==="XZY"){let p=a*l,u=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+x,e[5]=a*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=o*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,n){let i=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),es.crossVectors(n,jn),es.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),es.crossVectors(n,jn)),es.normalize(),$a.crossVectors(jn,es),i[0]=es.x,i[4]=$a.x,i[8]=jn.x,i[1]=es.y,i[5]=$a.y,i[9]=jn.y,i[2]=es.z,i[6]=$a.z,i[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],d=n[2],x=n[6],g=n[10],m=n[14],w=n[3],I=n[7],A=n[11],D=n[15],C=i[0],y=i[4],R=i[8],G=i[12],P=i[1],V=i[5],X=i[9],Q=i[13],O=i[2],j=i[6],rt=i[10],nt=i[14],Mt=i[3],at=i[7],xt=i[11],wt=i[15];return r[0]=a*C+o*P+l*O+c*Mt,r[4]=a*y+o*V+l*j+c*at,r[8]=a*R+o*X+l*rt+c*xt,r[12]=a*G+o*Q+l*nt+c*wt,r[1]=h*C+f*P+p*O+u*Mt,r[5]=h*y+f*V+p*j+u*at,r[9]=h*R+f*X+p*rt+u*xt,r[13]=h*G+f*Q+p*nt+u*wt,r[2]=d*C+x*P+g*O+m*Mt,r[6]=d*y+x*V+g*j+m*at,r[10]=d*R+x*X+g*rt+m*xt,r[14]=d*G+x*Q+g*nt+m*wt,r[3]=w*C+I*P+A*O+D*Mt,r[7]=w*y+I*V+A*j+D*at,r[11]=w*R+I*X+A*rt+D*xt,r[15]=w*G+I*Q+A*nt+D*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],x=t[7],g=t[11],m=t[15],w=l*u-c*p,I=o*u-c*f,A=o*p-l*f,D=a*u-c*h,C=a*p-l*h,y=a*f-o*h;return e*(x*w-g*I+m*A)-n*(d*w-g*D+m*C)+i*(d*I-x*D+m*y)-r*(d*A-x*C+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],x=t[13],g=t[14],m=t[15],w=e*o-n*a,I=e*l-i*a,A=e*c-r*a,D=n*l-i*o,C=n*c-r*o,y=i*c-r*l,R=h*x-f*d,G=h*g-p*d,P=h*m-u*d,V=f*g-p*x,X=f*m-u*x,Q=p*m-u*g,O=w*Q-I*X+A*V+D*P-C*G+y*R;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/O;return t[0]=(o*Q-l*X+c*V)*j,t[1]=(i*X-n*Q-r*V)*j,t[2]=(x*y-g*C+m*D)*j,t[3]=(p*C-f*y-u*D)*j,t[4]=(l*P-a*Q-c*G)*j,t[5]=(e*Q-i*P+r*G)*j,t[6]=(g*A-d*y-m*I)*j,t[7]=(h*y-p*A+u*I)*j,t[8]=(a*X-o*P+c*R)*j,t[9]=(n*P-e*X-r*R)*j,t[10]=(d*C-x*A+m*w)*j,t[11]=(f*A-h*C-u*w)*j,t[12]=(o*G-a*V-l*R)*j,t[13]=(e*V-n*G+i*R)*j,t[14]=(x*I-d*D-g*w)*j,t[15]=(h*D-f*I+p*w)*j,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,d=r*f,x=a*h,g=a*f,m=o*f,w=l*c,I=l*h,A=l*f,D=n.x,C=n.y,y=n.z;return i[0]=(1-(x+m))*D,i[1]=(u+A)*D,i[2]=(d-I)*D,i[3]=0,i[4]=(u-A)*C,i[5]=(1-(p+m))*C,i[6]=(g+w)*C,i[7]=0,i[8]=(d+I)*y,i[9]=(g-w)*y,i[10]=(1-(p+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Gs.set(i[0],i[1],i[2]).length(),o=Gs.set(i[4],i[5],i[6]).length(),l=Gs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=li,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===li)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===lr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=li,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===li)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===lr)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sl.prototype.isMatrix4=!0;var $e=sl,Gs=new Y,mi=new $e,Wf=new Y(0,0,0),Xf=new Y(1,1,1),es=new Y,$a=new Y,jn=new Y,jh=new $e,tu=new Ci,Pi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qf=0,eu=new Y,Vs=new Ci,Bi=new $e,Za=new Y,Ur=new Y,Yf=new Y,$f=new Ci,nu=new Y(1,0,0),iu=new Y(0,1,0),su=new Y(0,0,1),ru={type:"added"},Zf={type:"removed"},Ws={type:"childadded",child:null},Tc={type:"childremoved",child:null},tn=class s extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new Y,e=new Pi,n=new Ci,i=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new _e}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ur,Za,this.up):Bi.lookAt(Za,Ur,this.up),this.quaternion.setFromRotationMatrix(Bi),i&&(Bi.extractRotation(i.matrixWorld),Vs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,$f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new Y(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Ec(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Be.workingColorSpace){if(t=kf(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ec(a,r,t+1/3),this.g=Ec(a,r,t),this.b=Ec(a,r,t-1/3)}return Be.colorSpaceToWorking(this,i),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Be.workingToColorSpace(Un.copy(this),t),Math.round(Oe(Un.r*255,0,255))*65536+Math.round(Oe(Un.g*255,0,255))*256+Math.round(Oe(Un.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Un.copy(this),e);let n=Un.r,i=Un.g,r=Un.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=In){Be.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,i=Un.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Ja);let n=yc(ns.h,Ja.h,e),i=yc(ns.s,Ja.s,e),r=yc(ns.l,Ja.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Zt;Zt.NAMES=xd;var Qr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new Y,zi=new Y,Ac=new Y,ki=new Y,Xs=new Y,qs=new Y,au=new Y,Rc=new Y,Cc=new Y,Pc=new Y,Ic=new cn,Lc=new cn,Dc=new cn,Vi=class s{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gi.subVectors(i,e),zi.subVectors(n,e),Ac.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(zi),l=gi.dot(Ac),c=zi.dot(zi),h=zi.dot(Ac),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),zi.subVectors(t,e),gi.cross(zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),gi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Xs.subVectors(i,n),qs.subVectors(r,n),Rc.subVectors(t,n);let l=Xs.dot(Rc),c=qs.dot(Rc);if(l<=0&&c<=0)return e.copy(n);Cc.subVectors(t,i);let h=Xs.dot(Cc),f=qs.dot(Cc);if(h>=0&&f<=h)return e.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xs,a);Pc.subVectors(t,r);let u=Xs.dot(Pc),d=qs.dot(Pc);if(d>=0&&u<=d)return e.copy(r);let x=u*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(qs,o);let g=h*d-u*f;if(g<=0&&f-h>=0&&u-d>=0)return au.subVectors(r,i),o=(f-h)/(f-h+(u-d)),e.copy(i).addScaledVector(au,o);let m=1/(g+x+p);return a=x*m,o=p*m,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Qa.subVectors(this.max,Fr),Ys.subVectors(t.a,Fr),$s.subVectors(t.b,Fr),Zs.subVectors(t.c,Fr),is.subVectors($s,Ys),ss.subVectors(Zs,$s),ys.subVectors(Ys,Zs);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-ys.z,ys.y,is.z,0,-is.x,ss.z,0,-ss.x,ys.z,0,-ys.x,-is.y,is.x,0,-ss.y,ss.x,0,-ys.y,ys.x,0];return!Nc(e,Ys,$s,Zs,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,Ys,$s,Zs,Qa))?!1:(ja.crossVectors(is,ss),e=[ja.x,ja.y,ja.z],Nc(e,Ys,$s,Zs,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],xi=new Y,Ka=new Ii,Ys=new Y,$s=new Y,Zs=new Y,is=new Y,ss=new Y,ys=new Y,Fr=new Y,Qa=new Y,ja=new Y,Ms=new Y;function Nc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ms.fromArray(s,r);let o=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new Y,to=new Qt,Kf=0,je=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}};var Es=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qf=new Ii,Or=new Y,Uc=new Y,Li=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Uc)),this.expandByPoint(Or.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jf=0,oi=new $e,Fc=new tn,Js=new Y,ti=new Ii,Br=new Ii,An=new Y,Je=class s extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?As:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(ti.min,Br.min),ti.expandByPoint(An),An.addVectors(ti.max,Br.max),ti.expandByPoint(An)):(ti.expandByPoint(Br.min),ti.expandByPoint(Br.max))}ti.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)An.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(An));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(t,c),An.add(Js)),i=Math.max(i,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new Y,l[G]=new Y;let h=new Y,f=new Y,p=new Y,u=new Qt,d=new Qt,x=new Qt,g=new Y,m=new Y;function w(G,P,V){c[G]=c[P]=c[V]=1,h.fromBufferAttribute(n,G),f.fromBufferAttribute(n,P),p.fromBufferAttribute(n,V),u.fromBufferAttribute(r,G),d.fromBufferAttribute(r,P),x.fromBufferAttribute(r,V),f.sub(h),p.sub(h),d.sub(u),x.sub(u);let X=1/(d.x*x.y-x.x*d.y);isFinite(X)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(p,-d.y).multiplyScalar(X),m.copy(p).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(X),o[G].add(g),o[P].add(g),o[V].add(g),l[G].add(m),l[P].add(m),l[V].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let G=0,P=I.length;G<P;++G){let V=I[G],X=V.start,Q=V.count;for(let O=X,j=X+Q;O<j;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let A=new Y,D=new Y,C=new Y,y=new Y;function R(G){C.fromBufferAttribute(i,G),y.copy(C);let P=o[G];A.copy(P),A.sub(C.multiplyScalar(C.dot(P))).normalize(),D.crossVectors(y,P);let X=D.dot(l[G])<0?-1:1;a.setXYZW(G,A.x,A.y,A.z,X)}for(let G=0,P=n.count;G<P;++G)c[G]&&R(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let m=0;m<h;m++)p[d++]=c[u++]}return new je(p,h,f)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ou(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Bs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Wn=new Y,fr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.data.array)}},Oc=new Y,tp=new Y,ep=new _e,_i=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oc.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ep.getNormalMatrix(t),i=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},np=0,ci=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=fs,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pr=class extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,zr=new Y,Qs=new Y,js=new Y,tr=new Qt,kr=new Qt,_d=new $e,eo=new Y,Hr=new Y,no=new Y,lu=new Qt,Bc=new Qt,cu=new Qt,ta=class extends tn{constructor(t=new pr){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jr(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new fr(n,3,0,!1)),Ks.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new Qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),_d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-js.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;io(eo.set(-.5,-.5,0),js,a,Qs,i,r),io(Hr.set(.5,-.5,0),js,a,Qs,i,r),io(no.set(.5,.5,0),js,a,Qs,i,r),lu.set(0,0),Bc.set(1,0),cu.set(1,1);let o=t.ray.intersectTriangle(eo,Hr,no,!1,zr);if(o===null&&(io(Hr.set(-.5,.5,0),js,a,Qs,i,r),Bc.set(0,1),o=t.ray.intersectTriangle(eo,no,Hr,!1,zr),o===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Vi.getInterpolation(zr,eo,Hr,no,lu,Bc,cu,new Qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function io(s,t,e,n,i,r){tr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(kr.x=r*tr.x-i*tr.y,kr.y=i*tr.x+r*tr.y):kr.copy(tr),s.copy(t),s.x+=kr.x,s.y+=kr.y,s.applyMatrix4(_d)}var Gi=new Y,zc=new Y,so=new Y,ro=new Y,mr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zc.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),f,p,u,d;if(h>0)if(f=a*l-o,p=a*o-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let x=1/h;f*=x,p*=x,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(zc).addScaledVector(so,p),u}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,u=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,w=n.y-a.y,I=n.z-a.z,A=Math.abs(l),D=Math.abs(c),C=Math.abs(h),y,R,G,P,V,X,Q,O,j,rt,nt,Mt;if(A>=D&&A>=C?(G=l,X=f,j=d,Mt=m,l>=0?(y=c,R=h,P=p,V=u,Q=x,O=g,rt=w,nt=I):(y=h,R=c,P=u,V=p,Q=g,O=x,rt=I,nt=w)):D>=C?(G=c,X=p,j=x,Mt=w,c>=0?(y=h,R=l,P=u,V=f,Q=g,O=d,rt=I,nt=m):(y=l,R=h,P=f,V=u,Q=d,O=g,rt=m,nt=I)):(G=h,X=u,j=g,Mt=I,h>=0?(y=l,R=c,P=f,V=p,Q=d,O=x,rt=m,nt=w):(y=c,R=l,P=p,V=f,Q=x,O=d,rt=w,nt=m)),G===0)return null;let at=y/G,xt=R/G,wt=1/G,Ut=P-at*X,dt=V-xt*X,st=Q-at*j,_t=O-xt*j,Ct=rt-at*Mt,bt=nt-xt*Mt,St=Ct*_t-bt*st,Ht=Ut*bt-dt*Ct,ge=st*dt-_t*Ut;if(i){if(St<0||Ht<0||ge<0)return null}else if((St<0||Ht<0||ge<0)&&(St>0||Ht>0||ge>0))return null;let It=St+Ht+ge;if(It===0)return null;let Vt=wt*(St*X+Ht*j+ge*Mt);return(It>0?Vt<0:Vt>0)?null:this.at(Vt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new $e,bs=new mr,ao=new Li,uu=new Y,oo=new Y,lo=new Y,co=new Y,kc=new Y,ho=new Y,du=new Y,uo=new Y,le=class extends tn{constructor(t=new Je,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(kc.fromBufferAttribute(f,t),a?ho.addScaledVector(kc,h):ho.addScaledVector(kc.sub(e),h))}e.add(ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(ao.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ao,uu)===null||bs.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=p.length;d<x;d++){let g=p[d],m=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let A=w,D=I;A<D;A+=3){let C=o.getX(A),y=o.getX(A+1),R=o.getX(A+2);i=fo(this,m,t,n,c,h,f,C,y,R),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=d,m=x;g<m;g+=3){let w=o.getX(g),I=o.getX(g+1),A=o.getX(g+2);i=fo(this,a,t,n,c,h,f,w,I,A),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=p.length;d<x;d++){let g=p[d],m=a[g.materialIndex],w=Math.max(g.start,u.start),I=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let A=w,D=I;A<D;A+=3){let C=A,y=A+1,R=A+2;i=fo(this,m,t,n,c,h,f,C,y,R),i&&(i.faceIndex=Math.floor(A/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=d,m=x;g<m;g+=3){let w=g,I=g+1,A=g+2;i=fo(this,a,t,n,c,h,f,w,I,A),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function ip(s,t,e,n,i,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ds,o),l===null)return null;uo.copy(o),uo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:s}}function fo(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,oo),s.getVertexPosition(l,lo),s.getVertexPosition(c,co);let h=ip(s,t,e,n,oo,lo,co,du);if(h){let f=new Y;Vi.getBarycoord(du,oo,lo,co,f),i&&(h.uv=Vi.getInterpolatedAttribute(i,o,l,c,f,new Qt)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,o,l,c,f,new Qt)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,l,c,f,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Y,materialIndex:0};Vi.getNormal(oo,lo,co,p.normal),h.face=p,h.barycoord=f}return h}var ea=class extends On{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Rn,h=Rn,f,p){super(null,a,o,l,c,h,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new $e,fu=new $e,po=[],pu=new Ii,sp=new $e,Gr=new le,Vr=new Li,vi=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),pu.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Vr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,er),fu.multiplyMatrices(n,er),Gr.matrixWorld=fu,Gr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(i*this.count),i,this.count,dl,hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new Li,rp=new Qt(.5,.5),mo=new Y,os=class{constructor(t=new _i,e=new _i,n=new _i,i=new _i,r=new _i,a=new _i){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],x=r[9],g=r[10],m=r[11],w=r[12],I=r[13],A=r[14],D=r[15];if(i[0].setComponents(c-a,u-h,m-d,D-w).normalize(),i[1].setComponents(c+a,u+h,m+d,D+w).normalize(),i[2].setComponents(c+o,u+f,m+x,D+I).normalize(),i[3].setComponents(c-o,u-f,m-x,D-I).normalize(),n)i[4].setComponents(l,p,g,A).normalize(),i[5].setComponents(c-l,u-p,m-g,D-A).normalize();else if(i[4].setComponents(c-l,u-p,m-g,D-A).normalize(),e===li)i[5].setComponents(c+l,u+p,m+g,D+A).normalize();else if(e===lr)i[5].setComponents(l,p,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=rp.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new $e,Bo=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new os),n[i].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new os),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var zo=class extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new Y,Ho=new Y,gu=new $e,Wr=new mr,go=new Li,Hc=new Y,xu=new Y,Go=class extends tn{constructor(t=new Je,e=new zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ko.fromBufferAttribute(e,i-1),Ho.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Ho);t.setAttribute("lineDistance",new Ae(n,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;gu.copy(i).invert(),Wr.copy(t.ray).applyMatrix4(gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=u,g=d-1;x<g;x+=c){let m=h.getX(x),w=h.getX(x+1),I=xo(this,t,Wr,l,m,w,x);I&&e.push(I)}if(this.isLineLoop){let x=h.getX(d-1),g=h.getX(u),m=xo(this,t,Wr,l,x,g,d-1);m&&e.push(m)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let x=u,g=d-1;x<g;x+=c){let m=xo(this,t,Wr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=xo(this,t,Wr,l,d-1,u,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(ko.fromBufferAttribute(o,i),Ho.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Ho,Hc,xu)>n)return;Hc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Hc);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var _u=new Y,vu=new Y,na=class extends Go{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_u.fromBufferAttribute(e,i),vu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_u.distanceTo(vu);t.setAttribute("lineDistance",new Ae(n,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vo=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new $e,Jc=new mr,_o=new Li,vo=new Y,ia=class extends tn{constructor(t=new Je,e=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;yu.copy(i).invert(),Jc.copy(t.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let d=p,x=u;d<x;d++){let g=c.getX(d);vo.fromBufferAttribute(f,g),Mu(vo,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let d=p,x=u;d<x;d++)vo.fromBufferAttribute(f,d),Mu(vo,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(s,t,e,n,i,r,a){let o=Jc.distanceSqToPoint(s);if(o<e){let l=new Y;Jc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends On{constructor(t=[],e=Fs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rs=class extends On{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends On{constructor(t,e,n=yi,i,r,a,o=Rn,l=Rn,c,h=Xi,f=1){if(h!==Xi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends qi{constructor(t,e=yi,n=Fs,i,r,a=Rn,o=Rn,l,c=Xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yi=class s extends Je{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(f,2));function d(x,g,m,w,I,A,D,C,y,R,G){let P=A/y,V=D/R,X=A/2,Q=D/2,O=C/2,j=y+1,rt=R+1,nt=0,Mt=0,at=new Y;for(let xt=0;xt<rt;xt++){let wt=xt*V-Q;for(let Ut=0;Ut<j;Ut++){let dt=Ut*P-X;at[x]=dt*w,at[g]=wt*I,at[m]=O,c.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[m]=C>0?1:-1,h.push(at.x,at.y,at.z),f.push(Ut/y),f.push(1-xt/R),nt+=1}}for(let xt=0;xt<R;xt++)for(let wt=0;wt<y;wt++){let Ut=p+wt+j*xt,dt=p+wt+j*(xt+1),st=p+(wt+1)+j*(xt+1),_t=p+(wt+1)+j*xt;l.push(Ut,dt,_t),l.push(dt,st,_t),Mt+=6}o.addGroup(u,Mt,G),u+=Mt,p+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cs=class s extends Je{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Y,h=new Qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class s extends Je{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,x=[],g=n/2,m=0;w(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(p,3)),this.setAttribute("uv",new Ae(u,2));function w(){let A=new Y,D=new Y,C=0,y=(e-t)/n;for(let R=0;R<=r;R++){let G=[],P=R/r,V=P*(e-t)+t;for(let X=0;X<=i;X++){let Q=X/i,O=Q*l+o,j=Math.sin(O),rt=Math.cos(O);D.x=V*j,D.y=-P*n+g,D.z=V*rt,f.push(D.x,D.y,D.z),A.set(j,y,rt).normalize(),p.push(A.x,A.y,A.z),u.push(Q,1-P),G.push(d++)}x.push(G)}for(let R=0;R<i;R++)for(let G=0;G<r;G++){let P=x[G][R],V=x[G+1][R],X=x[G+1][R+1],Q=x[G][R+1];(t>0||G!==0)&&(h.push(P,V,Q),C+=3),(e>0||G!==r-1)&&(h.push(V,X,Q),C+=3)}c.addGroup(m,C,0),m+=C}function I(A){let D=d,C=new Qt,y=new Y,R=0,G=A===!0?t:e,P=A===!0?1:-1;for(let X=1;X<=i;X++)f.push(0,g*P,0),p.push(0,P,0),u.push(.5,.5),d++;let V=d;for(let X=0;X<=i;X++){let O=X/i*l+o,j=Math.cos(O),rt=Math.sin(O);y.x=G*rt,y.y=g*P,y.z=G*j,f.push(y.x,y.y,y.z),p.push(0,P,0),C.x=j*.5+.5,C.y=rt*.5*P+.5,u.push(C.x,C.y),d++}for(let X=0;X<i;X++){let Q=D+X,O=V+X;A===!0?h.push(O,O+1,Q):h.push(O+1,O,Q),R+=3}c.addGroup(m,R,A===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Qt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,i=[],r=[],a=[],o=new Y,l=new $e;for(let u=0;u<=t;u++){let d=u/t;i[u]=this.getTangentAt(d,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Oe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Oe(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],u*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function _h(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var bu=new Y,Su=new Y,Gc=new _h,Vc=new _h,Wc=new _h,Ps=class extends Wo{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new Y){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Su.subVectors(i[0],i[1]).add(i[0]),c=Su);let f=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(bu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),Gc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,x,g),Vc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,x,g),Wc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,x,g)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Vc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Wc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Gc.calc(l),Vc.calc(l),Wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var oa=class s extends Je{constructor(t=[new Qt(0,-.5),new Qt(.5,0),new Qt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Oe(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new Y,p=new Qt,u=new Y,d=new Y,x=new Y,g=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,u.x=m*1,u.y=-g,u.z=m*0,d.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(d)}for(let w=0;w<=e;w++){let I=n+w*h*i,A=Math.sin(I),D=Math.cos(I);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*A,f.y=t[C].y,f.z=t[C].x*D,a.push(f.x,f.y,f.z),p.x=w/e,p.y=C/(t.length-1),o.push(p.x,p.y);let y=l[3*C+0]*A,R=l[3*C+1],G=l[3*C+0]*D;c.push(y,R,G)}}for(let w=0;w<e;w++)for(let I=0;I<t.length-1;I++){let A=I+w*t.length,D=A,C=A+t.length,y=A+t.length+1,R=A+1;r.push(D,C,R),r.push(y,R,C)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Bn=class s extends Je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,p=e/l,u=[],d=[],x=[],g=[];for(let m=0;m<h;m++){let w=m*p-a;for(let I=0;I<c;I++){let A=I*f-r;d.push(A,-w,0),x.push(0,0,1),g.push(I/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let I=w+c*m,A=w+c*(m+1),D=w+1+c*(m+1),C=w+1+c*m;u.push(I,A,C),u.push(A,D,C)}this.setIndex(u),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},la=class s extends Je{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,p=(e-t)/i,u=new Y,d=new Qt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let w=m+g,I=w,A=w+n+1,D=w+n+2,C=w+1;o.push(I,A,C),o.push(A,D,C)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xr=class s extends Je{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new Y,p=new Y,u=[],d=[],x=[],g=[];for(let m=0;m<=n;m++){let w=[],I=m/n,A=a+I*o,D=t*Math.cos(A),C=Math.sqrt(t*t-D*D),y=0;m===0&&a===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let G=R/e,P=i+G*r;f.x=-C*Math.cos(P),f.y=D,f.z=C*Math.sin(P),d.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),g.push(G+y,1-I),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let I=h[m][w+1],A=h[m][w],D=h[m+1][w],C=h[m+1][w+1];(m!==0||a>0)&&u.push(I,A,C),(m!==n-1||l<Math.PI)&&u.push(A,D,C)}this.setIndex(u),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class s extends Je{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],p=new Y,u=new Y,d=new Y;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=i;m++){let w=m/i*r;u.x=(t+e*Math.cos(g))*Math.cos(w),u.y=(t+e*Math.cos(g))*Math.sin(w),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(w),p.y=t*Math.sin(w),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(m/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,w=(i+1)*(x-1)+g-1,I=(i+1)*(x-1)+g,A=(i+1)*x+g;l.push(m,w,A),l.push(w,I,A)}this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(wu(i))i.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(wu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function kn(s){let t={};for(let e=0;e<s.length;e++){let n=zs(s[e]);for(let i in n)t[i]=n[i]}return t}function wu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ap(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Ki={clone:zs,merge:kn},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(i.value);break;case"v4":this.uniforms[n].value=new cn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_r=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ze=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ls=class extends Ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ca=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function yo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yo=class extends cs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-n;break;case Zc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*n-e;break;case Zc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(n-e)/(i-e),x=d*d,g=x*d,m=-p*g+2*p*x-p*d,w=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*d+1,I=(-1-u)*g+(1.5+u)*x+.5*d,A=u*g-u*x;for(let D=0;D!==o;++D)r[D]=m*a[h+D]+w*a[c+D]+I*a[l+D]+A*a[f+D];return r}},$o=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},Zo=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends cs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(i-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let p=o*2,u=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],m=u*p+d*2,w=f[m],I=f[m+1],A=t*p+d*2,D=h[A],C=h[A+1],y=hp(n,e,w,D,i);r[d]=vd(y,x,I,C,g)}return r}};function vd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function cp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function hp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=vd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=cp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),yo(t.settings)&&(n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;yo(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;yo(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&zf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[p+d]||x!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,yo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Tu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Eu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=No;var hs=class extends ni{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Xr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};Ko.prototype.ValueTypeName="color";var Qo=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};Qo.prototype.ValueTypeName="number";var jo=class extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends ni{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Xr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends ni{constructor(t,e,n,i){super(t,e,n,i)}};tl.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Au(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Au(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Au(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new el,vr=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=new WeakMap,nl=class extends vr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=To.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=ir.get(a);f===void 0&&(f=[],ir.set(a,f)),f.push({onLoad:e,onError:i})}return a}let o=cr("img");function l(){h(),e&&e(this);let f=ir.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}ir.delete(this),r.manager.itemEnd(t)}function c(f){h(),i&&i(f),To.remove(`image:${t}`);let p=ir.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onError&&d.onError(f)}ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),To.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ua=class extends vr{constructor(t){super(t)}load(t,e,n,i){let r=new On,a=new nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},yr=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xc=new $e,Ru=new Y,Cu=new Y,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mo=new Y,bo=new Ci,Ei=new Y,pa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,bo,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Mo,bo,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,bo,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new Y,Pu=new Qt,Iu=new Qt,Fn=class extends pa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Iu),e.subVectors(Iu,Pu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kc=class extends fa{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Zr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ma=class extends yr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Ls=class extends pa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qc=class extends fa{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sr=-90,rr=1,Mr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fn(sr,rr,t,e);i.layers=this.layers,this.add(i);let r=new Fn(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new Fn(sr,rr,t,e);a.layers=this.layers,this.add(a);let o=new Fn(sr,rr,t,e);o.layers=this.layers,this.add(o);let l=new Fn(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new Fn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},il=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},xa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=up.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function up(){this._document.hidden===!1&&this.reset()}var yh="\\[\\]\\.:\\/",dp=new RegExp("["+yh+"]","g"),Mh="[^"+yh+"]",fp="[^"+yh.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Mh),mp=/(WCOD+)?/.source.replace("WCOD",fp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),_p=new RegExp("^"+pp+mp+gp+xp+"$"),vp=["material","materials","bones","map"],jc=class{constructor(t,e,n){let i=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dp,"")}static parseTrackName(t){let e=_p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;me("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=jc;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var Ah=class Ah{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Ah.prototype.isMatrix2=!0;var th=Ah;function bh(s,t,e,n){let i=yp(n);switch(e){case uh:return s*t;case dl:return s*t/i.components*i.byteLength;case fl:return s*t/i.components*i.byteLength;case ps:return s*t*2/i.components*i.byteLength;case pl:return s*t*2/i.components*i.byteLength;case dh:return s*t*3/i.components*i.byteLength;case Mi:return s*t*4/i.components*i.byteLength;case ml:return s*t*4/i.components*i.byteLength;case Ta:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(s,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(s,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ca:case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case kl:case Hl:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Pa:case Xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(s){switch(s){case Jn:case oh:return{byteLength:1,components:1};case wr:case lh:case Sn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case yi:case cl:case hi:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ep(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<f.length;u++){let d=f[p],x=f[u];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,d=f.length;u<d;u++){let x=f[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ap=`#ifdef USE_ALPHAHASH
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
}`,Le={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Ip,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:zp,iridescence_fragment:kp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:$p,color_vertex:Zp,common:Jp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Qp,displacementmap_vertex:jp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:_m,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:vm,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:bm,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Em,lights_fragment_end:Am,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:zm,morphcolor_vertex:km,morphnormal_vertex:Hm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:Ym,normal_vertex:$m,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:jm,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:_0,tonemapping_pars_fragment:v0,transmission_fragment:y0,transmission_pars_fragment:M0,uv_pars_fragment:b0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:T0,background_vert:E0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:I0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:z0,meshbasic_vert:k0,meshbasic_frag:H0,meshlambert_vert:G0,meshlambert_frag:V0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:Y0,meshphong_vert:$0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:Q0,meshtoon_frag:j0,points_vert:tg,points_frag:eg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},$t={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ui={basic:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:kn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:kn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:kn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:kn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:kn([$t.points,$t.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:kn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:kn([$t.common,$t.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:kn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:kn([$t.sprite,$t.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:kn([$t.common,$t.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:kn([$t.lights,$t.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Ui.physical={uniforms:kn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Yl={r:0,b:0,g:0},ag=new $e,Vd=new _e;Vd.set(-1,0,0,0,1,0,0,0,1);function og(s,t,e,n,i,r){let a=new Zt(0),o=i===!0?0:1,l,c,h=null,f=0,p=null;function u(w){let I=w.isScene===!0?w.background:null;if(I&&I.isTexture){let A=w.backgroundBlurriness>0;I=t.get(I,A)}return I}function d(w){let I=!1,A=u(w);A===null?g(a,o):A&&A.isColor&&(g(A,1),I=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(w,I){let A=u(I);A&&A.isCubeTexture?(c===void 0&&(c=new le(new Yi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:zs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(I.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=Be.getTransfer(A.colorSpace)!==qe,(h!==A||f!==A.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,p=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new le(new Bn(2,2),new hn({name:"BackgroundMaterial",uniforms:zs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Be.getTransfer(A.colorSpace)!==qe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,I){w.getRGB(Yl,vh(s)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,I,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,I=1){a.set(w),o=I,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,g(a,o)},render:d,addToRenderList:x,dispose:m}}function lg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(V,X,Q,O,j){let rt=!1,nt=f(V,O,Q,X);r!==nt&&(r=nt,c(r.object)),rt=u(V,O,Q,j),rt&&d(V,O,Q,j),j!==null&&t.update(j,s.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,A(V,X,Q,O),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return s.createVertexArray()}function c(V){return s.bindVertexArray(V)}function h(V){return s.deleteVertexArray(V)}function f(V,X,Q,O){let j=O.wireframe===!0,rt=n[X.id];rt===void 0&&(rt={},n[X.id]=rt);let nt=V.isInstancedMesh===!0?V.id:0,Mt=rt[nt];Mt===void 0&&(Mt={},rt[nt]=Mt);let at=Mt[Q.id];at===void 0&&(at={},Mt[Q.id]=at);let xt=at[j];return xt===void 0&&(xt=p(l()),at[j]=xt),xt}function p(V){let X=[],Q=[],O=[];for(let j=0;j<e;j++)X[j]=0,Q[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Q,attributeDivisors:O,object:V,attributes:{},index:null}}function u(V,X,Q,O){let j=r.attributes,rt=X.attributes,nt=0,Mt=Q.getAttributes();for(let at in Mt)if(Mt[at].location>=0){let wt=j[at],Ut=rt[at];if(Ut===void 0&&(at==="instanceMatrix"&&V.instanceMatrix&&(Ut=V.instanceMatrix),at==="instanceColor"&&V.instanceColor&&(Ut=V.instanceColor)),wt===void 0||wt.attribute!==Ut||Ut&&wt.data!==Ut.data)return!0;nt++}return r.attributesNum!==nt||r.index!==O}function d(V,X,Q,O){let j={},rt=X.attributes,nt=0,Mt=Q.getAttributes();for(let at in Mt)if(Mt[at].location>=0){let wt=rt[at];wt===void 0&&(at==="instanceMatrix"&&V.instanceMatrix&&(wt=V.instanceMatrix),at==="instanceColor"&&V.instanceColor&&(wt=V.instanceColor));let Ut={};Ut.attribute=wt,wt&&wt.data&&(Ut.data=wt.data),j[at]=Ut,nt++}r.attributes=j,r.attributesNum=nt,r.index=O}function x(){let V=r.newAttributes;for(let X=0,Q=V.length;X<Q;X++)V[X]=0}function g(V){m(V,0)}function m(V,X){let Q=r.newAttributes,O=r.enabledAttributes,j=r.attributeDivisors;Q[V]=1,O[V]===0&&(s.enableVertexAttribArray(V),O[V]=1),j[V]!==X&&(s.vertexAttribDivisor(V,X),j[V]=X)}function w(){let V=r.newAttributes,X=r.enabledAttributes;for(let Q=0,O=X.length;Q<O;Q++)X[Q]!==V[Q]&&(s.disableVertexAttribArray(Q),X[Q]=0)}function I(V,X,Q,O,j,rt,nt){nt===!0?s.vertexAttribIPointer(V,X,Q,j,rt):s.vertexAttribPointer(V,X,Q,O,j,rt)}function A(V,X,Q,O){x();let j=O.attributes,rt=Q.getAttributes(),nt=X.defaultAttributeValues;for(let Mt in rt){let at=rt[Mt];if(at.location>=0){let xt=j[Mt];if(xt===void 0&&(Mt==="instanceMatrix"&&V.instanceMatrix&&(xt=V.instanceMatrix),Mt==="instanceColor"&&V.instanceColor&&(xt=V.instanceColor)),xt!==void 0){let wt=xt.normalized,Ut=xt.itemSize,dt=t.get(xt);if(dt===void 0)continue;let st=dt.buffer,_t=dt.type,Ct=dt.bytesPerElement,bt=_t===s.INT||_t===s.UNSIGNED_INT||xt.gpuType===cl;if(xt.isInterleavedBufferAttribute){let St=xt.data,Ht=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ge=xt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let It=0;It<at.locationSize;It++)m(at.location+It,St.meshPerAttribute);V.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let It=0;It<at.locationSize;It++)g(at.location+It);s.bindBuffer(s.ARRAY_BUFFER,st);for(let It=0;It<at.locationSize;It++)I(at.location+It,Ut/at.locationSize,_t,wt,Ht*Ct,(ge+Ut/at.locationSize*It)*Ct,bt)}else{if(xt.isInstancedBufferAttribute){for(let St=0;St<at.locationSize;St++)m(at.location+St,xt.meshPerAttribute);V.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let St=0;St<at.locationSize;St++)g(at.location+St);s.bindBuffer(s.ARRAY_BUFFER,st);for(let St=0;St<at.locationSize;St++)I(at.location+St,Ut/at.locationSize,_t,wt,Ut*Ct,Ut/at.locationSize*St*Ct,bt)}}else if(nt!==void 0){let wt=nt[Mt];if(wt!==void 0)switch(wt.length){case 2:s.vertexAttrib2fv(at.location,wt);break;case 3:s.vertexAttrib3fv(at.location,wt);break;case 4:s.vertexAttrib4fv(at.location,wt);break;default:s.vertexAttrib1fv(at.location,wt)}}}}w()}function D(){G();for(let V in n){let X=n[V];for(let Q in X){let O=X[Q];for(let j in O){let rt=O[j];for(let nt in rt)h(rt[nt].object),delete rt[nt];delete O[j]}}delete n[V]}}function C(V){if(n[V.id]===void 0)return;let X=n[V.id];for(let Q in X){let O=X[Q];for(let j in O){let rt=O[j];for(let nt in rt)h(rt[nt].object),delete rt[nt];delete O[j]}}delete n[V.id]}function y(V){for(let X in n){let Q=n[X];for(let O in Q){let j=Q[O];if(j[V.id]===void 0)continue;let rt=j[V.id];for(let nt in rt)h(rt[nt].object),delete rt[nt];delete j[V.id]}}}function R(V){for(let X in n){let Q=n[X],O=V.isInstancedMesh===!0?V.id:0,j=Q[O];if(j!==void 0){for(let rt in j){let nt=j[rt];for(let Mt in nt)h(nt[Mt].object),delete nt[Mt];delete j[rt]}delete Q[O],Object.keys(Q).length===0&&delete n[X]}}}function G(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:G,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function cg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Mi&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let R=y===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Jn&&y!==hi&&!R&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:A,maxSamples:D,samples:C}}function ug(s){let t=this,e=null,n=0,i=!1,r=!1,a=new _i,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||i;return i=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||d===null||d.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,I=w*4,A=m.clippingState||null;l.value=A,A=h(d,p,I,u);for(let D=0;D!==I;++D)A[D]=e[D];m.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,d){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=u+x*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let I=0,A=u;I!==x;++I,A+=4)a.copy(f[I]).applyMatrix4(w,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Na=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:$i});r.uniforms.tEquirect.value=e;let a=new le(i,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Xn),new Mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Md=256,dg=3,fg=20,Wd=256,Xd=16,pg=3,mg=new Y,gg=new Zt,Er=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new le(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=mg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(gg));let g=new Mr(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Md,pd(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===Sr?this._setSize(t.image.length===0?Md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bd(t,!1,!1),n=Math.log2(t)-dg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Fs||t.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xg(),this._integrationMaterial=_g());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-pg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function bd(s,t,e){return new Na(s,{minFilter:Zi,generateMipmaps:t,type:Sn,colorSpace:qr,depthBuffer:e})}function Ua(s,t,e){return new hn({name:s,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:bn,blending:$i,depthTest:!1,depthWrite:!1})}function xg(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function yg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===al||u===ol)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let x=new Na(d.height);return x.fromEquirectangularTexture(s,p),t.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===al||u===ol,x=u===Fs||u===Sr;if(d||x){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new Er(s)),g=d?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let w=p.image;return d&&w&&w.height>0||x&&w&&l(w)?(n===null&&(n=new Er(s)),g=d?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===al?p.mapping=Fs:u===ol&&(p.mapping=Sr),p}function l(p){let u=0,d=6;for(let x=0;x<d;x++)p[x]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Mg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ws("WebGLRenderer: "+n+" extension not supported."),i}}}function bg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(d=>delete i[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id],a.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function f(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let w=x!==null?x.array.length:g.array.length/3-1,I=g.count>=65535?As:Es,A=new I(Math.ceil(w/3)*6,1),D=A.array;if(x!==null){let y=x.array;m=x.version;for(let R=0,G=0;R<w;R+=3){let P=y[R+0],V=y[R+1],X=y[R+2];D[G++]=P,D[G++]=V,D[G++]=V,D[G++]=X,D[G++]=X,D[G++]=P}}else{m=g.version;for(let y=0,R=0;y<w;y+=3){let G=y+0,P=y+1,V=y+2;D[R++]=G,D[R++]=P,D[R++]=P,D[R++]=V,D[R++]=V,D[R++]=G}}A.version=m;let C=r.get(d);C&&t.remove(C),r.set(d,A)}function p(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in i){let x=i[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function Sg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,f*a,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let x=0;for(let g=0;g<u;g++)x+=p[g];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tg(s,t,e){let n=new WeakMap,i=new cn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let G=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",G)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;u===!0&&(I=1),d===!0&&(I=2),x===!0&&(I=3);let A=o.attributes.position.count*I,D=1;A>t.maxTextureSize&&(D=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*D*4*f),y=new Jr(C,A,D,f);y.type=hi,y.needsUpdate=!0;let R=I*4;for(let P=0;P<f;P++){let V=g[P],X=m[P],Q=w[P],O=A*D*4*P;for(let j=0;j<V.count;j++){let rt=j*R;u===!0&&(i.fromBufferAttribute(V,j),C[O+rt+0]=i.x,C[O+rt+1]=i.y,C[O+rt+2]=i.z,C[O+rt+3]=0),d===!0&&(i.fromBufferAttribute(X,j),C[O+rt+4]=i.x,C[O+rt+5]=i.y,C[O+rt+6]=i.z,C[O+rt+7]=0),x===!0&&(i.fromBufferAttribute(Q,j),C[O+rt+8]=i.x,C[O+rt+9]=i.y,C[O+rt+10]=i.z,C[O+rt+11]=Q.itemSize===4?i.w:1)}}p={count:f,texture:y,size:new Qt(A,D)},n.set(o,p),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Eg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ag={[_a]:"LINEAR_TONE_MAPPING",[va]:"REINHARD_TONE_MAPPING",[ya]:"CINEON_TONE_MAPPING",[Us]:"ACES_FILMIC_TONE_MAPPING",[ba]:"AGX_TONE_MAPPING",[Sa]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function Rg(s,t,e,n,i,r){let a=new _n(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Je;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let f=new _r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new le(h,f),u=new Ls(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,w=null,I=[],A=!1;this.setSize=function(D,C){a.setSize(D,C),o!==null&&o.setSize(D,C),l!==null&&l.setSize(D,C);for(let y=0;y<I.length;y++){let R=I[y];R.setSize&&R.setSize(D,C)}},this.setEffects=function(D){I=D,A=I.length>0&&I[0].isRenderPass===!0;let C=a.width,y=a.height;I.length>0&&o===null&&(o=new _n(C,y,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(C,y,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&I.some(G=>G.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new qi(C,y),r===!0&&(c.format=Ji,c.type=Os)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let G=0;G<I.length;G++){let P=I[G];P.setSize&&P.setSize(C,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(D,C){if(g||D.toneMapping===Di&&I.length===0)return!1;if(w=C,C!==null){let y=C.width,R=C.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return A===!1&&D.setRenderTarget(a),m=D.toneMapping,D.toneMapping=Di,!0},this.hasRenderPass=function(){return A},this.end=function(D,C){D.toneMapping=m,g=!0;let y=a,R=o;for(let G=0;G<I.length;G++){let P=I[G];P.enabled!==!1&&(P.render(D,R,y,C),P.needsSwap!==!1&&(y=R,R=R===o?l:o))}if(d!==D.outputColorSpace||x!==D.toneMapping){d=D.outputColorSpace,x=D.toneMapping,f.defines={},Be.getTransfer(d)===qe&&(f.defines.SRGB_TRANSFER="");let G=Ag[x];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,D.setRenderTarget(w),D.render(p,u),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var qd=new On,Yd=new qi(1,1),$d=new ra(1),Zd=new Jr,Jd=new Oo,Kd=new sa,Td=[],Ed=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Td[i];if(r===void 0&&(r=new Float32Array(i),Td[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function wn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Tn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Jl(s,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2fv(this.addr,t),Tn(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;s.uniform3fv(this.addr,t),Tn(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4fv(this.addr,t),Tn(e,t)}}function Dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Cd.set(n),s.uniformMatrix2fv(this.addr,!1,Cd),Tn(e,n)}}function Ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Rd.set(n),s.uniformMatrix3fv(this.addr,!1,Rd),Tn(e,n)}}function Ug(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Ad.set(n),s.uniformMatrix4fv(this.addr,!1,Ad),Tn(e,n)}}function Fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2iv(this.addr,t),Tn(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;s.uniform3iv(this.addr,t),Tn(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4iv(this.addr,t),Tn(e,t)}}function kg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;s.uniform2uiv(this.addr,t),Tn(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;s.uniform3uiv(this.addr,t),Tn(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;s.uniform4uiv(this.addr,t),Tn(e,t)}}function Kl(s){return s.version===0&&(s.compareFunction=mh,s.needsUpdate=!0),s}function Wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Kl(Yd):r=qd,e.setTexture2D(t||r,i)}function Xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jd,i)}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Kl($d):r=Kd,e.setTextureCube(t||r,i)}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zd,i)}function $g(s){switch(s){case 5126:return Cg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(s,t){s.uniform1fv(this.addr,t)}function Jg(s,t){let e=Ar(t,this.size,2);s.uniform2fv(this.addr,e)}function Kg(s,t){let e=Ar(t,this.size,3);s.uniform3fv(this.addr,e)}function Qg(s,t){let e=Ar(t,this.size,4);s.uniform4fv(this.addr,e)}function jg(s,t){let e=Ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function tx(s,t){let e=Ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ex(s,t){let e=Ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function nx(s,t){s.uniform1iv(this.addr,t)}function ix(s,t){s.uniform2iv(this.addr,t)}function sx(s,t){s.uniform3iv(this.addr,t)}function rx(s,t){s.uniform4iv(this.addr,t)}function ax(s,t){s.uniform1uiv(this.addr,t)}function ox(s,t){s.uniform2uiv(this.addr,t)}function lx(s,t){s.uniform3uiv(this.addr,t)}function cx(s,t){s.uniform4uiv(this.addr,t)}function hx(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Kl(Yd):a=qd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ux(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Jd,r[a])}function dx(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Kl($d):a=Kd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function fx(s,t,e){let n=this.cache,i=t.length,r=Jl(e,i);wn(n,r)||(s.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function px(s){switch(s){case 5126:return Zg;case 35664:return Jg;case 35665:return Kg;case 35666:return Qg;case 35674:return jg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Pd(s,t){s.seq.push(t),s.map[t.id]=t}function mx(s,t,e){let n=s.name,i=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),a=Rh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Pd(e,c===void 0?new Ph(o,s,t):new Ih(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Lh(o),Pd(e,f)),e=f}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);mx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Id(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var gx=37297,xx=0;function _x(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ld=new _e;function vx(s){Be._getMatrix(Ld,Be.workingColorSpace,s);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(s)){case Yr:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Dd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_x(s.getShaderSource(t),o)}else return r}function yx(s,t){let e=vx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mx={[_a]:"Linear",[va]:"Reinhard",[ya]:"Cineon",[Us]:"ACESFilmic",[ba]:"AgX",[Sa]:"Neutral",[Ma]:"Custom"};function bx(s,t){let e=Mx[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new Y;function Sx(){Be.getLuminanceCoefficients($l);let s=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Tx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Da(s){return s!==""}function Nd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(s){return s.replace(Ax,Rx)}function Rx(s,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(s){return s.replace(Cx,Px)}function Px(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Od(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ix={[Ds]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Lx(s){return Ix[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dx={[Sr]:"ENVMAP_MODE_REFRACTION"};function Nx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ux={[rl]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function Fx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ux[s.combine]||"ENVMAP_BLENDING_NONE"}function Ox(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nx(e),f=Fx(e),p=wx(e),u=Tx(r),d=i.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Da).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Da).join(`
`),g.length>0&&(g+=`
`)):(x=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),g=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Le.tonemapping_pars_fragment:"",e.toneMapping!==Di?bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,yx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=Dh(a),a=Nd(a,e),a=Ud(a,e),o=Dh(o),o=Nd(o,e),o=Ud(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=m+x+a,I=m+g+o,A=Id(i,i.VERTEX_SHADER,w),D=Id(i,i.FRAGMENT_SHADER,I);i.attachShader(d,A),i.attachShader(d,D),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function C(P){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(d)||"",X=i.getShaderInfoLog(A)||"",Q=i.getShaderInfoLog(D)||"",O=V.trim(),j=X.trim(),rt=Q.trim(),nt=!0,Mt=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(nt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,A,D);else{let at=Dd(i,A,"vertex"),xt=Dd(i,D,"fragment");me("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+at+`
`+xt)}else O!==""?ue("WebGLProgram: Program Info Log:",O):(j===""||rt==="")&&(Mt=!1);Mt&&(P.diagnostics={runnable:nt,programLog:O,vertexShader:{log:j,prefix:x},fragmentShader:{log:rt,prefix:g}})}i.deleteShader(A),i.deleteShader(D),y=new Tr(i,d),R=Ex(i,d)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=i.getProgramParameter(d,gx)),G},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=A,this.fragmentShader=D,this}var Bx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uh(t),e.set(t,n)),n}},Uh=class{constructor(t){this.id=Bx++,this.code=t,this.usedTimes=0}};function zx(s){return s===ps||s===Ca||s===Pa}function kx(s,t,e,n,i,r){let a=new Kr,o=new Nh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,R,G,P,V,X){let Q=P.fog,O=V.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,rt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,nt=t.get(y.envMap||j,rt),Mt=p[y.type],at=n.precision;y.precision!==null&&(at=n.getMaxPrecision(y.precision),at!==y.precision&&ue("WebGLProgram.getParameters:",y.precision,"not supported, using",at,"instead."));let xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,wt=xt!==void 0?xt.length:0,Ut=0;O.morphAttributes.position!==void 0&&(Ut=1),O.morphAttributes.normal!==void 0&&(Ut=2),O.morphAttributes.color!==void 0&&(Ut=3);let dt,st,_t,Ct;if(Mt){let Nt=Ui[Mt];dt=Nt.vertexShader,st=Nt.fragmentShader}else{dt=y.vertexShader,st=y.fragmentShader;let Nt=o.getVertexShaderStage(y),ze=o.getFragmentShaderStage(y);o.update(y,Nt,ze),_t=Nt.id,Ct=ze.id}let bt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Ht=V.isInstancedMesh===!0,ge=V.isBatchedMesh===!0,It=!!y.map,Vt=!!y.matcap,se=!!nt,jt=se&&nt.isPMREMTexture===!0,Pe=!!y.aoMap,ye=!!y.lightMap,Se=!!y.bumpMap&&y.wireframe===!1,Te=!!y.normalMap,De=!!y.displacementMap,Re=!!y.emissiveMap,zt=!!y.metalnessMap,Ce=!!y.roughnessMap,xe=y.anisotropy>0,Z=y.clearcoat>0,Mn=y.diffuseRoughness>0,Xe=y.dispersion>0,Ge=y.retroreflectivity>0,lt=y.iridescence>0,de=y.sheen>0,Kt=y.transmission>0,ne=xe&&!!y.anisotropyMap,L=Z&&!!y.clearcoatMap,T=Z&&!!y.clearcoatNormalMap,tt=Z&&!!y.clearcoatRoughnessMap,Lt=Mn&&!!y.diffuseRoughnessMap,gt=lt&&!!y.iridescenceMap,Bt=lt&&!!y.iridescenceThicknessMap,Rt=de&&!!y.sheenColorMap,q=de&&!!y.sheenRoughnessMap,ut=!!y.specularMap,Pt=!!y.specularColorMap,B=!!y.specularIntensityMap,mt=Kt&&!!y.transmissionMap,ft=Kt&&!!y.thicknessMap,kt=!!y.gradientMap,Ft=!!y.alphaMap,Gt=y.alphaTest>0,$=!!y.alphaHash,he=!!y.extensions,Et=Di;y.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Et=s.toneMapping);let ie=jt?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,re={shaderID:Mt,shaderType:y.type,shaderName:y.name,vertexShader:dt,fragmentShader:st,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:Ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:at,batching:ge,batchingColor:ge&&V._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&V.instanceColor!==null,instancingMorph:Ht&&V.morphTexture!==null,outputColorSpace:bt===null?s.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:Vt,envMap:se,envMapMode:se&&nt.mapping,envMapPMREM:jt,envMapMaxLod:jt?ie.length-1:null,envMapSize:jt?ie[0].width:null,aoMap:Pe,lightMap:ye,bumpMap:Se,normalMap:Te,displacementMap:De,emissiveMap:Re,normalMapObjectSpace:Te&&y.normalMapType===id,normalMapTangentSpace:Te&&y.normalMapType===Ia,packedNormalMap:Te&&y.normalMapType===Ia&&zx(y.normalMap.format),metalnessMap:zt,roughnessMap:Ce,anisotropy:xe,anisotropyMap:ne,clearcoat:Z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:Mn,diffuseRoughnessMap:Lt,dispersion:Xe,retroreflection:Ge,iridescence:lt,iridescenceMap:gt,iridescenceThicknessMap:Bt,sheen:de,sheenColorMap:Rt,sheenRoughnessMap:q,specularMap:ut,specularColorMap:Pt,specularIntensityMap:B,transmission:Kt,transmissionMap:mt,thicknessMap:ft,gradientMap:kt,opaque:y.transparent===!1&&y.blending===fs&&y.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Gt,alphaHash:$,combine:y.combine,mapUv:It&&u(y.map.channel),aoMapUv:Pe&&u(y.aoMap.channel),lightMapUv:ye&&u(y.lightMap.channel),bumpMapUv:Se&&u(y.bumpMap.channel),normalMapUv:Te&&u(y.normalMap.channel),displacementMapUv:De&&u(y.displacementMap.channel),emissiveMapUv:Re&&u(y.emissiveMap.channel),metalnessMapUv:zt&&u(y.metalnessMap.channel),roughnessMapUv:Ce&&u(y.roughnessMap.channel),anisotropyMapUv:ne&&u(y.anisotropyMap.channel),clearcoatMapUv:L&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Lt&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:q&&u(y.sheenRoughnessMap.channel),specularMapUv:ut&&u(y.specularMap.channel),specularColorMapUv:Pt&&u(y.specularColorMap.channel),specularIntensityMapUv:B&&u(y.specularIntensityMap.channel),transmissionMapUv:mt&&u(y.transmissionMap.channel),thicknessMapUv:ft&&u(y.thicknessMap.channel),alphaMapUv:Ft&&u(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Te||xe),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!O.attributes.uv&&(It||Ft),fog:!!Q,useFog:y.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&Te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ut,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:X.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&Be.getTransfer(y.map.colorSpace)===qe,decodeVideoTextureEmissive:Re&&y.emissiveMap.isVideoTexture===!0&&Be.getTransfer(y.emissiveMap.colorSpace)===qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Cn,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:he&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&y.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function x(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let G in y.defines)R.push(G),R.push(y.defines[G]);return y.isRawShaderMaterial===!1&&(g(R,y),m(R,y),R.push(s.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function g(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function m(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function w(y){let R=p[y.type],G;if(R){let P=Ui[R];G=Ki.clone(P.uniforms)}else G=y.uniforms;return G}function I(y,R){let G=h.get(R);return G!==void 0?++G.usedTimes:(G=new Ox(s,R,y,i),c.push(G),h.set(R,G)),G}function A(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function D(y){o.remove(y)}function C(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:w,acquireProgram:I,releaseProgram:A,releaseShaderCache:D,programs:c,dispose:C}}function Hx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Gx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Bd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,d,x,g,m){let w=s[t];return w===void 0?(w={id:p.id,object:p,geometry:u,material:d,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:g,group:m},s[t]=w):(w.id=p.id,w.object=p,w.geometry=u,w.material=d,w.materialVariant=a(p),w.groupOrder=x,w.renderOrder=p.renderOrder,w.z=g,w.group=m),t++,w}function l(p,u,d,x,g,m,w){w.reversedDepth===!0&&(g=-g);let I=o(p,u,d,x,g,m);d.transmission>0?n.push(I):d.transparent===!0?i.push(I):e.push(I)}function c(p,u,d,x,g,m){let w=o(p,u,d,x,g,m);d.transmission>0?n.unshift(w):d.transparent===!0?i.unshift(w):e.unshift(w)}function h(p,u){e.length>1&&e.sort(p||Gx),n.length>1&&n.sort(u||Bd),i.length>1&&i.sort(u||Bd)}function f(){for(let p=t,u=s.length;p<u;p++){let d=s[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Vx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new zd,s.set(n,[a])):i>=r.length?(a=new zd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Zt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[t.id]=e,e}}}function Xx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var qx=0;function Yx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $x(s){let t=new Wx,e=Xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let i=new Y,r=new $e,a=new $e;function o(c){let h=0,f=0,p=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let u=0,d=0,x=0,g=0,m=0,w=0,I=0,A=0,D=0,C=0,y=0,R=0,G=0,P=0;c.sort(Yx);for(let X=0,Q=c.length;X<Q;X++){let O=c[X],j=O.color,rt=O.intensity,nt=O.distance,Mt=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ps?Mt=O.shadow.map.texture:Mt=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=j.r*rt,f+=j.g*rt,p+=j.b*rt;else if(O.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(O.sh.coefficients[at],rt);P++}else if(O.isSunLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let xt=O.shadow,wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[d]=wt,n.sunShadowMap[d]=Mt;let Ut=xt.getViewportCount();for(let dt=0;dt<Ut;dt++)n.sunShadowMatrix[x+dt]=xt.getMatrix(dt),n.sunShadowCascade[x+dt]=xt._cascadeData[dt];x+=Ut,d++}n.sun[u]=at,u++}else if(O.isDirectionalLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let xt=O.shadow,wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize=xt.mapSize,n.directionalShadow[g]=wt,n.directionalShadowMap[g]=Mt,n.directionalShadowMatrix[g]=O.shadow.matrix,D++}n.directional[g]=at,g++}else if(O.isSpotLight){let at=t.get(O);at.position.setFromMatrixPosition(O.matrixWorld),at.color.copy(j).multiplyScalar(rt),at.distance=nt,at.coneCos=Math.cos(O.angle),at.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),at.decay=O.decay,n.spot[w]=at;let xt=O.shadow;if(O.map&&(n.spotLightMap[R]=O.map,R++,xt.updateMatrices(O),O.castShadow&&G++),n.spotLightMatrix[w]=xt.matrix,O.castShadow){let wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize=xt.mapSize,n.spotShadow[w]=wt,n.spotShadowMap[w]=Mt,y++}w++}else if(O.isRectAreaLight){let at=t.get(O);at.color.copy(j).multiplyScalar(rt),at.halfWidth.set(O.width*.5,0,0),at.halfHeight.set(0,O.height*.5,0),n.rectArea[I]=at,I++}else if(O.isPointLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),at.distance=O.distance,at.decay=O.decay,O.castShadow){let xt=O.shadow,wt=e.get(O);wt.shadowIntensity=xt.intensity,wt.shadowBias=xt.bias,wt.shadowNormalBias=xt.normalBias,wt.shadowRadius=xt.radius,wt.shadowMapSize=xt.mapSize,wt.shadowCameraNear=xt.camera.near,wt.shadowCameraFar=xt.camera.far,n.pointShadow[m]=wt,n.pointShadowMap[m]=Mt,n.pointShadowMatrix[m]=O.shadow.matrix,C++}n.point[m]=at,m++}else if(O.isHemisphereLight){let at=t.get(O);at.skyColor.copy(O.color).multiplyScalar(rt),at.groundColor.copy(O.groundColor).multiplyScalar(rt),n.hemi[A]=at,A++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let V=n.hash;(V.sunLength!==u||V.directionalLength!==g||V.pointLength!==m||V.spotLength!==w||V.rectAreaLength!==I||V.hemiLength!==A||V.numSunShadows!==d||V.numDirectionalShadows!==D||V.numPointShadows!==C||V.numSpotShadows!==y||V.numSpotMaps!==R||V.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=g,n.spot.length=w,n.rectArea.length=I,n.point.length=m,n.hemi.length=A,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+R-G,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=P,V.sunLength=u,V.directionalLength=g,V.pointLength=m,V.spotLength=w,V.rectAreaLength=I,V.hemiLength=A,V.numSunShadows=d,V.numDirectionalShadows=D,V.numPointShadows=C,V.numSpotShadows=y,V.numSpotMaps=R,V.numLightProbes=P,n.version=qx++)}function l(c,h){let f=0,p=0,u=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let w=0,I=c.length;w<I;w++){let A=c[w];if(A.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(m),f++}else if(A.isDirectionalLight){let D=n.directional[p];D.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(m),p++}else if(A.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(m),D.direction.setFromMatrixPosition(A.matrixWorld),i.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(i),D.direction.transformDirection(m),d++}else if(A.isRectAreaLight){let D=n.rectArea[x];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let D=n.point[u];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){let D=n.hemi[g];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function kd(s){let t=new $x(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new kd(s),t.set(i,[o])):r>=a.length?(o=new kd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jx=`void main() {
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
}`,Qx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],jx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Hd=new $e,La=new Y,Ch=new Y;function t_(s,t,e){let n=new os,i=new Qt,r=new Qt,a=new cn,o=new Xo,l=new qo,c={},h=e.maxTextureSize,f={[ds]:bn,[bn]:ds,[Cn]:Cn},p=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Jx,fragmentShader:Kx}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new Je;d.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let m=this.type;this.render=function(C,y,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Nu&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let G=s.getRenderTarget(),P=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),X=s.state;X.setBlending($i),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Q=m!==this.type;Q&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(j=>j.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,j=C.length;O<j;O++){let rt=C[O],nt=rt.shadow;if(nt===void 0){ue("WebGLShadowMap:",rt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;i.copy(nt.mapSize);let Mt=nt.getFrameExtents();i.multiply(Mt),r.copy(nt.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Mt.x),i.x=r.x*Mt.x,nt.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Mt.y),i.y=r.y*Mt.y,nt.mapSize.y=r.y));let at=s.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=at,nt.map===null||Q===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===br){if(rt.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new _n(i.x,i.y,{format:ps,type:Sn,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),nt.map.texture.name=rt.name+".shadowMap",nt.map.depthTexture=new qi(i.x,i.y,hi),nt.map.depthTexture.name=rt.name+".shadowMapDepth",nt.map.depthTexture.format=Xi,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Rn,nt.map.depthTexture.magFilter=Rn}else rt.isPointLight?(nt.map=new Na(i.x),nt.map.depthTexture=new ra(i.x,yi)):(nt.map=new _n(i.x,i.y),nt.map.depthTexture=new qi(i.x,i.y,yi)),nt.map.depthTexture.name=rt.name+".shadowMap",nt.map.depthTexture.format=Xi,this.type===Ds?(nt.map.depthTexture.compareFunction=at?ph:fh,nt.map.depthTexture.minFilter=Xn,nt.map.depthTexture.magFilter=Xn):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Rn,nt.map.depthTexture.magFilter=Rn);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==i.x||nt.map.height!==i.y)&&nt.map.setSize(i.x,i.y);let xt=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();rt.isPointLight!==!0&&nt.updateMatrices(rt,R);let wt=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:R.layers;for(let Ut=0;Ut<xt;Ut++){let dt=nt.getCamera(Ut);if(rt.isPointLight){let st=nt.camera,_t=nt.matrix,Ct=rt.distance||st.far;Ct!==st.far&&(st.far=Ct,st.updateProjectionMatrix()),La.setFromMatrixPosition(rt.matrixWorld),st.position.copy(La),Ch.copy(st.position),Ch.add(Qx[Ut]),st.up.copy(jx[Ut]),st.lookAt(Ch),st.updateMatrixWorld(),_t.makeTranslation(-La.x,-La.y,-La.z),Hd.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(Hd,st.coordinateSystem,st.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)s.setRenderTarget(nt.map,Ut),s.clear();else{Ut===0&&(s.setRenderTarget(nt.map),s.clear());let st=nt.getViewport(Ut);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),X.viewport(a)}n=nt.getFrustum(Ut),A(y,R,dt,rt,wt,this.type)}nt.isPointLightShadow!==!0&&this.type===br&&w(nt,R),nt.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(G,P,V)};function w(C,y){let R=t.update(x);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null?C.mapPass=new _n(i.x,i.y,{format:ps,type:Sn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),p.uniforms.shadow_pass.value=C.map.depthTexture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(y,null,R,p,x,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(y,null,R,u,x,null)}function I(C,y,R,G){let P=null,V=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)P=V;else if(P=R.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let X=P.uuid,Q=y.uuid,O=c[X];O===void 0&&(O={},c[X]=O);let j=O[Q];j===void 0&&(j=P.clone(),O[Q]=j,y.addEventListener("dispose",D)),P=j}if(P.visible=y.visible,P.wireframe=y.wireframe,G===br?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:f[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=s.properties.get(P);X.light=R}return P}function A(C,y,R,G,P,V){if(C.visible===!1)return;if(C.layers.test(P)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&V===br)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let O=t.update(C),j=C.material;if(Array.isArray(j)){let rt=O.groups;for(let nt=0,Mt=rt.length;nt<Mt;nt++){let at=rt[nt],xt=j[at.materialIndex];if(xt&&xt.visible){let wt=I(C,xt,G,V);C.onBeforeShadow(s,C,y,R,O,wt,at),s.renderBufferDirect(R,null,O,wt,C,at),C.onAfterShadow(s,C,y,R,O,wt,at)}}}else if(j.visible){let rt=I(C,j,G,V);C.onBeforeShadow(s,C,y,R,O,rt,null),s.renderBufferDirect(R,null,O,rt,C,null),C.onAfterShadow(s,C,y,R,O,rt,null)}}let Q=C.children;for(let O=0,j=Q.length;O<j;O++)A(Q[O],y,R,G,P,V)}function D(C){C.target.removeEventListener("dispose",D);for(let R in c){let G=c[R],P=C.target.uuid;P in G&&(G[P].dispose(),delete G[P])}}}function e_(s,t){function e(){let B=!1,mt=new cn,ft=null,kt=new cn(0,0,0,0);return{setMask:function(Ft){ft!==Ft&&!B&&(s.colorMask(Ft,Ft,Ft,Ft),ft=Ft)},setLocked:function(Ft){B=Ft},setClear:function(Ft,Gt,$,he,Et){Et===!0&&(Ft*=he,Gt*=he,$*=he),mt.set(Ft,Gt,$,he),kt.equals(mt)===!1&&(s.clearColor(Ft,Gt,$,he),kt.copy(mt))},reset:function(){B=!1,ft=null,kt.set(-1,0,0,0)}}}function n(){let B=!1,mt=!1,ft=null,kt=null,Ft=null;return{setReversed:function(Gt){if(mt!==Gt){let $=t.get("EXT_clip_control");Gt?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),mt=Gt;let he=Ft;Ft=null,this.setClear(he)}},getReversed:function(){return mt},setTest:function(Gt){Gt?St(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(Gt){ft!==Gt&&!B&&(s.depthMask(Gt),ft=Gt)},setFunc:function(Gt){if(mt&&(Gt=fd[Gt]),kt!==Gt){switch(Gt){case Eo:s.depthFunc(s.NEVER);break;case Ao:s.depthFunc(s.ALWAYS);break;case Ro:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Io:s.depthFunc(s.GREATER);break;case Lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}kt=Gt}},setLocked:function(Gt){B=Gt},setClear:function(Gt){Ft!==Gt&&(Ft=Gt,mt&&(Gt=1-Gt),s.clearDepth(Gt))},reset:function(){B=!1,ft=null,kt=null,Ft=null,mt=!1}}}function i(){let B=!1,mt=null,ft=null,kt=null,Ft=null,Gt=null,$=null,he=null,Et=null;return{setTest:function(ie){B||(ie?St(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!B&&(s.stencilMask(ie),mt=ie)},setFunc:function(ie,re,Nt){(ft!==ie||kt!==re||Ft!==Nt)&&(s.stencilFunc(ie,re,Nt),ft=ie,kt=re,Ft=Nt)},setOp:function(ie,re,Nt){(Gt!==ie||$!==re||he!==Nt)&&(s.stencilOp(ie,re,Nt),Gt=ie,$=re,he=Nt)},setLocked:function(ie){B=ie},setClear:function(ie){Et!==ie&&(s.clearStencil(ie),Et=ie)},reset:function(){B=!1,mt=null,ft=null,kt=null,Ft=null,Gt=null,$=null,he=null,Et=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],x=null,g=!1,m=null,w=null,I=null,A=null,D=null,C=null,y=null,R=new Zt(0,0,0),G=0,P=!1,V=null,X=null,Q=null,O=null,j=null,rt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,Mt=0,at=s.getParameter(s.VERSION);at.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(at)[1]),nt=Mt>=1):at.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),nt=Mt>=2);let xt=null,wt={},Ut=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),st=new cn().fromArray(Ut),_t=new cn().fromArray(dt);function Ct(B,mt,ft,kt){let Ft=new Uint8Array(4),Gt=s.createTexture();s.bindTexture(B,Gt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $=0;$<ft;$++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,kt,0,s.RGBA,s.UNSIGNED_BYTE,Ft):s.texImage2D(mt+$,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ft);return Gt}let bt={};bt[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(s.DEPTH_TEST),a.setFunc(or),Se(!1),Te(eh),St(s.CULL_FACE),Pe($i);function St(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function Ht(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function ge(B,mt){return p[B]!==mt?(s.bindFramebuffer(B,mt),p[B]=mt,B===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=mt),B===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function It(B,mt){let ft=d,kt=!1;if(B){ft=u.get(mt),ft===void 0&&(ft=[],u.set(mt,ft));let Ft=B.textures;if(ft.length!==Ft.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let Gt=0,$=Ft.length;Gt<$;Gt++)ft[Gt]=s.COLOR_ATTACHMENT0+Gt;ft.length=Ft.length,kt=!0}}else ft[0]!==s.BACK&&(ft[0]=s.BACK,kt=!0);kt&&s.drawBuffers(ft)}function Vt(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let se={[Ns]:s.FUNC_ADD,[Fu]:s.FUNC_SUBTRACT,[Ou]:s.FUNC_REVERSE_SUBTRACT};se[Bu]=s.MIN,se[zu]=s.MAX;let jt={[ku]:s.ZERO,[Hu]:s.ONE,[Gu]:s.SRC_COLOR,[sh]:s.SRC_ALPHA,[$u]:s.SRC_ALPHA_SATURATE,[qu]:s.DST_COLOR,[Wu]:s.DST_ALPHA,[Vu]:s.ONE_MINUS_SRC_COLOR,[rh]:s.ONE_MINUS_SRC_ALPHA,[Yu]:s.ONE_MINUS_DST_COLOR,[Xu]:s.ONE_MINUS_DST_ALPHA,[Zu]:s.CONSTANT_COLOR,[Ju]:s.ONE_MINUS_CONSTANT_COLOR,[Ku]:s.CONSTANT_ALPHA,[Qu]:s.ONE_MINUS_CONSTANT_ALPHA};function Pe(B,mt,ft,kt,Ft,Gt,$,he,Et,ie){if(B===$i){g===!0&&(Ht(s.BLEND),g=!1);return}if(g===!1&&(St(s.BLEND),g=!0),B!==Uu){if(B!==m||ie!==P){if((w!==Ns||D!==Ns)&&(s.blendEquation(s.FUNC_ADD),w=Ns,D=Ns),ie)switch(B){case fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zn:s.blendFunc(s.ONE,s.ONE);break;case nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:me("WebGLState: Invalid blending: ",B);break}else switch(B){case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nh:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",B);break}I=null,A=null,C=null,y=null,R.set(0,0,0),G=0,m=B,P=ie}return}Ft=Ft||mt,Gt=Gt||ft,$=$||kt,(mt!==w||Ft!==D)&&(s.blendEquationSeparate(se[mt],se[Ft]),w=mt,D=Ft),(ft!==I||kt!==A||Gt!==C||$!==y)&&(s.blendFuncSeparate(jt[ft],jt[kt],jt[Gt],jt[$]),I=ft,A=kt,C=Gt,y=$),(he.equals(R)===!1||Et!==G)&&(s.blendColor(he.r,he.g,he.b,Et),R.copy(he),G=Et),m=B,P=!1}function ye(B,mt){B.side===Cn?Ht(s.CULL_FACE):St(s.CULL_FACE);let ft=B.side===bn;mt&&(ft=!ft),Se(ft),B.blending===fs&&B.transparent===!1?Pe($i):Pe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let kt=B.stencilWrite;o.setTest(kt),kt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?St(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(B){V!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),V=B)}function Te(B){B!==Lu?(St(s.CULL_FACE),B!==X&&(B===eh?s.cullFace(s.BACK):B===Du?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),X=B}function De(B){B!==Q&&(nt&&s.lineWidth(B),Q=B)}function Re(B,mt,ft){B?(St(s.POLYGON_OFFSET_FILL),(O!==mt||j!==ft)&&(O=mt,j=ft,a.getReversed()&&(mt=-mt,ft=-ft),s.polygonOffset(mt,ft))):Ht(s.POLYGON_OFFSET_FILL)}function zt(B){B?St(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function Ce(B){B===void 0&&(B=s.TEXTURE0+rt-1),xt!==B&&(s.activeTexture(B),xt=B)}function xe(B,mt,ft){ft===void 0&&(xt===null?ft=s.TEXTURE0+rt-1:ft=xt);let kt=wt[ft];kt===void 0&&(kt={type:void 0,texture:void 0},wt[ft]=kt),(kt.type!==B||kt.texture!==mt)&&(xt!==ft&&(s.activeTexture(ft),xt=ft),s.bindTexture(B,mt||bt[B]),kt.type=B,kt.texture=mt)}function Z(){let B=wt[xt];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Mn(){try{s.compressedTexImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function Xe(){try{s.compressedTexImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function Ge(){try{s.texSubImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function lt(){try{s.texSubImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function de(){try{s.compressedTexSubImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function ne(){try{s.texStorage2D(...arguments)}catch(B){me("WebGLState:",B)}}function L(){try{s.texStorage3D(...arguments)}catch(B){me("WebGLState:",B)}}function T(){try{s.texImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function tt(){try{s.texImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function Lt(B){return f[B]!==void 0?f[B]:s.getParameter(B)}function gt(B,mt){f[B]!==mt&&(s.pixelStorei(B,mt),f[B]=mt)}function Bt(B){st.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function Rt(B){_t.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),_t.copy(B))}function q(B,mt){let ft=c.get(mt);ft===void 0&&(ft=new WeakMap,c.set(mt,ft));let kt=ft.get(B);kt===void 0&&(kt=s.getUniformBlockIndex(mt,B.name),s.uniformBlockBinding(mt,kt,kt),ft.set(B,kt))}function ut(B,mt,ft){let Ft=c.get(mt).get(B);l[Ft]!==ft&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ft,ft),l[Ft]=ft)}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},xt=null,wt={},p={},l={},u=new WeakMap,d=[],x=null,g=!1,m=null,w=null,I=null,A=null,D=null,C=null,y=null,R=new Zt(0,0,0),G=0,P=!1,V=null,X=null,Q=null,O=null,j=null,st.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Ht,bindFramebuffer:ge,drawBuffers:It,useProgram:Vt,setBlending:Pe,setMaterial:ye,setFlipSided:Se,setCullFace:Te,setLineWidth:De,setPolygonOffset:Re,setScissorTest:zt,activeTexture:Ce,bindTexture:xe,unbindTexture:Z,compressedTexImage2D:Mn,compressedTexImage3D:Xe,texImage2D:T,texImage3D:tt,pixelStorei:gt,getParameter:Lt,updateUBOMapping:q,uniformBlockBinding:ut,texStorage2D:ne,texStorage3D:L,texSubImage2D:Ge,texSubImage3D:lt,compressedTexSubImage2D:de,compressedTexSubImage3D:Kt,scissor:Bt,viewport:Rt,reset:Pt}}function n_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,x=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return g?new OffscreenCanvas(L,T):cr("canvas")}function w(L,T,tt){let Lt=1,gt=ne(L);if((gt.width>tt||gt.height>tt)&&(Lt=tt/Math.max(gt.width,gt.height)),Lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Bt=Math.floor(Lt*gt.width),Rt=Math.floor(Lt*gt.height);p===void 0&&(p=m(Bt,Rt));let q=T?m(Bt,Rt):p;return q.width=Bt,q.height=Rt,q.getContext("2d").drawImage(L,0,0,Bt,Rt),ue("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Bt+"x"+Rt+")."),q}else return"data"in L&&ue("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),L;return L}function I(L){return L.generateMipmaps}function A(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(L,T,tt,Lt,gt,Bt=!1){if(L!==null){if(s[L]!==void 0)return s[L];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Rt;Lt&&(Rt=t.get("EXT_texture_norm16"),Rt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===s.RED&&(tt===s.FLOAT&&(q=s.R32F),tt===s.HALF_FLOAT&&(q=s.R16F),tt===s.UNSIGNED_BYTE&&(q=s.R8),tt===s.UNSIGNED_SHORT&&Rt&&(q=Rt.R16_EXT),tt===s.SHORT&&Rt&&(q=Rt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(tt===s.UNSIGNED_BYTE&&(q=s.R8UI),tt===s.UNSIGNED_SHORT&&(q=s.R16UI),tt===s.UNSIGNED_INT&&(q=s.R32UI),tt===s.BYTE&&(q=s.R8I),tt===s.SHORT&&(q=s.R16I),tt===s.INT&&(q=s.R32I)),T===s.RG&&(tt===s.FLOAT&&(q=s.RG32F),tt===s.HALF_FLOAT&&(q=s.RG16F),tt===s.UNSIGNED_BYTE&&(q=s.RG8),tt===s.UNSIGNED_SHORT&&Rt&&(q=Rt.RG16_EXT),tt===s.SHORT&&Rt&&(q=Rt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(tt===s.UNSIGNED_BYTE&&(q=s.RG8UI),tt===s.UNSIGNED_SHORT&&(q=s.RG16UI),tt===s.UNSIGNED_INT&&(q=s.RG32UI),tt===s.BYTE&&(q=s.RG8I),tt===s.SHORT&&(q=s.RG16I),tt===s.INT&&(q=s.RG32I)),T===s.RGB_INTEGER&&(tt===s.UNSIGNED_BYTE&&(q=s.RGB8UI),tt===s.UNSIGNED_SHORT&&(q=s.RGB16UI),tt===s.UNSIGNED_INT&&(q=s.RGB32UI),tt===s.BYTE&&(q=s.RGB8I),tt===s.SHORT&&(q=s.RGB16I),tt===s.INT&&(q=s.RGB32I)),T===s.RGBA_INTEGER&&(tt===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),tt===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),tt===s.UNSIGNED_INT&&(q=s.RGBA32UI),tt===s.BYTE&&(q=s.RGBA8I),tt===s.SHORT&&(q=s.RGBA16I),tt===s.INT&&(q=s.RGBA32I)),T===s.RGB&&(tt===s.UNSIGNED_SHORT&&Rt&&(q=Rt.RGB16_EXT),tt===s.SHORT&&Rt&&(q=Rt.RGB16_SNORM_EXT),tt===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),tt===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),T===s.RGBA){let ut=Bt?Yr:Be.getTransfer(gt);tt===s.FLOAT&&(q=s.RGBA32F),tt===s.HALF_FLOAT&&(q=s.RGBA16F),tt===s.UNSIGNED_BYTE&&(q=ut===qe?s.SRGB8_ALPHA8:s.RGBA8),tt===s.UNSIGNED_SHORT&&Rt&&(q=Rt.RGBA16_EXT),tt===s.SHORT&&Rt&&(q=Rt.RGBA16_SNORM_EXT),tt===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),tt===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(L,T){let tt;return L?T===null||T===yi||T===Os?tt=s.DEPTH24_STENCIL8:T===hi?tt=s.DEPTH32F_STENCIL8:T===wr&&(tt=s.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===Os?tt=s.DEPTH_COMPONENT24:T===hi?tt=s.DEPTH_COMPONENT32F:T===wr&&(tt=s.DEPTH_COMPONENT16),tt}function R(L,T){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function G(L){let T=new WeakRef(L);n.get(L).__ref=T,d.add(T),x.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function V(L){Q(L.target)}function X(L){O(L.target)}function Q(L){L.removeEventListener("dispose",V),P(L),rt(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function O(L){L.removeEventListener("dispose",X),P(L),Mt(L)}function j(){for(let L of d){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):Q(T))}d.clear(),f.clear()}function rt(L){let T=n.get(L);if(T.__webglInit===void 0)return;let tt=L.source,Lt=u.get(tt);if(Lt){let gt=Lt[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&nt(L),Object.keys(Lt).length===0&&u.delete(tt)}n.remove(L)}function nt(L){let T=n.get(L);s.deleteTexture(T.__webglTexture);let tt=L.source,Lt=u.get(tt);delete Lt[T.__cacheKey],a.memory.textures--}function Mt(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=L.depthTexture;if(tt&&tt.renderTarget===L&&Q(tt),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Bt=0;Bt<T.__webglFramebuffer[gt].length;Bt++)s.deleteFramebuffer(T.__webglFramebuffer[gt][Bt]);else s.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)s.deleteFramebuffer(T.__webglFramebuffer[gt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Lt=L.textures;for(let gt=0,Bt=Lt.length;gt<Bt;gt++){let Rt=n.get(Lt[gt]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(Lt[gt])}n.remove(L)}let at=0;function xt(){at=0}function wt(){return at}function Ut(L){at=L}function dt(){let L=at;return L>=i.maxTextures&&ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),at+=1,L}function st(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function _t(L,T){let tt=n.get(L);if(L.isVideoTexture&&de(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&tt.__version!==L.version){let Lt=L.image;if(Lt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Lt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(tt,L,T);return}}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture,s.TEXTURE0+T)}function Ct(L,T){let tt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){ye(tt,L,T);return}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,tt.__webglTexture,s.TEXTURE0+T)}function bt(L,T){let tt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){ye(tt,L,T);return}e.bindTexture(s.TEXTURE_3D,tt.__webglTexture,s.TEXTURE0+T)}function St(L,T){let tt=n.get(L);if(L.version>0&&tt.__version!==L.version){Se(tt,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture,s.TEXTURE0+T)}let Ht={[as]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[Do]:s.MIRRORED_REPEAT},ge={[Rn]:s.NEAREST,[ed]:s.NEAREST_MIPMAP_NEAREST,[wa]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[ll]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},It={[rd]:s.NEVER,[mh]:s.ALWAYS,[ad]:s.LESS,[fh]:s.LEQUAL,[od]:s.EQUAL,[ph]:s.GEQUAL,[ld]:s.GREATER,[cd]:s.NOTEQUAL};function Vt(L,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===ll||T.magFilter===wa||T.magFilter===Zi||T.minFilter===Xn||T.minFilter===ll||T.minFilter===wa||T.minFilter===Zi)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Ht[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ht[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ht[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ge[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rn||T.minFilter!==wa&&T.minFilter!==Zi||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(L,T){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",V),G(T));let Lt=T.source,gt=u.get(Lt);gt===void 0&&(gt={},u.set(Lt,gt));let Bt=st(T);if(Bt!==L.__cacheKey){gt[Bt]===void 0&&(gt[Bt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),gt[Bt].usedTimes++;let Rt=gt[L.__cacheKey];Rt!==void 0&&(gt[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&nt(T)),L.__cacheKey=Bt,L.__webglTexture=gt[Bt].texture}return tt}function jt(L,T,tt){return Math.floor(Math.floor(L/tt)/T)}function Pe(L,T,tt,Lt){let Bt=L.updateRanges;if(Bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,tt,Lt,T.data);else{Bt.sort((B,mt)=>B.start-mt.start);let Rt=0;for(let B=1;B<Bt.length;B++){let mt=Bt[Rt],ft=Bt[B],kt=mt.start+mt.count,Ft=jt(ft.start,T.width,4),Gt=jt(mt.start,T.width,4);ft.start<=kt+1&&Ft===Gt&&jt(ft.start+ft.count-1,T.width,4)===Ft?mt.count=Math.max(mt.count,ft.start+ft.count-mt.start):(++Rt,Bt[Rt]=ft)}Bt.length=Rt+1;let q=e.getParameter(s.UNPACK_ROW_LENGTH),ut=e.getParameter(s.UNPACK_SKIP_PIXELS),Pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let B=0,mt=Bt.length;B<mt;B++){let ft=Bt[B],kt=Math.floor(ft.start/4),Ft=Math.ceil(ft.count/4),Gt=kt%T.width,$=Math.floor(kt/T.width),he=Ft,Et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,$),e.texSubImage2D(s.TEXTURE_2D,0,Gt,$,he,Et,tt,Lt,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function ye(L,T,tt){let Lt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Lt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Lt=s.TEXTURE_3D);let gt=se(L,T),Bt=T.source;e.bindTexture(Lt,L.__webglTexture,s.TEXTURE0+tt);let Rt=n.get(Bt);if(Bt.version!==Rt.__version||gt===!0){if(e.activeTexture(s.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=Be.getPrimaries(Be.workingColorSpace),ie=T.colorSpace===bi?null:Be.getPrimaries(T.colorSpace),re=T.colorSpace===bi||Et===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=w(T.image,!1,i.maxTextureSize);ut=Kt(T,ut);let Pt=r.convert(T.format,T.colorSpace),B=r.convert(T.type),mt=C(T.internalFormat,Pt,B,T.normalized,T.colorSpace,T.isVideoTexture);Vt(Lt,T);let ft,kt=T.mipmaps,Ft=T.isVideoTexture!==!0,Gt=Rt.__version===void 0||gt===!0,$=Bt.dataReady,he=R(T,ut);if(T.isDepthTexture)mt=y(T.format===Ji,T.type),Gt&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,mt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,mt,ut.width,ut.height,0,Pt,B,null));else if(T.isDataTexture)if(kt.length>0){Ft&&Gt&&e.texStorage2D(s.TEXTURE_2D,he,mt,kt[0].width,kt[0].height);for(let Et=0,ie=kt.length;Et<ie;Et++)ft=kt[Et],Ft?$&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Pt,B,ft.data):e.texImage2D(s.TEXTURE_2D,Et,mt,ft.width,ft.height,0,Pt,B,ft.data);T.generateMipmaps=!1}else Ft?(Gt&&e.texStorage2D(s.TEXTURE_2D,he,mt,ut.width,ut.height),$&&Pe(T,ut,Pt,B)):e.texImage2D(s.TEXTURE_2D,0,mt,ut.width,ut.height,0,Pt,B,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ft&&Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,he,mt,kt[0].width,kt[0].height,ut.depth);for(let Et=0,ie=kt.length;Et<ie;Et++)if(ft=kt[Et],T.format!==Mi)if(Pt!==null)if(Ft){if($)if(T.layerUpdates.size>0){let re=bh(ft.width,ft.height,T.format,T.type);for(let Nt of T.layerUpdates){let ze=ft.data.subarray(Nt*re/ft.data.BYTES_PER_ELEMENT,(Nt+1)*re/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,Nt,ft.width,ft.height,1,Pt,ze)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ft.width,ft.height,ut.depth,Pt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Et,mt,ft.width,ft.height,ut.depth,0,ft.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?$&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Et,0,0,0,ft.width,ft.height,ut.depth,Pt,B,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Et,mt,ft.width,ft.height,ut.depth,0,Pt,B,ft.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ft&&Gt&&e.texStorage2D(s.TEXTURE_2D,he,mt,kt[0].width,kt[0].height);for(let Et=0,ie=kt.length;Et<ie;Et++)ft=kt[Et],T.format!==Mi?Pt!==null?Ft?$&&e.compressedTexSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,Et,mt,ft.width,ft.height,0,ft.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?$&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,ft.width,ft.height,Pt,B,ft.data):e.texImage2D(s.TEXTURE_2D,Et,mt,ft.width,ft.height,0,Pt,B,ft.data)}else if(T.isDataArrayTexture)if(Ft){if(Gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,he,mt,ut.width,ut.height,ut.depth),$)if(T.layerUpdates.size>0){let Et=bh(ut.width,ut.height,T.format,T.type);for(let ie of T.layerUpdates){let re=ut.data.subarray(ie*Et/ut.data.BYTES_PER_ELEMENT,(ie+1)*Et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,ut.width,ut.height,1,Pt,B,re)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,B,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,mt,ut.width,ut.height,ut.depth,0,Pt,B,ut.data);else if(T.isData3DTexture)Ft?(Gt&&e.texStorage3D(s.TEXTURE_3D,he,mt,ut.width,ut.height,ut.depth),$&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,B,ut.data)):e.texImage3D(s.TEXTURE_3D,0,mt,ut.width,ut.height,ut.depth,0,Pt,B,ut.data);else if(T.isFramebufferTexture){if(Gt)if(Ft)e.texStorage2D(s.TEXTURE_2D,he,mt,ut.width,ut.height);else{let Et=ut.width,ie=ut.height;for(let re=0;re<he;re++)e.texImage2D(s.TEXTURE_2D,re,mt,Et,ie,0,Pt,B,null),Et>>=1,ie>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let Et=s.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ut.parentNode!==Et){Et.appendChild(ut),f.add(T),Et.onpaint=ie=>{let re=ie.changedElements;for(let Nt of f)re.includes(Nt.image)&&(Nt.needsUpdate=!0)},Et.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ut);else{let re=s.RGBA,Nt=s.RGBA,ze=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,re,Nt,ze,ut)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Ft&&Gt){let Et=ne(kt[0]);e.texStorage2D(s.TEXTURE_2D,he,mt,Et.width,Et.height)}for(let Et=0,ie=kt.length;Et<ie;Et++)ft=kt[Et],Ft?$&&e.texSubImage2D(s.TEXTURE_2D,Et,0,0,Pt,B,ft):e.texImage2D(s.TEXTURE_2D,Et,mt,Pt,B,ft);T.generateMipmaps=!1}else if(Ft){if(Gt){let Et=ne(ut);e.texStorage2D(s.TEXTURE_2D,he,mt,Et.width,Et.height)}$&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,B,ut)}else e.texImage2D(s.TEXTURE_2D,0,mt,Pt,B,ut);I(T)&&T.mipmapsAutoUpdate===!0&&A(Lt),Rt.__version=Bt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Se(L,T,tt){if(T.image.length!==6)return;let Lt=se(L,T),gt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+tt);let Bt=n.get(gt);if(gt.version!==Bt.__version||Lt===!0){e.activeTexture(s.TEXTURE0+tt);let Rt=Be.getPrimaries(Be.workingColorSpace),q=T.colorSpace===bi?null:Be.getPrimaries(T.colorSpace),ut=T.colorSpace===bi||Rt===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let Nt=0;Nt<6;Nt++)!Pt&&!B?mt[Nt]=w(T.image[Nt],!0,i.maxCubemapSize):mt[Nt]=B?T.image[Nt].image:T.image[Nt],mt[Nt]=Kt(T,mt[Nt]);let ft=mt[0],kt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),Gt=C(T.internalFormat,kt,Ft,T.normalized,T.colorSpace),$=T.isVideoTexture!==!0,he=Bt.__version===void 0||Lt===!0,Et=gt.dataReady,ie=R(T,ft);Vt(s.TEXTURE_CUBE_MAP,T);let re;if(T.isDepthTexture){if(Gt=y(T.format===Ji,T.type),he)if($)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Gt,ft.width,ft.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Gt,ft.width,ft.height,0,kt,Ft,null)}else if(Pt){$&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Gt,ft.width,ft.height);for(let Nt=0;Nt<6;Nt++){re=mt[Nt].mipmaps;for(let ze=0;ze<re.length;ze++){let mn=re[ze];T.format!==Mi?kt!==null?$?Et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,0,0,mn.width,mn.height,kt,mn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,Gt,mn.width,mn.height,0,mn.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,0,0,mn.width,mn.height,kt,Ft,mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze,Gt,mn.width,mn.height,0,kt,Ft,mn.data)}}}else{if(re=T.mipmaps,$&&he){re.length>0&&ie++;let Nt=ne(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Gt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(B){$?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,mt[Nt].width,mt[Nt].height,kt,Ft,mt[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Gt,mt[Nt].width,mt[Nt].height,0,kt,Ft,mt[Nt].data);for(let ze=0;ze<re.length;ze++){let Pn=re[ze].image[Nt].image;$?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,0,0,Pn.width,Pn.height,kt,Ft,Pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,Gt,Pn.width,Pn.height,0,kt,Ft,Pn.data)}}else{$?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,kt,Ft,mt[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Gt,kt,Ft,mt[Nt]);for(let ze=0;ze<re.length;ze++){let mn=re[ze];$?Et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,0,0,kt,Ft,mn.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ze+1,Gt,kt,Ft,mn.image[Nt])}}}I(T)&&T.mipmapsAutoUpdate===!0&&A(s.TEXTURE_CUBE_MAP),Bt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Te(L,T,tt,Lt,gt,Bt){let Rt=r.convert(tt.format,tt.colorSpace),q=r.convert(tt.type),ut=C(tt.internalFormat,Rt,q,tt.normalized,tt.colorSpace),Pt=n.get(T),B=n.get(tt);if(B.__renderTarget=T,!Pt.__hasExternalTextures){let mt=Math.max(1,T.width>>Bt),ft=Math.max(1,T.height>>Bt);gt===s.TEXTURE_3D||gt===s.TEXTURE_2D_ARRAY?e.texImage3D(gt,Bt,ut,mt,ft,T.depth,0,Rt,q,null):e.texImage2D(gt,Bt,ut,mt,ft,0,Rt,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Lt,gt,B.__webglTexture,0,Ge(T)):(gt===s.TEXTURE_2D||gt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Lt,gt,B.__webglTexture,Bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function De(L,T,tt){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let Lt=T.depthTexture,gt=Lt&&Lt.isDepthTexture?Lt.type:null,Bt=y(T.stencilBuffer,gt),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(T),Bt,T.width,T.height):tt?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(T),Bt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Bt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,L)}else{let Lt=T.textures;for(let gt=0;gt<Lt.length;gt++){let Bt=Lt[gt],Rt=r.convert(Bt.format,Bt.colorSpace),q=r.convert(Bt.type),ut=C(Bt.internalFormat,Rt,q,Bt.normalized,Bt.colorSpace);lt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(T),ut,T.width,T.height):tt?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(T),ut,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ut,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(L,T,tt){let Lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(T.depthTexture);gt.__renderTarget=T;let Bt=Lt?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Bt.width!==T.width||Bt.height!==T.height)&&(Bt.width=T.width,Bt.height=T.height,T.depthTexture.needsUpdate=!0),Lt?St(T.depthTexture,0):_t(T.depthTexture,0);let Rt=gt.__webglTexture,q=Ge(T),ut=Lt?s.TEXTURE_CUBE_MAP_POSITIVE_X+tt:s.TEXTURE_2D,Pt=T.depthTexture.format===Ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xi)lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ut,Rt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ut,Rt,0);else if(T.depthTexture.format===Ji)lt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,ut,Rt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,ut,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(L){let T=n.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Lt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Lt){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Lt.removeEventListener("dispose",gt)};Lt.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=Lt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let Lt=0;Lt<6;Lt++)Re(T.__webglFramebuffer[Lt],L,Lt);else L.texture.mipmaps.length>0?Re(T.__webglFramebuffer[0],L,0):Re(T.__webglFramebuffer,L,0);else if(tt){T.__webglDepthbuffer=[];for(let Lt=0;Lt<6;Lt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Lt]),T.__webglDepthbuffer[Lt]===void 0)T.__webglDepthbuffer[Lt]=s.createRenderbuffer(),De(T.__webglDepthbuffer[Lt],L,!1);else{let gt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer[Lt];s.bindRenderbuffer(s.RENDERBUFFER,Bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,Bt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),De(T.__webglDepthbuffer,L,!1);else{let gt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,Bt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(L,T,tt){let Lt=n.get(L);T!==void 0&&Te(Lt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),tt!==void 0&&zt(L)}function xe(L){let T=L.texture,tt=n.get(L),Lt=n.get(T);L.addEventListener("dispose",X),G(L);let gt=L.textures,Bt=L.isWebGLCubeRenderTarget===!0,Rt=gt.length>1;if(Rt||(Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture()),Lt.__version=T.version,a.memory.textures++),Bt){tt.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){tt.__webglFramebuffer[q]=[];for(let ut=0;ut<T.mipmaps.length;ut++)tt.__webglFramebuffer[q][ut]=s.createFramebuffer()}else tt.__webglFramebuffer[q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)tt.__webglFramebuffer[q]=s.createFramebuffer()}else tt.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let q=0,ut=gt.length;q<ut;q++){let Pt=n.get(gt[q]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&lt(L)===!1){tt.__webglMultisampledFramebuffer=s.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let q=0;q<gt.length;q++){let ut=gt[q];tt.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,tt.__webglColorRenderbuffer[q]);let Pt=r.convert(ut.format,ut.colorSpace),B=r.convert(ut.type),mt=C(ut.internalFormat,Pt,B,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),ft=Ge(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,mt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,tt.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=s.createRenderbuffer(),De(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(s.TEXTURE_CUBE_MAP,Lt.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)Te(tt.__webglFramebuffer[q][ut],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ut);else Te(tt.__webglFramebuffer[q],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);I(T)?A(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let q=0,ut=gt.length;q<ut;q++){let Pt=gt[q],B=n.get(Pt),mt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,B.__webglTexture),Vt(mt,Pt),Te(tt.__webglFramebuffer,L,Pt,s.COLOR_ATTACHMENT0+q,mt,0),I(Pt)&&A(mt)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(q=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,Lt.__webglTexture),Vt(q,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)Te(tt.__webglFramebuffer[ut],L,T,s.COLOR_ATTACHMENT0,q,ut);else Te(tt.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,q,0);I(T)?A(q):T.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&zt(L)}function Z(L){let T=L.textures;for(let tt=0,Lt=T.length;tt<Lt;tt++){let gt=T[tt];if(I(gt)&&gt.mipmapsAutoUpdate===!0){let Bt=D(L),Rt=n.get(gt).__webglTexture;e.bindTexture(Bt,Rt),A(Bt),e.unbindTexture()}}}let Mn=[];function Xe(L){if(L.samples>0){if(lt(L)===!1){let T=L.textures,tt=L.width,Lt=L.height,gt=s.COLOR_BUFFER_BIT,Bt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(L),q=T.length>1;if(q)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(gt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(gt|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,tt,Lt,0,0,tt,Lt,gt,s.NEAREST),l===!0&&(Mn.length=0,Mn.push(s.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Mn.push(Bt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Pt]);let B=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,B,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ge(L){return Math.min(i.maxSamples,L.samples)}function lt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Kt(L,T){let tt=L.colorSpace,Lt=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==qr&&tt!==bi&&(Be.getTransfer(tt)===qe?(Lt!==Mi||gt!==Jn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",tt)),T}function ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=xt,this.getTextureUnits=wt,this.setTextureUnits=Ut,this.setTexture2D=_t,this.setTexture2DArray=Ct,this.setTexture3D=bt,this.setTextureCube=St,this.rebindTextures=Ce,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=lt,this.dispose=j}function i_(s,t){function e(n,i=bi){let r,a=Be.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===hl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return s.BYTE;if(n===lh)return s.SHORT;if(n===wr)return s.UNSIGNED_SHORT;if(n===cl)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===Sn)return s.HALF_FLOAT;if(n===uh)return s.ALPHA;if(n===dh)return s.RGB;if(n===Mi)return s.RGBA;if(n===Xi)return s.DEPTH_COMPONENT;if(n===Ji)return s.DEPTH_STENCIL;if(n===dl)return s.RED;if(n===fl)return s.RED_INTEGER;if(n===ps)return s.RG;if(n===pl)return s.RG_INTEGER;if(n===ml)return s.RGBA_INTEGER;if(n===Ta||n===Ea||n===Aa||n===Ra)if(a===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Ca||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Hl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Pa||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var s_=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Ri{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,x=typeof XRWebGLBinding<"u",g=new Fh,m={},w=e.getContextAttributes(),I=null,A=null,D=[],C=[],y=new Qt,R=null,G=null,P=new Fn;P.viewport=new cn;let V=new Fn;V.viewport=new cn;let X=[P,V],Q=new il,O=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let _t=D[st];return _t===void 0&&(_t=new dr,D[st]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(st){let _t=D[st];return _t===void 0&&(_t=new dr,D[st]=_t),_t.getGripSpace()},this.getHand=function(st){let _t=D[st];return _t===void 0&&(_t=new dr,D[st]=_t),_t.getHandSpace()};function rt(st){let _t=C.indexOf(st.inputSource);if(_t===-1)return;let Ct=D[_t];Ct!==void 0&&(Ct.update(st.inputSource,st.frame,c||a),Ct.dispatchEvent({type:st.type,data:st.inputSource}))}function nt(){i.removeEventListener("select",rt),i.removeEventListener("selectstart",rt),i.removeEventListener("selectend",rt),i.removeEventListener("squeeze",rt),i.removeEventListener("squeezestart",rt),i.removeEventListener("squeezeend",rt),i.removeEventListener("end",nt),i.removeEventListener("inputsourceschange",Mt);for(let st=0;st<D.length;st++){let _t=C[st];_t!==null&&(C[st]=null,D[st].disconnect(_t))}O=null,j=null,g.reset();for(let st in m)delete m[st];if(t.setRenderTarget(I),u=null,p=null,f=null,i=null,A=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(y.width,y.height,!1),G!==null){let st=G.camera;st.fov=G.fov,st.zoom=G.zoom,st.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(st){if(i=st,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",rt),i.addEventListener("selectstart",rt),i.addEventListener("selectend",rt),i.addEventListener("squeeze",rt),i.addEventListener("squeezestart",rt),i.addEventListener("squeezeend",rt),i.addEventListener("end",nt),i.addEventListener("inputsourceschange",Mt),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,bt=null,St=null;w.depth&&(St=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=w.stencil?Ji:Xi,bt=w.stencil?Os:yi);let Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ht),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),A=new _n(p.textureWidth,p.textureHeight,{format:Mi,type:Jn,depthTexture:new qi(p.textureWidth,p.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new _n(u.framebufferWidth,u.framebufferHeight,{format:Mi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Mt(st){for(let _t=0;_t<st.removed.length;_t++){let Ct=st.removed[_t],bt=C.indexOf(Ct);bt>=0&&(C[bt]=null,D[bt].disconnect(Ct))}for(let _t=0;_t<st.added.length;_t++){let Ct=st.added[_t],bt=C.indexOf(Ct);if(bt===-1){for(let Ht=0;Ht<D.length;Ht++)if(Ht>=C.length){C.push(Ct),bt=Ht;break}else if(C[Ht]===null){C[Ht]=Ct,bt=Ht;break}if(bt===-1)break}let St=D[bt];St&&St.connect(Ct)}}function at(st,_t){_t===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(_t.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(i===null)return;let _t=st.near,Ct=st.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),Q.near=V.near=P.near=_t,Q.far=V.far=P.far=Ct,(O!==Q.near||j!==Q.far)&&(i.updateRenderState({depthNear:Q.near,depthFar:Q.far}),O=Q.near,j=Q.far),Q.layers.mask=st.layers.mask|6,P.layers.mask=Q.layers.mask&-5,V.layers.mask=Q.layers.mask&-3;let bt=st.parent,St=Q.cameras;at(Q,bt);for(let Ht=0;Ht<St.length;Ht++)at(St[Ht],bt);Q.projectionMatrix.copy(P.projectionMatrix),Q.projectionMatrixInverse.copy(P.projectionMatrixInverse),G===null&&st.isPerspectiveCamera&&(G={camera:st,fov:st.fov,zoom:st.zoom}),xt(st,Q,bt)};function xt(st,_t,Ct){Ct===null?st.matrix.copy(_t.matrixWorld):(st.matrix.copy(Ct.matrixWorld),st.matrix.invert(),st.matrix.multiply(_t.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(_t.projectionMatrix),st.projectionMatrixInverse.copy(_t.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Zr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(st){l=st,p!==null&&(p.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Q)},this.getCameraTexture=function(st){return m[st]};let wt=null;function Ut(st,_t){if(h=_t.getViewerPose(c||a),d=_t,h!==null){let Ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(A,u.framebuffer),t.setRenderTarget(A));let bt=!1;Ct.length!==Q.cameras.length&&(Q.cameras.length=0,bt=!0);for(let It=0;It<Ct.length;It++){let Vt=Ct[It],se=null;if(u!==null)se=u.getViewport(Vt);else{let Pe=f.getViewSubImage(p,Vt);se=Pe.viewport,It===0&&(t.setRenderTargetTextures(A,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(A))}let jt=X[It];jt===void 0&&(jt=new Fn,jt.layers.enable(It),jt.viewport=new cn,X[It]=jt),jt.matrix.fromArray(Vt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Vt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(se.x,se.y,se.width,se.height),It===0&&(Q.matrix.copy(jt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),bt===!0&&Q.cameras.push(jt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let It=f.getDepthInformation(Ct[0]);It&&It.isValid&&It.texture&&g.init(It,i.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let It=0;It<Ct.length;It++){let Vt=Ct[It].camera;if(Vt){let se=m[Vt];se||(se=new aa,m[Vt]=se);let jt=f.getCameraImage(Vt);se.sourceTexture=jt}}}}for(let Ct=0;Ct<D.length;Ct++){let bt=C[Ct],St=D[Ct];bt!==null&&St!==void 0&&St.update(bt,_t,c||a)}wt&&wt(st,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),d=null}let dt=new Gd;dt.setAnimationLoop(Ut),this.setAnimationLoop=function(st){wt=st},this.dispose=function(){}}},a_=new $e,Qd=new _e;Qd.set(-1,0,0,0,1,0,0,0,1);function o_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,vh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,w,I,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&u(g,m,A)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,w,I):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=t.get(m),I=w.envMap,A=w.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(A)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,I){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=I*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,w){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let w=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function l_(s,t,e,n){let i={},r={};function a(w,I){let A=I.program;n.uniformBlockBinding(w,A,i[w.id])}function o(w,I){let A=i[w.id];A===void 0&&(d(w),A=l(w),i[w.id]=A,w.addEventListener("dispose",g));let D=I.program;n.updateUBOMapping(w,D);let C=t.render.frame;r[w.id]!==C&&(c(w),r[w.id]=C)}function l(w){let I=s.createBuffer(),A=w.__size,D=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,A,D),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function c(w){let I=i[w.id],A=w.uniforms,D=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let C=0,y=A.length;C<y;C++){let R=A[C];if(Array.isArray(R))for(let G=0,P=R.length;G<P;G++)h(R[G],C,G,D);else h(R,C,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(w,I,A,D){if(p(w,I,A,D)===!0){let C=w.__offset,y=w.value;if(Array.isArray(y)){let R=0;for(let G=0;G<y.length;G++){let P=y[G],V=x(P,!0);f(P,w.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,w.__data)}}function f(w,I,A){typeof w=="number"||typeof w=="boolean"?I[A]=w:w.isMatrix3?(I[A]=w.elements[0],I[A+1]=w.elements[1],I[A+2]=w.elements[2],I[A+3]=0,I[A+4]=w.elements[3],I[A+5]=w.elements[4],I[A+6]=w.elements[5],I[A+7]=0,I[A+8]=w.elements[6],I[A+9]=w.elements[7],I[A+10]=w.elements[8],I[A+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-A),A):w.toArray(I,A)}function p(w,I,A,D){let C=w.value,y=I+"_"+A;if(Array.isArray(C)){D[y]===void 0&&(D[y]=[]);let R=D[y],G=!1;for(let P=0;P<C.length;P++)u(C[P],R,P)===!0&&(G=!0);return G}return u(C,D,y)}function u(w,I,A){if(I[A]===void 0)return typeof w=="number"||typeof w=="boolean"?I[A]=w:ArrayBuffer.isView(w)?I[A]=w.slice():I[A]=w.clone(),!0;{let D=I[A];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return I[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(D.equals(w)===!1)return D.copy(w),!0}}return!1}function d(w){let I=w.uniforms,A=0,D=16;for(let y=0,R=I.length;y<R;y++){let G=Array.isArray(I[y])?I[y]:[I[y]];for(let P=0,V=G.length;P<V;P++){let X=G[P],Q=Array.isArray(X.value)?X.value:[X.value],O=Array.isArray(I[y])||Array.isArray(X.value),j=A;for(let nt=0,Mt=Q.length;nt<Mt;nt++){let at=Q[nt],xt=x(at,O),wt=A%D,Ut=wt%xt.boundary,dt=wt+Ut;A+=Ut,dt!==0&&D-dt<xt.storage&&(A+=D-dt),nt===0&&(j=A),A+=xt.storage}let rt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new rt((A-j)/Float32Array.BYTES_PER_ELEMENT),X.__offset=j}}let C=A%D;return C>0&&(A+=D-C),w.__size=A,w.__cache={},this}function x(w,I){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(w){let I=w.target;I.removeEventListener("dispose",g),s.deleteBuffer(i[I.id]),delete i[I.id],delete r[I.id]}function m(){for(let w in i)s.deleteBuffer(i[w]);i={},r={}}return{bind:a,update:o,dispose:m}}var c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function h_(){return Ni===null&&(Ni=new ea(c_,16,16,ps,Sn),Ni.name="DFG_LUT",Ni.minFilter=Xn,Ni.magFilter=Xn,Ni.wrapS=Ai,Ni.wrapT=Ai,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Zl=class{constructor(t={}){let{canvas:e=hd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Jn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=u,g=new Set([ml,pl,fl]),m=new Set([Jn,yi,wr,Os,hl,ul]),w=new Uint32Array(4),I=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},D=null,C=null,y=[],R=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,X=null,Q=null,O=null,j=null;this._outputColorSpace=In;let rt=0,nt=0,Mt=null,at=-1,xt=null,wt=new cn,Ut=new cn,dt=null,st=new Zt(0),_t=0,Ct=e.width,bt=e.height,St=1,Ht=null,ge=null,It=new cn(0,0,Ct,bt),Vt=new cn(0,0,Ct,bt),se=!1,jt=new os,Pe=new Bo,ye=!1,Se=!1,Te=new $e,De=new Y,Re=new cn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function xe(){return Mt===null?St:1}let Z=n;function Mn(E,_){return e.getContext(E,_)}let Xe,Ge,lt,de,Kt,ne,L,T,tt,Lt,gt,Bt,Rt,q,ut,Pt,B,mt,ft,kt,Ft,Gt,$;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),Z===null){let _="webgl2";if(Z=Mn(_,E),Z===null)throw Mn(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(E){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),me("WebGLRenderer: "+E.message),E}function he(){Xe=new Mg(Z),Xe.init(),Ft=new i_(Z,Xe),Ge=new hg(Z,Xe,t,Ft),lt=new e_(Z,Xe),Ge.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),Q=Z.createFramebuffer(),O=Z.createFramebuffer(),j=Z.createFramebuffer(),de=new wg(Z),Kt=new Hx,ne=new n_(Z,Xe,lt,Kt,Ge,Ft,de),L=new yg(P),T=new Ep(Z),Gt=new lg(Z,T),tt=new bg(Z,T,de,Gt),Lt=new Eg(Z,tt,T,Gt,de),mt=new Tg(Z,Ge,ne),ut=new ug(Kt),gt=new kx(P,L,Xe,Ge,Gt,ut),Bt=new o_(P,Kt),Rt=new Vx,q=new Zx(Xe),B=new og(P,L,lt,Lt,d,l),Pt=new t_(P,Lt,Ge),$=new l_(Z,de,Ge,lt),ft=new cg(Z,Xe,de),kt=new Sg(Z,Xe,de),de.programs=gt.programs,P.capabilities=Ge,P.extensions=Xe,P.properties=Kt,P.renderLists=Rt,P.shadowMap=Pt,P.state=lt,P.info=de}x!==Jn&&(G=new Rg(x,e.width,e.height,o,i,r));let Et=new Oh(P,Z);this.xr=Et,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E!==void 0&&(St=E,this.setSize(Ct,bt,!1))},this.getSize=function(E){return E.set(Ct,bt)},this.setSize=function(E,_,v=!0){if(Et.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,bt=_,e.width=Math.floor(E*St),e.height=Math.floor(_*St),v===!0&&(e.style.width=E+"px",e.style.height=_+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,E,_)},this.getDrawingBufferSize=function(E){return E.set(Ct*St,bt*St).floor()},this.setDrawingBufferSize=function(E,_,v){Ct=E,bt=_,St=v,e.width=Math.floor(E*v),e.height=Math.floor(_*v),this.setViewport(0,0,E,_)},this.setEffects=function(E){if(x===Jn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let _=0;_<E.length;_++)if(E[_].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(wt)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,_,v,b){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,_,v,b),lt.viewport(wt.copy(It).multiplyScalar(xe()).round())},this.getScissor=function(E){return E.copy(Vt)},this.setScissor=function(E,_,v,b){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,_,v,b),lt.scissor(Ut.copy(Vt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){lt.setScissorTest(se=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,_=!0,v=!0){let b=0;if(E){let M=!1;if(Mt!==null){let F=Mt.texture.format;M=g.has(F)}if(M){let F=Mt.texture.type,N=m.has(F),k=B.getClearColor(),H=B.getClearAlpha(),z=k.r,W=k.g,J=k.b;N?(w[0]=z,w[1]=W,w[2]=J,w[3]=H,Z.clearBufferuiv(Z.COLOR,0,w)):(I[0]=z,I[1]=W,I[2]=J,I[3]=H,Z.clearBufferiv(Z.COLOR,0,I))}else b|=Z.COLOR_BUFFER_BIT}_&&(b|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),v&&(b|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&Z.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),B.dispose(),Rt.dispose(),q.dispose(),ne.dispose(),Kt.dispose(),L.dispose(),Lt.dispose(),tt.dispose(),Gt.dispose(),$.dispose(),gt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",xs),Et.removeEventListener("sessionend",Si),Vn.stop()};function ie(E){E.preventDefault(),$r("WebGLRenderer: Context Lost."),V=!0}function re(){$r("WebGLRenderer: Context Restored."),V=!1;let E=de.autoReset,_=Pt.enabled,v=Pt.autoUpdate,b=Pt.needsUpdate,M=Pt.type;he(),de.autoReset=E,Pt.enabled=_,Pt.autoUpdate=v,Pt.needsUpdate=b,Pt.type=M}function Nt(E){me("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){let _=E.target;_.removeEventListener("dispose",ze),mn(_)}function mn(E){Pn(E),Kt.remove(E)}function Pn(E){let _=Kt.get(E).programs;_!==void 0&&(_.forEach(function(v){gt.releaseProgram(v)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,_,v,b,M,F){_===null&&(_=zt);let N=M.isMesh&&M.matrixWorld.determinantAffine()<0,k=_s(E,_,v,b,M);lt.setMaterial(b,N);let H=v.index,z=1;if(b.wireframe===!0){if(H=tt.getWireframeAttribute(v),H===void 0)return;z=2}let W=v.drawRange,J=v.attributes.position,it=W.start*z,vt=(W.start+W.count)*z;F!==null&&(it=Math.max(it,F.start*z),vt=Math.min(vt,(F.start+F.count)*z)),H!==null?(it=Math.max(it,0),vt=Math.min(vt,H.count)):J!=null&&(it=Math.max(it,0),vt=Math.min(vt,J.count));let yt=vt-it;if(yt<0||yt===1/0)return;Gt.setup(M,b,k,v,H);let ot,At=ft;if(H!==null&&(ot=T.get(H),At=kt,At.setIndex(ot)),M.isMesh)b.wireframe===!0?(lt.setLineWidth(b.wireframeLinewidth*xe()),At.setMode(Z.LINES)):At.setMode(Z.TRIANGLES);else if(M.isLine){let Tt=b.linewidth;Tt===void 0&&(Tt=1),lt.setLineWidth(Tt*xe()),M.isLineSegments?At.setMode(Z.LINES):M.isLineLoop?At.setMode(Z.LINE_LOOP):At.setMode(Z.LINE_STRIP)}else M.isPoints?At.setMode(Z.POINTS):M.isSprite&&At.setMode(Z.TRIANGLES);if(M.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))At.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let Tt=M._multiDrawStarts,pt=M._multiDrawCounts,Xt=M._multiDrawCount,Wt=H?T.get(H).bytesPerElement:1,te=Kt.get(b).currentProgram.getUniforms();for(let Yt=0;Yt<Xt;Yt++)te.setValue(Z,"_gl_DrawID",Yt),At.render(Tt[Yt]/Wt,pt[Yt])}else if(M.isInstancedMesh)At.renderInstances(it,yt,M.count);else if(v.isInstancedBufferGeometry){let Tt=v._maxInstanceCount!==void 0?v._maxInstanceCount:1/0,pt=Math.min(v.instanceCount,Tt);At.renderInstances(it,yt,pt)}else At.render(it,yt)};function ui(E,_,v,b){X!==null&&E.isNodeMaterial&&X.setObject(b,E),ye===!0&&ut.setState(E,v,!1),E.transparent===!0&&E.side===Cn&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,xn(E,_,b),E.side=ds,E.needsUpdate=!0,xn(E,_,b),E.side=Cn):xn(E,_,b)}this.compile=function(E,_,v=null){v===null&&(v=E),X!==null&&X.renderStart(E,_,v),C=q.get(v),C.init(_),R.push(C),v.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),E!==v&&E.traverseVisible(function(M){M.isLight&&M.layers.test(_.layers)&&(C.pushLight(M),M.castShadow&&C.pushShadow(M))}),C.setupLights(),X!==null&&X.updateLights(C.state.lightsArray),Se=this.localClippingEnabled,ye=ut.init(this.clippingPlanes,Se),ye===!0&&ut.setGlobalState(this.clippingPlanes,_),X!==null&&Pt.render(C.state.shadowsArray,v,_);let b=new Set;return E.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let F=M.material;if(F)if(Array.isArray(F))for(let N=0;N<F.length;N++){let k=F[N];ui(k,v,_,M),b.add(k)}else ui(F,v,_,M),b.add(F)}),C=R.pop(),X!==null&&X.renderEnd(),b},this.compileAsync=function(E,_,v=null){let b=this.compile(E,_,v);return new Promise(M=>{function F(){if(b.forEach(function(N){let H=Kt.get(N).currentProgram;(H===void 0||H.isReady())&&b.delete(N)}),b.size===0){M(E);return}setTimeout(F,10)}Xe.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let En=null;function $n(E){En&&En(E)}function xs(){Vn.stop()}function Si(){Vn.start()}let Vn=new Gd;Vn.setAnimationLoop($n),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(E){En=E,Et.setAnimationLoop(E),E===null?Vn.stop():Vn.start()},Et.addEventListener("sessionstart",xs),Et.addEventListener("sessionend",Si),this.render=function(E,_){if(_!==void 0&&_.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;X!==null&&X.renderStart(E,_);let v=Et.enabled===!0&&Et.isPresenting===!0,b=G!==null&&(Mt===null||v)&&G.begin(P,Mt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(_),_=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,_,Mt),C=q.get(E,R.length),C.init(_),C.state.textureUnits=ne.getTextureUnits(),R.push(C),Te.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?Pe.setFromArrayCamera(_):jt.setFromProjectionMatrix(Te,li,_.reversedDepth),Se=this.localClippingEnabled,ye=ut.init(this.clippingPlanes,Se),D=Rt.get(E,y.length),D.init(),y.push(D),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let N=P.xr.getDepthSensingMesh();N!==null&&ji(N,_,-1/0,P.sortObjects)}ji(E,_,0,P.sortObjects),D.finish(),X!==null&&X.updateLights(C.state.lightsArray),P.sortObjects===!0&&D.sort(Ht,ge),Ce=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Ce&&B.addToRenderList(D,E),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ut.beginShadows();let M=C.state.shadowsArray;if(Pt.render(M,E,_),ye===!0&&ut.endShadows(),(b&&G.hasRenderPass())===!1){let N=D.opaque,k=D.transmissive;if(C.setupLights(),_.isArrayCamera){let H=_.cameras;if(k.length>0)for(let z=0,W=H.length;z<W;z++){let J=H[z];nn(N,k,E,J)}Ce&&B.render(E);for(let z=0,W=H.length;z<W;z++){let J=H[z];Kn(D,E,J,J.viewport)}}else k.length>0&&nn(N,k,E,_),Ce&&B.render(E),Kn(D,E,_)}Mt!==null&&nt===0&&(ne.updateMultisampleRenderTarget(Mt),ne.updateRenderTargetMipmap(Mt)),b&&G.end(P),E.isScene===!0&&E.onAfterRender(P,E,_),Gt.resetDefaultState(),at=-1,xt=null,R.pop(),R.length>0?(C=R[R.length-1],ne.setTextureUnits(C.state.textureUnits),ye===!0&&ut.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,X!==null&&X.renderEnd()};function ji(E,_,v,b){if(E.visible===!1)return;if(E.layers.test(_.layers)){if(E.isGroup)v=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(_);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){let N=_.isArrayCamera?Pe:jt;if(!E.frustumCulled||E.intersectsFrustum(N)){b&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);let k=Lt.update(E),H=E.material;H.visible&&D.push(E,k,H,v,Re.z,null,_)}}else if(E.isMesh||E.isLine||E.isPoints){let N=_.isArrayCamera?Pe:jt;if(!E.frustumCulled||E.intersectsFrustum(N)){let k=Lt.update(E),H=E.material;if(b&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(k.boundingSphere===null&&k.computeBoundingSphere(),Re.copy(k.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(H)){let z=k.groups;for(let W=0,J=z.length;W<J;W++){let it=z[W],vt=H[it.materialIndex];vt&&vt.visible&&D.push(E,k,vt,v,Re.z,it,_)}}else H.visible&&D.push(E,k,H,v,Re.z,null,_)}}}let F=E.children;for(let N=0,k=F.length;N<k;N++)ji(F[N],_,v,b)}function Kn(E,_,v,b){let{opaque:M,transmissive:F,transparent:N}=E;C.setupLightsView(v),ye===!0&&ut.setGlobalState(P.clippingPlanes,v),b&&lt.viewport(wt.copy(b)),M.length>0&&Ke(M,_,v),F.length>0&&Ke(F,_,v),N.length>0&&Ke(N,_,v),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function nn(E,_,v,b){if((v.isScene===!0?v.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[b.id]===void 0){let it=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[b.id]=new _n(1,1,{generateMipmaps:!0,type:it?Sn:Jn,minFilter:Zi,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let F=C.state.transmissionRenderTarget[b.id],N=b.viewport||wt;F.setSize(N.z*P.transmissionResolutionScale,N.w*P.transmissionResolutionScale);let k=P.getRenderTarget(),H=P.getActiveCubeFace(),z=P.getActiveMipmapLevel();P.setRenderTarget(F),P.getClearColor(st),_t=P.getClearAlpha(),_t<1&&P.setClearColor(16777215,.5),P.clear(),Ce&&B.render(v);let W=P.toneMapping;P.toneMapping=Di;let J=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),C.setupLightsView(b),ye===!0&&ut.setGlobalState(P.clippingPlanes,b),Ke(E,v,b),ne.updateMultisampleRenderTarget(F),ne.updateRenderTargetMipmap(F),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let vt=0,yt=_.length;vt<yt;vt++){let ot=_[vt],{object:At,geometry:Tt,material:pt,group:Xt}=ot;if(pt.side===Cn&&At.layers.test(b.layers)){let Wt=pt.side;pt.side=bn,pt.needsUpdate=!0,Zn(At,v,b,Tt,pt,Xt),pt.side=Wt,pt.needsUpdate=!0,it=!0}}it===!0&&(ne.updateMultisampleRenderTarget(F),ne.updateRenderTargetMipmap(F))}P.setRenderTarget(k,H,z),P.setClearColor(st,_t),J!==void 0&&(b.viewport=J),P.toneMapping=W}function Ke(E,_,v){let b=_.isScene===!0?_.overrideMaterial:null;for(let M=0,F=E.length;M<F;M++){let N=E[M],{object:k,geometry:H,group:z}=N,W=N.material;W.allowOverride===!0&&b!==null&&(W=b),k.layers.test(v.layers)&&Zn(k,_,v,H,W,z)}}function Zn(E,_,v,b,M,F){X!==null&&M.isNodeMaterial&&X.setObject(E,M),E.onBeforeRender(P,_,v,b,M,F),E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),M.onBeforeRender(P,_,v,b,E,F),M.transparent===!0&&M.side===Cn&&M.forceSinglePass===!1?(M.side=bn,M.needsUpdate=!0,P.renderBufferDirect(v,_,b,M,E,F),M.side=ds,M.needsUpdate=!0,P.renderBufferDirect(v,_,b,M,E,F),M.side=Cn):P.renderBufferDirect(v,_,b,M,E,F),E.onAfterRender(P,_,v,b,M,F)}function wi(E){let _=0;for(let v of E)v.texture!==null&&_++;return _}function xn(E,_,v){_.isScene!==!0&&(_=zt);let b=Kt.get(E),M=C.state.lights,F=C.state.shadowsArray,N=M.state.version,k=gt.getParameters(E,M.state,F,_,v,C.state.lightProbeGridArray),H=gt.getProgramCacheKey(k),z=b.programs;b.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?_.environment:null,b.fog=_.fog;let W=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;b.envMap=L.get(E.envMap||b.environment,W),b.envMapRotation=b.environment!==null&&E.envMap===null?_.environmentRotation:E.envMapRotation,z===void 0&&(E.addEventListener("dispose",ze),z=new Map,b.programs=z,b.programVariants=new Map);let J=z.get(H);if(J!==void 0){if(b.currentProgram===J&&b.lightsStateVersion===N)return Fi(E,k),J}else k.uniforms=gt.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,v,k),E.onBeforeCompile(k,P),J=gt.acquireProgram(k,H),z.set(H,J),b.uniforms=k.uniforms;let it=b.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(it.clippingPlanes=ut.uniform),Fi(E,k),b.needsLights=di(E),b.lightsStateVersion=N,b.needsLights&&(it.ambientLightColor.value=M.state.ambient,it.lightProbe.value=M.state.probe,it.sunLights.value=M.state.sun,it.sunLightShadows.value=M.state.sunShadow,it.directionalLights.value=M.state.directional,it.directionalLightShadows.value=M.state.directionalShadow,it.spotLights.value=M.state.spot,it.spotLightShadows.value=M.state.spotShadow,it.rectAreaLights.value=M.state.rectArea,it.ltc_1.value=M.state.rectAreaLTC1,it.ltc_2.value=M.state.rectAreaLTC2,it.pointLights.value=M.state.point,it.pointLightShadows.value=M.state.pointShadow,it.hemisphereLights.value=M.state.hemi,it.sunShadowMatrix.value=M.state.sunShadowMatrix,it.sunShadowCascade.value=M.state.sunShadowCascade,it.directionalShadowMatrix.value=M.state.directionalShadowMatrix,it.spotLightMatrix.value=M.state.spotLightMatrix,it.spotLightMap.value=M.state.spotLightMap,it.pointShadowMatrix.value=M.state.pointShadowMatrix),b.numLightProbeGrids=wi(C.state.lightProbeGridArray),b.currentProgram=J,b.uniformsList=null,J}function sn(E,_,v,b,M){let F=Kt.get(E),N=F.currentProgram.id+","+b+","+M,k=F.programVariants.get(N);return k===void 0?(k=xn(E,_,v),F.programVariants.set(N,k)):(F.currentProgram=k,F.uniformsList=null,F.outputColorSpace=b,F.toneMapping=M),k}function Dr(E){if(E.uniformsList===null){let _=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(_.seq,E.uniforms)}return E.uniformsList}function Fi(E,_){let v=Kt.get(E);v.outputColorSpace=_.outputColorSpace,v.batching=_.batching,v.batchingColor=_.batchingColor,v.instancing=_.instancing,v.instancingColor=_.instancingColor,v.instancingMorph=_.instancingMorph,v.skinning=_.skinning,v.morphTargets=_.morphTargets,v.morphNormals=_.morphNormals,v.morphColors=_.morphColors,v.morphTargetsCount=_.morphTargetsCount,v.numClippingPlanes=_.numClippingPlanes,v.numIntersection=_.numClipIntersection,v.vertexAlphas=_.vertexAlphas,v.vertexTangents=_.vertexTangents,v.toneMapping=_.toneMapping}function _s(E,_,v,b,M){_.isScene!==!0&&(_=zt),ne.resetTextureUnits();let F=_.fog,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?_.environment:null,k=Mt===null?P.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Be.workingColorSpace,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,z=L.get(b.envMap||N,H),W=b.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,J=!!v.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),it=!!v.morphAttributes.position,vt=!!v.morphAttributes.normal,yt=!!v.morphAttributes.color,ot=Di;b.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ot=P.toneMapping);let At=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,Tt=At!==void 0?At.length:0,pt=Kt.get(b),Xt=C.state.lights;if(ye===!0&&(Se===!0||E!==xt)){let He=E===xt&&b.id===at;ut.setState(b,E,He)}let Wt=!1,te=!1;b.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==Xt.state.version||M.isBatchedMesh&&pt.batching===!1||!M.isBatchedMesh&&pt.batching===!0||M.isBatchedMesh&&pt.batchingColor===!0&&M._colorsTexture===null||M.isBatchedMesh&&pt.batchingColor===!1&&M._colorsTexture!==null||M.isInstancedMesh&&pt.instancing===!1||!M.isInstancedMesh&&pt.instancing===!0||M.isSkinnedMesh&&pt.skinning===!1||!M.isSkinnedMesh&&pt.skinning===!0||M.isInstancedMesh&&pt.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&pt.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&pt.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&pt.instancingMorph===!1&&M.morphTexture!==null||pt.envMap!==z||b.fog===!0&&pt.fog!==F||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==ut.numPlanes||pt.numIntersection!==ut.numIntersection)||pt.vertexAlphas!==W||pt.vertexTangents!==J||pt.morphTargets!==it||pt.morphNormals!==vt||pt.morphColors!==yt||pt.morphTargetsCount!==Tt||pt.numLightProbeGrids!==wi(C.state.lightProbeGridArray)?Wt=!0:(pt.outputColorSpace!==k||pt.toneMapping!==ot)&&(te=!0):(Wt=!0,pt.__version=b.version);let Yt=pt.currentProgram;(Wt===!0||te===!0)&&(Yt=te===!0?sn(b,_,M,k,ot):xn(b,_,M),X&&b.isNodeMaterial&&X.onUpdateProgram(b,Yt,pt));let Me=!1,fe=!1,Ne=!1,ee=Yt.getUniforms(),Ve=pt.uniforms;if(lt.useProgram(Yt.program)&&(Me=!0,fe=!0,Ne=!0),b.id!==at&&(at=b.id,fe=!0),Me||xt!==E){lt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ee.setValue(Z,"projectionMatrix",E.projectionMatrix),ee.setValue(Z,"viewMatrix",E.matrixWorldInverse);let we=ee.map.cameraPosition;we!==void 0&&we.setValue(Z,De.setFromMatrixPosition(E.matrixWorld)),Ge.logarithmicDepthBuffer&&ee.setValue(Z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&ee.setValue(Z,"isOrthographic",E.isOrthographicCamera===!0),xt!==E&&(xt=E,fe=!0,Ne=!0)}if(pt.needsLights&&(Xt.state.sunShadowMap.length>0&&ee.setValue(Z,"sunShadowMap",Xt.state.sunShadowMap,ne),Xt.state.directionalShadowMap.length>0&&ee.setValue(Z,"directionalShadowMap",Xt.state.directionalShadowMap,ne),Xt.state.spotShadowMap.length>0&&ee.setValue(Z,"spotShadowMap",Xt.state.spotShadowMap,ne),Xt.state.pointShadowMap.length>0&&ee.setValue(Z,"pointShadowMap",Xt.state.pointShadowMap,ne)),M.isSkinnedMesh){ee.setOptional(Z,M,"bindMatrix"),ee.setOptional(Z,M,"bindMatrixInverse");let He=M.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ee.setValue(Z,"boneTexture",He.boneTexture,ne))}M.isBatchedMesh&&(ee.setOptional(Z,M,"batchingTexture"),ee.setValue(Z,"batchingTexture",M._matricesTexture,ne),ee.setOptional(Z,M,"batchingIdTexture"),ee.setValue(Z,"batchingIdTexture",M._indirectTexture,ne),ee.setOptional(Z,M,"batchingColorTexture"),M._colorsTexture!==null&&ee.setValue(Z,"batchingColorTexture",M._colorsTexture,ne));let gn=v.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&mt.update(M,v,Yt),(fe||pt.receiveShadow!==M.receiveShadow)&&(pt.receiveShadow=M.receiveShadow,ee.setValue(Z,"receiveShadow",M.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&_.environment!==null&&(Ve.envMapIntensity.value=_.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=h_()),fe){if(ee.setValue(Z,"toneMappingExposure",P.toneMappingExposure),pt.needsLights&&Oi(Ve,Ne),F&&b.fog===!0&&Bt.refreshFogUniforms(Ve,F),Bt.refreshMaterialUniforms(Ve,b,St,bt,C.state.transmissionRenderTarget[E.id]),pt.needsLights&&pt.numLightProbeGrids>0){let He=A,we=0;for(let Ie of C.state.lightProbeGridArray)Ie.texture!==null&&(He.textures[we]=Ie.texture,He.min[we]=Ie.boundingBox.min,He.max[we]=Ie.boundingBox.max,He.resolution[we]=Ie.resolution,we++);for(let Ie in He)He[Ie].length=we;Ve.probesSH.value=He.textures,Ve.probesMin.value=He.min,Ve.probesMax.value=He.max,Ve.probesResolution.value=He.resolution}Tr.upload(Z,Dr(pt),Ve,ne)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(Tr.upload(Z,Dr(pt),Ve,ne),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&ee.setValue(Z,"center",M.center),ee.setValue(Z,"modelViewMatrix",M.modelViewMatrix),ee.setValue(Z,"normalMatrix",M.normalMatrix),ee.setValue(Z,"modelMatrix",M.matrixWorld),b.uniformsGroups!==void 0){let He=b.uniformsGroups;for(let we=0,Ie=He.length;we<Ie;we++){let Dn=He[we];$.update(Dn,Yt),$.bind(Dn,Yt)}}return Yt}function Oi(E,_){E.ambientLightColor.needsUpdate=_,E.lightProbe.needsUpdate=_,E.sunLights.needsUpdate=_,E.sunLightShadows.needsUpdate=_,E.directionalLights.needsUpdate=_,E.directionalLightShadows.needsUpdate=_,E.pointLights.needsUpdate=_,E.pointLightShadows.needsUpdate=_,E.spotLights.needsUpdate=_,E.spotLightShadows.needsUpdate=_,E.rectAreaLights.needsUpdate=_,E.hemisphereLights.needsUpdate=_}function di(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return Mt},this.setRenderTargetTextures=function(E,_,v){let b=Kt.get(E);b.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Kt.get(E.texture).__webglTexture=_,Kt.get(E.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:v,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,_){let v=Kt.get(E);v.__webglFramebuffer=_,v.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(E,_=0,v=0){Mt=E,rt=_,nt=v;let b=null,M=!1,F=!1;if(E){let k=Kt.get(E);if(k.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(Z.FRAMEBUFFER,k.__webglFramebuffer),wt.copy(E.viewport),Ut.copy(E.scissor),dt=E.scissorTest,lt.viewport(wt),lt.scissor(Ut),lt.setScissorTest(dt),at=-1;return}else if(k.__webglFramebuffer===void 0)ne.setupRenderTarget(E);else if(k.__hasExternalTextures)ne.rebindTextures(E,Kt.get(E.texture).__webglTexture,Kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let W=E.depthTexture;if(k.__boundDepthTexture!==W){if(W!==null&&Kt.has(W)&&(E.width!==W.image.width||E.height!==W.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(E)}}let H=E.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(F=!0);let z=Kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(z[_])?b=z[_][v]:b=z[_],M=!0):E.samples>0&&ne.useMultisampledRTT(E)===!1?b=Kt.get(E).__webglMultisampledFramebuffer:Array.isArray(z)?b=z[v]:b=z,wt.copy(E.viewport),Ut.copy(E.scissor),dt=E.scissorTest}else wt.copy(It).multiplyScalar(St).floor(),Ut.copy(Vt).multiplyScalar(St).floor(),dt=se;if(v!==0&&(b=Q),lt.bindFramebuffer(Z.FRAMEBUFFER,b)&&lt.drawBuffers(E,b),lt.viewport(wt),lt.scissor(Ut),lt.setScissorTest(dt),M){let k=Kt.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+_,k.__webglTexture,v)}else if(F){let k=_;for(let H=0;H<E.textures.length;H++){let z=Kt.get(E.textures[H]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+H,z.__webglTexture,v,k)}}else if(E!==null&&v!==0){let k=Kt.get(E.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,k.__webglTexture,v)}at=-1};function Qn(E){let _=Kt.get(E);return(_.__readFormat!==E.format||_.__readType!==E.type)&&(_.__readFormat=E.format,_.__readType=E.type,_.__formatReadable=Ge.textureFormatReadable(E.format),_.__typeReadable=Ge.textureTypeReadable(E.type)),_}this.readRenderTargetPixels=function(E,_,v,b,M,F,N,k=0){if(!(E&&E.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&N!==void 0&&(H=H[N],Array.isArray(H)&&(H=H[0])),H){lt.bindFramebuffer(Z.FRAMEBUFFER,H);try{let z=E.textures[k],W=z.format,J=z.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+k);let it=Qn(z);if(it.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=E.width-b&&v>=0&&v<=E.height-M&&Z.readPixels(_,v,b,M,Ft.convert(W),Ft.convert(J),F)}finally{let z=Mt!==null?Kt.get(Mt).__webglFramebuffer:null;lt.bindFramebuffer(Z.FRAMEBUFFER,z)}}},this.readRenderTargetPixelsAsync=async function(E,_,v,b,M,F,N,k=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&N!==void 0&&(H=H[N],Array.isArray(H)&&(H=H[0])),H)if(_>=0&&_<=E.width-b&&v>=0&&v<=E.height-M){lt.bindFramebuffer(Z.FRAMEBUFFER,H);let z=E.textures[k],W=z.format,J=z.type;E.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+k);let it=Qn(z);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,vt),Z.bufferData(Z.PIXEL_PACK_BUFFER,F.byteLength,Z.STREAM_READ),Z.readPixels(_,v,b,M,Ft.convert(W),Ft.convert(J),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let yt=Mt!==null?Kt.get(Mt).__webglFramebuffer:null;lt.bindFramebuffer(Z.FRAMEBUFFER,yt);let ot=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await dd(Z,ot,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,vt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,F),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(vt),Z.deleteSync(ot),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,_=null,v=0){let b=Math.pow(2,-v),M=Math.floor(E.image.width*b),F=Math.floor(E.image.height*b),N=_!==null?_.x:0,k=_!==null?_.y:0;ne.setTexture2D(E,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,v,0,0,N,k,M,F),lt.unbindTexture()},this.copyTextureToTexture=function(E,_,v=null,b=null,M=0,F=0){let N,k,H,z,W,J,it,vt,yt,ot=E.isCompressedTexture?E.mipmaps[F]:E.image;if(v!==null)N=v.max.x-v.min.x,k=v.max.y-v.min.y,H=v.isBox3?v.max.z-v.min.z:1,z=v.min.x,W=v.min.y,J=v.isBox3?v.min.z:0;else{let ee=Math.pow(2,-M);N=Math.floor(ot.width*ee),k=Math.floor(ot.height*ee),E.isDataArrayTexture?H=ot.depth:E.isData3DTexture?H=Math.floor(ot.depth*ee):H=1,z=0,W=0,J=0}b!==null?(it=b.x,vt=b.y,yt=b.z):(it=0,vt=0,yt=0);let At=Ft.convert(_.format),Tt=Ft.convert(_.type),pt;_.isData3DTexture?(ne.setTexture3D(_,0),pt=Z.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(ne.setTexture2DArray(_,0),pt=Z.TEXTURE_2D_ARRAY):(ne.setTexture2D(_,0),pt=Z.TEXTURE_2D),lt.activeTexture(Z.TEXTURE0),lt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,_.flipY),lt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),lt.pixelStorei(Z.UNPACK_ALIGNMENT,_.unpackAlignment);let Xt=lt.getParameter(Z.UNPACK_ROW_LENGTH),Wt=lt.getParameter(Z.UNPACK_IMAGE_HEIGHT),te=lt.getParameter(Z.UNPACK_SKIP_PIXELS),Yt=lt.getParameter(Z.UNPACK_SKIP_ROWS),Me=lt.getParameter(Z.UNPACK_SKIP_IMAGES);lt.pixelStorei(Z.UNPACK_ROW_LENGTH,ot.width),lt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ot.height),lt.pixelStorei(Z.UNPACK_SKIP_PIXELS,z),lt.pixelStorei(Z.UNPACK_SKIP_ROWS,W),lt.pixelStorei(Z.UNPACK_SKIP_IMAGES,J);let fe=E.isDataArrayTexture||E.isData3DTexture,Ne=_.isDataArrayTexture||_.isData3DTexture;if(E.isDepthTexture){let ee=Kt.get(E),Ve=Kt.get(_),gn=Kt.get(ee.__renderTarget),He=Kt.get(Ve.__renderTarget);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,gn.__webglFramebuffer),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let we=0;we<H;we++)fe&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(E).__webglTexture,M,J+we),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(_).__webglTexture,F,yt+we)),Z.blitFramebuffer(z,W,z+N,W+k,it,vt,it+N,vt+k,Z.DEPTH_BUFFER_BIT,Z.NEAREST);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(M!==0||E.isRenderTargetTexture||Kt.has(E)){let ee=Kt.get(E),Ve=Kt.get(_);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,O),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,j);for(let gn=0;gn<H;gn++)fe?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.__webglTexture,M,J+gn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ee.__webglTexture,M),Ne?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ve.__webglTexture,F,yt+gn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ve.__webglTexture,F),M!==0?Z.blitFramebuffer(z,W,z+N,W+k,it,vt,it+N,vt+k,Z.COLOR_BUFFER_BIT,Z.NEAREST):Ne?Z.copyTexSubImage3D(pt,F,it,vt,yt+gn,z,W,N,k):Z.copyTexSubImage2D(pt,F,it,vt,z,W,N,k);lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ne?E.isDataTexture||E.isData3DTexture?Z.texSubImage3D(pt,F,it,vt,yt,N,k,H,At,Tt,ot.data):_.isCompressedArrayTexture?Z.compressedTexSubImage3D(pt,F,it,vt,yt,N,k,H,At,ot.data):Z.texSubImage3D(pt,F,it,vt,yt,N,k,H,At,Tt,ot):E.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,F,it,vt,N,k,At,Tt,ot.data):E.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,F,it,vt,ot.width,ot.height,At,ot.data):Z.texSubImage2D(Z.TEXTURE_2D,F,it,vt,N,k,At,Tt,ot);lt.pixelStorei(Z.UNPACK_ROW_LENGTH,Xt),lt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Wt),lt.pixelStorei(Z.UNPACK_SKIP_PIXELS,te),lt.pixelStorei(Z.UNPACK_SKIP_ROWS,Yt),lt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Me),F===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&Z.generateMipmap(pt),lt.unbindTexture()},this.initRenderTarget=function(E){Kt.get(E).__webglFramebuffer===void 0&&ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ne.setTextureCube(E,0):E.isData3DTexture?ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ne.setTexture2DArray(E,0):ne.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){rt=0,nt=0,Mt=null,lt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},u_=new Ls(-1,1,1,-1,0,1),Bh=class extends Je{constructor(){super(),this.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ae([0,2,0,0,2,0],2))}},d_=new Bh,gs=class{constructor(t){this._mesh=new le(d_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ql=class extends ii{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof hn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ki.clone(t.uniforms),this.material=new hn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new gs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oa=class extends ii{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},jl=class extends ii{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var tc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Qt);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ql(Rr),this.copyPass.material.blending=$i,this.timer=new xa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oa!==void 0&&(a instanceof Oa?n=!0:a instanceof jl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Qt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ec=class extends ii{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Zt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var jd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Cr=class s extends ii{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Qt(t.x,t.y):new Qt(256,256),this.clearColor=new Zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new _n(r,a,{type:Sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new _n(r,a,{type:Sn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=jd;this.highPassUniforms=Ki.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Qt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ki.clone(Rr.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:Rr.vertexShader,fragmentShader:Rr.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Zt,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new gs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Qt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new hn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Qt(.5,.5)},direction:{value:new Qt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Cr.BlurDirectionX=new Qt(1,0);Cr.BlurDirectionY=new Qt(0,1);var Ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nc=class extends ii{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ki.clone(Ba.uniforms),this.material=new _r({name:Ba.name,uniforms:this.uniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader}),this._fsQuad=new gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_a?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ma&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ce=(s,t,e)=>s<t?t:s>e?e:s,ke=(s,t,e)=>s+(t-s)*e,dn=(s,t,e)=>{let n=ce((e-s)/(t-s),0,1);return n*n*(3-2*n)},ve=Math.PI*2,Pr=(s,t)=>{let e=(t-s)%ve;return e>Math.PI&&(e-=ve),e<-Math.PI&&(e+=ve),e},Qi=Math.hypot;function si(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function sc(s){let t=si(s),e=new Uint8Array(512),n=new Float32Array(256);for(let o=0;o<256;o++)e[o]=o,n[o]=t()*2-1;for(let o=255;o>0;o--){let l=t()*(o+1)|0,c=e[o];e[o]=e[l],e[l]=c}for(let o=0;o<256;o++)e[o+256]=e[o];let i=o=>o*o*o*(o*(o*6-15)+10);function r(o,l){let c=Math.floor(o),h=Math.floor(l),f=o-c,p=l-h,u=c&255,d=h&255,x=n[e[e[u]+d]],g=n[e[e[u+1]+d]],m=n[e[e[u]+d+1]],w=n[e[e[u+1]+d+1]],I=i(f),A=i(p);return ke(ke(x,g,I),ke(m,w,I),A)}function a(o,l,c=4,h=2.03,f=.5){let p=0,u=1,d=1,x=0;for(let g=0;g<c;g++)p+=r(o*d+g*17.3,l*d-g*9.1)*u,x+=u,u*=f,d*=h;return p/x}return{n2:r,fbm:a}}var ic=new Zt;function un(s){return ic.set(s),[ic.r,ic.g,ic.b]}var Qe=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}get vc(){return this.p.length/3}vert(t,e,n,i,r,a,o,l=0,c=0){return this.p.push(t,e,n),this.n.push(i,r,a),this.c.push(o[0],o[1],o[2]),this.uv.push(l,c),this.vc-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,i){this.i.push(t,e,n,t,n,i)}box(t,e,n,i,r,a,o,l,c=0){let h=typeof l=="string"?un(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2,d=r/2,x=a/2,g=(I,A,D)=>[t+I*f+D*p,e+A,n-I*p+D*f],m=(I,A,D)=>[I*f+D*p,A,-I*p+D*f],w=[[[u,-d,-x],[u,-d,x],[u,d,x],[u,d,-x],[1,0,0],a,r],[[-u,-d,x],[-u,-d,-x],[-u,d,-x],[-u,d,x],[-1,0,0],a,r],[[-u,d,-x],[u,d,-x],[u,d,x],[-u,d,x],[0,1,0],i,a],[[-u,-d,x],[u,-d,x],[u,-d,-x],[-u,-d,-x],[0,-1,0],i,a],[[u,-d,x],[-u,-d,x],[-u,d,x],[u,d,x],[0,0,1],i,r],[[-u,-d,-x],[u,-d,-x],[u,d,-x],[-u,d,-x],[0,0,-1],i,r]];for(let[I,A,D,C,y,R,G]of w){let P=m(...y),V=c?1/c:0,X=[I,A,D,C].map((Q,O)=>{let j=g(...Q);return this.vert(j[0],j[1],j[2],P[0],P[1],P[2],h,[0,R*V,R*V,0][O],[0,0,G*V,G*V][O])});this.quad(X[0],X[3],X[2],X[1])}}cyl(t,e,n,i,r,a,o,l,c=!0){let h=typeof l=="string"?un(l):l,f=this.vc,p=(i-r)/a,u=1/Math.hypot(1,p);for(let d=0;d<=o;d++){let x=d/o*ve,g=Math.cos(x),m=Math.sin(x);this.vert(t+g*i,e,n+m*i,g*u,p*u,m*u,h,d/o,0),this.vert(t+g*r,e+a,n+m*r,g*u,p*u,m*u,h,d/o,1)}for(let d=0;d<o;d++){let x=f+d*2;this.quad(x,x+2,x+3,x+1)}if(c&&r>.001){let d=this.vert(t,e+a,n,0,1,0,h);for(let x=0;x<o;x++){let g=x/o*ve,m=(x+1)/o*ve,w=this.vert(t+Math.cos(g)*r,e+a,n+Math.sin(g)*r,0,1,0,h),I=this.vert(t+Math.cos(m)*r,e+a,n+Math.sin(m)*r,0,1,0,h);this.tri(d,I,w)}}}blob(t,e,n,i,r,a,o,l=1,c=7,h=.22){let f=typeof o=="string"?un(o):o,p=si(l*977+13),u=Math.max(3,c-2),d=this.vc,x=[];for(let g=0;g<=u;g++)for(let m=0;m<c;m++){let w=g/u*Math.PI,I=m/c*ve,A=1+(p()-.5)*h*(g===0||g===u?0:1);x.push([t+Math.sin(w)*Math.cos(I)*i*A,e+Math.cos(w)*r*A,n+Math.sin(w)*Math.sin(I)*a*A])}for(let g=0;g<u;g++)for(let m=0;m<c;m++){let w=g*c+m,I=g*c+(m+1)%c,A=(g+1)*c+(m+1)%c,D=(g+1)*c+m,C=[x[w],x[I],x[A],x[D]],y=[C[1][0]-C[0][0],C[1][1]-C[0][1],C[1][2]-C[0][2]],R=[C[3][0]-C[0][0],C[3][1]-C[0][1],C[3][2]-C[0][2]],G=y[1]*R[2]-y[2]*R[1],P=y[2]*R[0]-y[0]*R[2],V=y[0]*R[1]-y[1]*R[0],X=Math.hypot(G,P,V)||1;G/=X,P/=X,V/=X;let Q=(x[w][0]-t)*G+(x[w][1]-e)*P+(x[w][2]-n)*V;Q<0&&(G=-G,P=-P,V=-V);let O=C.map(j=>this.vert(j[0],j[1],j[2],G,P,V,f));Q<0?this.quad(O[3],O[2],O[1],O[0]):this.quad(O[0],O[1],O[2],O[3])}}roof(t,e,n,i,r,a,o,l,c=.5){let h=typeof l=="string"?un(l):l,f=Math.cos(o),p=Math.sin(o),u=i/2+c,d=r/2+c,x=i>=r,g=(G,P,V)=>[t+G*f+V*p,e+P,n-G*p+V*f],m=x?[-u,a,0]:[0,a,-d],w=x?[u,a,0]:[0,a,d],I=[-u,0,-d],A=[u,0,-d],D=[u,0,d],C=[-u,0,d],y=[t,e+a/3,n],R=(G,P,V)=>{let X=g(...G),Q=g(...P),O=g(...V),j=(Q[1]-X[1])*(O[2]-X[2])-(Q[2]-X[2])*(O[1]-X[1]),rt=(Q[2]-X[2])*(O[0]-X[0])-(Q[0]-X[0])*(O[2]-X[2]),nt=(Q[0]-X[0])*(O[1]-X[1])-(Q[1]-X[1])*(O[0]-X[0]);if(j*(X[0]-y[0])+rt*(X[1]-y[1])+nt*(X[2]-y[2])<0){let at=Q;Q=O,O=at,j=-j,rt=-rt,nt=-nt}let Mt=Math.hypot(j,rt,nt)||1;j/=Mt,rt/=Mt,nt/=Mt,this.tri(this.vert(X[0],X[1],X[2],j,rt,nt,h),this.vert(Q[0],Q[1],Q[2],j,rt,nt,h),this.vert(O[0],O[1],O[2],j,rt,nt,h))};x?(R(I,A,w),R(I,w,m),R(C,m,w),R(C,w,D),R(I,m,C),R(A,D,w)):(R(I,m,w),R(I,w,C),R(A,w,m),R(A,D,w),R(I,A,m),R(C,w,D))}build(t={}){let e=new Je;return e.setAttribute("position",new Ae(this.p,3)),e.setAttribute("normal",new Ae(this.n,3)),e.setAttribute("color",new Ae(this.c,3)),e.setAttribute("uv",new Ae(this.uv,2)),e.setIndex(this.vc>65535?new As(this.i,1):new Es(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function qn(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new Rs(i);return a.colorSpace=n.linear?bi:In,n.repeat!==!1&&(a.wrapS=a.wrapT=as),a.anisotropy=n.aniso||4,a.needsUpdate=!0,a}var rc=0,f_=1500,Ir=()=>new Promise(s=>setTimeout(s,0));async function tf(s={}){let t=s.progress||(()=>{}),e=s.quality||"high",n=sc(20260),i={roads:[],ramps:[],plateaus:[],colliders:new Map,group:new Ln,mats:{},items:{},loops:{}};function r(_,v){let b=Qi(_,v)/f_,M=Math.atan2(v,_),F=1+.16*n.n2(Math.cos(M)*1.7+3,Math.sin(M)*1.7)+.07*n.n2(Math.cos(M)*5,Math.sin(M)*5+9),N=b*F,k=dn(1.02,.72,N),H=Math.pow(dn(.62,.04,N),1.25),z=n.fbm(_*.0016+10,v*.0016+4,4)*.5+.5,W=n.fbm(_*.008,v*.008,3)*.5+.5,J=1-Math.abs(n.fbm(_*.0021+3,v*.0021,4)),it=k*(13+z*40+W*9)+H*(110+230*J*J);return it-=(1-k)*46,it}i.baseH=r;let a=(_,v,b,M)=>{let F=Math.max(6,r(_,v)*.7+4);return i.plateaus.push({x:_,z:v,r:b,fade:M,y:F}),F},o={x:330,z:-560,rot:-.35};o.y=a(o.x,o.z,450,240);let l={x:360,z:640,rot:.2};l.y=a(l.x,l.z,330,160),i.AUTO=o,i.TOWN=l;let c=(_,v)=>{let b=r(_,v);for(let M of i.plateaus){let F=Qi(_-M.x,v-M.z);F<M.r+M.fade&&(b=ke(b,M.y,1-dn(M.r,M.r+M.fade,F)))}return b};function h(_,v,b={}){let M=!!b.closed,F=new Ps(v.map(yt=>new Y(yt[0],0,yt[1])),M,"centripetal"),N=F.getLength(),k=Math.max(12,Math.round(N/4)),H=F.getSpacedPoints(k);M&&H.pop();let z=H.length,W=new Float32Array(z),J=b.flat!=null?z:Math.max(2,Math.round((b.smoothLen||90)/4));for(let yt=0;yt<z;yt++){if(b.flat!=null){W[yt]=b.flat;continue}let ot=0,At=0;for(let Tt=-J;Tt<=J;Tt++){let pt=yt+Tt;M?pt=(pt%z+z)%z:pt=ce(pt,0,z-1),ot+=c(H[pt].x,H[pt].z),At++}W[yt]=Math.max(b.minY!=null?b.minY:3,ot/At)}let it=(b.grade||.16)*4;for(let yt=0;yt<3;yt++){for(let ot=1;ot<z;ot++)W[ot]=ce(W[ot],W[ot-1]-it,W[ot-1]+it);for(let ot=z-2;ot>=0;ot--)W[ot]=ce(W[ot],W[ot+1]-it,W[ot+1]+it);M&&(W[0]=(W[0]+W[z-1])/2,W[z-1]=W[0])}if(b.flat==null){let ot=Float32Array.from(W),At=!M;for(let Tt=0;Tt<8;Tt++){let pt=Float32Array.from(W);for(let Xt=0;Xt<z;Xt++){if(At&&(Xt<2||Xt>z-3))continue;let Wt=0;for(let te=-5;te<=5;te++){let Yt=Xt+te;Yt=M?(Yt%z+z)%z:ce(Yt,0,z-1),Wt+=pt[Yt]}W[Xt]=Wt/11}}}if(b.pin){let yt=Math.min(40,z>>1);for(let ot=0;ot<yt;ot++){let At=1-ot/yt,Tt=At*At;b.pin[0]!=null&&(W[ot]=ke(W[ot],b.pin[0],Tt)),b.pin[1]!=null&&(W[z-1-ot]=ke(W[z-1-ot],b.pin[1],Tt))}}let vt={id:_,name:b.name||_,closed:M,width:b.width||12,shoulder:b.shoulder||26,surface:b.surface||"asphalt",pts:H,ys:W,m:z,len:N,kerbs:!!b.kerbs,lines:b.lines!==!1,idx:i.roads.length,s:new Float32Array(z)};for(let yt=1;yt<z;yt++)vt.s[yt]=vt.s[yt-1]+Math.hypot(H[yt].x-H[yt-1].x,H[yt].z-H[yt-1].z);return i.roads.push(vt),vt}function f(_){for(let v=1700;v>300;v-=5)if(r(Math.cos(_)*v,Math.sin(_)*v)>=18)return v;return 900}let p=84,u=Array.from({length:p},(_,v)=>f(v/p*ve)-55);for(let _=0;_<4;_++)u=u.map((v,b)=>(u[(b+p-1)%p]+v*2+u[(b+1)%p])/4);let d=h("hwy",u.map((_,v)=>{let b=v/p*ve,M=28*n.n2(v*.33,7.7);return[Math.cos(b)*(_+M),Math.sin(b)*(_+M)]}),{closed:!0,width:13,name:"Autostrada del Mare",smoothLen:140,grade:.12}),x=(_,v,b,M)=>M.map(([F,N])=>[_+F*Math.cos(b)-N*Math.sin(b),v+F*Math.sin(b)+N*Math.cos(b)]),g=[];for(let _=0;_<40;_++){let v=_/40*ve,b=1+.3*Math.sin(2*v+.6)+.17*Math.sin(3*v+2.1)+.06*Math.sin(5*v+.3)+.03*Math.sin(7*v);g.push([Math.cos(v)*180*b*1.55,Math.sin(v)*180*b*.95])}let m=[];for(let _=0;_<=46;_++){let v=_/46,b=230+(u[0]-200)*Math.pow(Math.abs(2*v-1),1.15),M=(214+161*v+13*Math.sin(v*Math.PI*9)*(.4+.6*Math.sin(v*Math.PI)))*Math.PI/180;m.push([Math.cos(M)*b,Math.sin(M)*b])}{let _=new Ps(x(o.x,o.z,o.rot,g).map(z=>new Y(z[0],0,z[1])),!0,"centripetal").getSpacedPoints(300);_.pop();let v=720,b=new Float32Array(v).fill(0);for(let z of _){let W=Math.floor((Math.atan2(z.z-o.z,z.x-o.x)+ve)%ve/ve*v);b[W]=Math.max(b[W],Math.hypot(z.x-o.x,z.z-o.z))}for(let z=0;z<4;z++)for(let W=0;W<v;W++)if(!b[W]){let J=b[(W+v-1)%v],it=b[(W+1)%v];b[W]=J&&it?(J+it)/2:J||it}let M=(z,W)=>{let J=(Math.atan2(W-o.z,z-o.x)+ve)%ve/ve*v,it=Math.floor(J)%v,vt=J-Math.floor(J);return ke(b[it],b[(it+1)%v],vt)},F=105,N=new Ps(m.map(z=>new Y(z[0],0,z[1])),!1,"centripetal").getSpacedPoints(360).map(z=>[z.x,z.z]),k=()=>{for(let z=1;z<N.length-1;z++){let W=N[z][0]-o.x,J=N[z][1]-o.z,it=Math.hypot(W,J)||1,vt=M(N[z][0],N[z][1])+F;it<vt&&(N[z][0]=o.x+W/it*vt,N[z][1]=o.z+J/it*vt)}};for(let z=0;z<80;z++){k();let W=N.map(J=>J.slice());for(let J=1;J<N.length-1;J++)N[J][0]=(W[J-1][0]+W[J][0]*2+W[J+1][0])/4,N[J][1]=(W[J-1][1]+W[J][1]*2+W[J+1][1])/4}let H=z=>{let W=N.map(J=>J.slice());for(let J=1;J<N.length-1;J++)N[J][0]+=((W[J-1][0]+W[J+1][0])/2-W[J][0])*z,N[J][1]+=((W[J-1][1]+W[J+1][1])/2-W[J][1])*z};for(let z=0;z<60;z++)H(.5);k();for(let z=0;z<12;z++)H(.5);m.length=0;for(let z=0;z<N.length;z+=5)m.push(N[z]);(N.length-1)%5&&m.push(N[N.length-1])}let w=(_,v)=>{let b=1e9,M=0;for(let F=0;F<d.m;F++){let N=(d.pts[F].x-_)**2+(d.pts[F].z-v)**2;N<b&&(b=N,M=F)}return M};{let _=w(m[0][0],m[0][1]),v=w(m[m.length-1][0],m[m.length-1][1]);m.unshift([d.pts[_].x,d.pts[_].z]),m.push([d.pts[v].x,d.pts[v].z])}let I=h("pass",m,{width:11,name:"Passo del Fulmine",smoothLen:70,grade:.17,pin:[d.ys[w(m[0][0],m[0][1])],d.ys[w(m[m.length-1][0],m[m.length-1][1])]]}),A=h("auto",x(o.x,o.z,o.rot,g),{closed:!0,width:15,flat:o.y,kerbs:!0,name:"Autodromo di Porto Dueck",shoulder:34}),D=300,C=210,y=55,R=[[-D+y,-C],[D-y,-C],[D,-C+y],[D,C-y],[D-y,C],[-D+y,C],[-D,C-y],[-D,-C+y]],G=h("town",x(l.x,l.z,l.rot,R),{closed:!0,width:13,flat:l.y,name:"Centro Storico",shoulder:22}),P=[h("townH",x(l.x,l.z,l.rot,[[-D,0],[-D/2,0],[D/2,0],[D,0]]),{width:12,flat:l.y,shoulder:20}),h("townV",x(l.x,l.z,l.rot,[[-60,-C],[-60,0],[-60,C]]),{width:12,flat:l.y,shoulder:20}),h("townV2",x(l.x,l.z,l.rot,[[170,-C],[170,0],[170,C]]),{width:11,flat:l.y,shoulder:20})],V={x:-560,z:-150},X=[];for(let _=0;_<28;_++){let v=_/28*ve,b=1+.32*Math.sin(2*v+1)+.2*Math.sin(3*v+.4)+.12*Math.sin(6*v);X.push([V.x+Math.cos(v)*185*b*1.2,V.z+Math.sin(v)*185*b])}let Q=h("rally",X,{closed:!0,width:9,surface:"dirt",name:"Sterrato del Bosco",smoothLen:100,grade:.14,shoulder:18,lines:!1}),O=(_,v,b)=>{let M=1e18,F=0,N=0;for(let k=0;k<_.m;k+=3)for(let H=0;H<v.m;H+=3){if(b&&Math.hypot(v.pts[H].x-b[0],v.pts[H].z-b[1])<500)continue;let z=(_.pts[k].x-v.pts[H].x)**2+(_.pts[k].z-v.pts[H].z)**2;z<M&&(M=z,F=k,N=H)}return[F,N]};function j(_,v,b,M={}){let[F,N]=O(v,b,M.avoid),k=v.pts[F],H=b.pts[N],z=H.x-k.x,W=H.z-k.z,J=Math.hypot(z,W)||1,it=-W/J,vt=z/J,yt=[[k.x,k.z],[k.x+z*.33+it*J*.06,k.z+W*.33+vt*J*.06],[k.x+z*.66-it*J*.05,k.z+W*.66-vt*J*.05],[H.x,H.z]];return h(_,yt,{width:11,name:M.name||_,smoothLen:60,pin:[v.ys[F],b.ys[N]],shoulder:22})}j("spurAuto",A,d,{name:"Via dell'Autodromo"}),j("spurTown",G,d,{name:"Via del Centro"}),j("spurRally",Q,d,{name:"Via del Bosco"}),j("spurTown2",G,d,{name:"Via del Porto",avoid:[d.pts[O(G,d)[1]].x,d.pts[O(G,d)[1]].z]}),i.loops={hwy:d,pass:I,auto:A,town:G,rally:Q};let rt=i.roads.reduce((_,v)=>_+v.m,0),nt=new Float32Array(rt),Mt=new Float32Array(rt),at=new Float32Array(rt),xt=new Float32Array(rt),wt=new Float32Array(rt),Ut=new Uint8Array(rt),dt=new Int32Array(rt),st=new Float32Array(rt);{let _=0;for(let v of i.roads){v.base=_;for(let b=0;b<v.m;b++,_++)nt[_]=v.pts[b].x,Mt[_]=v.pts[b].z,at[_]=v.ys[b],xt[_]=v.width/2,wt[_]=v.shoulder,Ut[_]=v.idx,st[_]=v.s[b],dt[_]=b<v.m-1?_+1:v.closed?v.base:-1}}let _t=48,Ct=new Map,bt=(_,v)=>_*4096+v;for(let _=0;_<rt;_++){let v=Math.floor(nt[_]/_t),b=Math.floor(Mt[_]/_t);for(let M=-1;M<=1;M++)for(let F=-1;F<=1;F++){let N=bt(v+M,b+F),k=Ct.get(N);k||Ct.set(N,k=[]),k.push(_)}}let St={d:1e9,y:0,hw:6,sh:20,road:-1,s:0,t:0,tx:0,tz:1};function Ht(_,v){let b=Ct.get(bt(Math.floor(_/_t),Math.floor(v/_t)));if(!b)return St.d=1e9,St.road=-1,St;let M=1e18,F=-1,N=0;for(let z=0;z<b.length;z++){let W=b[z],J=dt[W],it=nt[W],vt=Mt[W],yt=0,ot=it,At=vt;if(J>=0){let pt=nt[J]-it,Xt=Mt[J]-vt,Wt=pt*pt+Xt*Xt||1;yt=ce(((_-it)*pt+(v-vt)*Xt)/Wt,0,1),ot=it+pt*yt,At=vt+Xt*yt}let Tt=(ot-_)**2+(At-v)**2;Tt<M&&(M=Tt,F=W,N=yt)}let k=dt[F],H=k>=0?ke(at[F],at[k],N):at[F];if(St.d=Math.sqrt(M),St.y=H,St.hw=xt[F],St.sh=wt[F],St.road=Ut[F],St.s=st[F]+(k>=0?(st[k]>st[F]?st[k]-st[F]:4)*N:0),k>=0){let z=nt[k]-nt[F],W=Mt[k]-Mt[F],J=Math.hypot(z,W)||1;St.tx=z/J,St.tz=W/J}else St.tx=0,St.tz=1;return St}i.near=Ht;function ge(_,v){let b=0;for(let M of i.ramps){let F=_-M.x,N=v-M.z,k=F*M.fx+N*M.fz,H=-F*M.fz+N*M.fx;k<0||k>M.len||Math.abs(H)>M.w||(b=Math.max(b,M.h*Math.pow(k/M.len,1.25)*dn(M.w,M.w*.78,Math.abs(H))))}return b}i.ramps.length=0,i.rampH=ge;function It(_,v){let b=r(_,v);for(let F of i.plateaus){let N=Qi(_-F.x,v-F.z);N<F.r+F.fade&&(b=ke(b,F.y,1-dn(F.r,F.r+F.fade,N)))}let M=Ht(_,v);return M.road>=0&&M.d<M.hw+M.sh&&(b=ke(b,M.y,1-dn(M.hw+.6,M.hw+M.sh,M.d))),i.ramps.length&&!i.skipRamps&&(b+=ge(_,v)),b}i.H=It,i.roadAt=Ht;function Vt(_,v,b=2.6,M=16,F=5.5){let N=Math.floor(v*_.m)%_.m,k=_.pts[N],H=_.pts[(N+2)%_.m],z=H.x-k.x,W=H.z-k.z,J=Math.hypot(z,W),it={x:k.x,z:k.z,fx:z/J,fz:W/J,len:M,h:b,w:F,y:_.ys[N],road:_.id,i:N};return i.ramps.push(it),it}Vt(d,.08),Vt(d,.52,3,18),Vt(A,.02,2.4,14),Vt(I,.5,2.4,14),i.items.jumps=i.ramps.map((_,v)=>({id:"j"+v,x:_.x,z:_.z,fx:_.fx,fz:_.fz,name:["Coast Leap","Long Hop","Grandstand Gap","Pass Pounce"][v]})),t(.08,"Shaping the island"),await Ir(),i.skipRamps=!0;let se=e==="low"?300:e==="med"?360:420,jt=3300,Pe=jt/se,ye=new Bn(jt,jt,se,se);ye.rotateX(-Math.PI/2);let Se=ye.attributes.position,Te=new Float32Array(Se.count*3),De=new Float32Array(Se.count),Re=sc(99),zt={sand:un("#dccb97"),wet:un("#b8a374"),g1:un("#6a9a3a"),g2:un("#527f30"),g3:un("#7aa044"),dry:un("#a3a352"),rock:un("#837c72"),rock2:un("#6a645c"),snow:un("#eef3f6"),grav:un("#8b8374"),shallow:un("#2fa7a8"),deep:un("#0a3d5e"),dirt:un("#7d6446"),plaza:un("#a39b8e")},Ce=(_,v,b,M)=>(M[0]=ke(_[0],v[0],b),M[1]=ke(_[1],v[1],b),M[2]=ke(_[2],v[2],b),M),xe=[0,0,0],Z=[0,0,0];for(let _=0;_<Se.count;_++){let v=Se.getX(_),b=Se.getZ(_),M=It(v,b),F=St.road>=0?St:null,N=0;F&&F.d<F.hw+9&&(N=1-dn(F.hw+1,F.hw+9,F.d)),De[_]=M,Se.setY(_,M-.5*N*(M>rc+1?1:0))}ye.computeVertexNormals();let Mn=ye.attributes.normal;for(let _=0;_<Se.count;_++){let v=Se.getX(_),b=Se.getZ(_),M=De[_],F=1-Mn.getY(_),N=Re.fbm(v*.012,b*.012,3)*.5+.5,k=Re.n2(v*.05,b*.05)*.5+.5,H;M<rc-14?H=zt.deep:M<rc?H=Ce(zt.shallow,zt.deep,dn(0,-14,M)*1,xe):M<4.5?H=Ce(zt.wet,zt.sand,dn(0,2.2,M),xe):(H=Ce(zt.g1,zt.g2,N,xe),Ce(H,zt.g3,k*.5,xe),H=xe,M>30&&Ce(xe,zt.dry,dn(30,120,M)*.8,xe),Ce(xe,zt.sand,(1-dn(4.5,11,M))*.7,xe),(F>.12||M>150)&&Ce(xe,N>.5?zt.rock:zt.rock2,Math.max(dn(.1,.32,F),dn(140,220,M)),xe),M>250&&Ce(xe,zt.snow,dn(250,290,M)*(1-dn(.2,.5,F)*.6),xe));let z=i.near(v,b);if(z.road>=0){let it=1-dn(z.hw+.5,z.hw+5,z.d);it>0&&(Ce(H,z.road===i.loops.rally.idx?zt.dirt:zt.grav,it*.85,Z),H=Z)}let W=i.plateaus[1];if(W&&Qi(v-W.x,b-W.z)<300){let it=1-dn(230,320,Qi(v-W.x,b-W.z));Ce(H,zt.plaza,it*.5,Z),H=Z}let J=.93+k*.14;Te[_*3]=H[0]*J,Te[_*3+1]=H[1]*J,Te[_*3+2]=H[2]*J}ye.setAttribute("color",new je(Te,3));let Xe=ye.attributes.uv;for(let _=0;_<Xe.count;_++)Xe.setXY(_,Se.getX(_)/14,Se.getZ(_)/14);let Ge=qn(256,256,(_,v,b)=>{_.fillStyle="#fff",_.fillRect(0,0,v,b);let M=si(5);for(let F=0;F<4200;F++){let N=200+M()*55|0,k=M()*v,H=M()*b;_.fillStyle=`rgba(${N-40},${N-20},${N-60},.35)`,_.fillRect(k,H,1+M()*2,2+M()*4)}for(let F=0;F<1500;F++)_.fillStyle=`rgba(255,255,255,${M()*.4})`,_.fillRect(M()*v,M()*b,1+M()*3,1+M()*3)}),lt=new Ze({vertexColors:!0,map:Ge,roughness:.96,metalness:0}),de=new le(ye,lt);de.receiveShadow=!0,de.name="terrain",i.group.add(de),i.mats.terrain=lt,i.skipRamps=!1,t(.3,"Paving the roads"),await Ir();let Kt=qn(256,512,(_,v,b)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,v,b);let M=si(11);for(let F=0;F<9e3;F++){let N=40+M()*40|0;_.fillStyle=`rgb(${N},${N},${N+3})`,_.fillRect(M()*v,M()*b,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.18)",_.fillRect(v*.28,0,v*.12,b),_.fillRect(v*.6,0,v*.12,b),_.fillStyle="#e8e8e2",_.fillRect(v*.03,0,v*.022,b),_.fillRect(v*.948,0,v*.022,b),_.fillStyle="#e8e8e2";for(let F=0;F<2;F++)_.fillRect(v*.494,F*b/2,v*.014,b*.24)}),ne=qn(256,512,(_,v,b)=>{_.fillStyle="#3b3b40",_.fillRect(0,0,v,b);let M=si(12);for(let F=0;F<9e3;F++){let N=40+M()*40|0;_.fillStyle=`rgb(${N},${N},${N+3})`,_.fillRect(M()*v,M()*b,1+M()*2,1+M()*2)}_.fillStyle="rgba(0,0,0,.16)",_.fillRect(v*.28,0,v*.12,b),_.fillRect(v*.6,0,v*.12,b)}),L=qn(256,512,(_,v,b)=>{_.fillStyle="#7a5f42",_.fillRect(0,0,v,b);let M=si(13);for(let F=0;F<9e3;F++){let N=90+M()*60|0;_.fillStyle=`rgba(${N+20},${N},${N-30},.55)`,_.fillRect(M()*v,M()*b,1+M()*3,1+M()*3)}_.fillStyle="rgba(40,25,10,.35)",_.fillRect(v*.26,0,v*.13,b),_.fillRect(v*.61,0,v*.13,b),_.fillStyle="rgba(110,130,60,.25)",_.fillRect(v*.46,0,v*.08,b)}),T=qn(16,64,(_,v,b)=>{_.fillStyle="#d8232a",_.fillRect(0,0,v,b/2),_.fillStyle="#f4f4f0",_.fillRect(0,b/2,v,b/2)});for(let _ of[Kt,ne,L])_.anisotropy=8;let tt={asphalt:new Ze({map:Kt,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),plain:new Ze({map:ne,roughness:.86,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),dirt:new Ze({map:L,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kerb:new Ze({map:T,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})};i.mats.road=tt;function Lt(_,v,b,M,F,N){let k=_.m,H=_.closed?k+1:k,z=new Float32Array(H*6),W=new Float32Array(H*4),J=[];for(let ot=0;ot<H;ot++){let At=ot%k,Tt=_.pts[At],pt=_.pts[(At+1)%k],Xt=_.pts[(At-1+k)%k],Wt=pt.x-Xt.x,te=pt.z-Xt.z;!_.closed&&At===0&&(Wt=pt.x-Tt.x,te=pt.z-Tt.z),!_.closed&&At===k-1&&(Wt=Tt.x-Xt.x,te=Tt.z-Xt.z);let Yt=Math.hypot(Wt,te)||1;Wt/=Yt,te/=Yt;let Me=-te,fe=Wt,Ne=_.ys[At]+M;z.set([Tt.x+Me*v,Ne,Tt.z+fe*v,Tt.x+Me*b,Ne,Tt.z+fe*b],ot*6);let ee=ot<k?_.s[ot]:_.s[k-1]+Math.hypot(_.pts[0].x-_.pts[k-1].x,_.pts[0].z-_.pts[k-1].z);if(W.set([0,ee/N,1,ee/N],ot*4),ot<H-1){let Ve=ot*2;J.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}}let it=new Je;it.setAttribute("position",new je(z,3)),it.setAttribute("uv",new je(W,2)),it.setIndex(J),it.computeVertexNormals();let vt=it.attributes.normal;for(let ot=0;ot<vt.count;ot++)vt.getY(ot)<0&&vt.setXYZ(ot,-vt.getX(ot),-vt.getY(ot),-vt.getZ(ot));let yt=new le(it,F);return yt.receiveShadow=!0,yt}i.roadMeshes=[];for(let _ of i.roads){let v=_.width/2,b=_.surface==="dirt"?tt.dirt:_.lines?tt.asphalt:tt.plain,M=Lt(_,-v,v,.06+_.idx*.004,b,12);i.group.add(M),i.roadMeshes.push(M),_.kerbs&&(i.group.add(Lt(_,-v-1.5,-v,.07,tt.kerb,3)),i.group.add(Lt(_,v,v+1.5,.07,tt.kerb,3)))}{let _=new Qe;for(let v of i.ramps){let b=Math.atan2(v.fx,v.fz),M=v.fx,F=v.fz,N=-v.fz,k=v.fx,H=v.w*.78,z=v.y+.06,W=8,J=(yt,ot,At)=>[v.x+M*yt+N*ot,z+At,v.z+F*yt+k*ot],it=yt=>v.h*Math.pow(yt/v.len,1.25),vt=(yt,ot,At,Tt,pt)=>{let Xt=[ot[0]-yt[0],ot[1]-yt[1],ot[2]-yt[2]],Wt=[Tt[0]-yt[0],Tt[1]-yt[1],Tt[2]-yt[2]],te=[Xt[1]*Wt[2]-Xt[2]*Wt[1],Xt[2]*Wt[0]-Xt[0]*Wt[2],Xt[0]*Wt[1]-Xt[1]*Wt[0]],Yt=Math.hypot(...te)||1;te=te.map(fe=>fe/Yt);let Me=[yt,ot,At,Tt].map(fe=>_.vert(fe[0],fe[1],fe[2],te[0],te[1],te[2],pt));_.quad(Me[0],Me[1],Me[2],Me[3])};for(let yt=0;yt<W;yt++){let ot=v.len*yt/W,At=v.len*(yt+1)/W,Tt=yt%2?un("#1c1c20"):un("#ffc21a");vt(J(ot,-H,it(ot)),J(ot,H,it(ot)),J(At,H,it(At)),J(At,-H,it(At)),Tt),vt(J(ot,H,0),J(At,H,0),J(At,H,it(At)),J(ot,H,it(ot)),un("#2a2a30")),vt(J(At,-H,0),J(ot,-H,0),J(ot,-H,it(ot)),J(At,-H,it(At)),un("#2a2a30"))}vt(J(v.len,H,0),J(v.len,-H,0),J(v.len,-H,v.h),J(v.len,H,v.h),un("#c9252b"))}if(_.vc){let v=new le(_.build(),new Ze({vertexColors:!0,roughness:.6}));v.castShadow=!0,v.receiveShadow=!0,i.group.add(v)}}{let _=new Qe;_.box(0,.45,0,.12,.9,.12,0,"#eeeeee"),_.box(0,.7,.07,.1,.12,.02,0,"#ff9a20");let v=new Qe;v.cyl(0,0,0,.12,.08,7.2,6,"#3a3d44"),v.box(.9,7.1,0,2,.12,.3,0,"#3a3d44"),v.box(1.7,6.98,0,.7,.1,.4,0,"#fff4d0");let b=[],M=[];for(let k of i.roads){if(k.surface==="dirt")continue;let H=k.width/2+1.2;for(let z=0;z<k.m;z+=6){let W=k.pts[z],J=k.pts[(z+1)%k.m],it=J.x-W.x,vt=J.z-W.z,yt=Math.hypot(it,vt)||1,ot=-vt/yt,At=it/yt;for(let Tt of[-1,1])b.push([W.x+ot*H*Tt,It(W.x+ot*H*Tt,W.z+At*H*Tt)-.05,W.z+At*H*Tt,Math.atan2(-At*Tt,ot*Tt)]);z%24===0&&(k.id.startsWith("town")||k.id==="auto"||k.id==="hwy"&&z%48===0)&&M.push([W.x+ot*(H+.8),It(W.x+ot*(H+.8),W.z+At*(H+.8))-.05,W.z+At*(H+.8),Math.atan2(At,-ot)])}}let F=(k,H,z,W)=>{let J=new vi(k.build(),z,H.length),it=new tn;return H.forEach((vt,yt)=>{it.position.set(vt[0],vt[1],vt[2]),it.rotation.set(0,vt[3],0),it.updateMatrix(),J.setMatrixAt(yt,it.matrix)}),J.castShadow=W,J.frustumCulled=!1,i.group.add(J),J},N=new Ze({vertexColors:!0,roughness:.7,metalness:.2});F(_,b,N,!1),i.lampMesh=F(v,M,N,!1),i.lamps=M}t(.45,"Planting trees"),await Ir();let gt=24,Bt=(_,v)=>Math.floor(_/gt)*8192+Math.floor(v/gt);function Rt(_,v,b,M){let F=Bt(_,v),N=i.colliders.get(F);N||i.colliders.set(F,N=[]),N.push([_,v,b,M?1:0])}i.collide=function(_,v,b,M){M.n=0;for(let F=-1;F<=1;F++)for(let N=-1;N<=1;N++){let k=i.colliders.get(Bt(_+F*gt,v+N*gt));if(k)for(let H of k){let z=_-H[0],W=v-H[1],J=Math.hypot(z,W),it=H[2]+b;if(J<it&&J>.001)return M.n++,M.x=z/J,M.z=W/J,M.pen=it-J,M.tree=H[3],!0}}return!1};let q=si(777),ut=new Qe,Pt=new Qe,B=new Qe,mt=new Qe,ft=new Qe,kt=new Qe;ut.cyl(0,0,0,.35,.22,4,6,"#5a3d27");for(let _=0;_<4;_++)ut.cyl(0,1.6+_*1.9,0,2.5-_*.5,.15,3.6,7,_%2?"#2e5a34":"#386840");Pt.cyl(0,0,0,.42,.3,3.6,6,"#6a4a2e"),Pt.blob(0,5.1,0,3,2.5,3,"#5d9a3c",1,8),Pt.blob(1.5,4,.8,2,1.6,2,"#4f8a35",2,7),Pt.blob(-1.3,4.2,-1,2.1,1.7,2.1,"#6aa845",3,7),B.cyl(0,0,0,.3,.2,7.5,6,"#8d7552");for(let _=0;_<7;_++){let v=_/7*ve;for(let b=0;b<3;b++){let M=.8+b*.9,F=7.4-b*.45;B.box(Math.cos(v)*M,F,Math.sin(v)*M,1.8,.07,.5,-v,"#3f8a3f")}}kt.cyl(0,0,0,.25,.2,1.2,5,"#5a3d27"),kt.cyl(0,1,0,1.15,.05,7.5,7,"#2c5c30"),mt.blob(0,.5,0,1,.75,1,"#5c9a3a",5,6),mt.blob(.7,.4,.3,.7,.55,.7,"#4a8a32",6,6),ft.blob(0,.5,0,1.4,1,1.2,"#8a857c",9,6,.35),ft.blob(1,.3,.4,.8,.6,.8,"#77726a",10,6,.35);let Ft=new Ze({vertexColors:!0,roughness:.92,metalness:0}),Gt={value:0};i.treeTime=Gt,Ft.onBeforeCompile=_=>{_.uniforms.uTime=Gt,_.vertexShader=`uniform float uTime;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`)},i.mats.tree=Ft;let $={pine:[ut,1],broad:[Pt,.9],palm:[B,1],cyp:[kt,1],bush:[mt,1],rock:[ft,1]},he=400,Et=new Map,ie=e==="low"?.45:e==="med"?.75:1;function re(_,v,b,M,F,N){let k=Math.floor((v+1650)/he),H=Math.floor((b+1650)/he),z=k*100+H,W=Et.get(z);W||Et.set(z,W={}),(W[_]=W[_]||[]).push([v,b,M,F,N])}let Nt=(_,v,b)=>{let M=Ht(_,v);return M.road>=0&&M.d<M.hw+b},ze=Math.round(14e3*ie),mn=0;for(let _=0;_<ze;_++){let v=(q()*2-1)*1550,b=(q()*2-1)*1550,M=It(v,b);if(M<1.6||Nt(v,b,8))continue;let F=!0;for(let it of i.plateaus)if(Qi(v-it.x,b-it.z)<it.r*.8&&q()<.96){F=!1;break}if(!F)continue;let N=It(v+3,b);if(Math.abs(N-M)/3>.7){q()<.5&&M>20&&re("rock",v,b,.8+q()*1.6,q()*ve,.8+q()*.4);continue}let H=n.fbm(v*.004+40,b*.004,3)*.5+.5,z=q(),W=null;if(M<11)z<.08*(1.2-M/11)?W="palm":z<.2&&(W="bush");else if(M<120){let it=dn(.42,.62,H);z<.62*it+.03?W=H>.55&&z<.18?"cyp":q()<.45?"pine":"broad":z<.62*it+.12?W="bush":z>.995&&(W="rock")}else M<230&&(z<.22*dn(230,120,M)+.02?W="pine":z>.97&&(W="rock"));if(!W)continue;let J=W==="bush"?.7+q()*.9:W==="rock"?.7+q()*1.8:.85+q()*.65;re(W,v,b,J,q()*ve,.82+q()*.3),mn++,W==="pine"||W==="broad"||W==="palm"||W==="cyp"?Rt(v,b,.55*J,!0):W==="rock"&&Rt(v,b,1.2*J,!1)}let Pn=(_,v,b)=>{for(let M of Ke){let F=_-M[0],N=v-M[1];if(Math.abs(F)>30||Math.abs(N)>30)continue;let k=Math.cos(M[4]),H=Math.sin(M[4]);if(Math.abs(F*k-N*H)<M[2]/2+b&&Math.abs(F*H+N*k)<M[3]/2+b)return!0}return!1};function ui(){let _=new tn,v=new Zt,b={};for(let[M,F]of Et)for(let N in F){let k=F[N].filter(W=>!Nt(W[0],W[1],1.6)&&!Pn(W[0],W[1],4)),[H]=$[N],z=new vi(b[N]||(b[N]=H.build()),Ft,k.length);k.forEach((W,J)=>{let[it,vt,yt,ot,At]=W;_.position.set(it,It(it,vt)-.15,vt),_.rotation.set(0,ot,0),_.scale.set(yt,yt*(.9+(At-.8)*.5),yt),_.updateMatrix(),z.setMatrixAt(J,_.matrix),v.setRGB(At,At*(.95+ot%1*.1),At*.95),z.setColorAt(J,v)}),z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),z.computeBoundingSphere(),z.castShadow=N!=="bush",z.receiveShadow=!1,i.group.add(z)}}i.treeCount=mn,t(.62,"Building the town"),await Ir();let En=qn(128,128,(_,v,b)=>{_.fillStyle="#fff",_.fillRect(0,0,v,b);for(let M=0;M<2;M++)for(let F=0;F<2;F++)_.fillStyle="#34445a",_.fillRect(14+M*56,22+F*56,34,34),_.fillStyle="#4a6080",_.fillRect(16+M*56,24+F*56,30,14),_.fillStyle="#e8e4da",_.fillRect(12+M*56,56+F*56-1,38,4)}),$n=qn(128,128,(_,v,b)=>{_.fillStyle="#000",_.fillRect(0,0,v,b);let M=si(3);for(let F=0;F<2;F++)for(let N=0;N<2;N++)M()<.55&&(_.fillStyle="#ffd68a",_.fillRect(16+F*56,24+N*56,30,30))}),xs=new Ze({vertexColors:!0,map:En,emissiveMap:$n,emissive:new Zt("#ffcf88"),emissiveIntensity:0,roughness:.85}),Si=new Ze({vertexColors:!0,roughness:.8});i.mats.windows=xs;let Vn=["#e9d3a8","#d9b88a","#e3a57a","#cfc2a8","#e8c9b0","#c9a37f","#efe3c6","#d98f6a"],ji=["#b4533a","#a64a34","#c0603f","#8c4030"];i.items.land=[];let Kn=new Qe,nn=new Qe,Ke=[];function Zn(_,v,b,M,F,N){{let At=Math.cos(N),Tt=Math.sin(N),pt=4;for(let Xt=-1;Xt<=1;Xt+=.5)for(let Wt=-1;Wt<=1;Wt+=.5){let te=Xt*(b/2+pt),Yt=Wt*(M/2+pt),Me=i.near(_+te*At+Yt*Tt,v-te*Tt+Yt*At);if(Me.road>=0&&Me.d<Me.hw+2.5)return!1}}let k=-1e9,H=1e9;{let At=Math.cos(N),Tt=Math.sin(N);for(let pt=-1;pt<=1;pt+=.5)for(let Xt=-1;Xt<=1;Xt+=.5){let Wt=pt*b/2,te=Xt*M/2,Yt=It(_+Wt*At+te*Tt,v-Wt*Tt+te*At);Yt>k&&(k=Yt),Yt<H&&(H=Yt)}}if(k-H>3.2)return!1;let z=k,W=F*3.3+.6,J=Vn[q()*Vn.length|0],it=ji[q()*ji.length|0],vt=H-.7,yt=z+W-.3;Kn.box(_,(vt+yt)/2,v,b,yt-vt,M,N,J,6.6),nn.roof(_,z+W-.35,v,b,M,2+q()*1.4,N,it,.45),Ke.push([_,v,b,M,N]);{let At=Math.cos(N),Tt=Math.sin(N),pt=(Yt,Me)=>[_+Yt*At+Me*Tt,v-Yt*Tt+Me*At],Xt=["#c9252b","#2f6fb0","#2e8b57","#e0a21b","#8a3cff"],Wt=Xt[q()*Xt.length|0];if(b>11&&F>=1)for(let Yt of[-1,1]){let[Me,fe]=pt(0,Yt*(M/2+.9));nn.box(Me,z+3.3,fe,b*.8,.22,1.9,N,Wt)}let te=pt(b*.22,M*.12);if(nn.box(te[0],z+W+.9,te[1],1.1,3.2,1.1,N,"#6b5a50"),F>=3){let Yt=pt(-b*.2,-M*.15);nn.box(Yt[0],z+W+.7,Yt[1],2.6,1.6,2.6,N,"#7d7f86"),nn.cyl(Yt[0]+2.4,z+W,Yt[1],1.1,1.1,2.2,10,"#9a7a52")}}let ot=Math.max(1,Math.round(Math.max(b,M)/8));for(let At=0;At<ot;At++){let Tt=(At+.5)/ot-.5,pt=Math.cos(N)*(b>=M?Tt*b:0)+Math.sin(N)*(b>=M?0:Tt*M),Xt=-Math.sin(N)*(b>=M?Tt*b:0)+Math.cos(N)*(b>=M?0:Tt*M);Rt(_+pt,v+Xt,Math.min(b,M)*.5+1.5,!1)}}{let _=Math.cos(l.rot),v=Math.sin(l.rot),b=(z,W)=>[l.x+z*_-W*v,l.z+z*v+W*_],M=[-D,-60,170,D],F=[-C,0,C];for(let z=0;z<M.length-1;z++)for(let W=0;W<F.length-1;W++){let J=M[z]+15,it=M[z+1]-15,vt=F[W]+15,yt=F[W+1]-15;for(let ot=J;ot<it-14;ot+=24+q()*8)for(let At of[vt+8,yt-8]){if(q()<.12)continue;let[Tt,pt]=b(ot+11,At);Zn(Tt,pt,16+q()*6,12+q()*5,1+(q()*4|0),-l.rot)}for(let ot=vt+28;ot<yt-30;ot+=24+q()*8)for(let At of[J+8,it-8]){if(q()<.15)continue;let[Tt,pt]=b(At,ot+11);Zn(Tt,pt,12+q()*4,16+q()*6,1+(q()*4|0),-l.rot)}if(q()<.7){let[ot,At]=b((J+it)/2,(vt+yt)/2);for(let Tt=0;Tt<5;Tt++){let pt=ot+(q()-.5)*30,Xt=At+(q()-.5)*20;re("broad",pt,Xt,.8+q()*.4,q()*ve,.9),Rt(pt,Xt,.6,!0)}}}let[N,k]=b(55,108),H=It(N,k);Kn.box(N,H+17,k,8,34,8,0,"#e4d4b2",8),nn.roof(N,H+34,k,8,8,7,0,"#9a3f2c",.6),nn.box(N,H+30.5,k,5,3,5,0,"#b8a888"),Rt(N,k,6,!1),i.items.tower=[N,k]}for(let _=0;_<26;_++)for(let v=0;v<30;v++){let b=q()*ve,M=300+q()*950,F=Math.cos(b)*M,N=Math.sin(b)*M,k=It(F,N);if(!(k<9||k>90||Nt(F,N,20))&&!i.plateaus.some(H=>Qi(F-H.x,N-H.z)<H.r+40)&&!(Math.abs(It(F+6,N)-k)>2||Math.abs(It(F,N+6)-k)>2)){Zn(F,N,11+q()*4,8+q()*3,1+(q()<.3?1:0),q()*ve);for(let H=0;H<4;H++)re("cyp",F+12+H*4,N+12,1,0,1);break}}{let _=Math.cos(l.rot),v=Math.sin(l.rot),b=(N,k)=>[l.x+N*_-k*v,l.z+N*v+k*_],M=[-D,-60,170,D],F=[-C,0,C];for(let N=0;N<3;N++)for(let k=0;k<2;k++){let H=M[N]+50,z=M[N+1]-50,W=F[k]+55,J=F[k+1]-55,it=N===1?1:0;for(let vt=H;vt<z-10;vt+=34+q()*8)for(let yt=W;yt<J-10;yt+=36+q()*8){if(q()<.15)continue;let[ot,At]=b(vt+8,yt+8);Math.hypot(ot-i.items.tower[0],At-i.items.tower[1])<26||Zn(ot,At,15+q()*8,14+q()*8,it?3+(q()*6|0):1+(q()*4|0),-l.rot)}}{let[N,k]=b(55,-108),H=It(N,k);nn.cyl(N,H,k,7.5,7.5,.9,24,"#bdb6a6"),nn.cyl(N,H+.9,k,6.4,6.4,.2,24,"#4a9bd0"),nn.cyl(N,H,k,1.6,1,3.6,12,"#cfc8b8"),nn.cyl(N,H+3.4,k,3.2,3.2,.4,16,"#cfc8b8"),nn.cyl(N,H+3.8,k,.5,.2,1.6,8,"#cfc8b8"),Rt(N,k,8.5,!1),i.items.land.push({id:"fountain",name:"Piazza della Fontana",x:N,z:k})}for(let N of i.roads)if(N.id.startsWith("town"))for(let k=4;k<N.m-2;k+=6){let H=N.pts[k],z=N.pts[(k+1)%N.m],W=z.x-H.x,J=z.z-H.z,it=Math.hypot(W,J)||1,vt=-J/it,yt=W/it,ot=N.width/2+4.2;for(let At of[-1,1]){let Tt=H.x+vt*ot*At,pt=H.z+yt*ot*At;Ke.some(Xt=>Math.abs(Xt[0]-Tt)<14&&Math.abs(Xt[1]-pt)<14&&(()=>{let Wt=Tt-Xt[0],te=pt-Xt[1],Yt=Math.cos(Xt[4]),Me=Math.sin(Xt[4]);return Math.abs(Wt*Yt-te*Me)<Xt[2]/2+1.5&&Math.abs(Wt*Me+te*Yt)<Xt[3]/2+1.5})())||(q()<.7?(re("broad",Tt,pt,.65+q()*.25,q()*ve,.9),Rt(Tt,pt,.5,!0)):nn.box(Tt,It(Tt,pt)+.5,pt,.5,.9,2.2,Math.atan2(vt,yt),"#6b4a2e"))}}}{let _=[.07,.19,.31,.46,.62,.78,.9];for(let v of _){let b=Math.floor(v*d.m),M=d.pts[b],F=d.pts[(b+3)%d.m],N=F.x-M.x,k=F.z-M.z,H=Math.hypot(N,k)||1,z=N/H,W=k/H,J=-M.x,it=-M.z,vt=Math.hypot(J,it)||1,yt=-W,ot=z;yt*J+ot*it<0&&(yt=-yt,ot=-ot);let At=Math.atan2(z,W),Tt=0;for(let pt=-4;pt<=4&&Tt<12;pt++)for(let Xt of[0,1]){let Wt=24+Xt*22+q()*6,te=M.x+z*pt*17+yt*Wt,Yt=M.z+W*pt*17+ot*Wt,Me=It(te,Yt);if(Me<4||Me>95||i.plateaus.some(Ne=>Qi(te-Ne.x,Yt-Ne.z)<Ne.r+30)||Math.abs(It(te+7,Yt)-Me)>2.4||Math.abs(It(te,Yt+7)-Me)>2.4||q()<.18)continue;let fe=Ke.length;Zn(te,Yt,8+q()*5,8+q()*4,1+(q()<.35?1:0),At+(q()-.5)*.25),Ke.length>fe&&(Tt++,q()<.6&&re("cyp",te+6,Yt+6,.9,0,1))}Tt>2&&i.items.land.push({id:"vil"+v,name:["Borgo Rosa","San Dueck","Porto Vecchio","Casa Mare","Le Dune","Villa Sole","Monte Alto"][_.indexOf(v)],x:M.x+yt*40,z:M.z+ot*40})}}{let _=new Qe;for(let J of[.14,.4,.68,.86]){let it=Math.floor(J*d.m),vt=d.pts[it],yt=d.pts[(it+3)%d.m],ot=yt.x-vt.x,At=yt.z-vt.z,Tt=Math.hypot(ot,At)||1,pt=ot/Tt,Xt=At/Tt,Wt=Math.atan2(pt,Xt),te=-Xt,Yt=pt;te*-vt.x+Yt*-vt.z<0&&(te=-te,Yt=-Yt);let Me=d.width/2+16,fe=vt.x+te*Me,Ne=vt.z+Yt*Me,ee=It(fe,Ne);if(ee<4||Math.abs(It(fe+8,Ne)-ee)>2||Math.abs(It(fe,Ne+8)-ee)>2)continue;let Ve=Math.cos(Wt),gn=Math.sin(Wt),He=(we,Ie)=>[fe+we*Ve+Ie*gn,Ne-we*gn+Ie*Ve];{let we=d.width/2,Ie=we+(Me-we)/2+4,Dn=vt.x+te*Ie,fi=vt.z+Yt*Ie;_.box(Dn,ee-1.2,fi,Me-we+8,2.9,24,Wt,"#4a4c52")}for(let[we,Ie]of[[-7,-3],[7,-3],[-7,3],[7,3]]){let[Dn,fi]=He(we,Ie);_.box(Dn,ee+2.6,fi,.5,5.2,.5,Wt,"#e8e8e8")}_.box(fe,ee+5.4,Ne,17,.5,9,Wt,"#e8e8e8"),_.box(fe,ee+5.75,Ne,17.2,.3,9.2,Wt,"#c9252b");for(let we of[-3.5,3.5]){let[Ie,Dn]=He(we,0);_.box(Ie,ee+.6,Dn,.9,1.2,1.8,Wt,"#d8d8d8"),_.box(Ie,ee+1,Dn,.95,.5,1.4,Wt,"#e0a21b")}{let[we,Ie]=He(0,11);_.box(we,ee+2,Ie,14,4,6,Wt,"#e9e1cc"),_.box(we,ee+4.2,Ie,14.6,.5,6.6,Wt,"#c9252b"),_.box(we,ee+1.4,Ie-0,12,1.6,.2+6.05,Wt,"#4a6a88"),Rt(we,Ie,6,!1)}{let[we,Ie]=He(-12,0);_.box(we,ee+5,Ie,.5,10,.5,Wt,"#555"),_.box(we,ee+10,Ie,3,3.4,.5,Wt,"#c9252b")}i.items.land.push({id:"gas"+J,name:"Stazione di servizio",x:fe,z:Ne})}let v=["puffs-tennis","boing-shampoo","grape-expectations","shirt-happens","duecks-cars"],b=18,M=b*640/1840,F={},N=new ua,k=[4,2,0,3,1],H=J=>F[J]||(F[J]=(()=>{let it=N.load(new URL("img/billboards/"+J+".webp",document.baseURI).href);return it.colorSpace=In,it.anisotropy=8,new Ze({map:it,emissiveMap:it,emissive:16777215,emissiveIntensity:.55,roughness:.85,metalness:0})})()),z=0;for(let J=0;J<18;J++){let it=(J+.37)/18,vt=Math.floor(it*d.m),yt=d.pts[vt],ot=d.pts[(vt+3)%d.m],At=ot.x-yt.x,Tt=ot.z-yt.z,pt=Math.hypot(At,Tt)||1,Xt=At/pt,Wt=Tt/pt,te=-Wt,Yt=Xt;q()<.5&&(te=-te,Yt=-Yt);let Me=d.width/2+15+q()*3,fe=yt.x+te*Me,Ne=yt.z+Yt*Me,ee=It(fe,Ne);if(ee<3||Nt(fe,Ne,8))continue;q();let Ve=Math.cos(.45),gn=Math.sin(.45),He=-Xt*Ve-te*gn,we=-Wt*Ve-Yt*gn,Ie=Math.atan2(He,we),Dn=we,fi=-He,pi=[-1,1].map(ri=>It(fe+Dn*b/2*ri,Ne+fi*b/2*ri));if(Math.abs(pi[0]-ee)>4||Math.abs(pi[1]-ee)>4||Nt(fe+Dn*b/2,Ne+fi*b/2,6)||Nt(fe-Dn*b/2,Ne-fi*b/2,6))continue;let Ha=Math.max(ee,pi[0],pi[1]),vs=Ha+5.2+M/2,Ga=v[k[z%5]%5];z++;for(let ri of[-1,1]){let Ti=fe+Dn*5.6*ri,Nr=Ne+fi*5.6*ri;_.box(Ti,(vs-M/2+It(Ti,Nr)-1)/2,Nr,.55,vs-M/2-It(Ti,Nr)+1,.55,Ie,"#3b3e46")}_.box(fe,vs,Ne,b+.9,M+.9,.5,Ie,"#23262c"),_.box(fe,vs-M/2-.55,Ne,b+.9,.3,1.4,Ie,"#4a4d55");for(let ri of[1,-1]){let Ti=new le(new Bn(b,M),H(Ga));Ti.position.set(fe+He*.27*ri,vs,Ne+we*.27*ri),Ti.rotation.y=Ie+(ri>0?0:Math.PI),i.group.add(Ti)}Rt(fe,Ne,1.2,!1)}{let J=Math.PI*.55,it=1700;for(;it>300&&!(r(Math.cos(J)*it,Math.sin(J)*it)>=1);it-=3);let vt=Math.cos(J)*(it-60),yt=Math.sin(J)*(it-60),ot=J+Math.PI/2,At=["#c9252b","#2f6fb0","#e0a21b","#2e8b57","#d8d8d0","#8a3cff"],Tt=Math.cos(ot),pt=Math.sin(ot),Xt=(te,Yt)=>[vt+te*Tt+Yt*pt,yt-te*pt+Yt*Tt],Wt=It(vt,yt);if(Wt>1&&!Nt(vt,yt,40)){for(let Me=0;Me<6;Me++)for(let fe=0;fe<3;fe++){let Ne=(q()*3|0)+1;for(let ee=0;ee<Ne;ee++){let[Ve,gn]=Xt(Me*6.4-16,fe*2.9-8);_.box(Ve,Wt+1.4+ee*2.7,gn,6.1,2.6,2.5,ot,At[q()*At.length|0])}}Rt(...Xt(0,-6),14,!1);for(let Me of[-1,1]){let[fe,Ne]=Xt(-22,Me*9);_.box(fe,Wt+9,Ne,1,18,1,ot,"#f2c230")}let[te,Yt]=Xt(-22,0);_.box(te,Wt+18,Yt,1.2,1.2,28,ot+Math.PI/2,"#f2c230"),i.items.land.push({id:"harbour",name:"Porto Container",x:vt,z:yt})}}let W=new le(_.build(),new Ze({vertexColors:!0,roughness:.7}));W.castShadow=!0,W.receiveShadow=!0,i.group.add(W)}let wi=new le(Kn.build(),xs);wi.castShadow=!0,wi.receiveShadow=!0,i.group.add(wi),Si.side=Cn;let xn=new le(nn.build(),Si);xn.castShadow=!0,i.group.add(xn),ui(),t(.75,"Raising landmarks"),await Ir();let sn=new Qe,Dr=[];{let v=1700;for(;v>300&&!(r(Math.cos(.25)*v,Math.sin(.25)*v)>=5);v-=3);let b=Math.cos(.25)*(v-6),M=Math.sin(.25)*(v-6),F=Math.max(It(b,M),3);for(let N=0;N<6;N++)sn.cyl(b,F+N*6.5,M,5.2-N*.42,4.8-N*.42,6.5,12,N%2?"#f4f4f0":"#c9252b");sn.cyl(b,F+39,M,4.2,4.2,1,12,"#2a2a30"),sn.cyl(b,F+40,M,2.6,2.6,4,12,"#ffe9a0"),sn.cyl(b,F+44,M,4,.2,2.4,12,"#c9252b"),Rt(b,M,5.5,!1),i.items.lighthouse=[b,F+42,M],i.items.land.push({id:"lighthouse",name:"The Lighthouse",x:b,z:M})}{let _=0,v=0,b=-1;for(let F=0;F<4e3;F++){let N=(q()-.5)*700,k=(q()-.5)*700,H=r(N,k);H>b&&(b=H,_=N,v=k)}let M=b;for(let F=0;F<10;F++){let N=6-F*.45;sn.box(_,M+F*5+2.5,v,N,5,N,0,F%2?"#dcdcdc":"#c9252b")}sn.cyl(_,M+50,v,.4,.1,14,6,"#aaaaaa"),sn.box(_+6,M+1.5,v,7,3,7,.3,"#8a8478"),Rt(_,v,4,!1),i.items.tower2=[_,M+62,v],i.items.land.push({id:"summit",name:"Monte Dueck summit",x:_,z:v}),i.items.summit=[_,M,v]}for(let _=0;_<400;_++){let v=q()*ve,b=500+q()*600,M=Math.cos(v)*b,F=Math.sin(v)*b,N=It(M,F);if(!(N<25||N>80||Nt(M,F,25)||Math.abs(It(M+8,F)-N)>3)){sn.cyl(M,N,F,4.2,2.6,11,10,"#efe6d2"),sn.cyl(M,N+11,F,3.2,.1,3.2,10,"#8c4030"),Rt(M,F,4.5,!1),i.items.windmill=[M,N+9,F],i.items.land.push({id:"windmill",name:"Il Mulino",x:M,z:F});break}}{for(let N=0;N<600;N++){let k=q()*ve,H=700+q()*400,z=Math.cos(k)*H,W=Math.sin(k)*H,J=It(z,W);if(!(J<30||J>70||Nt(z,W,30)||Math.abs(It(z+14,W)-J)>2||Math.abs(It(z,W+14)-J)>2)){Zn(z,W,26,14,3,.4),sn.box(z+17,J+1,W+6,8,2,8,.4,"#8f8a80"),i.items.land.push({id:"villa",name:"Villa Dueck",x:z,z:W});break}}let _=Math.PI*.55,v=1700;for(;v>300&&!(r(Math.cos(_)*v,Math.sin(_)*v)>=1);v-=3);let b=Math.cos(_)*v,M=Math.sin(_)*v,F=Math.atan2(Math.sin(_),Math.cos(_));for(let N=0;N<14;N++)sn.box(b+Math.cos(_)*N*3,1,M+Math.sin(_)*N*3,3,.4,5,-F+Math.PI/2,"#8a6a46"),N%3===0&&sn.cyl(b+Math.cos(_)*N*3+2,-1,M+Math.sin(_)*N*3+2,.3,.3,3,6,"#5a432c");i.items.land.push({id:"pier",name:"Il Molo",x:b,z:M})}let Fi=new le(sn.build(),new Ze({vertexColors:!0,roughness:.75}));if(Fi.castShadow=!0,Fi.receiveShadow=!0,i.group.add(Fi),i.items.windmill){let _=new Qe;for(let N=0;N<4;N++){let k=N*Math.PI/2;_.box(Math.cos(k)*5,Math.sin(k)*5,0,1.2,9,.15,0,"#f3ecd8")}let v=new le(_.build(),new Ze({vertexColors:!0})),[b,M,F]=i.items.windmill;v.position.set(b,M,F+3.4),i.group.add(v),i.windmillBlades=v}{let _=new Qe,v=A.pts[0],b=A.pts[3],M=b.x-v.x,F=b.z-v.z,N=Math.atan2(M,F),k=A.ys[0],H=Math.cos(N),z=-Math.sin(N),W=A.width/2+3;for(let Tt of[-1,1])_.box(v.x+H*W*Tt,k+4.5,v.z+z*W*Tt,1.2,9,1.2,N,"#2a2d34");_.box(v.x,k+9.2,v.z,W*2+1.2,1.8,1.4,N,"#c9252b"),_.box(v.x,k+8.2,v.z,W*2+1,.4,1.2,N,"#f4f4f0");for(let Tt=0;Tt<3;Tt++){let pt=A.pts[12+Tt*9].x,Xt=A.pts[12+Tt*9].z}let J=A.pts[10],it=A.pts[11],vt=Math.atan2(it.x-J.x,it.z-J.z),yt=Math.cos(vt),ot=-Math.sin(vt);for(let Tt=0;Tt<6;Tt++)_.box(J.x+yt*(-W-12-Tt*2.2),k+1+Tt*1.3,J.z+ot*(-W-12-Tt*2.2),2.2,2+Tt*1.3,46,vt,Tt%2?"#2f5fa8":"#c9252b");let At=new le(_.build(),new Ze({vertexColors:!0,roughness:.6}));At.castShadow=!0,i.group.add(At),i.startGantry=[v.x,k,v.z];for(let Tt=0;Tt<6;Tt++)for(let pt=0;pt<46;pt+=2);Rt(J.x+yt*(-W-16),J.z+ot*(-W-16),6,!1)}let _s=(()=>{let v=new Float32Array(65536),b=sc(31);for(let H=0;H<256;H++)for(let z=0;z<256;z++){let W=z/256*ve,J=H/256*ve;v[H*256+z]=b.fbm(Math.cos(W)*2.2+5,Math.sin(W)*2.2+Math.cos(J)*2.2,4)+b.fbm(Math.sin(J)*2.6,Math.cos(J)*2.6+Math.sin(W)*1.7,3)*.6}let M=document.createElement("canvas");M.width=M.height=256;let F=M.getContext("2d"),N=F.createImageData(256,256);for(let H=0;H<256;H++)for(let z=0;z<256;z++){let W=v[H*256+(z+1)%256]-v[H*256+(z+256-1)%256],J=v[(H+1)%256*256+z]-v[(H+256-1)%256*256+z],it=Math.hypot(W*6,J*6,1),vt=(H*256+z)*4;N.data[vt]=(W*6/it*.5+.5)*255,N.data[vt+1]=(J*6/it*.5+.5)*255,N.data[vt+2]=(1/it*.5+.5)*255,N.data[vt+3]=255}F.putImageData(N,0,0);let k=new Rs(M);return k.wrapS=k.wrapT=as,k.repeat.set(220,220),k.anisotropy=8,k})(),Oi=_s.clone();Oi.repeat.set(70,70),Oi.needsUpdate=!0;let di=new ls({color:744568,roughness:.12,metalness:.05,transparent:!0,opacity:.86,normalMap:_s,normalScale:new Qt(.45,.45),envMapIntensity:1.4,clearcoat:.6,clearcoatRoughness:.15}),Qn=new le(new Bn(14e3,14e3),di);Qn.rotation.x=-Math.PI/2,Qn.position.y=rc,Qn.receiveShadow=!0,i.group.add(Qn),i.sea=Qn,i.mats.sea=di,i.seaTex=[_s,Oi];let E=new le(new Bn(14e3,14e3),new an({color:535360}));E.rotation.x=-Math.PI/2,E.position.y=-60,i.group.add(E),t(.9,"Placing the events"),await Ir();{let _=Math.floor(d.m*.285),v=d.pts[_],b=d.pts[_+3];i.spawn={x:v.x,z:v.z,yaw:Math.atan2(b.x-v.x,b.z-v.z)}}i.size=jt,i.near=Ht;{let _={};for(let[v,b]of i.colliders){let M=b.filter(F=>{let N=i.near(F[0],F[1]);return!(N.road>=0&&N.d<N.hw+F[2]+2.2)});M.length?_[v]=M:i.colliders.delete(v),M.length&&i.colliders.set(v,M)}}return i.addCollider=Rt,i}var en=s=>new Zt(s),p_="varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }",m_=`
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
}`;function ef(s,t){let e={uSun:{value:new Y(0,1,0)},uMoon:{value:new Y(0,-1,0)},uZen:{value:en("#2f6fc4")},uHor:{value:en("#9cc7ee")},uCloudLit:{value:en("#ffffff")},uCloudDark:{value:en("#8a94a8")},uSunCol:{value:en("#fff1d0")},uNight:{value:0},uTime:{value:0},uCloud:{value:.3},uRain:{value:0}},n=new hn({uniforms:e,vertexShader:p_,fragmentShader:m_,side:bn,depthWrite:!1,depthTest:!1,fog:!1}),i=new le(new xr(900,32,16),n);i.frustumCulled=!1,i.renderOrder=-10,s.add(i);let r=new Ts,a=new le(new xr(100,32,16),n);r.add(a);let o=new Er(t),l=null,c="",h={night:[en("#03050d"),en("#080d1c")],dusk:[en("#27386a"),en("#ff8a52")],day:[en("#2a68c0"),en("#a6cdf0")]};function f(p,u,d,x,g,m){e.uTime.value+=x;let w=(p-6)/24*ve,I=Math.cos(w),A=Math.sin(w),D=new Y(I*.82,A,I*.57).normalize(),C=D.y;e.uSun.value.copy(D),e.uMoon.value.copy(D).multiplyScalar(-1);let y=dn(-.06,.32,C),R=ce(1-Math.abs(C-.02)/.2,0,1),G=1-dn(-.22,.02,C),P=new Zt().copy(h.night[0]).lerp(h.dusk[0],1-G).lerp(h.day[0],y),V=new Zt().copy(h.night[1]).lerp(h.dusk[1],ce(1-G,0,1)*(1-y*.55)).lerp(h.day[1],y);V.lerp(en("#ff7f45"),R*.45*(1-d*.7));let X=en("#7d8794").multiplyScalar(.25+.75*y);P.lerp(X,d*.75),V.lerp(X.clone().multiplyScalar(1.15),d*.8),e.uZen.value.copy(P),e.uHor.value.copy(V),e.uNight.value=G,e.uCloud.value=u,e.uRain.value=d,e.uSunCol.value.copy(en("#ffe6b8")).lerp(en("#ff9a55"),ce(1-C*3.2,0,1)),e.uCloudLit.value.copy(en("#ffffff")).lerp(en("#ffb27a"),R*.8).multiplyScalar(.15+.85*y+.12*G),e.uCloudDark.value.copy(en("#7e889c")).lerp(en("#6a4a5a"),R*.5).multiplyScalar(.12+.88*y+.05*G),i.position.copy(g);let Q=Math.round(p*3)+"|"+Math.round(d*4)+"|"+Math.round(u*3);if(m||Q!==c){c=Q;let O=l;l=o.fromScene(r,0,.1,400),s.environment=l.texture,O&&O.dispose()}return{sun:D,e:C,day:y,dusk:R,night:G,zen:P,hor:V}}return{update:f,uniforms:e,dome:i}}function nf(s,t,e){let n=new ga(16777215,3);n.castShadow=e!=="low";let i=e==="high"?3072:2048;n.shadow.mapSize.set(i,i);let r=n.shadow.camera;r.left=-75,r.right=75,r.top=75,r.bottom=-75,r.near=1,r.far=520,n.shadow.bias=-4e-4,n.shadow.normalBias=.06,n.shadow.radius=2.4,s.add(n),s.add(n.target);let a=new da(11192575,4866096,.35);s.add(a),s.fog=new Qr(10274798,150,2600),t.shadowMap.enabled=e!=="low",t.shadowMap.type=Ds;let o=150/i,l=new Y;function c(h,f,p){let u=h.e>-.1,d=u?h.sun:h.sun.clone().multiplyScalar(-1),x=3.4*dn(-.04,.3,h.e)*(1-f*.65),g=.95*h.night*(1-f*.4);n.intensity=Math.max(x,g)+1e-4,n.color.copy(en("#fff0d6")).lerp(en("#ff9d5c"),ce(1-h.e*3.4,0,1)*(u?1:0)).lerp(en("#ff7a3a"),ce(1-h.e*7,0,1)*(u?.6:0)).lerp(en("#9db6ff"),h.night*.8),l.copy(p),l.x=Math.round(l.x/o)*o,l.z=Math.round(l.z/o)*o,l.y=Math.round(l.y/o)*o,n.target.position.copy(l),n.position.copy(l).addScaledVector(d,260),n.target.updateMatrixWorld(),a.intensity=(.2+.42*h.day)*(1-f*.2)+.4*h.night+.25*h.dusk,a.color.copy(h.zen).lerp(en("#ffffff"),.45*(1-h.dusk)).lerp(en("#ff9a6a"),h.dusk*.55),a.groundColor.copy(en("#4a4030")).lerp(en("#6a3a24"),h.dusk*.6).multiplyScalar(.4+.6*h.day),s.environmentIntensity=.4+.85*h.day*(1-f*.35)+.55*h.night+.2*h.dusk,s.fog.color.copy(h.hor),s.fog.near=ke(150,40,f),s.fog.far=ke(2600,700,f)*(.75+.25*h.day),t.toneMappingExposure=.9+.2*h.day+.25*h.night+.1*h.dusk}return{update:c,sun:n,hemi:a}}var g_=`
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`,x_="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }",za=class{constructor(t,e,n){this.max=e,this.n=0,this.head=0,this.pos=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max_=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e);let i=new Je;i.setAttribute("position",new je(this.pos,3).setUsage(ms)),i.setAttribute("aSize",new je(this.size,1).setUsage(ms)),i.setAttribute("aAlpha",new je(this.alpha,1).setUsage(ms)),i.setAttribute("aColor",new je(this.color,3).setUsage(ms)),this.uniforms={uScale:{value:600}},this.mat=new hn({uniforms:this.uniforms,vertexShader:g_,fragmentShader:x_,transparent:!0,depthWrite:!1,blending:n?zn:fs}),this.pts=new ia(i,this.mat),this.pts.frustumCulled=!1,this.geo=i,t.add(this.pts),this.life.fill(0)}emit(t,e,n,i,r,a,o,l,c,h,f,p=0,u=1){let d=this.head;this.head=(this.head+1)%this.max,this.pos[d*3]=t,this.pos[d*3+1]=e,this.pos[d*3+2]=n,this.vel[d*3]=i,this.vel[d*3+1]=r,this.vel[d*3+2]=a,this.life[d]=o,this.max_[d]=o,this.s0[d]=l,this.s1[d]=c,this.a0[d]=f,this.grav[d]=p,this.drag[d]=u,this.color[d*3]=h[0],this.color[d*3+1]=h[1],this.color[d*3+2]=h[2]}update(t,e,n){this.uniforms.uScale.value=n*.5/Math.tan(e*Math.PI/180/2);for(let i=0;i<this.max;i++){if(this.life[i]<=0){this.alpha[i]=0,this.size[i]=0;continue}this.life[i]-=t;let r=1-this.life[i]/this.max_[i],a=Math.pow(this.drag[i],t*60);this.vel[i*3]*=a,this.vel[i*3+1]=this.vel[i*3+1]*a-this.grav[i]*t,this.vel[i*3+2]*=a,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=ke(this.s0[i],this.s1[i],r),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8+.2)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}},ac=class{constructor(t,e=1600){this.max=e,this.head=0,this.p=new Float32Array(e*4*3),this.c=new Float32Array(e*4*4);let n=[];for(let r=0;r<e;r++){let a=r*4;n.push(a,a+1,a+2,a+1,a+3,a+2)}let i=new Je;i.setAttribute("position",new je(this.p,3).setUsage(ms)),i.setAttribute("color",new je(this.c,4).setUsage(ms)),i.setIndex(n),this.geo=i,this.mesh=new le(i,new an({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh),this.last={}}mark(t,e,n,i,r,a,o,l){let c=this.last[t];if(!c){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}if(Math.hypot(e-c.x,i-c.z)<.25)return;if(Math.hypot(e-c.x,i-c.z)>6){this.last[t]={x:e,y:n,z:i,hx:r,hz:a};return}let h=this.head,f=h*12,p=h*16;this.head=(h+1)%this.max;let u=-c.hz*o,d=c.hx*o,x=-a*o,g=r*o;this.p.set([c.x-u,c.y+.04,c.z-d,c.x+u,c.y+.04,c.z+d,e-x,n+.04,i-g,e+x,n+.04,i+g],f);for(let m=0;m<4;m++)this.c[p+m*4]=.02,this.c[p+m*4+1]=.02,this.c[p+m*4+2]=.03,this.c[p+m*4+3]=l;this.last[t]={x:e,y:n,z:i,hx:r,hz:a},this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}release(t){delete this.last[t]}};function sf(s,t=2600){let e=new Float32Array(t*6),n=new Float32Array(t*2),i=si(5);for(let c=0;c<t;c++){let h=i()*44,f=i()*44,p=i()*44;e.set([h,f,p,h,f,p],c*6),n[c*2]=0,n[c*2+1]=1}let r=new Je;r.setAttribute("position",new je(e,3)),r.setAttribute("aEnd",new je(n,1));let a={uTime:{value:0},uCam:{value:new Y},uRain:{value:0},uVel:{value:new Y}},o=new hn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:"uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }"}),l=new na(r,o);return l.frustumCulled=!1,l.visible=!1,s.add(l),{lines:l,update(c,h,f,p){a.uTime.value=c,a.uCam.value.copy(h),a.uRain.value=f,a.uVel.value.copy(p),l.visible=f>.03}}}function af(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Je;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<s.length;++p){let u=s[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=s[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=rf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][p]);let d=rf(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function rf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new je(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let x=h.getComponent(p,d);o.setComponent(p+f,d,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Hn=[{id:"pico",name:"Pico",kind:"City hatch",speed:38,acc:9,grip:1,gk:7.5,drift:.9,brake:28,price:[0,0],L:3.7,W:1.74,H:1,cab:.56,cabLen:1.9,hood:.7,tail:.88,wheel:.31,spoiler:0,color:"#f2c230"},{id:"vento",name:"Vento",kind:"Sport coupe",speed:52,acc:14,grip:1.05,gk:8.5,drift:1,brake:31,price:[4e3,240],L:4.2,W:1.82,H:.98,cab:.5,cabLen:1.75,hood:.78,tail:.84,wheel:.33,spoiler:1,color:"#d63a3a"},{id:"drago",name:"Drago",kind:"Muscle drifter",speed:60,acc:19,grip:.9,gk:7,drift:1.35,brake:31,price:[2e4,900],L:4.7,W:1.9,H:1.02,cab:.5,cabLen:1.8,hood:.88,tail:.72,wheel:.35,spoiler:2,color:"#e8641c"},{id:"fulmine",name:"Fulmine",kind:"Super GT",speed:72,acc:23,grip:1.18,gk:10,drift:.95,brake:36,price:[8e4,2800],L:4.5,W:1.94,H:.92,cab:.44,cabLen:1.6,hood:.85,tail:.8,wheel:.35,spoiler:3,color:"#2f6bff"},{id:"spettro",name:"Spettro",kind:"Hypercar",speed:84,acc:27,grip:1.25,gk:11,drift:.85,brake:40,price:[4e5,9e3],L:4.6,W:2,H:.86,cab:.4,cabLen:1.45,hood:.92,tail:.74,wheel:.36,spoiler:4,color:"#14e0b8"}],lf=["#f2c230","#d63a3a","#e8641c","#2f6bff","#14e0b8","#f4f4f4","#18181c","#8a3cff","#ff4fa3","#3aa84a","#9aa4b2","#0b2a6b"],cf=[{id:"eng",name:"Engine",desc:"+7% power & top speed per level"},{id:"tyr",name:"Tyres",desc:"+8% grip per level"},{id:"nit",name:"Nitro",desc:"+30% tank & stronger boost per level"}],ka=s=>({eng:1+.07*(s[0]||0),tyr:1+.08*(s[1]||0),nit:1+.3*(s[2]||0)}),kh=(s,t)=>s.speed*ka(t||[]).eng;var fn={};function __(){if(fn.ok)return fn;let s=(e,n)=>{let i=new ei(e,e,n,22,1);return i.rotateZ(Math.PI/2),i};fn.tireM=new Ze({color:1381655,roughness:.92,metalness:0}),fn.rimM=new Ze({color:9344931,roughness:.32,metalness:.85,envMapIntensity:.9}),fn.discM=new Ze({color:526346,roughness:.5,metalness:.4}),fn.glassM=new ls({color:659480,roughness:.06,metalness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}),fn.trimM=new ca({vertexColors:!0}),fn.headM=new an({color:new Zt(1.6,1.55,1.3),toneMapped:!1}),fn.arch=new an({color:328966}),fn.wg={};let t=(e,n,i=30)=>{let r=e.map(([o,l])=>new Qt(o,l*n));n<0&&r.reverse();let a=new oa(r,i);return a.rotateZ(-Math.PI/2),a};return fn.getWheel=(e,n,i,r)=>{let a=e+"|"+n+"|"+i+"|"+r;if(fn.wg[a])return fn.wg[a];let o=e*.64,l=n/2,c=t([[o*.98,-l*.92],[e*.8,-l*1.02],[e*.93,-l*.95],[e*.985,-l*.62],[e,-l*.25],[e,l*.25],[e*.985,l*.62],[e*.93,l*.95],[e*.8,l*1.02],[o*.98,l*.92]],i),f=[t([[o*1.02,-l*.7],[o*1.03,l*.95],[o*.98,l*1],[o*.9,l*.92],[o*.86,l*.4],[o*.3,l*.55],[o*.16,l*.75],[.001,l*.78]],i,28)],p=r?5:6;for(let g=0;g<p;g++){let m=new Yi(l*.34,o*.82,o*(r?.2:.14));m.translate(i*l*.72,o*.5,0),m.rotateX(g/p*ve),f.push(m)}let u=new ei(o*.2,o*.2,l*.3,14);u.rotateZ(Math.PI/2),u.translate(i*l*.9,0,0),f.push(u);let d=af(f.map(g=>{let m=g.index?g.toNonIndexed():g;return m.deleteAttribute("uv"),m})),x=new ei(o*.82,o*.82,.035,26);return x.rotateZ(Math.PI/2),x.translate(-i*l*.1,0,0),fn.wg[a]={tire:c,rim:d,disc:x},fn.wg[a]},fn.rubber=new Ze({color:1710620,roughness:.9,metalness:0}),fn.alloy=new Ze({color:12173514,roughness:.22,metalness:.95,side:Cn}),fn.caliper=new Ze({color:14163996,roughness:.5,metalness:.2}),fn.discM=new Ze({color:5593182,roughness:.45,metalness:.8}),fn.archIn=new an({color:328966,side:bn}),fn.glow=qn(128,128,(e,n,i)=>{let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.45,"rgba(255,255,255,0.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)},{repeat:!1}),fn.beam=qn(64,128,(e,n,i)=>{let r=e.createLinearGradient(0,i,0,0);r.addColorStop(0,"rgba(255,245,215,0.9)"),r.addColorStop(.4,"rgba(255,240,200,0.25)"),r.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=e.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=a,e.fillRect(0,0,n,i)},{repeat:!1}),fn.ok=!0,fn}function lc(s,t,e={}){let n=__(),i=new Ln,r=s.L,a=r/2,o=s.W/2,l=s.H,c=s.wheel,h=.27,f=!!e.ghost,p=f?new an({color:6746367,transparent:!0,opacity:.38,depthWrite:!1}):new ls({color:new Zt(t).multiplyScalar(.92),metalness:.35,roughness:.5,clearcoat:0}),u=c*.86,d=l*.56,x=s.spoiler>=3,g=(Vt,se,jt)=>{let Pe=(ye,Se,Te,De)=>{let Re=se[ye],zt=se[Se],Ce=se[Te],xe=se[De],Z=zt[0]-Re[0],Mn=zt[1]-Re[1],Xe=zt[2]-Re[2],Ge=xe[0]-Re[0],lt=xe[1]-Re[1],de=xe[2]-Re[2],Kt=Mn*de-Xe*lt,ne=Xe*Ge-Z*de,L=Z*lt-Mn*Ge,T=Math.hypot(Kt,ne,L)||1;Kt/=T,ne/=T,L/=T;let tt=(Re[0]+Ce[0])/2,Lt=(Re[1]+Ce[1])/2,gt=(Re[2]+Ce[2])/2,Bt=se.reduce((Pt,B)=>Pt+B[0],0)/8,Rt=se.reduce((Pt,B)=>Pt+B[1],0)/8,q=se.reduce((Pt,B)=>Pt+B[2],0)/8;(tt-Bt)*Kt+(Lt-Rt)*ne+(gt-q)*L<0&&(Kt=-Kt,ne=-ne,L=-L,[Se,De]=[De,Se]);let ut=[ye,Se,Te,De].map(Pt=>Vt.vert(se[Pt][0],se[Pt][1],se[Pt][2],Kt,ne,L,jt));Vt.quad(ut[0],ut[1],ut[2],ut[3])};Pe(0,1,2,3),Pe(4,5,6,7),Pe(0,1,5,4),Pe(1,2,6,5),Pe(2,3,7,6),Pe(3,0,4,7)},m=(Vt,se,jt,Pe,ye,Se,Te,De,Re=0)=>[[-jt,Te,Vt],[jt,Te,Vt],[jt,Te,se],[-jt,Te,se],[-Se,De,Pe],[Se,De,Pe],[Se,De,ye],[-Se,De,ye]],w=new Qe,I="#ffffff";g(w,m(-a,a,o*.98,-a,a-.07,o*.94,u,d),I),g(w,m(a*.35,a,o*.97,a*.35,a-.05,o*.9,d-.02,d+.05-(x?.12:.03)),I);let A=-a*.08-(x?.1:0),D=s.cabLen/2,C=l,y=d+.04,R=new Qe;g(R,m(A-D-.18,A+D+.42,o*.9,A-D+.12,A+D-.28-(x?.25:0),o*.74,y,C),"#0d1118");let P=new Qe;P.box(0,C+.025,A-.05-(x?.05:0),o*1.42,.06,A+D-.28-(x?.25:0)-(A-D+.12)+.28,0,I);let V=new le(w.build(),p);V.geometry.deleteAttribute("color"),V.castShadow=!f,i.add(V);let X=new le(R.build(),f?p:n.glassM);X.geometry.deleteAttribute("color"),X.castShadow=!f,i.add(X);let Q=new le(P.build(),p);Q.geometry.deleteAttribute("color"),Q.castShadow=!f,i.add(Q);let O=f?p:n.trimM,j=new Qe,rt="#0e0f12",nt="#2a2d33",Mt="#b8bec8",at=d;j.box(0,u+.05,a-.06,o*1.96,.13,.16,0,rt),j.box(0,u+.08,-a+.06,o*1.96,.16,.16,0,rt),j.box(0,u-.02,a+.02,o*1.9,.05,.3,0,nt),j.box(0,u+.04,0,o*2,.1,r*.78,0,rt),j.box(0,d-.17,a+.005,o*.8,.16,.04,0,nt);for(let Vt=0;Vt<3;Vt++)j.box(0,d-.2+Vt*.05,a+.025,o*.7,.012,.01,0,Mt);for(let Vt of[-1,1])j.box(Vt*o*.7,u+.05,-a-.05,.12,.12,.2,0,Mt),j.box(Vt*(o*.88+.06),y+.02,A+D*.82,.13,.1,.17,0,rt);if(s.spoiler>=1){let Vt=s.spoiler===1?.12:.34+.04*s.spoiler,se=o*(s.spoiler===1?1.5:1.9);for(let jt of[-1,1])j.box(jt*o*.62,d+Vt*.45,-a+.3,.07,Vt,.18,0,rt);j.box(0,d+Vt*.9,-a+.3,se,.05,.3,0,rt)}let xt=new le(j.build(),O);i.add(xt);let wt=new Qe;for(let Vt of[-1,1])wt.box(Vt*o*.66,d-.07,a+.012,o*.5,.075,.05,0,I),wt.box(Vt*o*.66,d-.17,a+.01,o*.34,.03,.05,0,I);x&&wt.box(0,d-.07,a+.015,o*.5,.025,.04,0,I);let Ut=new le(wt.build(),f?p:n.headM);i.add(Ut);let dt=f?p:new an({color:new Zt(.7,.02,.02),toneMapped:!1}),st=new Qe;st.box(0,d-.05,-a-.012,o*1.7,.06,.04,0,I);for(let Vt of[-1,1])st.box(Vt*o*.72,d-.12,-a-.012,o*.46,.1,.04,0,I);let _t=new le(st.build(),dt);i.add(_t);let Ct=new Qe;Ct.box(0,u+.26,-a-.02,.4,.1,.02,0,"#e8e8e8"),i.add(new le(Ct.build(),O));let bt=[];if(!f){let Vt=(jt,Pe,ye,Se,Te,De,Re,zt)=>{let Ce=new le(new Bn(ye,Se),new an({map:jt,color:Pe,transparent:!0,opacity:0,depthWrite:!1,blending:zn,toneMapped:!1,side:Cn,fog:!1}));return Ce.position.set(Te,De,Re),Ce.rotation.set(zt,0,0),Ce.renderOrder=3,i.add(Ce),Ce},se=new Zt(t).multiplyScalar(1.6);bt.push([Vt(n.glow,se,o*2.9,r*1.25,0,.07,0,-Math.PI/2),.75]);for(let jt of[-1,1])bt.push([Vt(n.beam,new Zt(1,.96,.82),2.6,15,jt*o*.58,.55,a+7.2,-Math.PI/2),.5]),bt.push([Vt(n.glow,new Zt(1,.95,.8),1.2,1.2,jt*o*.62,at-.36,a+.2,0),.8]),bt.push([Vt(n.glow,new Zt(1,.08,.05),1.4,.9,jt*o*.7,at-.15,-a-.15,0),.9,1])}let St=[],Ht=r*.34,ge=o*.99-h*.5+.09;for(let Vt of[1,-1])for(let se of[1,-1]){let jt=se*Ht*(se>0?1.04:1),Pe=new Ln,ye=new Ln;Pe.position.set(Vt*ge,c,jt),Pe.add(ye);let Se=n.getWheel(c,h,Vt,s.spoiler>=2),Te=new le(Se.tire,f?p:n.rubber),De=new le(Se.rim,f?p:n.alloy);if(Te.castShadow=!f,ye.add(Te,De),!f){ye.add(new le(Se.disc,n.discM));let Re=new le(new Yi(.07,c*.55,c*.5),n.caliper);Re.position.set(-Vt*h*.1,0,c*.42),Pe.add(Re);let zt=new le(new Cs(c*1.2,28),n.arch);zt.rotation.y=Vt*Math.PI/2,zt.position.set(Vt*(o*.99+.012),c,jt),i.add(zt)}i.add(Pe),St.push({pivot:Pe,spin:ye,front:se>0,x:Vt*ge,z:jt,r:c})}return{group:i,wheels:St,wr:c,body:p,tail:dt,def:s,setBrake(Vt){f||dt.color.setRGB(.55+Vt*2.4,.02+Vt*.05,.02+Vt*.05)},setLights(Vt){f||n.headM.color.setScalar(Vt?2.6:.9)},setNight(Vt,se){for(let[jt,Pe,ye]of bt)jt.material.opacity=Vt*Pe*(ye?.5+se:1)},setColor(Vt){f||p.color.set(Vt).multiplyScalar(.92)},dispose(){}}}var of={asphalt:[1,0],dirt:[.74,.55],grass:[.52,1.5],sand:[.44,2.4],snow:[.4,1]},zh=26,oc=class{constructor(t,e,n){this.def=t,this.model=e,this.lv=n||[0,0,0],this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vy=0,this.yr=0,this.steer=0,this.nitro=1,this.boost=!1,this.grounded=!0,this.pitch=0,this.rampT=0,this.roll=0,this.surf="asphalt",this.onRoad=!0,this.slip=0,this.impact=0,this.landed=0,this.water=!1,this.airT=0,this.rampT=0,this.rpm=.2,this.gear=1,this.brakeOn=0,this.wspin=0,this.drifting=!1,this.drift=!1,this.slipA=0,this.dT=0,this.driftAng=0,this.accel=0,this.latG=0,this.hp=0,this.spf=0,this.wh=[0,0,0,0],this.lastSafe={x:0,z:0,yaw:0,y:0},this.safeT=0,this.rq={n:0}}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setUpgrades(t){this.lv=t||[0,0,0]}reset(t,e,n,i,r){this.x=e,this.z=n,this.y=t.H(e,n),this.yaw=i,r||(this.vx=this.vz=this.vy=0),this.yr=0,this.steer=0,this.grounded=!0,this.water=!1,this.pitch=this.roll=0,this.airT=0,this.lastSafe={x:e,z:n,yaw:i,y:this.y},this.safeT=0,this.sync()}respawn(t){let e=this.lastSafe;this.reset(t,e.x,e.z,e.yaw)}step(t,e,n,i){let r=t>.01818181818181818?Math.ceil(t*55):1,a=t/r;for(let o=0;o<r;o++)this.sub(a,e,n,i);this.sync(t)}sub(t,e,n,i){let r=this.def,a=ka(this.lv),o=r.speed*a.eng,l=r.acc*(.85+.15*a.eng)*a.eng**.8,c=Math.sin(this.yaw),h=Math.cos(this.yaw),f=this.vx*c+this.vz*h,p=this.vx*h-this.vz*c,u=Math.hypot(f,p),d=n.near(this.x,this.z),x=d.road>=0&&d.d<d.hw+1.3;this.onRoad=x;let g="grass";x?g=n.roads[d.road].surface:this.y<2.3&&this.grounded&&(g="sand"),this.surf=g;let m=of[g]||of.grass,w=m[0]*r.grip*a.tyr;(g==="asphalt"||g==="dirt")&&i.rain&&(w*=1-.3*i.rain),this.grounded||(w=.04);let I=!!e.hand,A=e.thr||0,D=e.brk||0,C=A-D,y=r.gk*a.tyr*m[0]*(this.grounded?1:.05)*((g==="asphalt"||g==="dirt")&&i.rain?1-.28*i.rain:1),R=o*(this.boost?1.18:1)*(g==="grass"?.9:g==="sand"?.8:1);this.boost=!1;let G=Math.sin(this.yaw),P=Math.cos(this.yaw),V=r.L*.36,X=r.W*.45,Q=n.H(this.x+G*V,this.z+P*V),O=n.H(this.x-G*V,this.z-P*V),j=n.H(this.x+P*X,this.z-G*X),rt=n.H(this.x-P*X,this.z+G*X),nt=(Q-O)/(2*V),Mt=(j-rt)/(2*X),at=Math.hypot(f,p),xt=0;if(e.nitro&&this.nitro>.01&&C>.1&&this.grounded&&!i.noNitro?(this.boost=!0,xt=1,this.nitro=Math.max(0,this.nitro-t*.22/a.nit)):this.nitro=Math.min(1,this.nitro+t*.025),!this.drift&&this.grounded&&f>9&&Math.abs(e.steer)>.2&&(g==="asphalt"||g==="dirt")&&(I||A>0&&Math.abs(e.steer)>.9&&at>R*.6)){this.drift=!0,this.dT=0;let bt=Math.atan2(this.vx,this.vz);this.slipA=Pr(bt,this.yaw)-e.steer*.18}let wt=ce(y/r.gk*1.1+.1,.3,1);if(this.drift){let bt=at,St=Math.atan2(this.vx,this.vz);this.dT+=t,this.steer+=(e.steer-this.steer)*Math.min(1,t*6);let Ht=-this.steer*1.25*ce(bt/10,0,1);St+=Ht*t;let ge=-this.steer*.7;this.slipA+=(ge-this.slipA)*Math.min(1,t*(Math.abs(ge)>Math.abs(this.slipA)?3.2:4.5)),this.yaw=St+this.slipA,this.yr=Ht,C>0?bt+=(r.acc*.6+xt*8)*C*Math.max(0,1-bt/R)*t:C<0&&(bt-=14*-C*t),bt-=(1+Math.abs(this.slipA)*2)*t,I&&(bt-=2.5*t),bt=Math.max(0,bt),this.vx=Math.sin(St)*bt,this.vz=Math.cos(St)*bt,(bt<6||!this.grounded||!I&&Math.abs(e.steer)<.15&&Math.abs(this.slipA)<.12&&this.dT>.3)&&(this.drift=!1),G=Math.sin(this.yaw),P=Math.cos(this.yaw),f=this.vx*G+this.vz*P,p=this.vx*P-this.vz*G,this.driftAng=Math.abs(this.slipA)}else{C>0?f<-.5?f+=22*C*t:f+=r.acc*(this.boost?1.5:1)*wt*C*t*Math.max(0,1-f/R)*(1.3-.3*ce(f/R,0,1))+xt*10*t*ce(1-f/R,0,1):C<0?f>.5?f+=r.brake*.8*C*t*ce(wt+.3,.5,1):f=Math.max(-10,f+6*C*t):f*=Math.max(0,1-.5*t),I&&(f*=Math.max(0,1-1.4*t)),f-=f*(.04+m[1]*.12)*t,f-=Math.sign(f)*Math.min(Math.abs(f),(this.grounded?nt*zh*.5:0)*t*Math.sign(f||1))*0,this.grounded&&(f-=nt*zh*.45*t),this.steer+=(e.steer-this.steer)*Math.min(1,t*(Math.abs(e.steer)>Math.abs(this.steer)?5:9));let bt=Math.abs(f),St=-this.steer*ce(f/6,-1,1)*2.1*(1-.5*ce(bt/R,0,1))*(I?1.35:1);this.grounded?(this.yr=St,this.yaw+=St*t):this.yaw+=this.yr*t*.6,G=Math.sin(this.yaw),P=Math.cos(this.yaw),this.grounded&&(p*=Math.exp(-(I?1.1:r.gk*a.tyr*m[0]*(i.rain&&g!=="grass"?1-.28*i.rain:1))*t)),this.vx=f*G+p*P,this.vz=f*P-p*G}let Ut=G*nt+P*Mt,dt=P*nt-G*Mt,st=Math.hypot(Ut,dt);if(st>.85&&this.grounded){let bt=(st-.85)*40*t/st;this.vx-=Ut*bt,this.vz-=dt*bt}this.accel=C>0?r.acc*C*Math.max(0,1-f/R):C<0?-20:0,this.slip=p,this.latG=p,this.x+=this.vx*t,this.z+=this.vz*t;let _t=this.rq;this.impact=0;for(let bt=0;bt<2;bt++)if(n.collide(this.x,this.z,r.W*.5+.05,_t)){this.x+=_t.x*_t.pen,this.z+=_t.z*_t.pen;let St=this.vx*_t.x+this.vz*_t.z;if(St<0){let Ht=_t.tree?.12:.28;this.vx-=(1+Ht)*St*_t.x,this.vz-=(1+Ht)*St*_t.z,this.vx*=.93,this.vz*=.93,this.impact=Math.max(this.impact,-St),this.yr+=(Math.random()-.5)*Math.min(2,-St*.08)}}let Ct=n.H(this.x,this.z);if(n.rampH&&n.rampH(this.x,this.z)>.05?this.rampT=.5:this.rampT>0&&(this.rampT-=t),this.vy-=zh*t,this.y+=this.vy*t,this.y<=Ct){!this.grounded&&this.vy<-6&&(this.landed=-this.vy,this.vx*=.985,this.vz*=.985);let bt=(Ct-this.gPrev)/t||0;isFinite(bt)||(bt=0),this.y=Ct,this.vy=bt>4&&this.rampT>0?Math.min(bt*.9,26):0,this.grounded=!0,this.airT=0}else(this.rampT>0?this.y>Ct+.5||this.y>Ct+.2&&this.vy>4:this.y>Ct+2.5)?(this.grounded&&(this.grounded=!1,this.airT=0),this.airT+=t):this.grounded&&(this.vy<5||!(this.rampT>0))?(this.y=Ct,this.vy=0):this.grounded=!0;if(this.gPrev=Ct,this.wh[0]=Q,this.wh[1]=O,this.wh[2]=j,this.wh[3]=rt,this.sl=nt,this.sw=Mt,Ct<-.35&&this.y<.2&&(this.water=!0),x&&this.grounded&&!this.water&&(this.safeT+=t,this.safeT>.8)){this.safeT=0;let bt=Math.atan2(d.tx,d.tz);this.lastSafe={x:this.x,z:this.z,yaw:Math.cos(this.yaw-bt)<0?bt+Math.PI:bt,y:Ct}}this.drifting=this.grounded&&(this.drift||this.speed>12&&Math.abs(this.slip)>3.4)&&(g==="asphalt"||g==="dirt"),this.rpm=ce(Math.abs(f)/o,0,1.1)}sync(t=.016){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.def,r=Math.min(1,t*7),a=this.grounded?-Math.atan(this.sl||0):-Math.atan2(this.vy,Math.max(8,this.speed))*.7,o=this.grounded?Math.atan(this.sw||0)*-1:0,l=ce(-this.yr*this.fwd*.004,-.05,.05),c=ce(-this.accel*.0015,-.03,.03);this.pitch+=(a+c-this.pitch)*r,this.roll+=(o+l-this.roll)*r;let h=this.model.group;h.position.set(this.x,this.y,this.z),h.rotation.set(this.pitch,this.yaw,this.roll,"YXZ");let f=this.fwd,p=f/this.model.wr;this.wspin=(this.wspin+p*t)%ve;for(let u of this.model.wheels)u.spin.rotation.x=this.wspin,u.front&&(u.pivot.rotation.y=-this.steer*.42*(1-Math.min(.6,this.speed/130)));this.model.setBrake(this.brakeOn)}pt(t,e,n,i){let r=Math.cos(this.yaw),a=Math.sin(this.yaw);return i.x=this.x+t*r+n*a,i.z=this.z-t*a+n*r,i.y=this.y+e,i}};var hf=[{id:"auto",name:"Autodromo Grand Prix",blurb:"Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.",road:"auto",type:"circuit",laps:3,f0:0,pay:40,tier:1,tod:14},{id:"coast",name:"Coast Sprint",blurb:"Flat out along the sea road, over the Long Hop, to the line.",road:"hwy",type:"sprint",f0:.42,f1:.74,pay:50,tier:1,tod:17.5},{id:"town",name:"Centro Storico Circuit",blurb:"Tight street racing round the old town. Three laps, no room for mistakes.",road:"town",type:"circuit",laps:3,f0:0,pay:60,tier:2,tod:20.5},{id:"pass",name:"Passo del Fulmine Climb",blurb:"Up the mountain pass from the sea to the clouds. Every hairpin counts.",road:"pass",type:"sprint",f0:0,f1:1,pay:80,tier:2,tod:9},{id:"rally",name:"Sterrato del Bosco",blurb:"Two laps of loose dirt through the pine forest. Slide it.",road:"rally",type:"circuit",laps:2,f0:0,pay:100,tier:3,tod:11},{id:"grand",name:"The Grand Loop",blurb:"The whole coast, once round the island. The longest race there is.",road:"hwy",type:"circuit",laps:1,f0:.27,pay:160,tier:3,tod:6.6}],fc=[{id:"easy",name:"Easy",pace:.86,mult:.6},{id:"norm",name:"Normal",pace:.95,mult:1},{id:"hard",name:"Hard",pace:1.03,mult:1.6}];function Hh(s,t){let e=s.roads.find(x=>x.id===t.road),n=e.m,i=t.type==="circuit",r=[];if(i){let x=Math.floor(t.f0*n);for(let g=0;g<n;g++)r.push((x+g)%n);r.push(r[0])}else{let x=Math.floor(t.f0*n),g=Math.min(n-1,Math.floor(t.f1*n));for(let m=x;m<=g;m++)r.push(m)}let a=r.length,o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a),p=new Float32Array(a);for(let x=0;x<a;x++){let g=e.pts[r[x]];o[x]=g.x,l[x]=g.z,c[x]=e.ys[r[x]],x&&(h[x]=h[x-1]+Math.hypot(o[x]-o[x-1],l[x]-l[x-1]))}for(let x=0;x<a;x++){let g=Math.max(0,x-1),m=Math.min(a-1,x+1),w=o[m]-o[g],I=l[m]-l[g];i&&(x===0||x===a-1)&&(w=o[1]-o[a-2],I=l[1]-l[a-2]);let A=Math.hypot(w,I)||1;f[x]=w/A,p[x]=I/A}let u={road:e,n:a,X:o,Z:l,Y:c,S:h,TX:f,TZ:p,len:h[a-1],closed:i,laps:i?t.laps:1,hw:e.width/2,def:t,v:null},d=Math.max(4,Math.round(u.len/(t.type==="circuit"?260:340)));u.K=d,u.cps=[];for(let x=0;x<d;x++){let g=(x+1)/d*u.len,m=Yn(u,g,0);u.cps.push({x:m.x,z:m.z,y:m.y,yaw:m.yaw,tx:Math.sin(m.yaw),tz:Math.cos(m.yaw)})}if(u.total=d*u.laps,u.s0=0,u.endS=u.len*u.laps,!i){u.s0=45,u.endS=u.len;let x=(u.len-u.s0)/d;u.cps=[];for(let g=0;g<d;g++){let m=Yn(u,u.s0+(g+1)*x,0);u.cps.push({x:m.x,z:m.z,y:m.y,yaw:m.yaw,tx:Math.sin(m.yaw),tz:Math.cos(m.yaw)})}}return u.seg=(u.endS-u.s0)/u.total,u}function Yn(s,t,e,n){s.closed?t=(t%s.len+s.len)%s.len:t=ce(t,0,s.len);let i=n??0;if((i>=s.n-1||s.S[i]>t)&&(i=0),n==null||s.S[i+1]<t){let u=0,d=s.n-1;for(;d-u>1;){let x=u+d>>1;s.S[x]<=t?u=x:d=x}i=u}let r=Math.min(s.n-1,i+1),a=s.S[r]-s.S[i]||1,o=ce((t-s.S[i])/a,0,1),l=ke(s.TX[i],s.TX[r],o),c=ke(s.TZ[i],s.TZ[r],o),h=Math.hypot(l,c)||1,f=-c/h,p=l/h;return{x:ke(s.X[i],s.X[r],o)+f*e,z:ke(s.Z[i],s.Z[r],o)+p*e,y:ke(s.Y[i],s.Y[r],o),yaw:Math.atan2(l,c),i,s:t}}function Gh(s,t,e,n,i){let r=s.n,a=new Float32Array(r),o=new Float32Array(r),l=5;for(let h=0;h<r;h++){let f=s.closed?(h-l+r-1)%(r-1):Math.max(0,h-l),p=s.closed?(h+l)%(r-1):Math.min(r-1,h+l),u=Math.atan2(s.TX[f],s.TZ[f]),d=Math.atan2(s.TX[p],s.TZ[p]),x=Math.abs(d-u);x>Math.PI&&(x=ve-x);let g=s.S[p]-s.S[f];g<0&&(g+=s.len),g=g||1,o[h]=x/g}for(let h=0;h<r;h++)a[h]=Math.min(t,Math.sqrt(e/Math.max(o[h],1e-4)));let c=s.closed?2:1;for(let h=0;h<c;h++){for(let f=r-2;f>=0;f--){let p=s.S[f+1]-s.S[f];a[f]=Math.min(a[f],Math.sqrt(a[f+1]*a[f+1]+2*i*p))}s.closed&&h===0&&(a[r-1]=Math.min(a[r-1],a[0])),s.closed||(a[0]=Math.min(a[0],1e9));for(let f=1;f<r;f++){let p=s.S[f]-s.S[f-1];a[f]=Math.min(a[f],Math.sqrt(a[f-1]*a[f-1]+2*n*p))}s.closed&&(a[0]=Math.min(a[0],a[r-1]))}if(!s.closed){a[0]=Math.min(a[0],4);for(let h=1;h<r;h++){let f=s.S[h]-s.S[h-1];a[h]=Math.min(a[h],Math.sqrt(a[h-1]*a[h-1]+2*n*f))}}return s.v=a,a}function v_(s,t){let e=0;for(let n=1;n<s.n;n++){let i=s.S[n]-s.S[n-1],r=Math.max(3,(t[n]+t[n-1])/2);e+=i/r}return e*s.laps+(s.closed?3:0)}function uf(s,t){let e=Hh(s,t),n=e.road.surface==="dirt",i=Gh(e,n?42:66,n?22:38,17,30),r=v_(e,i);return{gold:r*1.04,silver:r*1.14,bronze:r*1.3}}var cc=class{constructor(t,e,n){this.P=t,this.model=e,this.name=n.name,this.skill=n.skill,this.lane=n.lane,this.s=n.s0||0,this.v=0,this.hint=0,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.pace=1,this.hit=0,this.done=!1,this.t=0,this.off=n.lane,this.wspin=0,this.laneT=Math.random()*6,this.color=n.color,this.def=n.def,this.place(0)}total(){return this.P.endS}place(t){let e=this.P,n=Yn(e,this.s,this.off,this.hint);this.hint=n.i;let i=(n.yaw-this.yaw+Math.PI*3)%ve-Math.PI;this.yaw=t?this.yaw+i*Math.min(1,t*9):n.yaw;let r=Yn(e,this.s+3,this.off,n.i);this.pitch+=(-Math.atan2(r.y-n.y,3)-this.pitch)*Math.min(1,(t||1)*8),this.x=n.x,this.z=n.z,this.y=t?this.y+(n.y-this.y)*Math.min(1,t*14):n.y}step(t,e,n,i){let r=this.P;if(i&&!this.done){let o=(this.s%r.len+r.len)%r.len,l=Yn(r,o,0,this.hint).i,c=(r.v[l]||20)*this.skill*this.pace*n*(this.hit>0?.82:1),h=17,f=28;this.v+=ce(c-this.v,-f*t,h*t),this.s+=this.v*t,this.t+=t,this.hit>0&&(this.hit-=t),this.s>=this.total()&&(this.done=!0,this.s=this.total(),this.finish=this.t)}else this.done&&(this.v*=Math.exp(-.5*t),this.s+=this.v*t);i?(this.laneT+=t,this.off+=(this.lane+Math.sin(this.laneT*.35)*1.3-this.off)*Math.min(1,t*.8)):this.off=this.lane,this.place(t);let a=this.model.group;a.position.set(this.x,this.y,this.z),a.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.wspin=(this.wspin+this.v/this.model.wr*t)%ve;for(let o of this.model.wheels)o.spin.rotation.x=this.wspin;this.model.setBrake(0)}},hc=8,uc=class{constructor(){this.a=[],this.t=0,this.n=0}start(){this.a=[],this.t=0,this.n=0}tick(t,e,n,i){for(this.t+=t;this.t>=this.n/hc;)this.a.push(Math.round(e*10),Math.round(n*10),Math.round(i*100)),this.n++}data(t,e,n){return{v:1,hz:hc,ms:t,car:e,color:n,p:this.a.slice()}}},dc=class{constructor(t,e){this.d=t,this.model=e,this.on=!1,this.wspin=0,this.px=0,this.pz=0}pos(t,e){let n=this.d.p,i=this.d.hz||hc,r=n.length/3,a=t*i,o=Math.floor(a);if(o>=r-1)return e.x=n[(r-1)*3]/10,e.z=n[(r-1)*3+1]/10,e.yaw=n[(r-1)*3+2]/100,e.end=!0,e;if(o<0)return e.x=n[0]/10,e.z=n[1]/10,e.yaw=n[2]/100,e.end=!1,e;let l=a-o,c=o*3,h=c+3;e.x=ke(n[c],n[h],l)/10,e.z=ke(n[c+1],n[h+1],l)/10;let f=n[c+2]/100,u=n[h+2]/100-f;return u=(u+Math.PI*3)%ve-Math.PI,e.yaw=f+u*l,e.end=!1,e}update(t,e,n){let i=this._o||(this._o={});this.pos(t,i);let r=this.model.group,a=n.H(i.x,i.z);r.position.set(i.x,a,i.z),r.rotation.set(0,i.yaw,0,"YXZ"),r.visible=!i.end||t<this.d.ms/1e3+2;let o=Math.hypot(i.x-this.px,i.z-this.pz)/Math.max(e,.001);this.px=i.x,this.pz=i.z,this.wspin=(this.wspin+o/this.model.wr*e)%ve;for(let l of this.model.wheels)l.spin.rotation.x=this.wspin;return i}};function df(s,t){if(!s||!Array.isArray(s.p)||s.p.length<12||s.p.length>24e3||s.p.length%3)return!1;let e=s.hz||hc,n=s.p.length/3;if(Math.abs(n/e-t/1e3)>3)return!1;for(let i=1;i<n;i++){let r=s.p[i*3]-s.p[i*3-3],a=s.p[i*3+1]-s.p[i*3-2];if(Math.hypot(r,a)/10*e>140)return!1}return!0}function ff(s){let t=si(4242),e={coins:[],traps:[],zones:[],marks:[]},n=(x,g,m)=>{let w=s.near(x,g);return!(w.d<w.hw+m)},i=s.roads.find(x=>x.id==="hwy"),r=s.roads.find(x=>x.id==="pass"),a=s.roads.find(x=>x.id==="auto"),o=s.roads.find(x=>x.id==="town"),l=s.roads.find(x=>x.id==="rally"),c=(x,g,m=0)=>{let w=Math.floor(g*x.m)%x.m,I=x.pts[w],A=x.pts[(w+1)%x.m],D=A.x-I.x,C=A.z-I.z,y=Math.hypot(D,C)||1;return[I.x-C/y*m,I.z+D/y*m]},h=(x,g,m)=>e.coins.push({x,z:g,y:s.H(x,g)+1.3,tag:m});for(let x=0;x<8;x++){let[g,m]=c(i,.03+x*.12,x%2?2:-2);h(g,m,"coast")}for(let x=0;x<5;x++){let[g,m]=c(r,.1+x*.19,0);h(g,m,"pass")}for(let x=0;x<3;x++){let[g,m]=c(l,.1+x*.3,0);h(g,m,"rally")}for(let x=0;x<3;x++){let[g,m]=c(a,.15+x*.3,0);h(g,m,"auto")}for(let x=0;x<3;x++){let[g,m]=c(o,.12+x*.3,0);h(g,m,"town")}let f=0;for(;e.coins.length<36&&f++<3e3;){let x=t()*ve,g=250+t()*1300,m=Math.cos(x)*g,w=Math.sin(x)*g,I=s.H(m,w);I<3||I>120||!n(m,w,14)||h(m,w,"wild")}let p=[[i,.06,"Harbour Trap"],[i,.31,"Cypress Trap"],[i,.58,"Lighthouse Trap"],[i,.87,"Sunset Trap"],[r,.42,"Pass Trap"],[a,.3,"Pit Straight"]];for(let[x,g,m]of p){let w=Math.floor(g*x.m),I=x.pts[w],A=x.pts[w+1],D=A.x-I.x,C=A.z-I.z,y=Math.hypot(D,C);e.traps.push({id:"t"+e.traps.length,name:m,x:I.x,z:I.z,y:x.ys[w],tx:D/y,tz:C/y,hw:x.width/2})}let u=(x,g,m,w)=>{let I=null,A=-1;for(let D=0;D<400;D++){let C=t()*ve,y=Math.sqrt(t())*m,R=x+Math.cos(C)*y,G=g+Math.sin(C)*y,P=s.H(R,G),V=!0,X=1e9;for(let O=0;O<8;O++){let j=s.H(R+Math.cos(O*.785)*w,G+Math.sin(O*.785)*w);Math.abs(j-P)>1.3&&(V=!1);let rt=s.near(R+Math.cos(O*.785)*w,G+Math.sin(O*.785)*w);X=Math.min(X,rt.d-rt.hw)}if(!V)continue;let Q=X;Q>A&&P>3&&(A=Q,I=[R,G])}return I},d=[[s.AUTO.x,s.AUTO.z,150,36,"Infield Skidpad"],[s.TOWN.x+120,s.TOWN.z-20,240,26,"Piazza Drift"],[s.AUTO.x-140,s.AUTO.z+380,300,28,"Harbour Lot"]];for(let[x,g,m,w,I]of d){let A=u(x,g,m,w);A&&e.zones.push({id:"z"+e.zones.length,name:I,x:A[0],z:A[1],r:w,y:s.H(A[0],A[1])})}for(let x of s.items.land||[])e.marks.push({id:x.id,name:x.name,x:x.x,z:x.z});return e}function pf(){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;let t=new s,e=t.createGain();e.gain.value=.8,e.connect(t.destination);let n=t.createGain(),i=t.createGain();n.connect(e),i.connect(e),i.gain.value=.5;let r=t.createDynamicsCompressor();r.connect(e),n.disconnect(),n.connect(r);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let dt=0;dt<o.length;dt++)o[dt]=Math.random()*2-1;let l=()=>{let dt=t.createBufferSource();return dt.buffer=a,dt.loop=!0,dt.start(),dt},c=t.createOscillator(),h=t.createOscillator(),f=t.createOscillator(),p=t.createBiquadFilter(),u=t.createGain();c.type="sawtooth",h.type="square",f.type="triangle",p.type="lowpass",p.frequency.value=600,p.Q.value=2,u.gain.value=0;let d=t.createGain(),x=t.createGain(),g=t.createGain();d.gain.value=.5,x.gain.value=.22,g.gain.value=.5,c.connect(d).connect(p),h.connect(x).connect(p),f.connect(g).connect(p),p.connect(u).connect(n),c.start(),h.start(),f.start();let m=l(),w=t.createBiquadFilter(),I=t.createGain();w.type="bandpass",w.frequency.value=1500,w.Q.value=3,I.gain.value=0,m.connect(w).connect(I).connect(n);let A=l(),D=t.createBiquadFilter(),C=t.createGain();D.type="lowpass",D.frequency.value=400,C.gain.value=0,A.connect(D).connect(C).connect(n);let y=l(),R=t.createBiquadFilter(),G=t.createGain();R.type="highpass",R.frequency.value=1800,G.gain.value=0,y.connect(R).connect(G).connect(n);let P=l(),V=t.createBiquadFilter(),X=t.createGain();V.type="lowpass",V.frequency.value=220,X.gain.value=0,P.connect(V).connect(X).connect(n);let Q={ac:t,muted:!1,resume(){t.state!=="running"&&t.resume()},setMute(dt){Q.muted=dt,e.gain.setTargetAtTime(dt?0:.8,t.currentTime,.05)},setMusic(dt){i.gain.setTargetAtTime(dt*.6,t.currentTime,.1)},setSfx(dt){n.gain.setTargetAtTime(dt,t.currentTime,.1)},update(dt,st,_t,Ct,bt,St,Ht,ge){let It=t.currentTime,Vt=(46+dt*150)*(ge||1);c.frequency.setTargetAtTime(Vt,It,.03),h.frequency.setTargetAtTime(Vt*.5,It,.03),f.frequency.setTargetAtTime(Vt*1.5,It,.03),p.frequency.setTargetAtTime(380+dt*1300+st*900,It,.05),u.gain.setTargetAtTime(Ht?.13+st*.1:0,It,.06),I.gain.setTargetAtTime(Ht?Math.min(.22,Ct*.25):0,It,.04),w.frequency.setTargetAtTime(1100+Ct*900,It,.1),C.gain.setTargetAtTime(Ht?Math.min(.2,_t*_t*45e-6):0,It,.1),D.frequency.setTargetAtTime(300+_t*18,It,.1),G.gain.setTargetAtTime(bt?.12:0,It,.05),X.gain.setTargetAtTime(Ht&&St!=="asphalt"?Math.min(.25,_t*.005):Ht?Math.min(.06,_t*.0012):0,It,.1),V.frequency.setTargetAtTime(St==="asphalt"?160:420,It,.2)},tone(dt,st=.15,_t="sine",Ct=.25,bt=0,St=0){let Ht=t.currentTime+St,ge=t.createOscillator(),It=t.createGain();ge.type=_t,ge.frequency.setValueAtTime(dt,Ht),bt&&ge.frequency.exponentialRampToValueAtTime(Math.max(30,dt+bt),Ht+st),It.gain.setValueAtTime(Ct,Ht),It.gain.exponentialRampToValueAtTime(.001,Ht+st),ge.connect(It).connect(n),ge.start(Ht),ge.stop(Ht+st+.05)},hit(dt){let st=t.currentTime,_t=t.createBufferSource(),Ct=t.createBiquadFilter(),bt=t.createGain();_t.buffer=a,Ct.type="lowpass",Ct.frequency.value=600+dt*60,bt.gain.setValueAtTime(Math.min(.7,.1+dt*.04),st),bt.gain.exponentialRampToValueAtTime(.001,st+.35),_t.connect(Ct).connect(bt).connect(n),_t.start(st,Math.random()),_t.stop(st+.4),Q.tone(90,.25,"sine",Math.min(.5,.1+dt*.03),-50)},coin(){Q.tone(1318,.09,"square",.12),Q.tone(1760,.22,"square",.12,0,.08)},cp(){Q.tone(880,.12,"triangle",.22),Q.tone(1320,.18,"triangle",.18,0,.07)},beep(dt){Q.tone(dt?1100:600,dt?.5:.18,"square",.22)},medal(){[523,659,784,1046].forEach((dt,st)=>Q.tone(dt,.25,"triangle",.2,0,st*.11))},splash(){let dt=t.currentTime,st=t.createBufferSource(),_t=t.createBiquadFilter(),Ct=t.createGain();st.buffer=a,_t.type="bandpass",_t.frequency.value=900,Ct.gain.setValueAtTime(.4,dt),Ct.gain.exponentialRampToValueAtTime(.001,dt+.8),st.connect(_t).connect(Ct).connect(n),st.start(dt,Math.random()),st.stop(dt+.9)},land(dt){Q.tone(70,.3,"sine",Math.min(.5,dt*.03),-30)}},O=[{name:"Radio Dueck FM",bpm:112,root:57,prog:[0,-4,-2,-5],scale:[0,3,7,10,12,15],wave:"sawtooth",kick:!0},{name:"Costa Chill",bpm:84,root:52,prog:[0,-5,-3,-7],scale:[0,4,7,11,14],wave:"triangle",kick:!1},{name:"Nitro Night 99",bpm:136,root:55,prog:[0,0,-2,-4],scale:[0,3,7,12,15,19],wave:"square",kick:!0}],j=-1,rt=0,nt=0,Mt=0,at=dt=>440*Math.pow(2,(dt-69)/12);function xt(dt,st,_t,Ct,bt,St){let Ht=t.createOscillator(),ge=t.createGain(),It=t.createBiquadFilter();Ht.type=Ct,Ht.frequency.value=dt,It.type="lowpass",It.frequency.value=2200,ge.gain.setValueAtTime(1e-4,st),ge.gain.linearRampToValueAtTime(bt,st+.01),ge.gain.exponentialRampToValueAtTime(1e-4,st+_t),Ht.connect(It).connect(ge).connect(St),Ht.start(st),Ht.stop(st+_t+.05)}function wt(dt,st){let _t=t.createBufferSource(),Ct=t.createBiquadFilter(),bt=t.createGain();_t.buffer=a,st==="k"?(Ct.type="lowpass",Ct.frequency.value=140,bt.gain.setValueAtTime(.8,dt),bt.gain.exponentialRampToValueAtTime(.001,dt+.18),xt(60,dt,.16,"sine",.6,i)):(Ct.type="highpass",Ct.frequency.value=7e3,bt.gain.setValueAtTime(.15,dt),bt.gain.exponentialRampToValueAtTime(.001,dt+.05)),_t.connect(Ct).connect(bt).connect(i),_t.start(dt,Math.random()),_t.stop(dt+.25)}function Ut(){if(j<0)return;let dt=O[j],st=60/dt.bpm/4;for(;nt<t.currentTime+.2;){let _t=Math.floor(rt/16)%4,Ct=dt.prog[_t],bt=rt%16,St=dt.root+Ct;dt.kick&&bt%4===0&&wt(nt,"k"),(bt%2===1||dt.bpm>100&&bt%2===0)&&wt(nt,"h"),(bt%4===0||bt%8===6)&&xt(at(St-12),nt,st*3,"sawtooth",.22,i);let Ht=[0,2,1,3,2,4,3,1][bt%8]%dt.scale.length;if(bt%2===0&&xt(at(St+12+dt.scale[Ht]),nt,st*1.8,dt.wave,.07,i),bt===0)for(let ge of[0,7,12])xt(at(St+ge),nt,st*15,"triangle",.05,i);nt+=st,rt++}}return Q.station=()=>j,Q.stations=O.map(dt=>dt.name),Q.tune=dt=>{j=dt,rt=0,nt=t.currentTime+.1,clearInterval(Mt),dt>=0&&(Mt=setInterval(Ut,40))},Q.dispose=()=>{clearInterval(Mt);try{t.close().catch(()=>{})}catch{}},Q}var y_=`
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
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`}function Lr(s){return`<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">\u25B6 Resume</button>${s?'<button class="btn" data-act="restart">\u21BA Restart event</button><button class="btn" data-act="abandon">\u2715 Abandon event</button>':'<button class="btn" data-act="events">\u{1F3C1} Events</button><button class="btn" data-act="garage">\u{1F527} Garage</button>'}<button class="btn" data-act="map">\u{1F5FA} Map</button><button class="btn" data-act="settings">\u2699 Settings</button><button class="btn" data-act="quit">\u2B8C Back to the Games Room</button></div>`}function wf(s){let t=s.rows?s.rows.map((e,n)=>`<tr class="${e.me?"me":""}"><td>${n+1}</td><td>${pn(e.name)}</td><td>${e.ms==null?"DNF":Gn(e.ms)}</td></tr>`).join(""):"";return`<div class="panel" style="width:640px"><h2>${pn(s.title)}</h2><div class="tag">${pn(s.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${s.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${s.lines.map(pn).join("<br>")}</div>
  ${t?`<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${t}</table>`:""}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">\u21BA Again</button>${s.next?`<button class="btn sm" data-act="${s.next}">Next</button>`:""}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`}function Tf(s){return`<div class="panel" style="width:720px"><button class="x" data-act="back">\u2715</button><h2>Progress</h2><div class="tag">${s.total} of ${s.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${s.items.map(t=>`<div class="card"><div class="t" style="font-size:16px">${pn(t.name)}</div><div class="bar"><i style="width:${Math.round(100*t.n/t.of)}%"></i></div><div style="font-size:13px;opacity:.8">${t.n} / ${t.of}${t.note?" \xB7 "+pn(t.note):""}</div></div>`).join("")}</div></div>`}var b_={q:"auto",tod:"auto",weather:"auto",units:"kmh",shake:"1",assist:"1",music:.6,sfx:.8,station:0},S_=[.3,.6,1.2],w_=[1,.55,.32,.18,.1,.05],Ef="dueckDriveGhosts1",Af=["Marco","Giulia","Luca","Sofia","Enzo","Bianca","Rocco","Chiara"];async function Ub(s,t){mf();let e=document.createElement("div");e.id="drv",t.appendChild(e);let n=gf(e),i=s.data();i.car=i.car||"pico",i.cars=i.cars||{},i.cars.pico||(i.cars.pico={lv:[0,0,0],color:Hn[0].color}),i.best=i.best||{},i.medals=i.medals||{},i.wins=i.wins||{},i.coins=i.coins||[],i.found=i.found||[],i.traps=i.traps||{},i.zones=i.zones||{},i.jumps=i.jumps||{},i.odo=i.odo||0,i.races=i.races||0,i.set=Object.assign({},b_,i.set||{}),i.driftBest=i.driftBest||0;let a=()=>i.set,o=(U,S)=>{n.lb.style.width=Math.round(U*100)+"%",S&&(n.lt.textContent=S)},l=Math.min(window.devicePixelRatio||1,2),c=navigator.hardwareConcurrency||4,h=a().q==="auto"?c<=4?"med":"high":a().q,f=1,p=new Zl({canvas:n.canvas,antialias:!1,powerPreference:"high-performance"});p.toneMapping=Us,p.setClearColor(10274798);let u=new Ts,d=new Fn(62,1.7,.4,5200);o(.02,"Building the island\u2026"),await new Promise(U=>setTimeout(U,30));let x=await tf({quality:h,progress:(U,S)=>o(.05+U*.6,S)});u.add(x.group),o(.7,"Painting the sky\u2026"),await new Promise(U=>setTimeout(U,10));let g=ef(u,p),m=nf(u,p,h),w=new tc(p,new _n(4,4,{type:Sn,samples:h==="high"?4:h==="med"?2:0})),I=new ec(u,d),A=new Cr(new Qt(256,256),.5,.55,.88),D=new nc;w.addPass(I),w.addPass(A),w.addPass(D);let C=h!=="low",y=0,R=()=>{let U=e.clientWidth||innerWidth,S=e.clientHeight||innerHeight,K=(h==="low"?Math.min(l,1)*.8:h==="med"?Math.min(l,1.25):l)*f;p.setPixelRatio(K),p.setSize(U,S,!1),w.setPixelRatio(K),w.setSize(U,S),d.aspect=U/S,d.updateProjectionMatrix()};R(),addEventListener("resize",R),o(.78,"Wheeling out the cars\u2026");let G=U=>Hn.find(S=>S.id===U)||Hn[0],P=null,V=null,X=()=>{V&&u.remove(V.group);let U=G(i.car),S=i.cars[U.id]||i.cars.pico;V=lc(U,S.color||U.color),u.add(V.group);let K=P;return P=new oc(U,V,S.lv),K&&P.reset(x,K.x,K.z,K.yaw),P};X(),P.reset(x,x.spawn.x,x.spawn.z,x.spawn.yaw);let Q=new ma(16773328,0,120,.5,.65,1.4);Q.position.set(0,.8,1.5),u.add(Q),u.add(Q.target);let O=qn(128,128,(U,S,K)=>{let ct=U.createRadialGradient(S/2,K/2,0,S/2,K/2,S/2);ct.addColorStop(0,"rgba(255,230,170,0.9)"),ct.addColorStop(.35,"rgba(255,200,120,0.28)"),ct.addColorStop(1,"rgba(255,190,100,0)"),U.fillStyle=ct,U.fillRect(0,0,S,K)},{repeat:!1}),j=(x.lamps||[]).length,rt=null,nt=null;if(j){let U=new vi(new Bn(1.2,.7).rotateX(Math.PI/2),new an({color:new Zt(3.2,2.6,1.6),toneMapped:!1,fog:!0}),j),S=new vi(new Bn(1,1).rotateX(-Math.PI/2),new an({map:O,transparent:!0,depthWrite:!1,blending:zn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),j),K=new tn;x.lamps.forEach((ct,Jt)=>{let Ot=ct[0]+Math.cos(ct[3])*1.7,et=ct[2]-Math.sin(ct[3])*1.7;K.position.set(Ot,ct[1]+6.9,et),K.rotation.set(0,ct[3],0),K.scale.set(1,1,1),K.updateMatrix(),U.setMatrixAt(Jt,K.matrix),K.position.set(Ot,ct[1]+.1,et),K.scale.set(26,1,26),K.rotation.set(0,0,0),K.updateMatrix(),S.setMatrixAt(Jt,K.matrix)}),U.frustumCulled=!1,S.frustumCulled=!1,U.visible=!1,S.visible=!1,u.add(U,S),rt=U,nt=S}let Mt=new za(u,700,!1),at=new za(u,500,!0),xt=new ac(u,2200),wt=sf(u,h==="low"?1200:2600),Ut={x:0,y:0,z:0};o(.84,"Hiding coins\u2026");let dt=ff(x),st=new ei(.62,.62,.13,20).rotateX(Math.PI/2),_t=new vi(st,new Ze({color:16761898,emissive:16751104,emissiveIntensity:.7,metalness:1,roughness:.25}),dt.coins.length);_t.frustumCulled=!1,u.add(_t);let Ct=new vi(new ei(.1,.1,40,6,1,!0),new an({color:16764992,transparent:!0,opacity:.22,depthWrite:!1,blending:zn}),dt.coins.length);Ct.frustumCulled=!1,u.add(Ct);let bt=(U,S=.5)=>new hn({transparent:!0,depthWrite:!1,blending:zn,side:Cn,uniforms:{uC:{value:new Zt(U)},uO:{value:S},uT:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }"});{let U=new Qe;for(let K of dt.traps){let ct=-K.tz,Jt=K.tx,Ot=Math.atan2(K.tx,K.tz);for(let et of[-1,1])U.box(K.x+ct*et*(K.hw+1.6),K.y+3.6,K.z+Jt*et*(K.hw+1.6),.5,7.2,.5,Ot,"#3b4252");U.box(K.x,K.y+7.1,K.z,(K.hw+1.6)*2+.6,.9,.7,Ot,"#2b303c"),U.box(K.x,K.y+7.1,K.z,(K.hw+1.6)*2-1,.5,.78,Ot,"#ffb020")}let S=new le(U.build(),new Ze({vertexColors:!0,roughness:.6,metalness:.3,emissive:3349504,emissiveIntensity:.6}));S.castShadow=!0,u.add(S)}let St=new an({color:16742938,transparent:!0,opacity:.8,blending:zn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});for(let U of dt.zones){let S=new le(new la(U.r-.7,U.r,72).rotateX(-Math.PI/2),St);S.position.set(U.x,U.y+.1,U.z),u.add(S);let K=new le(new Cs(U.r-.7,48).rotateX(-Math.PI/2),new an({color:16742938,transparent:!0,opacity:.08,depthWrite:!1,blending:zn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));K.position.set(U.x,U.y+.08,U.z),u.add(K);let ct=bt(16742938,.35);for(let Jt=0;Jt<4;Jt++){let Ot=Jt*Math.PI/2,et=new le(new ei(.5,.5,60,8,1,!0).translate(0,30,0),ct);et.position.set(U.x+Math.cos(Ot)*U.r,U.y,U.z+Math.sin(Ot)*U.r),u.add(et)}}o(.9,"Laying out the events\u2026");let Ht=hf.map(U=>{let S=Hh(x,U),K=uf(x,U),ct=Yn(S,S.closed?0:S.s0,0);return{def:U,P:S,par:K,start:ct,km:(S.closed?S.len*S.laps:S.len-S.s0)/1e3,laps:S.closed?U.laps:1,type:U.type}}),ge=(U,S)=>{let K=qn(512,128,(Jt,Ot,et)=>{Jt.clearRect(0,0,Ot,et),Jt.fillStyle="rgba(8,12,22,.78)",Jt.fillRect(0,20,Ot,88),Jt.fillStyle=S,Jt.fillRect(0,20,10,88),Jt.font="italic 900 40px Segoe UI,system-ui,sans-serif",Jt.fillStyle="#fff",Jt.textAlign="center",Jt.fillText(U,Ot/2+6,76)},{repeat:!1}),ct=new ta(new pr({map:K,depthTest:!1,transparent:!0,fog:!1}));return ct.scale.set(26,6.5,1),ct.renderOrder=20,ct},It=Ht.map(U=>{let S=new Ln,K=U.def.tier===3?16734778:U.def.tier===2?16753194:3790591,ct=bt(K,.6),Jt=new le(new ei(1.3,1.3,220,18,1,!0).translate(0,110,0),ct);S.add(Jt);let Ot=new le(new Is(U.P.hw+1.5,.45,8,48),new an({color:K,toneMapped:!1}));Ot.rotation.y=U.start.yaw,Ot.position.y=0,S.add(Ot);let et=ge(U.def.name,"#"+new Zt(K).getHexString());return et.position.y=24,S.add(et),S.position.set(U.start.x,U.start.y,U.start.z),u.add(S),{g:S,bm:ct,ring:Ot,lb:et,e:U}}),Vt=U=>{let S=new Ln,K=bt(U,.7);S.add(new le(new ei(1.2,1.2,150,12,1,!0).translate(0,75,0),K));let ct=new le(new Is(8,.5,8,48),new an({color:U,toneMapped:!1}));return S.add(ct),S.visible=!1,u.add(S),{g:S,ring:ct,bm:K,c:U}},se=qn(128,128,(U,S,K)=>{U.clearRect(0,0,S,K),U.lineJoin="miter";for(let[ct,Jt]of[[34,"rgba(40,120,255,0.35)"],[22,"rgba(70,160,255,0.8)"],[9,"rgba(235,250,255,1)"]])U.strokeStyle=Jt,U.lineWidth=ct,U.beginPath(),U.moveTo(34,18),U.lineTo(88,64),U.lineTo(34,110),U.stroke()}),jt=Array.from({length:8},()=>new an({map:se,transparent:!0,depthWrite:!1,blending:zn,toneMapped:!1,side:Cn,opacity:0})),Pe=new Bn(6.4,6.4),ye=[0,1].map(()=>{let U=new Ln;U.visible=!1;let S=[];for(let K=0;K<8;K++){let ct=new le(Pe,jt[K]);ct.frustumCulled=!1,U.add(ct),S.push(ct)}return u.add(U),{g:U,arr:S}});function Se(U){let S=[],Jt=Math.floor(U.len/6),Ot=null,et=ht=>Yn(U,ht,0).yaw;for(let ht=0;ht<=Jt;ht++){let Dt=ht*6,qt=Pr(et(Dt-28),et(Dt+28)),ae=Math.abs(qt);ae>.34?((!Ot||Math.sign(qt)!==Ot.sg)&&(Ot&&S.push(Ot),Ot={sg:Math.sign(qt),best:0,s:Dt}),ae>Ot.best&&(Ot.best=ae,Ot.s=Dt)):Ot&&(S.push(Ot),Ot=null)}return Ot&&S.push(Ot),S.map(ht=>{let Dt=Yn(U,ht.s,0),qt=Yn(U,ht.s-24,0),ae=[Math.sin(qt.yaw),Math.cos(qt.yaw)];return{s:ht.s,x:Dt.x,z:Dt.z,din:ae,left:ht.sg>0,mag:ht.best}})}function Te(){if(!$||$.state==="done"||!$.P){for(let Ot of ye)Ot.g.visible=!1;return}let U=$.P;U.corners||(U.corners=Se(U));let S=U.s0+$.prog,K=U.closed?(S%U.len+U.len)%U.len:S,ct=[];for(let Ot of U.corners){let et=Ot.s-K;U.closed&&et<-20&&(et+=U.len),et>-12&&et<230&&ct.push([et,Ot])}ct.sort((Ot,et)=>Ot[0]-et[0]);let Jt=Rt*1.3;for(let Ot=0;Ot<2;Ot++){let et=ye[Ot],ht=ct[Ot];if(!ht){et.g.visible=!1;continue}let Dt=ht[1],qt=ht[0],ae=U.hw,oe=Dt.left,Ee=Dt.din[0],Ue=Dt.din[1],Fe=oe?Ue:-Ue,be=oe?-Ee:Ee,pe=Math.min(8,Math.ceil((ae*2+8)/6.4)),Ye=(Ot===0?1:.6)*ce((230-qt)/80,0,1)*ce((qt+12)/14,0,1);et.g.visible=!0;for(let rn=0;rn<8;rn++){let on=et.arr[rn];if(rn>=pe){on.visible=!1;continue}on.visible=!0;let We=-ae+1.6+rn*6.4,vn=Dt.x+Ee*(ae+3)+Fe*We,ai=Dt.z+Ue*(ae+3)+be*We,qa=x.H(vn,ai)+4.2;on.position.set(vn,qa,ai),on.rotation.set(0,Math.atan2(-Ee,-Ue),0),on.scale.set(oe?-1:1,1,1);let Ya=((Jt-rn*.15)%1+1)%1;jt[rn].opacity=Ye*(.55+.7*Math.pow(1-Ya,2.5))}}}let De=[Vt(16765754),Vt(3790591),Vt(3790591),Vt(16777215)],Re=(U,S,K,ct)=>{if(!S){U.g.visible=!1;return}U.g.visible=!0,U.g.position.set(S.x,S.y,S.z),U.ring.rotation.y=S.yaw+Math.PI/2*0,U.ring.geometry.dispose(),U.ring.geometry=new Is(K+1.5,.45,8,48),ct!=null&&(U.ring.material.color.set(ct),U.bm.uniforms.uC.value.set(ct))},zt=null,Ce=()=>{zt?zt.resume():(zt=pf(),zt&&(zt.setMusic(a().music),zt.setSfx(a().sfx),zt.tune(+a().station)))};o(.94,"Drawing the map\u2026"),await new Promise(U=>setTimeout(U,10));let xe=512,Z=document.createElement("canvas");Z.width=Z.height=xe;{let U=Z.getContext("2d"),S=U.createImageData(xe,xe),K=x.size,ct=S.data;for(let Ot=0;Ot<xe;Ot++)for(let et=0;et<xe;et++){let ht=(et/xe-.5)*K,Dt=(Ot/xe-.5)*K,qt=x.H(ht,Dt),ae=x.H(ht+14,Dt)-x.H(ht-14,Dt),oe=ce(1+ae*.05,.6,1.4),Ee,Ue,Fe;if(qt<0){let pe=ce(-qt/40,0,1);Ee=ke(40,10,pe),Ue=ke(110,40,pe),Fe=ke(150,80,pe)}else if(qt<3)Ee=206,Ue=190,Fe=140;else if(qt<140){let pe=qt/140;Ee=ke(80,60,pe)*oe,Ue=ke(130,96,pe)*oe,Fe=ke(70,62,pe)*oe}else{let pe=ce((qt-140)/200,0,1);Ee=ke(110,235,pe)*oe,Ue=ke(105,235,pe)*oe,Fe=ke(98,240,pe)*oe}let be=(Ot*xe+et)*4;ct[be]=Ee,ct[be+1]=Ue,ct[be+2]=Fe,ct[be+3]=255}U.putImageData(S,0,0);let Jt=(Ot,et)=>[(Ot/K+.5)*xe,(et/K+.5)*xe];for(let Ot of x.roads)U.beginPath(),Ot.pts.forEach((et,ht)=>{let[Dt,qt]=Jt(et.x,et.z);ht?U.lineTo(Dt,qt):U.moveTo(Dt,qt)}),Ot.closed&&U.closePath(),U.lineWidth=Ot.id==="hwy"?3.2:2.2,U.strokeStyle=Ot.surface==="dirt"?"#b58a50":Ot.id==="hwy"?"#ffffff":"#e8e8e8",U.lineJoin="round",U.stroke()}let Mn=n.mini.getContext("2d"),Xe=n.mini.width,Ge=(U,S)=>[(U/x.size+.5)*xe,(S/x.size+.5)*xe],lt="menu",de="home",Kt="roam",ne=!1,L=null,T=a().tod==="auto"?17.2:+a().tod,tt=0,Lt=a().weather==="auto"?0:+a().weather,gt=120,Bt=0,Rt=0,q=0,ut=P.yaw,Pt=62,B=new Y,mt=new Y,ft=.8,kt={thr:0,brk:0,steer:0,hand:0,nitro:0},Ft={},Gt={on:!1},$=null,he={rows:[],state:"load"},Et={diff:"norm",ghost:"none",ttEvent:null},ie=null,re=null,Nt=0,ze=0,mn=0,Pn=0,ui=null,En=0,$n=null,xs=0,Si=0,Vn=14,ji=0,Kn=new Set(i.found),nn=new Set(i.coins),Ke=(U,S="")=>{let K=document.createElement("div");for(K.className="tt "+S,K.innerHTML=U,n.toasts.appendChild(K),setTimeout(()=>K.remove(),3800);n.toasts.children.length>4;)n.toasts.firstChild.remove()},Zn=(U,S,K,ct=1400)=>{n.center.innerHTML=`<div class="big ${K?"sm":""}">${U}</div>${S?`<div class="sub">${S}</div>`:""}`,Si=ct/1e3},wi=()=>a().units==="mph"?["mph",2.23694]:["km/h",3.6],xn=U=>s.fmt(U),sn=()=>{i.coins=[...nn],i.found=[...Kn],s.save()},Dr=(U,S)=>{S>(i[U]||0)&&(i[U]=S)},Fi=()=>{try{return JSON.parse(localStorage.getItem(Ef)||"{}")}catch{return{}}},_s=(U,S)=>{try{let K=Fi();K[U]=S,localStorage.setItem(Ef,JSON.stringify(K))}catch{}},Oi=U=>Fi()[U]||null,di=s.net,Qn=()=>!!(di&&di.ready&&di.ready());async function E(U){if(he={rows:[],state:Qn()?"load":"off"},!Qn())return he;try{he={rows:((await di.call("GET","/api/drive/board?track="+encodeURIComponent(U))).rows||[]).map(K=>({pid:K.pid,name:K.name,car:K.car,ms:K.ms,me:!!K.me})),state:"ok"}}catch{he={rows:[],state:"err"}}return he}let _=n.menu;function v(U,S,K){lt=lt==="menu"||lt==="paused"?lt:"menu",de=U,_.className="menu on"+(K?" clear":""),_.innerHTML=S}function b(){_.className="menu",_.innerHTML="",de=""}let M=()=>`Cash ${xn(s.money())} \xB7 ${i.coins.length}/${dt.coins.length} coins \xB7 ${Object.values(i.medals).filter(Boolean).length} medals \xB7 ${((i.odo||0)/1e3).toFixed(1)} km driven`,F=()=>{lt="menu",ot(!1),v("home",vf({line:M()}),!0)},N=()=>{let U=Ht.map(S=>({id:S.def.id,name:S.def.name,blurb:S.def.blurb,km:S.km,laps:S.laps,type:S.type,medal:i.medals[S.def.id]||0,best:i.best[S.def.id+":tt"]}));v("events",yf(U,{diff:Et.diff,diffs:fc,diffName:fc.find(S=>S.id===Et.diff).name,carName:G(i.car).name}))},k=async U=>{let S=Ht.find(ct=>ct.def.id===U);Et.ttEvent=U;let K=()=>v("tt",Mf({id:U,name:S.def.name,par:S.par,best:i.best[U+":tt"],hasLocal:!!Oi(U)},he,Et));he={rows:[],state:Qn()?"load":"off"},K(),await E(U),de==="tt"&&K()},H=()=>{let U=G(i.car),S=i.cars[U.id];return{owned:Object.fromEntries(Hn.map(K=>[K.id,!!i.cars[K.id]])),car:i.car,money:s.money(),prices:Hn.map(K=>s.price(K.price)),fmt:xn,lv:S.lv,upPrice:[0,1,2].map(K=>s.price([3e3*(1+U.price[1]/400),60+180*(S.lv[K]+1)**1.6*(1+U.price[1]/800)])),color:S.color}},z=()=>v("garage",bf(H()),!1),W=()=>v("settings",Sf(a())),J=()=>{let U=Object.values(i.medals).reduce((K,ct)=>K+ct,0),S=[{name:"Event medals",n:U,of:Ht.length*3},{name:"Coins",n:i.coins.length,of:dt.coins.length},{name:"Landmarks found",n:Kn.size,of:dt.marks.length},{name:"Speed traps",n:Object.keys(i.traps).length,of:dt.traps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.traps))*3.6)+" km/h"},{name:"Drift zones",n:Object.keys(i.zones).length,of:dt.zones.length},{name:"Jumps",n:Object.keys(i.jumps).length,of:x.items.jumps.length,note:"best "+Math.round(Math.max(0,...Object.values(i.jumps)))+" m"},{name:"Cars owned",n:Object.keys(i.cars).length,of:Hn.length},{name:"Races won",n:Object.values(i.wins).reduce((K,ct)=>K+ct,0),of:Math.max(Ht.length,1),note:i.races+" started"}];S.forEach(K=>{K.of=Math.max(K.of,K.n,1)}),v("progress",Tf({items:S,total:S.reduce((K,ct)=>K+ct.n,0),max:S.reduce((K,ct)=>K+ct.of,0)}))},it=()=>{lt="paused",v("map",'<div class="panel"><button class="x" data-act="back">\u2715</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');let U=_.querySelector("canvas"),S=U.getContext("2d"),K=720/xe;S.drawImage(Z,0,0,720,720);let ct=(et,ht)=>{let[Dt,qt]=Ge(et,ht);return[Dt*K,qt*K]};S.font="700 13px Segoe UI",S.textAlign="center";for(let et of Ht){let[ht,Dt]=ct(et.start.x,et.start.z);S.fillStyle=et.def.tier===3?"#ff5a3a":et.def.tier===2?"#ffa22a":"#39d6ff",S.beginPath(),S.arc(ht,Dt,7,0,ve),S.fill(),S.strokeStyle="#fff",S.lineWidth=2,S.stroke(),S.fillStyle="#fff",S.strokeStyle="#000",S.lineWidth=3,S.strokeText(et.def.name,ht,Dt-12),S.fillText(et.def.name,ht,Dt-12)}for(let et of dt.marks){let[ht,Dt]=ct(et.x,et.z);S.fillStyle=Kn.has(et.id)?"#9cff9c":"#ffffff55",S.fillRect(ht-4,Dt-4,8,8),Kn.has(et.id)&&(S.fillStyle="#fff",S.strokeStyle="#000",S.strokeText(et.name,ht,Dt-8),S.fillText(et.name,ht,Dt-8))}for(let et of dt.zones){let[ht,Dt]=ct(et.x,et.z);S.fillStyle="#ff7a1a",S.beginPath(),S.arc(ht,Dt,5,0,ve),S.fill()}dt.coins.forEach((et,ht)=>{if(nn.has(ht))return;let[Dt,qt]=ct(et.x,et.z);S.fillStyle="#ffd24a",S.fillRect(Dt-2,qt-2,4,4)});let[Jt,Ot]=ct(P.x,P.z);S.save(),S.translate(Jt,Ot),S.rotate(-P.yaw+Math.PI),S.fillStyle="#ff2d55",S.strokeStyle="#fff",S.lineWidth=2,S.beginPath(),S.moveTo(0,-11),S.lineTo(8,9),S.lineTo(0,5),S.lineTo(-8,9),S.closePath(),S.fill(),S.stroke(),S.restore()},vt=()=>{lt==="menu"||lt==="paused"||(Kt=lt,lt="paused",v("pause",Lr(lt==="paused"&&!!$),!0),_.classList.remove("clear"),_.innerHTML=Lr(!!$))},yt=()=>{b(),lt=Kt||"roam",ot(!0)},ot=U=>{n.hud.classList.toggle("off",!U||ne)};function At(U){n.fade.style.opacity=1,setTimeout(()=>{U(),n.fade.style.opacity=0},380)}function Tt(){Ce(),b(),At(()=>{Xt(),lt="roam",ot(!0),Vn=14})}function pt(U){Ce();let S=Ht.find(K=>K.def.id===U);b(),At(()=>{Xt();let K=Yn(S.P,S.P.closed?-14:S.P.s0-14,0);P.reset(x,K.x,K.z,K.yaw),te(),lt="roam",ot(!0)})}function Xt(){if($){for(let U of $.bots)u.remove(U.model.group);$.gh&&u.remove($.gh.model.group),$=null}for(let U of De)U.g.visible=!1;n.topl.innerHTML="",n.top.innerHTML=""}function Wt(){}let te=()=>{ut=P.yaw,B.set(P.x-Math.sin(ut)*7,P.y+3,P.z-Math.cos(ut)*7)};async function Yt(U,S){Ce();let K=Ht.find(We=>We.def.id===U),ct=K.P,Jt=fc.find(We=>We.id===Et.diff),Ot=K.def;b();let et=null;if(S==="tt"&&Et.ghost!=="none"){if(Et.ghost==="mine")et=Oi(U);else if(Et.ghost==="world"||/^pid:/.test(Et.ghost))try{let We=Et.ghost==="world"?(he.rows[0]||{}).pid:Et.ghost.slice(4);We!=null&&(et=(await di.call("GET","/api/drive/ghost?track="+encodeURIComponent(U)+"&pid="+encodeURIComponent(We))).data||null)}catch{Ke("Couldn't fetch that ghost","red")}et&&!(et.p&&et.p.length>12)&&(et=null)}n.fade.style.opacity=1,await new Promise(We=>setTimeout(We,380)),Xt(),i.races++,Ot.tod!=null&&a().tod==="auto"&&(T=Ot.tod),a().weather==="auto"&&(Lt=0);let ht=kh(G(i.car),P.lv),Dt=ct.road.surface==="dirt",qt=S==="race"?5:0,ae=[];$={def:Ot,e:K,P:ct,kind:S,state:"count",cd:4.2,t:0,cp:0,lastCp:0,bots:ae,gh:null,rec:new uc,lapT:0,laps:[],splits:[],diff:Jt,prog:0,rank:1,over:0,ghT:null,ghData:et};let oe=Dt?22:38,Ee=Gh(ct,ht*.97*(Dt?.8:1),oe,G(i.car).acc*.9,30),Ue=Hn.filter(We=>We.speed<=kh(G(i.car),P.lv)*1.2),Fe=6,be=3,pe=0,Ye=We=>{let vn=We>>1,ai=We&1?2.7:-2.7;return{s:ct.s0-8-vn*9.5,off:ai}};for(let We=0;We<Fe;We++){if(We===be)continue;if(ae.length>=qt)break;let vn=Ye(We),ai=Ue[Math.floor(Math.random()*Ue.length)]||Hn[0],qa=["#d63a3a","#2f6bff","#f4f4f4","#18181c","#8a3cff","#3aa84a","#ff4fa3","#e8641c"],Ya=qa[(pe*3+1)%qa.length],$h=lc(ai,Ya);u.add($h.group);let Of=new cc(ct,$h,{name:Af[pe%Af.length],skill:Jt.pace*(1-pe*.012)*(.985+Math.random()*.02),lane:vn.off,s0:vn.s,color:Ya,def:ai});ae.push(Of),pe++}$.bots=ae;let rn=Ye(be),on=Yn(ct,rn.s,rn.off);if(P.reset(x,on.x,on.z,on.yaw),P.nitro=1,te(),et){let We=lc(G(Hn[et.car]?Hn[et.car].id:i.car),"#66f0ff",{ghost:!0});u.add(We.group),$.gh=new dc(et,We),$.ghT=Me(et,ct),We.group.visible=!0}Re(De[3],Yn(ct,ct.closed?0:ct.s0,0),ct.hw,16777215),lt="event",ot(!0),n.fade.style.opacity=0,re={id:U,kind:S},n.topl.innerHTML='<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>',fe(),zt&&zt.beep(!1)}function Me(U,S){let K=[],ct=U.p.length/3,Jt=U.hz||8,Ot=0;for(let et=0;et<S.total;et++){let ht=S.cps[et%S.K],Dt=S.hw+9,qt=-1;for(let ae=Ot;ae<ct;ae++)if(Math.hypot(U.p[ae*3]/10-ht.x,U.p[ae*3+1]/10-ht.z)<Dt){qt=ae;break}qt<0?K.push(null):(K.push(qt/Jt),Ot=qt+1)}return K}function fe(){if(!$)return;let U=$.P,S=U.hw,K=$.cp<U.total?U.cps[$.cp%U.K]:null,ct=$.cp+1<U.total?U.cps[($.cp+1)%U.K]:null;Re(De[0],K,S,$.cp===U.total-1?16777215:16765754),Re(De[1],ct,S,$.cp+1===U.total-1?16777215:3790591),De[2].g.visible=!1,$.state!=="count"&&(De[3].g.visible=!1),K&&De[0].ring.scale.setScalar(1)}function Ne(U){let S=$.P;if($.state==="count"){let K=Math.ceil($.cd);$.cd-=U;let ct=Math.ceil($.cd);$.cd<=0?($.state="go",$.t=0,$.rec.start(),De[3].g.visible=!1,Zn("GO!",""),zt&&zt.beep(!0)):ct!==K&&ct<=3&&ct>0&&(Zn(String(ct),$.def.name,!1,900),zt&&zt.beep(!1));for(let Jt of $.bots)Jt.step(U,x,1,!1);return $.gh&&$.gh.update(0,U,x),!1}if($.state==="go"||$.state==="done"){$.state==="go"&&($.t+=U);let K=$.prog;for(let ct of $.bots){let Jt=ct.s-S.s0,Ot=Jt-K,et=$.diff.id==="hard"?1:ce(1-Ot/700,.94,1.07);ct.step(U,x,$.kind==="race"?et:1,$.state==="go"||!0)}if($.state==="go"){$.rec.tick(U,P.x,P.z,P.yaw),$.gh&&$.gh.update($.t,U,x);for(let oe of $.bots){let Ee=P.x-oe.x,Ue=P.z-oe.z,Fe=Math.hypot(Ee,Ue);if(Fe<3.1&&Fe>.01&&Math.abs(P.y-oe.y)<2){let be=Ee/Fe,pe=Ue/Fe,Ye=3.1-Fe;P.x+=be*Ye*.75,P.z+=pe*Ye*.75;let rn=(P.vx-Math.sin(oe.yaw)*oe.v)*be+(P.vz-Math.cos(oe.yaw)*oe.v)*pe;if(rn<0){P.vx-=1.25*rn*be*.55,P.vz-=1.25*rn*pe*.55,oe.hit=.7,rn<-3&&zt&&zt.hit(-rn),q=Math.max(q,Math.min(.6,-rn*.05));for(let on=0;on<6;on++)at.emit(oe.x+be*1.5,oe.y+.6,oe.z+pe*1.5,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.4,.5,.1,[1.6,1,.4],1,9,.98)}}}let ct=S.cps[$.cp%S.K],Jt=S.hw+9;if(Math.hypot(P.x-ct.x,P.z-ct.z)<Jt){$.cp++;let oe=$.t;zt&&zt.cp();let Ee=null;if($.ghT&&$.ghT[$.cp-1]!=null&&(Ee=(oe-$.ghT[$.cp-1])*1e3),$.splits.push(oe),$.cp%S.K===0&&S.closed&&$.cp<S.total){let Ue=oe-$.lapT;$.lapT=oe,$.laps.push(Ue),Ke(`Lap ${$.cp/S.K} \xB7 ${Gn(Ue*1e3)}`,"cyan")}else $.cp<S.total&&Zn(Ee!=null?`<span class="${Ee<=0?"good":"bad"}">${xf(Ee)}</span>`:"Checkpoint","",!0,1e3);if($.cp>=S.total)return ee(),!0;fe()}let et=S.cps[$.cp%S.K],ht=$.cp?S.cps[($.cp-1)%S.K]:{x:Yn(S,S.closed?0:S.s0,0).x,z:Yn(S,S.closed?0:S.s0,0).z},Dt=Math.hypot(et.x-ht.x,et.z-ht.z)||1,qt=Math.hypot(P.x-et.x,P.z-et.z);$.prog=$.cp*S.seg+ce(1-qt/Dt,0,1)*S.seg;let ae=1;for(let oe of $.bots)(!oe.done&&oe.s-S.s0>$.prog||oe.done)&&ae++;$.rank=ae}}return!1}function ee(){let U=$.P,S=$.def,K=Math.round($.t*1e3);$.state="done",$.finalMs=K,De[0].g.visible=De[1].g.visible=!1;let ct=[],Jt,Ot=S.name,et=$.kind==="race"?"Race \xB7 "+$.diff.name:"Time trial",ht=S.id+":"+$.kind,Dt=i.best[ht],qt=Dt==null||K<Dt;qt&&(i.best[ht]=K);let ae=null,oe=0;if($.kind==="race"){let Ee=$.bots.map(be=>({name:be.name,ms:be.done?Math.round(be.finish*1e3):null,est:Math.round(($.t+Math.max(0,U.endS-be.s)/Math.max(12,be.v||20))*1e3)})),Ue=[{name:"You",ms:K,me:!0},...Ee.map(be=>({name:be.name,ms:be.ms!=null&&be.ms<K?be.ms:be.est>K?be.est:be.est+K}))].sort((be,pe)=>be.ms-pe.ms),Fe=Ue.findIndex(be=>be.me)+1;ae=Ue.map(be=>({name:be.name,ms:be.ms,me:be.me})),Jt=["1st","2nd","3rd","4th","5th","6th"][Fe-1]+(Fe===1?" \u{1F3C6}":""),oe=s.pay(S.pay*(w_[Fe-1]||.03)*$.diff.mult),ct.push(`Time ${Gn(K)}${qt&&Dt!=null?" \xB7 personal best!":""}`,`Prize ${xn(oe)}`),Fe===1&&(i.wins[S.id]=(i.wins[S.id]||0)+1)}else{let Ee=$.e.par,Ue=K<=Ee.gold?3:K<=Ee.silver?2:K<=Ee.bronze?1:0,Fe=i.medals[S.id]||0;Jt=Gn(K),ct.push(Ue?["Bronze","Silver","Gold"][Ue-1]+" medal"+(qt&&Dt!=null?" \xB7 new personal best!":""):"No medal \u2014 bronze is "+Gn(Ee.bronze));let be=0;for(let pe=Fe+1;pe<=Ue;pe++)be+=S_[pe-1]*S.pay;if(Ue>Fe&&(i.medals[S.id]=Ue),oe=s.pay(S.pay*.12+be),ct.push(`Reward ${xn(oe)}${Ue>Fe?" (medal bonus!)":""}`),Ue>Fe&&zt&&zt.medal(),qt){let pe=$.rec.data(K,Math.max(0,Hn.findIndex(Ye=>Ye.id===i.car)),i.cars[i.car].color);df(pe,K)&&(_s(S.id,pe),Ve(S.id,K,pe))}if($.ghT&&$.gh){let pe=$.gh.d.ms;ct.push(K<pe?`Beat the ghost by ${((pe-K)/1e3).toFixed(2)}s`:`Ghost won by ${((K-pe)/1e3).toFixed(2)}s`)}}s.save(),sn(),ie={title:Ot,sub:et,big:Jt,lines:ct,rows:ae},setTimeout(()=>{lt==="event"&&$&&$.state==="done"&&(lt="paused",Kt="roam",v("results",wf(Object.assign({next:null},ie)),!1))},1800),Zn($.kind==="race"?"FINISH!":Gn(K),"")}async function Ve(U,S,K){if(Qn())try{let ct=await di.call("POST","/api/drive/ghost",{track:U,ms:S,car:G(i.car).name,data:K});ct&&ct.improved&&Ke(`\u{1F30D} World rank #${ct.rank} on ${pn(Ht.find(Jt=>Jt.def.id===U).def.name)}`,"gold")}catch{}}let gn=U=>{if(["INPUT","SELECT","TEXTAREA"].includes(U.target.tagName))return;let S=U.key.toLowerCase();Ft[S]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(S)&&U.preventDefault(),!U.repeat&&Ie(S)},He=U=>{Ft[U.key.toLowerCase()]=!1};addEventListener("keydown",gn,!0),addEventListener("keyup",He,!0);let we=()=>{for(let U in Ft)Ft[U]=!1;(lt==="roam"||lt==="event")&&vt()};addEventListener("blur",we);function Ie(U){if(Ce(),U==="escape"){lt==="menu"?de!=="home"&&F():lt==="paused"?de==="pause"||de==="results"?de==="pause"&&yt():(de==="map"||de==="settings"||de==="events"||de==="garage"||de==="progress"||de==="tt")&&($||lt==="paused")&&(v("pause",Lr(!!$),!0),_.classList.remove("clear")):lt==="roam"||lt==="event"?vt():lt==="photo"&&fi();return}if(lt==="roam"||lt==="event")if(U==="c")Bt=(Bt+1)%3,Ke(["Chase camera","Close camera","Hood camera"][Bt]);else if(U==="m")Kt=lt,lt="paused",it();else if(U==="h")ne=!ne,ot(!0);else if(U==="p")Dn();else if(U==="n"){if(zt){let S=(zt.station()+2)%4-1;zt.tune(S),a().station=S,Ke(S<0?"Radio off":"\u{1F4FB} "+zt.stations[S],"cyan")}}else if(U==="r"){if(lt==="event"&&$&&$.state==="count")return;P.respawn(x),P.vx=P.vz=0,te()}else U==="enter"&&lt==="roam"&&Ga()&&(Kt="roam",lt="paused",N());else lt==="photo"?U==="p"&&fi():lt==="paused"&&U==="m"&&de==="map"&&v("pause",Lr(!!$),!0)}function Dn(){L={a:ut+Math.PI,e:.18,d:7},Kt=lt,lt="photo",ot(!1),Ke("Photo mode \xB7 drag to orbit \xB7 scroll to zoom \xB7 P to exit","cyan")}function fi(){L=null,lt=Kt==="event"&&$?"event":"roam",ot(!0)}let pi=null;n.canvas.addEventListener("mousedown",U=>{pi=[U.clientX,U.clientY]}),addEventListener("mouseup",()=>{pi=null}),addEventListener("mousemove",U=>{pi&&L&&(L.a-=(U.clientX-pi[0])*.005,L.e=ce(L.e+(U.clientY-pi[1])*.004,-.05,1.3),pi=[U.clientX,U.clientY])}),n.canvas.addEventListener("wheel",U=>{L&&(L.d=ce(L.d+U.deltaY*.01,3,24),U.preventDefault())},{passive:!1});let Ha={};function vs(U){let S=Ft,K=S.w||S.arrowup?1:0,ct=S.s||S.arrowdown?1:0,Jt=(S.a||S.arrowleft?-1:0)+(S.d||S.arrowright?1:0),Ot=S[" "]?1:0,et=S.shift?1:0,ht=(navigator.getGamepads&&navigator.getGamepads()||[]).find(Dt=>Dt&&Dt.connected);if(ht){let Dt=ht.axes[0]||0;Math.abs(Dt)>.12&&(Jt=ce(Dt*1.15,-1,1));let qt=ht.buttons[7]?ht.buttons[7].value:0,ae=ht.buttons[6]?ht.buttons[6].value:0;qt>.05&&(K=qt),ae>.05&&(ct=ae),ht.buttons[0]&&ht.buttons[0].pressed&&(Ot=1),(ht.buttons[2]&&ht.buttons[2].pressed||ht.buttons[5]&&ht.buttons[5].pressed)&&(et=1);let oe=(Ee,Ue)=>{let Fe=ht.buttons[Ee]&&ht.buttons[Ee].pressed;Fe&&!Ha[Ee]&&Ue(),Ha[Ee]=Fe};oe(9,()=>Ie("escape")),oe(3,()=>Ie("r")),oe(4,()=>Ie("c")),oe(8,()=>Ie("m"))}if(a().assist==="1"&&!ht){let Dt=P.speed;Jt*=1/(1+Dt*.006)}kt.thr=K,kt.brk=ct,kt.steer=Jt,kt.hand=Ot,kt.nitro=et}let Ga=()=>{for(let U of It)if(Math.hypot(P.x-U.e.start.x,P.z-U.e.start.z)<16)return U;return null},ri=(U,S,K)=>{switch(U){case"roam":Tt();break;case"events":Ce(),N();break;case"garage":Ce(),z();break;case"settings":W();break;case"progress":J();break;case"quit":Yh(),s.close();break;case"back":lt==="paused"&&(Kt==="roam"||Kt==="event")&&de!=="home"?(v("pause",Lr(!!$),!0),_.classList.remove("clear")):F();break;case"diff":Et.diff=S.id,N();break;case"race":Yt(S.id,"race");break;case"tt":Et.ghost=Oi(S.id)?"mine":"none",k(S.id);break;case"ghostsel":Et.ghost=S.id,k(Et.ttEvent);break;case"ghost":Et.ghost="pid:"+S.pid,Ke("Ghost selected","cyan"),Yt(Et.ttEvent,"tt");break;case"ttgo":Yt(S.id,"tt");break;case"travel":pt(S.id);break;case"resume":yt();break;case"restart":re&&Yt(re.id,re.kind);break;case"retry":re&&Yt(re.id,re.kind);break;case"abandon":b(),Xt(),lt="roam",ot(!0);break;case"map":it();break;case"drive":{i.car=S.id;let ct=i.cars[S.id];X(),P.setUpgrades(ct.lv),sn(),z();break}case"buy":{let ct=Hn.find(Ot=>Ot.id===S.id),Jt=s.price(ct.price);s.spend(Jt)&&(i.cars[ct.id]={lv:[0,0,0],color:ct.color},i.car=ct.id,X(),sn(),zt&&zt.medal(),Ke("\u{1F697} "+ct.name+" is yours!","gold")),z();break}case"upgrade":{let ct=+S.id,Jt=H(),Ot=i.cars[i.car];Ot.lv[ct]<3&&s.spend(Jt.upPrice[ct])&&(Ot.lv[ct]++,P.setUpgrades(Ot.lv),sn(),zt&&zt.cp()),z();break}case"paint":{i.cars[i.car].color=S.id,V.setColor(S.id),sn(),z();break}}};_.addEventListener("click",U=>{let S=U.target.closest("[data-act]");S&&(Ce(),ri(S.dataset.act,S.dataset,S))}),_.addEventListener("input",Ti),_.addEventListener("change",Ti);function Ti(U){let S=U.target.dataset&&U.target.dataset.set;if(!S)return;let K=U.target.value;(S==="music"||S==="sfx")&&(K=+K),a()[S]=K,S==="music"&&zt&&zt.setMusic(K),S==="sfx"&&zt&&zt.setSfx(K),S==="station"&&(a().station=+K,zt&&zt.tune(+K)),S==="tod"&&(T=K==="auto"?T:+K),S==="weather"&&(Lt=K==="auto"?0:+K),S==="q"&&Nr(K),s.save()}function Nr(U){h=U==="auto"?c<=4?"med":"high":U,C=h!=="low"&&pc,f=1,R(),p.shadowMap.enabled=h!=="low",m.sun.castShadow=h!=="low",u.traverse(S=>{S.material&&(Array.isArray(S.material)?S.material:[S.material]).forEach(ct=>ct.needsUpdate=!0)})}let pc=!0,mc=new Y,T_=new Y(0,1,0),Va=0,gc=0,Wa=0,Xa=0;function Rf(U){if(P.boost)for(let S of[-1,1]){P.pt(S*P.def.W*.36,.3,-P.def.L/2-.1,Ut);let K=-1,ct=Math.sin(P.yaw),Jt=Math.cos(P.yaw);at.emit(Ut.x,Ut.y,Ut.z,ct*K*14+(Math.random()-.5)*2+P.vx*.7,(Math.random()-.3)*1.5,Jt*K*14+(Math.random()-.5)*2+P.vz*.7,.22,.9,.1,[.4,.7,2],.9,0,.9)}}function Cf(U){let S=P,K=Math.sin(S.yaw),ct=Math.cos(S.yaw),Jt=S.speed,Ot=S.def.W*.46,et=-S.def.L*.3,ht=Math.abs(S.slip),Dt=S.grounded&&S.surf!=="asphalt"&&Jt>6;for(let qt=0;qt<2;qt++){let ae=qt?1:-1;S.pt(ae*Ot,.05,et,Ut);let oe="r"+qt;if(S.grounded&&ht>2.6&&Jt>8&&(S.surf==="asphalt"||S.surf==="dirt")?xt.mark(oe,Ut.x,Ut.y,Ut.z,K,ct,.17,S.surf==="dirt"?.35:ce(ht*.1,.25,.7)):xt.release(oe),S.grounded&&(ht>3&&Jt>8&&S.surf==="asphalt"||xc&&Jt>10)&&Math.random()<U*60*ce(ht*.12,.2,.8)&&Mt.emit(Ut.x,Ut.y+.2,Ut.z,(Math.random()-.5)*2-S.vx*.05,.8+Math.random(),(Math.random()-.5)*2-S.vz*.05,1.3,.8,3.4,[.9,.9,.92],.35,-.1,.97),Dt&&Math.random()<U*60*ce(Jt/40,.2,1)){let Ee=S.surf==="sand"?[.85,.75,.55]:S.surf==="dirt"?[.62,.5,.36]:[.35,.5,.25];Mt.emit(Ut.x,Ut.y+.2,Ut.z,(Math.random()-.5)*3-S.vx*.08,1+Math.random()*1.5,(Math.random()-.5)*3-S.vz*.08,1.1,.7,2.8,Ee,.4,-.2,.96)}tt>.3&&S.grounded&&Jt>12&&S.surf==="asphalt"&&Math.random()<U*40&&Mt.emit(Ut.x,Ut.y+.1,Ut.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,.7,.6,1.6,[.8,.85,.9],.18,0,.97)}if(S.impact>5){for(let qt=0;qt<10;qt++)at.emit(S.x,S.y+.7,S.z,(Math.random()-.5)*9,Math.random()*5,(Math.random()-.5)*9,.45,.45,.1,[1.7,1.1,.4],1,10,.98);zt&&zt.hit(S.impact),q=Math.max(q,Math.min(.9,S.impact*.07))}if(S.landed>6){zt&&zt.land(S.landed),q=Math.max(q,Math.min(.7,S.landed*.03));for(let qt=0;qt<8;qt++)Mt.emit(S.x+(Math.random()-.5)*3,S.y+.2,S.z+(Math.random()-.5)*3,(Math.random()-.5)*4,1,(Math.random()-.5)*4,.9,1,3,[.8,.8,.75],.3,0,.96);S.landed=0}Rf(U)}let xc=!1;function Pf(U){let S=P,K=Rt,ct=If,Jt=0;for(let et=0;et<dt.coins.length;et++){let ht=dt.coins[et];if(nn.has(et))ct.position.set(0,-999,0),ct.scale.setScalar(1e-4);else{ct.position.set(ht.x,ht.y+Math.sin(K*2+et)*.15,ht.z),ct.rotation.set(0,K*2.4+et,0),ct.scale.setScalar(1);let qt=S.x-ht.x,ae=S.z-ht.z;if(qt*qt+ae*ae<16&&Math.abs(S.y+1-ht.y)<4){nn.add(et);let oe=s.pay(1.5);if(ji=1,zt&&zt.coin(),Ke(`\u{1FA99} Coin ${nn.size}/${dt.coins.length} \xB7 +${xn(oe)}`,"gold"),nn.size===dt.coins.length){let Ee=s.pay(120);Ke(`\u{1F3C6} All coins found! +${xn(Ee)}`,"gold"),zt&&zt.medal()}sn()}}ct.updateMatrix(),_t.setMatrixAt(et,ct.matrix);let Dt=ct.scale.x;ct.rotation.set(0,0,0),ct.position.y+=20,ct.scale.set(Dt,Dt,Dt),ct.updateMatrix(),Ct.setMatrixAt(et,ct.matrix),Jt++}_t.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0;for(let et of dt.marks)if(!Kn.has(et.id)&&Math.hypot(S.x-et.x,S.z-et.z)<75){Kn.add(et.id);let ht=s.pay(14);zt&&zt.medal(),Ke(`\u{1F4CD} Discovered ${pn(et.name)} \xB7 +${xn(ht)}`,"gold"),sn()}xs-=U;for(let et of dt.traps){let ht=S.x-et.x,Dt=S.z-et.z,qt=ht*et.tx+Dt*et.tz;if(Math.abs(-ht*et.tz+Dt*et.tx)<et.hw+1&&Math.abs(qt)<2.2&&S.grounded&&!et.hit){et.hit=!0;let oe=S.speed,Ee=i.traps[et.id]||0,Ue=oe*3.6,Fe=Ue>=230?3:Ue>=190?2:Ue>=150?1:0,be=Ee*3.6>=230?3:Ee*3.6>=190?2:Ee*3.6>=150?1:0;n.nfx.style.opacity=0,Lf();let pe=0;Fe>be&&(pe=s.pay(10*(Fe-be))),oe>Ee&&(i.traps[et.id]=oe),Ke(`\u{1F4F8} ${pn(et.name)}: ${Math.round(oe*wi()[1])} ${wi()[0]} ${"\u2605".repeat(Fe)}${"\u2606".repeat(3-Fe)}${pe?" \xB7 +"+xn(pe):""}`,"cyan"),zt&&zt.cp(),sn()}Math.abs(qt)>12&&(et.hit=!1)}if(S.drifting)ze+=U,Nt+=U*Math.abs(S.slip)*Math.min(S.speed,40)*(1+ze*.3)*.9,Pn=0,S.nitro=Math.min(1,S.nitro+U*.06);else if(Nt>0){if(Pn+=U,S.impact>4||!S.grounded&&Pn>.4)Nt=0,ze=0,Pn=0;else if(Pn>1.1){if(Nt>250){if(mn+=Nt,ui)En+=Nt;else{let et=s.pay(Nt/500);Ke(`\u{1F300} Drift ${Math.round(Nt)} pts \xB7 +${xn(et)}`,"cyan")}Dr("driftBest",Math.round(Nt))}Nt=0,ze=0,Pn=0}}let Ot=null;for(let et of dt.zones)Math.hypot(S.x-et.x,S.z-et.z)<et.r&&(Ot=et);if(Ot&&!ui)ui=Ot,En=0,Ke(`\u{1F300} ${pn(Ot.name)} \u2014 drift for points! Best ${Math.round(i.zones[Ot.id]||0)}`,"cyan");else if(!Ot&&ui){let et=ui;ui=null,Nt>250&&(En+=Nt,Nt=0);let ht=i.zones[et.id]||0;if(En>300){let Dt=En>=16e3?3:En>=8e3?2:En>=3e3?1:0,qt=ht>=16e3?3:ht>=8e3?2:ht>=3e3?1:0,ae=s.pay(En/600+20*Math.max(0,Dt-qt));En>ht&&(i.zones[et.id]=Math.round(En)),Ke(`\u{1F300} ${pn(et.name)}: ${Math.round(En)} pts ${"\u2605".repeat(Dt)}${"\u2606".repeat(3-Dt)} \xB7 +${xn(ae)}`,"gold"),sn()}En=0}if(!S.grounded&&!$n&&S.airT>.12&&($n={x:S.x,z:S.z,t:0}),$n&&($n.t+=U,S.grounded)){let et=Math.hypot(S.x-$n.x,S.z-$n.z);if($n.t>.7&&et>22){let ht=null,Dt=60;for(let qt of x.items.jumps){let ae=Math.hypot($n.x-qt.x,$n.z-qt.z);ae<Dt&&(Dt=ae,ht=qt)}if(ht){let qt=i.jumps[ht.id]||0,ae=0;et>qt+3&&(i.jumps[ht.id]=et,ae=s.pay(6+et/8)),Ke(`\u{1F680} ${pn(ht.name)}: ${Math.round(et)} m air${ae?" \xB7 +"+xn(ae):""}`,"gold"),sn()}else Ke(`\u{1F680} ${Math.round(et)} m air`,"cyan")}$n=null}}let If=new tn,ks=document.createElement("div");ks.style.cssText="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s",e.appendChild(ks);let Lf=()=>{ks.style.transition="none",ks.style.opacity=.7,requestAnimationFrame(()=>{ks.style.transition="opacity .45s",ks.style.opacity=0})},ts=new Y;function Df(U){let S=P,K=S.speed;if(lt==="menu"||lt==="paused"&&(de==="garage"||de==="home"||de==="events"||de==="tt"||de==="results"&&!1)){ft+=U*.28;let Dt=7.2+(de==="garage"?.6:.8),qt=ft+(de==="garage"?.9:0);ts.set(S.x+Math.sin(qt)*Dt,S.y+1.9+Math.sin(ft*.5)*.35,S.z+Math.cos(qt)*Dt),B.lerp(ts,Math.min(1,U*3)),mt.set(S.x,S.y+.7,S.z),d.position.copy(B),d.lookAt(mt),Pt+=(48-Pt)*Math.min(1,U*4),d.fov=Pt,d.updateProjectionMatrix();return}if(lt==="photo"&&L){ts.set(S.x+Math.sin(L.a)*Math.cos(L.e)*L.d,S.y+1+Math.sin(L.e)*L.d,S.z+Math.cos(L.a)*Math.cos(L.e)*L.d),B.lerp(ts,Math.min(1,U*8)),d.position.copy(B),d.lookAt(S.x,S.y+.8,S.z),Pt+=(45-Pt)*Math.min(1,U*5),d.fov=Pt,d.updateProjectionMatrix();return}let ct=K>4?Math.atan2(S.vx,S.vz):S.yaw,Jt=S.yaw+Pr(S.yaw,ct)*(S.fwd>0?.5:0);ut+=Pr(ut,Jt)*Math.min(1,U*(K>5?4.2:2));let Ot=S.boost?1:0,et=(Bt===2?74:60)+ce(K,0,90)*.26+Ot*11;Pt+=(et-Pt)*Math.min(1,U*3);let ht=0;if(a().shake==="1"&&(ht=q*.35+(S.grounded?ce(K/80,0,1)*(S.surf==="asphalt"?.008:.05):0)+Ot*.02),q=Math.max(0,q-U*2.2),Bt===2){S.pt(0,S.def.H*.95,S.def.L*.12,Ut),d.position.set(Ut.x,Ut.y,Ut.z);let Dt=mc.set(Math.sin(S.yaw)*30,0,Math.cos(S.yaw)*30).add(d.position);Dt.y+=-S.pitch*14,d.lookAt(Dt),d.rotateZ(-S.roll*.6),V.group.visible=!1}else{V.group.visible=!0;let Dt=(Bt===1?5:6.6)+ce(K*.018,0,1.6)+Ot*.6,qt=(Bt===1?1.7:2.3)+ce(K*.004,0,.5);ts.set(S.x-Math.sin(ut)*Dt,S.y+qt,S.z-Math.cos(ut)*Dt),B.x+=(ts.x-B.x)*Math.min(1,U*14),B.z+=(ts.z-B.z)*Math.min(1,U*14),B.y+=(ts.y-B.y)*Math.min(1,U*6);let ae=x.H(B.x,B.z)+.9;B.y<ae&&(B.y=ae),d.position.copy(B),mt.set(S.x+Math.sin(ut)*3.5,S.y+1.1+(Bt===1?.2:.5),S.z+Math.cos(ut)*3.5),d.lookAt(mt)}ht>.001&&(d.position.x+=(Math.random()-.5)*ht,d.position.y+=(Math.random()-.5)*ht,d.position.z+=(Math.random()-.5)*ht),d.fov=Pt,d.updateProjectionMatrix()}function Nf(U){let S=P,[K,ct]=wi(),Jt=ce(S.speed/(S.def.speed*ka(S.lv).eng),0,1.1)*5.4,Ot=Math.min(6,1+Math.floor(Jt));_f(n.speedo,{speed:S.speed*ct,unit:K,rpm:Jt%1*.8+.2+(S.boost?.1:0),nitro:S.nitro,boost:S.boost,gear:S.fwd<-.6?"R":S.speed<.6?"N":String(Ot),drift:Nt>60?Math.round(Nt):0}),n.nfx.style.opacity=S.boost?1:0,n.vig.style.opacity=.3+ce(S.speed/90,0,.5);let et=Mn,ht=Xe,Dt=ht/2/330*(xe/x.size)*(x.size/1)/1;et.setTransform(1,0,0,1,0,0),et.clearRect(0,0,ht,ht),et.save(),et.translate(ht/2,ht/2),et.rotate(S.yaw+Math.PI);let qt=ht/2/330,ae=xe/x.size;et.scale(qt/ae,qt/ae);let[oe,Ee]=Ge(S.x,S.z);et.translate(-oe,-Ee),et.drawImage(Z,0,0);let Ue=1/(qt/ae),Fe=(Ye,rn,on,We)=>{let[vn,ai]=Ge(Ye,rn);et.fillStyle=We,et.beginPath(),et.arc(vn,ai,on*Ue*1,0,ve),et.fill()};if($&&$.state!=="done"){let Ye=$.P;et.beginPath();for(let on=0;on<Ye.n;on+=2){let[We,vn]=Ge(Ye.X[on],Ye.Z[on]);on?et.lineTo(We,vn):et.moveTo(We,vn)}et.lineWidth=6*Ue,et.strokeStyle="rgba(255,214,58,.9)",et.stroke();let rn=Ye.cps[$.cp%Ye.K];$.cp<Ye.total&&Fe(rn.x,rn.z,8,"#fff");for(let on of $.bots)Fe(on.x,on.z,6,"#ff4d4d");$.gh&&$.gh._o&&Fe($.gh._o.x,$.gh._o.z,6,"#66f0ff")}else{for(let Ye of It)Fe(Ye.e.start.x,Ye.e.start.z,9,Ye.e.def.tier===3?"#ff5a3a":Ye.e.def.tier===2?"#ffa22a":"#39d6ff");dt.coins.forEach((Ye,rn)=>{!nn.has(rn)&&Math.hypot(Ye.x-S.x,Ye.z-S.z)<330&&Fe(Ye.x,Ye.z,4,"#ffd24a")})}if(et.restore(),et.fillStyle="#ff2d55",et.strokeStyle="#fff",et.lineWidth=2,et.beginPath(),et.moveTo(ht/2,ht/2-14),et.lineTo(ht/2+10,ht/2+11),et.lineTo(ht/2,ht/2+6),et.lineTo(ht/2-10,ht/2+11),et.closePath(),et.fill(),et.stroke(),$&&$.state!=="count"||$&&$.state==="count"){let Ye=n.topl.querySelector(".pos b"),rn=n.topl.querySelector(".lap b"),on=n.topl.querySelector(".tim b"),We=n.topl.querySelector(".tim .d");if(Ye){let vn=$.P;Ye.textContent=$.kind==="race"?$.rank+" / "+($.bots.length+1):"\u2014",n.topl.querySelector(".pos small").textContent=$.kind==="race"?"Position":"Time trial",rn.textContent=vn.closed?Math.min(vn.laps,Math.floor($.cp/vn.K)+1)+" / "+vn.laps:"CP "+Math.min($.cp+1,vn.total)+"/"+vn.total,on.textContent=Gn($.state==="done"?$.finalMs:$.t*1e3);let ai=i.best[$.def.id+":"+$.kind];We.innerHTML=ai!=null?"Best "+Gn(ai):"No best yet"}}n.top.innerHTML=`<div class="chip">\u{1F4B0} ${xn(s.money())}</div><div class="chip">\u{1FA99} ${nn.size}/${dt.coins.length}</div>`+(zt&&zt.station()>=0?`<div class="chip">\u{1F4FB} ${zt.stations[zt.station()]}</div>`:"");let be=lt==="roam"?Ga():null,pe="";be?pe=`<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open \u201C${pn(be.e.def.name)}\u201D</div>`:Vn>0&&lt==="roam"&&(pe="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive \xB7 <kbd>Space</kbd> handbrake \xB7 <kbd>Shift</kbd> nitro \xB7 <kbd>C</kbd> camera \xB7 <kbd>M</kbd> map \xB7 <kbd>R</kbd> reset \xB7 <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks."),n.botl.dataset.h!==pe&&(n.botl.dataset.h=pe,n.botl.innerHTML=pe),n.botl.style.opacity=pe?1:0}function Vh(U){a().tod==="auto"?T=(T+U*(24/900))%24:T=+a().tod,a().weather==="auto"?(gt-=U,gt<=0&&(gt=80+Math.random()*160,Lt=Math.random()<.3?.4+Math.random()*.6:0)):Lt=+a().weather,tt+=(Lt-tt)*Math.min(1,U*.25)}let Wh=performance.now(),Xh=!0,_c=0,Uf=0;function qh(U){if(!Xh)return;_c=requestAnimationFrame(qh);let S=Math.min(.05,(U-Wh)/1e3);if(Wh=U,Rt+=S,Uf++,Va+=S,gc++,Va>4){let ht=gc/Va;Va=0,gc=0,a().q==="auto"&&lt!=="menu"&&(ht<30?(Wa++,Wa>=2&&(Wa=0,f>.65?(f=Math.max(.6,f-.15),R()):C?C=!1:p.shadowMap.enabled&&(p.shadowMap.enabled=!1,m.sun.castShadow=!1,u.traverse(Dt=>{Dt.material&&(Array.isArray(Dt.material)?Dt.material:[Dt.material]).forEach(ae=>ae.needsUpdate=!0)})))):Wa=0)}let K=lt==="roam"||lt==="event";vs(S);let ct=lt==="event"&&$&&($.state==="count"||$.state==="done");if(Vh(S),K||lt==="menu"||lt==="paused"||lt==="photo"){if(K){let ht=ct?$.state==="done"?{thr:0,brk:.3,steer:0,hand:0,nitro:0}:{thr:0,brk:0,steer:0,hand:1,nitro:0}:kt;if(P.brakeOn=ht.brk>0&&P.fwd>1||ht.hand?1:0,xc=ht.brk>.8&&P.fwd>20&&P.grounded,lt==="event"&&$&&$.state==="count")P.sync(S);else{let Dt=P.x,qt=P.z;P.step(S,ht,x,{rain:tt,noNitro:!1}),i.odo+=Math.hypot(P.x-Dt,P.z-qt)}if(P.water){zt&&zt.splash();for(let qt=0;qt<24;qt++)at.emit(P.x,.2,P.z,(Math.random()-.5)*8,4+Math.random()*5,(Math.random()-.5)*8,1,.8,.2,[.7,.85,1.2],.8,14,.99);Ke("\u{1F30A} Splash! Back on the road","cyan");let Dt=P.lastSafe;P.reset(x,Dt.x,Dt.z,Dt.yaw),te()}if(lt==="event"&&$&&Ne(S),Pf(S),Cf(S),Vn>0&&(Vn-=S*(P.speed>5?1:.2)),Si>0&&(Si-=S,Si<=0&&(n.center.innerHTML="")),Xa+=S,Xa>.033&&(Xa=0,ne||Nf(S)),zt){let Dt=ce(P.speed/(P.def.speed*ka(P.lv).eng),0,1.1)*5.4;zt.update(Dt%1*.8+.2+(P.boost?.12:0),kt.thr,P.speed,P.grounded?ce((Math.abs(P.slip)-2)/8,0,1)+(xc?.4:0):0,P.boost,P.surf,!ct||!0,1)}}else if(lt==="paused"||lt==="menu"){if(P.sync(S),zt&&zt.update(.2,0,0,0,!1,"asphalt",!1),lt==="paused"&&$&&$.state==="done")for(let ht of $.bots)ht.step(S,x,1,!0);lt==="menu"&&Xa++}lt==="photo"&&P.sync(S)}let Jt=.28+tt*.55,Ot=g.update(T,Jt,tt,S,d.position,!1);m.update(Ot,tt,mc.set(P.x,P.y,P.z));let et=Ot.night;x.mats.windows&&"emissiveIntensity"in x.mats.windows&&(x.mats.windows.emissiveIntensity=et*1.4),rt&&(rt.visible=nt.visible=et>.25,nt.material.opacity=ce((et-.2)*.9,0,.7));{let ht=ce((et-.15)*1.5+(tt>.5?.4:0),0,1);if(V.setLights(ht>.3),V.setNight(ht,P.brakeOn),$)for(let Dt of $.bots)Dt.model.setLights(ht>.3),Dt.model.setNight(ht,0)}Q.intensity=ce((et-.2)*1.4,0,1)*1800,Q.intensity>0&&(P.pt(0,.7,2,Ut),Q.position.set(Ut.x,Ut.y,Ut.z),P.pt(0,.2,40,Ut),Q.target.position.set(Ut.x,Ut.y,Ut.z),Q.target.updateMatrixWorld()),x.seaTex&&x.seaTex.forEach((ht,Dt)=>{ht.offset.x=Rt*(Dt?-.004:.003),ht.offset.y=Rt*(Dt?.002:.004)}),x.treeTime.value=Rt,x.windmillBlades&&(x.windmillBlades.rotation.z=Rt*.6);for(let ht of It)ht.bm.uniforms.uT.value=Rt,ht.ring.rotation.z=Rt*.5,ht.g.visible=(lt!=="event"||!$)&&lt!=="menu",ht.lb.visible=Math.hypot(P.x-ht.e.start.x,P.z-ht.e.start.z)<1400,ht.lb.scale.setScalar(Math.max(1,Math.hypot(d.position.x-ht.e.start.x,d.position.z-ht.e.start.z)/160));for(let ht of De)ht.bm.uniforms.uT.value=Rt;if(Te(),Df(S),Mt.update(S,d.fov,p.domElement.height),at.update(S,d.fov,p.domElement.height),wt.update(Rt,d.position,tt,mc.set(P.vx,P.vy,P.vz)),C&&pc){if(w.render(),y<4&&(y++,y===4)){let ht=p.getContext(),Dt=new Uint8Array(8);ht.readPixels(Math.floor(ht.drawingBufferWidth/2),Math.floor(ht.drawingBufferHeight/2),1,1,ht.RGBA,ht.UNSIGNED_BYTE,Dt),Dt[3]===0&&(pc=!1,C=!1)}}else p.render(u,d)}let Ff=()=>{o(1,"Ready!"),setTimeout(()=>{n.load.style.display="none"},250),F(),lt="menu"};Vh(0),g.update(T,.3,0,0,d.position,!0),te(),d.position.copy(B);try{p.compile(u,d)}catch{}_c=requestAnimationFrame(qh),Ff();function Yh(){Xh=!1,cancelAnimationFrame(_c),removeEventListener("keydown",gn,!0),removeEventListener("keyup",He,!0),removeEventListener("resize",R),removeEventListener("blur",we),zt&&zt.dispose();try{p.dispose(),w.dispose()}catch{}e.remove(),s.save()}return{destroy:Yh,debug:{W:x,scene:u,camera:d,player:P,renderer:p,comp:w,get ev(){return $},startEvent:Yt,startRoam:Tt,act:ri,EV:Ht,COL:dt,setTod:U=>{T=U,a().tod=String(U)},get mode(){return lt},keys:Ft,openGarage:z,openEvents:N,sky:g,lights:m,onKey:Ie,get photo(){return L}}}}export{Ub as boot};
