var Gu=0,lh=1,Vu=2;var Os=1,Wu=2,Sr=3,bs=0,Fn=1,Jn=2,Pn=0,Tr=1,fi=2,ch=3,hh=4,xl=5;var di=100,Xu=101,qu=102,Yu=103,$u=104,Bs=200,Zu=201,Ku=202,Ju=203,uh=204,fh=205,Ea=206,ju=207,wa=208,Qu=209,ef=210,tf=211,nf=212,sf=213,rf=214,Oo=0,Bo=1,zo=2,cr=3,ko=4,Ho=5,Go=6,Vo=7,dh=0,af=1,of=2,Oi=0,Aa=1,Ra=2,Ca=3,zs=4,Pa=5,Ia=6,Da=7;var ph=300,ks=301,Er=302,vl=303,_l=304,ui=1e3,Gn=1001,Wo=1002,gn=1003,lf=1004;var La=1005;var qn=1006,yl=1007;var ns=1008;var Vn=1009,mh=1010,gh=1011,wr=1012,Ml=1013,Ti=1014,pi=1015,un=1016,bl=1017,Sl=1018,is=1020,xh=35902,vh=35899,_h=1021,yh=1022,ai=1023,ji=1026,Ei=1027,Tl=1028,El=1029,Ss=1030,wl=1031;var Al=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,Rl=35840,Cl=35841,Pl=35842,Il=35843,Dl=36196,Ll=37492,Nl=37496,Ul=37488,Fl=37489,Ba=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Hl=37811,Gl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,$l=37818,Zl=37819,Kl=37820,Jl=37821,jl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,za=36285,ic=36286;var Kr=2300,Xo=2301,Uo=2302,Kc=2303,Jc=2400,jc=2401,Qc=2402;var cf=3200,Mh=3201;var ka=0,hf=1,ss="",bn="srgb",Jr="srgb-linear",jr="linear",kt="srgb";var Fo=7680;var uf=519,ff=512,df=513,pf=514,bh=515,mf=516,gf=517,Sh=518,Th=519,Eh=35044;var wh="300 es",hi=2e3,hr=2001;function _p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Qr("canvas");return i.style.display="block",i}var lu={},ur=null;function ea(...i){let e="THREE."+i.shift();ur?ur("log",e,...i):console.log(e,...i)}function vf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=vf(i);let e="THREE."+i.shift();if(ur)ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=vf(i);let e="THREE."+i.shift();if(ur)ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ps(...i){let e=i.join(" ");e in lu||(lu[e]=!0,ut(...i))}function _f(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yf={[Oo]:Oo,[zo]:Go,[ko]:ko,[cr]:Ho,[Bo]:Bo,[Go]:zo,[Vo]:Vo,[Ho]:cr},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tc=Math.PI/180,qo=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function Mp(i,e){return(i%e+e)%e}function Ec(i,e,t){return(1-t)*i+t*e}function Mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(i,e){if(e.constructor===Float32Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sf(i,e){if(e.constructor===Float32Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dh=class Dh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var Me=Dh,Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],m=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],M=r[a+3];if(m!==M||c!==f||l!==d||u!==p){let g=c*f+l*d+u*p+m*M;g<0&&(f=-f,d=-d,p=-p,M=-M,g=-g);let x=1-o;if(g<.9995){let T=Math.acos(g),D=Math.sin(T);x=Math.sin(x*T)/D,o=Math.sin(o*T)/D,c=c*x+f*o,l=l*x+d*o,u=u*x+p*o,m=m*x+M*o}else{c=c*x+f*o,l=l*x+d*o,u=u*x+p*o,m=m*x+M*o;let T=1/Math.sqrt(c*c+l*l+u*u+m*m);c*=T,l*=T,u*=T,m*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],m=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*m+c*d-l*f,e[t+1]=c*p+u*f+l*m-o*d,e[t+2]=l*p+u*d+o*f-c*m,e[t+3]=u*p-o*m-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),m=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*u*m+l*d*p,this._y=l*d*m-f*u*p,this._z=l*u*p+f*d*m,this._w=l*u*m-f*d*p;break;case"YXZ":this._x=f*u*m+l*d*p,this._y=l*d*m-f*u*p,this._z=l*u*p-f*d*m,this._w=l*u*m+f*d*p;break;case"ZXY":this._x=f*u*m-l*d*p,this._y=l*d*m+f*u*p,this._z=l*u*p+f*d*m,this._w=l*u*m-f*d*p;break;case"ZYX":this._x=f*u*m-l*d*p,this._y=l*d*m+f*u*p,this._z=l*u*p-f*d*m,this._w=l*u*m+f*d*p;break;case"YZX":this._x=f*u*m+l*d*p,this._y=l*d*m+f*u*p,this._z=l*u*p-f*d*m,this._w=l*u*m-f*d*p;break;case"XZY":this._x=f*u*m-l*d*p,this._y=l*d*m-f*u*p,this._z=l*u*p+f*d*m,this._w=l*u*m+f*d*p;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],m=t[10],f=n+o+m;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>m){let d=2*Math.sqrt(1+n-o-m);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>m){let d=2*Math.sqrt(1+o-n-m);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+m-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+c*l+a*m-o*u,this.y=n+c*u+o*l-r*m,this.z=s+c*m+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var W=Lh,wc=new W,cu=new Sn,Nh=class Nh{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],m=n[7],f=n[2],d=n[5],p=n[8],M=s[0],g=s[3],x=s[6],T=s[1],D=s[4],E=s[7],S=s[2],U=s[5],_=s[8];return r[0]=a*M+o*T+c*S,r[3]=a*g+o*D+c*U,r[6]=a*x+o*E+c*_,r[1]=l*M+u*T+m*S,r[4]=l*g+u*D+m*U,r[7]=l*x+u*E+m*_,r[2]=f*M+d*T+p*S,r[5]=f*g+d*D+p*U,r[8]=f*x+d*E+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],m=u*a-o*l,f=o*c-u*r,d=l*r-a*c,p=t*m+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return e[0]=m*M,e[1]=(s*l-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;var _t=Nh,Ac=new _t,hu=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Dt=bp();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=Qr("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sp=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Tp=0,Cc=new W,Yn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=qn,a=ns,o=ai,c=Vn,l=i.DEFAULT_ANISOTROPY,u=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ts(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ph;Yn.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],m=c[8],f=c[1],d=c[5],p=c[9],M=c[2],g=c[6],x=c[10];if(Math.abs(u-f)<.01&&Math.abs(m-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(m+M)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(l+1)/2,E=(d+1)/2,S=(x+1)/2,U=(u+f)/4,_=(m+M)/4,I=(p+g)/4;return D>E&&D>S?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=U/n,r=_/n):E>S?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=U/s,r=I/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=I/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-p)*(g-p)+(m-M)*(m-M)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(m-M)/T,this.z=(f-u)/T,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var en=Uh,$o=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gl=class gl{constructor(e,t,n,s,r,a,o,c,l,u,m,f,d,p,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,m,f,d,p,M,g)}set(e,t,n,s,r,a,o,c,l,u,m,f,d,p,M,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=u,x[10]=m,x[14]=f,x[3]=d,x[7]=p,x[11]=M,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),a=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*m,p=o*u,M=o*m;t[0]=c*u,t[4]=-c*m,t[8]=l,t[1]=d+p*l,t[5]=f-M*l,t[9]=-o*c,t[2]=M-f*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*m,p=l*u,M=l*m;t[0]=f+M*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=M+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*m,p=l*u,M=l*m;t[0]=f-M*o,t[4]=-a*m,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*m,p=o*u,M=o*m;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+M,t[1]=c*m,t[5]=M*l+f,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,p=o*c,M=o*l;t[0]=c*u,t[4]=M-f*m,t[8]=p*m+d,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*m+p,t[10]=f-M*m}else if(e.order==="XZY"){let f=a*c,d=a*l,p=o*c,M=o*l;t[0]=c*u,t[4]=-m,t[8]=l*u,t[1]=f*m+M,t[5]=a*u,t[9]=d*m-p,t[2]=p*m-d,t[6]=o*u,t[10]=M*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ep,e,wp)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ls.crossVectors(n,ni),ls.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ls.crossVectors(n,ni)),ls.normalize(),lo.crossVectors(ni,ls),s[0]=ls.x,s[4]=lo.x,s[8]=ni.x,s[1]=ls.y,s[5]=lo.y,s[9]=ni.y,s[2]=ls.z,s[6]=lo.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],m=n[5],f=n[9],d=n[13],p=n[2],M=n[6],g=n[10],x=n[14],T=n[3],D=n[7],E=n[11],S=n[15],U=s[0],_=s[4],I=s[8],G=s[12],v=s[1],L=s[5],z=s[9],b=s[13],O=s[2],F=s[6],H=s[10],X=s[14],ee=s[3],V=s[7],Y=s[11],se=s[15];return r[0]=a*U+o*v+c*O+l*ee,r[4]=a*_+o*L+c*F+l*V,r[8]=a*I+o*z+c*H+l*Y,r[12]=a*G+o*b+c*X+l*se,r[1]=u*U+m*v+f*O+d*ee,r[5]=u*_+m*L+f*F+d*V,r[9]=u*I+m*z+f*H+d*Y,r[13]=u*G+m*b+f*X+d*se,r[2]=p*U+M*v+g*O+x*ee,r[6]=p*_+M*L+g*F+x*V,r[10]=p*I+M*z+g*H+x*Y,r[14]=p*G+M*b+g*X+x*se,r[3]=T*U+D*v+E*O+S*ee,r[7]=T*_+D*L+E*F+S*V,r[11]=T*I+D*z+E*H+S*Y,r[15]=T*G+D*b+E*X+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],m=e[6],f=e[10],d=e[14],p=e[3],M=e[7],g=e[11],x=e[15],T=c*d-l*f,D=o*d-l*m,E=o*f-c*m,S=a*d-l*u,U=a*f-c*u,_=a*m-o*u;return t*(M*T-g*D+x*E)-n*(p*T-g*S+x*U)+s*(p*D-M*S+x*_)-r*(p*E-M*U+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],m=e[9],f=e[10],d=e[11],p=e[12],M=e[13],g=e[14],x=e[15],T=t*o-n*a,D=t*c-s*a,E=t*l-r*a,S=n*c-s*o,U=n*l-r*o,_=s*l-r*c,I=u*M-m*p,G=u*g-f*p,v=u*x-d*p,L=m*g-f*M,z=m*x-d*M,b=f*x-d*g,O=T*b-D*z+E*L+S*v-U*G+_*I;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return e[0]=(o*b-c*z+l*L)*F,e[1]=(s*z-n*b-r*L)*F,e[2]=(M*_-g*U+x*S)*F,e[3]=(f*U-m*_-d*S)*F,e[4]=(c*v-a*b-l*G)*F,e[5]=(t*b-s*v+r*G)*F,e[6]=(g*E-p*_-x*D)*F,e[7]=(u*_-f*E+d*D)*F,e[8]=(a*z-o*v+l*I)*F,e[9]=(n*v-t*z-r*I)*F,e[10]=(p*U-M*E+x*T)*F,e[11]=(m*E-u*U-d*T)*F,e[12]=(o*G-a*L-c*I)*F,e[13]=(t*L-n*G+s*I)*F,e[14]=(M*D-p*S-g*T)*F,e[15]=(u*S-m*D+f*T)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,m=o+o,f=r*l,d=r*u,p=r*m,M=a*u,g=a*m,x=o*m,T=c*l,D=c*u,E=c*m,S=n.x,U=n.y,_=n.z;return s[0]=(1-(M+x))*S,s[1]=(d+E)*S,s[2]=(p-D)*S,s[3]=0,s[4]=(d-E)*U,s[5]=(1-(f+x))*U,s[6]=(g+T)*U,s[7]=0,s[8]=(p+D)*_,s[9]=(g-T)*_,s[10]=(1-(f+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),c=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let l=1/a,u=1/o,m=1/c;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=m,xi.elements[9]*=m,xi.elements[10]*=m,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=hi,c=!1){let l=this.elements,u=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,M;if(c)p=r/(a-r),M=a*r/(a-r);else if(o===hi)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===hr)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,c=!1){let l=this.elements,u=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,M;if(c)p=1/(a-r),M=a/(a-r);else if(o===hi)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===hr)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=m,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gl.prototype.isMatrix4=!0;var Tt=gl,Xs=new W,xi=new Tt,Ep=new W(0,0,0),wp=new W(1,1,1),ls=new W,lo=new W,ni=new W,fu=new Tt,du=new Sn,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],m=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Lt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,pu=new W,qs=new Sn,Xi=new Tt,co=new W,Br=new W,Rp=new W,Cp=new Sn,mu=new W(1,0,0),gu=new W(0,1,0),xu=new W(0,0,1),vu={type:"added"},Pp={type:"removed"},Ys={type:"childadded",child:null},Pc={type:"childremoved",child:null},Tn=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Cn,n=new Sn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new _t}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Br,co,this.up):Xi.lookAt(co,Br,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Xi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pp),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let m=c[l];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),m=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tn.DEFAULT_UP=new W(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),x=this._getHandJoint(l,M);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],f=u.position.distanceTo(m.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=Mp(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ic(a,r,e+1/3),this.g=Ic(a,r,e),this.b=Ic(a,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Dt.workingToColorSpace(Hn.copy(this),e),Math.round(Lt(Hn.r*255,0,255))*65536+Math.round(Lt(Hn.g*255,0,255))*256+Math.round(Lt(Hn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=u<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=bn){Dt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(ho);let n=Ec(cs.h,ho.h,t),s=Ec(cs.s,ho.s,t),r=Ec(cs.l,ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new at;at.NAMES=Tf;var ia=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new W,qi=new W,Dc=new W,Yi=new W,$s=new W,Zs=new W,_u=new W,Lc=new W,Nc=new W,Uc=new W,Fc=new en,Oc=new en,Bc=new en,Ki=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),qi.subVectors(n,t),Dc.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(qi),c=vi.dot(Dc),l=qi.dot(qi),u=qi.dot(Dc),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,d=(l*c-o*u)*f,p=(a*u-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(a,Yi.y),c.addScaledVector(o,Yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),qi.subVectors(e,t),vi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),vi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Zs.subVectors(r,n),Lc.subVectors(e,n);let c=$s.dot(Lc),l=Zs.dot(Lc);if(c<=0&&l<=0)return t.copy(n);Nc.subVectors(e,s);let u=$s.dot(Nc),m=Zs.dot(Nc);if(u>=0&&m<=u)return t.copy(s);let f=c*m-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector($s,a);Uc.subVectors(e,r);let d=$s.dot(Uc),p=Zs.dot(Uc);if(p>=0&&d<=p)return t.copy(r);let M=d*l-c*p;if(M<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Zs,o);let g=u*p-d*m;if(g<=0&&m-u>=0&&d-p>=0)return _u.subVectors(r,s),o=(m-u)/(m-u+(d-p)),t.copy(s).addScaledVector(_u,o);let x=1/(g+M+f);return a=M*x,o=f*x,t.copy(n).addScaledVector($s,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ni=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),fo.subVectors(this.max,zr),Ks.subVectors(e.a,zr),Js.subVectors(e.b,zr),js.subVectors(e.c,zr),hs.subVectors(Js,Ks),us.subVectors(js,Js),ws.subVectors(Ks,js);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-ws.z,ws.y,hs.z,0,-hs.x,us.z,0,-us.x,ws.z,0,-ws.x,-hs.y,hs.x,0,-us.y,us.x,0,-ws.y,ws.x,0];return!zc(t,Ks,Js,js,fo)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Ks,Js,js,fo))?!1:(po.crossVectors(hs,us),t=[po.x,po.y,po.z],zc(t,Ks,Js,js,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new W,new W,new W,new W,new W,new W,new W,new W],_i=new W,uo=new Ni,Ks=new W,Js=new W,js=new W,hs=new W,us=new W,ws=new W,zr=new W,fo=new W,po=new W,As=new W;function zc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){As.fromArray(i,r);let o=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),u=n.dot(As);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var yn=new W,mo=new Me,Dp=0,cn=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.array)}};var sa=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lp=new Ni,kr=new W,kc=new W,ds=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(kc)),this.expandByPoint(kr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Np=0,ci=new Tt,Hc=new Tn,Qs=new W,ii=new Ni,Hr=new Ni,Rn=new W,xn=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(ii.min,Hr.min),ii.expandByPoint(Rn),Rn.addVectors(ii.max,Hr.max),ii.expandByPoint(Rn)):(ii.expandByPoint(Hr.min),ii.expandByPoint(Hr.max))}ii.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Rn.fromBufferAttribute(o,l),c&&(Qs.fromBufferAttribute(e,l),Rn.add(Qs)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new W,c[G]=new W;let u=new W,m=new W,f=new W,d=new Me,p=new Me,M=new Me,g=new W,x=new W;function T(G,v,L){l[G]=l[v]=l[L]=1,u.fromBufferAttribute(n,G),m.fromBufferAttribute(n,v),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,G),p.fromBufferAttribute(r,v),M.fromBufferAttribute(r,L),m.sub(u),f.sub(u),p.sub(d),M.sub(d);let z=1/(p.x*M.y-M.x*p.y);isFinite(z)&&(g.copy(m).multiplyScalar(M.y).addScaledVector(f,-p.y).multiplyScalar(z),x.copy(f).multiplyScalar(p.x).addScaledVector(m,-M.x).multiplyScalar(z),o[G].add(g),o[v].add(g),o[L].add(g),c[G].add(x),c[v].add(x),c[L].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let G=0,v=D.length;G<v;++G){let L=D[G],z=L.start,b=L.count;for(let O=z,F=z+b;O<F;O+=3)T(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new W,S=new W,U=new W,_=new W;function I(G){U.fromBufferAttribute(s,G),_.copy(U);let v=o[G];E.copy(v),E.sub(U.multiplyScalar(U.dot(v))).normalize(),S.crossVectors(_,v);let z=S.dot(c[G])<0?-1:1;a.setXYZW(G,E.x,E.y,E.z,z)}for(let G=0,v=n.count;G<v;++G)l[G]&&I(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,u=new W,m=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,m=o.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?d=c[M]*o.data.stride+o.offset:d=c[M]*u;for(let x=0;x<u;x++)f[p++]=l[d++]}return new cn(f,u,m)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,m=l.length;u<m;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let m=0,f=l.length;m<f;m++){let d=l[m];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],m=r[l];for(let f=0,d=m.length;f<d;f++)u.push(m[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},aa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Xn=new W,pr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.data.array)}},Gc=new W,Up=new W,Fp=new _t,yi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gc.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fp.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Op=0,Ui=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Tr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fi=class extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},er,Gr=new W,tr=new W,nr=new W,ir=new Me,Vr=new Me,Ef=new Tt,go=new W,Wr=new W,xo=new W,Mu=new Me,Vc=new Me,bu=new Me,Qi=class extends Tn{constructor(e=new Fi){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new xn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new aa(t,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new pr(n,3,0,!1)),er.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=er,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),Ef.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;vo(go.set(-.5,-.5,0),nr,a,tr,s,r),vo(Wr.set(.5,-.5,0),nr,a,tr,s,r),vo(xo.set(.5,.5,0),nr,a,tr,s,r),Mu.set(0,0),Vc.set(1,0),bu.set(1,1);let o=e.ray.intersectTriangle(go,Wr,xo,!1,Gr);if(o===null&&(vo(Wr.set(-.5,.5,0),nr,a,tr,s,r),Vc.set(0,1),o=e.ray.intersectTriangle(go,xo,Wr,!1,Gr),o===null))return;let c=e.ray.origin.distanceTo(Gr);c<e.near||c>e.far||t.push({distance:c,point:Gr.clone(),uv:Ki.getInterpolation(Gr,go,Wr,xo,Mu,Vc,bu,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function vo(i,e,t,n,s,r){ir.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*ir.x-s*ir.y,Vr.y=s*ir.x+r*ir.y):Vr.copy(ir),i.copy(e),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(Ef)}var Zi=new W,Wc=new W,_o=new W,yo=new W,Ko=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),yo.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=yo.dot(this.direction),c=-yo.dot(_o),l=yo.lengthSq(),u=Math.abs(1-a*a),m,f,d,p;if(u>0)if(m=a*c-o,f=a*o-c,p=r*u,m>=0)if(f>=-p)if(f<=p){let M=1/u;m*=M,f*=M,d=m*(m+a*f+2*o)+f*(a*m+f+2*c)+l}else f=r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*c)+l;else f=-r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*c)+l;else f<=-p?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-c),r),d=-m*m+f*(f+2*c)+l):f<=p?(m=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-c),r),d=-m*m+f*(f+2*c)+l);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Wc).addScaledVector(_o,f),d}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,c=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,c=(e.min.z-f.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,m=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,M=t.y-a.y,g=t.z-a.z,x=n.x-a.x,T=n.y-a.y,D=n.z-a.z,E=Math.abs(c),S=Math.abs(l),U=Math.abs(u),_,I,G,v,L,z,b,O,F,H,X,ee;if(E>=S&&E>=U?(G=c,z=m,F=p,ee=x,c>=0?(_=l,I=u,v=f,L=d,b=M,O=g,H=T,X=D):(_=u,I=l,v=d,L=f,b=g,O=M,H=D,X=T)):S>=U?(G=l,z=f,F=M,ee=T,l>=0?(_=u,I=c,v=d,L=m,b=g,O=p,H=D,X=x):(_=c,I=u,v=m,L=d,b=p,O=g,H=x,X=D)):(G=u,z=d,F=g,ee=D,u>=0?(_=c,I=l,v=m,L=f,b=p,O=M,H=x,X=T):(_=l,I=c,v=f,L=m,b=M,O=p,H=T,X=x)),G===0)return null;let V=_/G,Y=I/G,se=1/G,ge=v-V*z,Se=L-Y*z,ie=b-V*F,ve=O-Y*F,Pe=H-V*ee,qe=X-Y*ee,Ee=Pe*ve-qe*ie,We=ge*qe-Se*Pe,ze=ie*Se-ve*ge;if(s){if(Ee<0||We<0||ze<0)return null}else if((Ee<0||We<0||ze<0)&&(Ee>0||We>0||ze>0))return null;let Ge=Ee+We+ze;if(Ge===0)return null;let ot=se*(Ee*z+We*F+ze*ee);return(Ge>0?ot<0:ot>0)?null:this.at(ot/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new Tt,Rs=new Ko,Mo=new ds,Tu=new W,bo=new W,So=new W,To=new W,Xc=new W,Eo=new W,Eu=new W,wo=new W,ft=class extends Tn{constructor(e=new xn,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],m=r[c];u!==0&&(Xc.fromBufferAttribute(m,e),a?Eo.addScaledVector(Xc,u):Eo.addScaledVector(Xc.sub(t),u))}t.add(Eo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Mo.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Mo,Tu)===null||Rs.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=f.length;p<M;p++){let g=f[p],x=a[g.materialIndex],T=Math.max(g.start,d.start),D=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let E=T,S=D;E<S;E+=3){let U=o.getX(E),_=o.getX(E+1),I=o.getX(E+2);s=Ao(this,x,e,n,l,u,m,U,_,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=p,x=M;g<x;g+=3){let T=o.getX(g),D=o.getX(g+1),E=o.getX(g+2);s=Ao(this,a,e,n,l,u,m,T,D,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,M=f.length;p<M;p++){let g=f[p],x=a[g.materialIndex],T=Math.max(g.start,d.start),D=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let E=T,S=D;E<S;E+=3){let U=E,_=E+1,I=E+2;s=Ao(this,x,e,n,l,u,m,U,_,I),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let g=p,x=M;g<x;g+=3){let T=g,D=g+1,E=g+2;s=Ao(this,a,e,n,l,u,m,T,D,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bp(i,e,t,n,s,r,a,o){let c;if(e.side===Fn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===bs,o),c===null)return null;wo.copy(o),wo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wo);return l<t.near||l>t.far?null:{distance:l,point:wo.clone(),object:i}}function Ao(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,bo),i.getVertexPosition(c,So),i.getVertexPosition(l,To);let u=Bp(i,e,t,n,bo,So,To,Eu);if(u){let m=new W;Ki.getBarycoord(Eu,bo,So,To,m),s&&(u.uv=Ki.getInterpolatedAttribute(s,o,c,l,m,new Me)),r&&(u.uv1=Ki.getInterpolatedAttribute(r,o,c,l,m,new Me)),a&&(u.normal=Ki.getInterpolatedAttribute(a,o,c,l,m,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new W,materialIndex:0};Ki.getNormal(bo,So,To,f.normal),u.face=f,u.barycoord=m}return u}var es=class extends Yn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=gn,u=gn,m,f){super(null,a,o,c,l,u,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new Tt,wu=new Tt,Ro=[],Au=new Ni,zp=new Tt,Xr=new ft,qr=new ds,ts=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Au.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),qr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),wu.multiplyMatrices(n,sr),Xr.matrixWorld=wu,Xr.raycast(e,Ro);for(let a=0,o=Ro.length;a<o;a++){let c=Ro[a];c.instanceId=r,c.object=this,t.push(c)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,Tl,pi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new ds,kp=new Me(.5,.5),Co=new W,ms=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],m=r[5],f=r[6],d=r[7],p=r[8],M=r[9],g=r[10],x=r[11],T=r[12],D=r[13],E=r[14],S=r[15];if(s[0].setComponents(l-a,d-u,x-p,S-T).normalize(),s[1].setComponents(l+a,d+u,x+p,S+T).normalize(),s[2].setComponents(l+o,d+m,x+M,S+D).normalize(),s[3].setComponents(l-o,d-m,x-M,S-D).normalize(),n)s[4].setComponents(c,f,g,E).normalize(),s[5].setComponents(l-c,d-f,x-g,S-E).normalize();else if(s[4].setComponents(l-c,d-f,x-g,S-E).normalize(),t===hi)s[5].setComponents(l+c,d+f,x+g,S+E).normalize();else if(t===hr)s[5].setComponents(c,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=kp.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Tt,Jo=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oa=class extends Yn{constructor(e=[],t=ks,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ds=class extends Yn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends Yn{constructor(e,t,n=Ti,s,r,a,o=gn,c=gn,l,u=ji,m=1){if(u!==ji&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Mi{constructor(e,t=Ti,n=ks,s,r,a=gn,o=gn,c,l=ji){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},on=class i extends xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],m=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(m,2));function p(M,g,x,T,D,E,S,U,_,I,G){let v=E/_,L=S/I,z=E/2,b=S/2,O=U/2,F=_+1,H=I+1,X=0,ee=0,V=new W;for(let Y=0;Y<H;Y++){let se=Y*L-b;for(let ge=0;ge<F;ge++){let Se=ge*v-z;V[M]=Se*T,V[g]=se*D,V[x]=O,l.push(V.x,V.y,V.z),V[M]=0,V[g]=0,V[x]=U>0?1:-1,u.push(V.x,V.y,V.z),m.push(ge/_),m.push(1-Y/I),X+=1}}for(let Y=0;Y<I;Y++)for(let se=0;se<_;se++){let ge=f+se+F*Y,Se=f+se+F*(Y+1),ie=f+(se+1)+F*(Y+1),ve=f+(se+1)+F*Y;c.push(ge,Se,ve),c.push(Se,ie,ve),ee+=6}o.addGroup(d,ee,G),d+=ee,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gs=class i extends xn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,m=Math.PI/2*e,f=t,d=2*m+f,p=n*2+r,M=s+1,g=new W,x=new W;for(let T=0;T<=p;T++){let D=0,E=0,S=0,U=0;if(T<=n){let G=T/n,v=G*Math.PI/2;E=-u-e*Math.cos(v),S=e*Math.sin(v),U=-e*Math.cos(v),D=G*m}else if(T<=n+r){let G=(T-n)/r;E=-u+G*t,S=e,U=0,D=m+G*f}else{let G=(T-n-r)/n,v=G*Math.PI/2;E=u+e*Math.sin(v),S=e*Math.cos(v),U=e*Math.sin(v),D=m+f+G*m}let _=Math.max(0,Math.min(1,D/d)),I=0;T===0?I=.5/s:T===p&&(I=-.5/s);for(let G=0;G<=s;G++){let v=G/s,L=v*Math.PI*2,z=Math.sin(L),b=Math.cos(L);x.x=-S*b,x.y=E,x.z=S*z,o.push(x.x,x.y,x.z),g.set(-S*b,U,S*z),g.normalize(),c.push(g.x,g.y,g.z),l.push(v+I,_)}if(T>0){let G=(T-1)*M;for(let v=0;v<s;v++){let L=G+v,z=G+v+1,b=T*M+v,O=T*M+v+1;a.push(L,z,b),a.push(z,O,b)}}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ha=class i extends xn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new W,u=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let d=n+m/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bi=class i extends xn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],f=[],d=[],p=0,M=[],g=n/2,x=0;T(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function T(){let E=new W,S=new W,U=0,_=(t-e)/n;for(let I=0;I<=r;I++){let G=[],v=I/r,L=v*(t-e)+e;for(let z=0;z<=s;z++){let b=z/s,O=b*c+o,F=Math.sin(O),H=Math.cos(O);S.x=L*F,S.y=-v*n+g,S.z=L*H,m.push(S.x,S.y,S.z),E.set(F,_,H).normalize(),f.push(E.x,E.y,E.z),d.push(b,1-v),G.push(p++)}M.push(G)}for(let I=0;I<s;I++)for(let G=0;G<r;G++){let v=M[G][I],L=M[G+1][I],z=M[G+1][I+1],b=M[G][I+1];(e>0||G!==0)&&(u.push(v,L,b),U+=3),(t>0||G!==r-1)&&(u.push(L,z,b),U+=3)}l.addGroup(x,U,0),x+=U}function D(E){let S=p,U=new Me,_=new W,I=0,G=E===!0?e:t,v=E===!0?1:-1;for(let z=1;z<=s;z++)m.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),p++;let L=p;for(let z=0;z<=s;z++){let O=z/s*c+o,F=Math.cos(O),H=Math.sin(O);_.x=G*H,_.y=g*v,_.z=G*F,m.push(_.x,_.y,_.z),f.push(0,v,0),U.x=F*.5+.5,U.y=H*.5*v+.5,d.push(U.x,U.y),p++}for(let z=0;z<s;z++){let b=S+z,O=L+z;E===!0?u.push(O,O+1,b):u.push(O+1,O,b),I+=3}l.addGroup(x,I,E===!0?1:2),x+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ls=class i extends bi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],a=[],o=new W,c=new Tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*m+this.aX,l=f*m+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jo=class extends mr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,m){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+m)+(c-o)/m;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Cu=new W,Pu=new W,qc=new Ah,Yc=new Ah,$c=new Ah,Qo=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Pu.subVectors(s[0],s[1]).add(s[0]),l=Pu);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(m),d),M=Math.pow(m.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),p<1e-4&&(p=M),g<1e-4&&(g=M),qc.initNonuniformCatmullRom(l.x,m.x,f.x,u.x,p,M,g),Yc.initNonuniformCatmullRom(l.y,m.y,f.y,u.y,p,M,g),$c.initNonuniformCatmullRom(l.z,m.z,f.z,u.z,p,M,g)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(l.x,m.x,f.x,u.x,this.tension),Yc.initCatmullRom(l.y,m.y,f.y,u.y,this.tension),$c.initCatmullRom(l.z,m.z,f.z,u.z,this.tension));return n.set(qc.calc(c),Yc.calc(c),$c.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Hp(i,e){let t=1-i;return t*t*e}function Gp(i,e){return 2*(1-i)*i*e}function Vp(i,e){return i*i*e}function $r(i,e,t,n){return Hp(i,e)+Gp(i,t)+Vp(i,n)}function Wp(i,e){let t=1-i;return t*t*t*e}function Xp(i,e){let t=1-i;return 3*t*t*i*e}function qp(i,e){return 3*(1-i)*i*i*e}function Yp(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return Wp(i,e)+Xp(i,t)+qp(i,n)+Yp(i,s)}var ua=class extends si{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends si{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y),Zr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends si{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends si{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends si{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends si{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Iu(o,c.x,l.x,u.x,m.x),Iu(o,c.y,l.y,u.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},eh=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:Qo,CubicBezierCurve:ua,CubicBezierCurve3:el,EllipseCurve:mr,LineCurve:fa,LineCurve3:tl,QuadraticBezierCurve:da,QuadraticBezierCurve3:nl,SplineCurve:pa}),il=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new eh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ma=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new da(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ua(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new mr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let m=l.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends ma{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ma().fromJSON(s))}return this}};function $p(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Qp(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,m=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<c&&(c=p),d>u&&(u=d),p>m&&(m=p)}l=Math.max(u-o,m-c),l=l!==0?32767/l:0}return ga(r,a,t,o,c,l,0),a}function wf(i,e,t,n,s){let r;if(s===h0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Du(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Du(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(va(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||an(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ga(i,e,t,n,s,r,a){if(!i)return;!a&&r&&s0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Kp(i,n,s,r):Zp(i)){e.push(c.i,i.i,l.i),va(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Jp(Ns(i),e),ga(i,e,t,n,s,r,2)):a===2&&jp(i,e,t,n,s,r):ga(Ns(i),e,t,n,s,r,1);break}}}function Zp(i){let e=i.prev,t=i,n=i.next;if(an(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),m=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=m&&p.y<=d&&Yr(s,o,r,c,a,l,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Kp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,m=r.y,f=a.y,d=Math.min(o,c,l),p=Math.min(u,m,f),M=Math.max(o,c,l),g=Math.max(u,m,f),x=th(d,p,e,t,n),T=th(M,g,e,t,n),D=i.prevZ,E=i.nextZ;for(;D&&D.z>=x&&E&&E.z<=T;){if(D.x>=d&&D.x<=M&&D.y>=p&&D.y<=g&&D!==s&&D!==a&&Yr(o,u,c,m,l,f,D.x,D.y)&&an(D.prev,D,D.next)>=0||(D=D.prevZ,E.x>=d&&E.x<=M&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Yr(o,u,c,m,l,f,E.x,E.y)&&an(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;D&&D.z>=x;){if(D.x>=d&&D.x<=M&&D.y>=p&&D.y<=g&&D!==s&&D!==a&&Yr(o,u,c,m,l,f,D.x,D.y)&&an(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;E&&E.z<=T;){if(E.x>=d&&E.x<=M&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Yr(o,u,c,m,l,f,E.x,E.y)&&an(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Jp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!gr(n,s)&&Rf(n,t,t.next,s)&&xa(n,s)&&xa(s,n)&&(e.push(n.i,t.i,s.i),va(t),va(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function jp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&o0(a,o)){let c=Cf(a,o);a=Ns(a,a.next),c=Ns(c,c.next),ga(a,e,t,n,s,r,0),ga(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Qp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=wf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(a0(l))}s.sort(e0);for(let r=0;r<s.length;r++)t=t0(s[r],t);return t}function e0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function t0(i,e){let t=n0(i,e);if(!t)return e;let n=Cf(t,i);return Ns(n,n.next),Ns(t,t.next)}function n0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Af(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);xa(t,i)&&(m<u||m===u&&(t.x>a.x||t.x===a.x&&i0(a,t)))&&(a=t,u=m)}t=t.next}while(t!==o);return a}function i0(i,e){return an(i.prev,i,e.prev)<0&&an(e.next,i,i.next)<0}function s0(i,e,t,n){let s=i;do s.z===0&&(s.z=th(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r0(s)}function r0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function th(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function a0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Af(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Yr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Af(i,e,t,n,s,r,a,o)}function o0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!l0(i,e)&&(xa(i,e)&&xa(e,i)&&c0(i,e)&&(an(i.prev,i,e.prev)||an(i,e.prev,e))||gr(i,e)&&an(i.prev,i,i.next)>0&&an(e.prev,e,e.next)>0)}function an(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function Rf(i,e,t,n){let s=Io(an(i,e,t)),r=Io(an(i,e,n)),a=Io(an(t,n,i)),o=Io(an(t,n,e));return!!(s!==r&&a!==o||s===0&&Po(i,t,e)||r===0&&Po(i,n,e)||a===0&&Po(t,i,n)||o===0&&Po(t,e,n))}function Po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Io(i){return i>0?1:i<0?-1:0}function l0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xa(i,e){return an(i.prev,i,i.next)<0?an(i,e,i.next)>=0&&an(i,i.prev,e)>=0:an(i,e,i.prev)<0||an(i,i.next,e)<0}function c0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cf(i,e){let t=nh(i.i,i.x,i.y),n=nh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Du(i,e,t,n){let s=nh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ih=class{static triangulate(e,t,n=2){return $p(e,t,n)}},Di=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lu(e),Nu(n,e);let a=e.length;t.forEach(Lu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Nu(n,t[c]);let o=ih.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Lu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xs=class i extends xn{constructor(e=new Si([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:u0,D,E=!1,S,U,_,I;if(x){D=x.getSpacedPoints(u),E=!0,f=!1;let pe=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(u,pe),U=new W,_=new W,I=new W}f||(g=0,d=0,p=0,M=0);let G=o.extractPoints(l),v=G.shape,L=G.holes;if(!Di.isClockWise(v)){v=v.reverse();for(let pe=0,Le=L.length;pe<Le;pe++){let Ie=L[pe];Di.isClockWise(Ie)&&(L[pe]=Ie.reverse())}}function b(pe){let Ie=10000000000000001e-36,Fe=pe[0];for(let Be=1;Be<=pe.length;Be++){let st=Be%pe.length,He=pe[st],pt=He.x-Fe.x,xt=He.y-Fe.y,Mt=pt*pt+xt*xt,Q=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Fe.x),Math.abs(Fe.y)),Gt=Ie*Q*Q;if(Mt<=Gt){pe.splice(st,1),Be--;continue}Fe=He}}b(v),L.forEach(b);let O=L.length,F=v;for(let pe=0;pe<O;pe++){let Le=L[pe];v=v.concat(Le)}function H(pe,Le,Ie){return Le||dt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Le,Ie)}let X=v.length;function ee(pe,Le,Ie){let Fe,Be,st,He=pe.x-Le.x,pt=pe.y-Le.y,xt=Ie.x-pe.x,Mt=Ie.y-pe.y,Q=He*He+pt*pt,Gt=He*Mt-pt*xt;if(Math.abs(Gt)>Number.EPSILON){let gt=Math.sqrt(Q),bt=Math.sqrt(xt*xt+Mt*Mt),Re=Le.x-pt/gt,Nt=Le.y+He/gt,$e=Ie.x-Mt/bt,et=Ie.y+xt/bt,k=(($e-Re)*Mt-(et-Nt)*xt)/(He*Mt-pt*xt);Fe=Re+He*k-pe.x,Be=Nt+pt*k-pe.y;let w=Fe*Fe+Be*Be;if(w<=2)return new Me(Fe,Be);st=Math.sqrt(w/2)}else{let gt=!1;He>Number.EPSILON?xt>Number.EPSILON&&(gt=!0):He<-Number.EPSILON?xt<-Number.EPSILON&&(gt=!0):Math.sign(pt)===Math.sign(Mt)&&(gt=!0),gt?(Fe=-pt,Be=He,st=Math.sqrt(Q)):(Fe=He,Be=pt,st=Math.sqrt(Q/2))}return new Me(Fe/st,Be/st)}let V=[];for(let pe=0,Le=F.length,Ie=Le-1,Fe=pe+1;pe<Le;pe++,Ie++,Fe++)Ie===Le&&(Ie=0),Fe===Le&&(Fe=0),V[pe]=ee(F[pe],F[Ie],F[Fe]);let Y=[],se,ge=V.concat();for(let pe=0,Le=O;pe<Le;pe++){let Ie=L[pe];se=[];for(let Fe=0,Be=Ie.length,st=Be-1,He=Fe+1;Fe<Be;Fe++,st++,He++)st===Be&&(st=0),He===Be&&(He=0),se[Fe]=ee(Ie[Fe],Ie[st],Ie[He]);Y.push(se),ge=ge.concat(se)}let Se;if(g===0)Se=Di.triangulateShape(F,L);else{let pe=[],Le=[];for(let Ie=0;Ie<g;Ie++){let Fe=Ie/g,Be=d*Math.cos(Fe*Math.PI/2),st=p*Math.sin(Fe*Math.PI/2)+M;for(let He=0,pt=F.length;He<pt;He++){let xt=H(F[He],V[He],st);We(xt.x,xt.y,-Be),Fe===0&&pe.push(xt)}for(let He=0,pt=O;He<pt;He++){let xt=L[He];se=Y[He];let Mt=[];for(let Q=0,Gt=xt.length;Q<Gt;Q++){let gt=H(xt[Q],se[Q],st);We(gt.x,gt.y,-Be),Fe===0&&Mt.push(gt)}Fe===0&&Le.push(Mt)}}Se=Di.triangulateShape(pe,Le)}let ie=Se.length,ve=p+M;for(let pe=0;pe<X;pe++){let Le=f?H(v[pe],ge[pe],ve):v[pe];E?(_.copy(S.normals[0]).multiplyScalar(Le.x),U.copy(S.binormals[0]).multiplyScalar(Le.y),I.copy(D[0]).add(_).add(U),We(I.x,I.y,I.z)):We(Le.x,Le.y,0)}for(let pe=1;pe<=u;pe++)for(let Le=0;Le<X;Le++){let Ie=f?H(v[Le],ge[Le],ve):v[Le];E?(_.copy(S.normals[pe]).multiplyScalar(Ie.x),U.copy(S.binormals[pe]).multiplyScalar(Ie.y),I.copy(D[pe]).add(_).add(U),We(I.x,I.y,I.z)):We(Ie.x,Ie.y,m/u*pe)}for(let pe=g-1;pe>=0;pe--){let Le=pe/g,Ie=d*Math.cos(Le*Math.PI/2),Fe=p*Math.sin(Le*Math.PI/2)+M;for(let Be=0,st=F.length;Be<st;Be++){let He=H(F[Be],V[Be],Fe);We(He.x,He.y,m+Ie)}for(let Be=0,st=L.length;Be<st;Be++){let He=L[Be];se=Y[Be];for(let pt=0,xt=He.length;pt<xt;pt++){let Mt=H(He[pt],se[pt],Fe);E?We(Mt.x,Mt.y+D[u-1].y,D[u-1].x+Ie):We(Mt.x,Mt.y,m+Ie)}}}Pe(),qe();function Pe(){let pe=s.length/3;if(f){let Le=0,Ie=X*Le;for(let Fe=0;Fe<ie;Fe++){let Be=Se[Fe];ze(Be[2]+Ie,Be[1]+Ie,Be[0]+Ie)}Le=u+g*2,Ie=X*Le;for(let Fe=0;Fe<ie;Fe++){let Be=Se[Fe];ze(Be[0]+Ie,Be[1]+Ie,Be[2]+Ie)}}else{for(let Le=0;Le<ie;Le++){let Ie=Se[Le];ze(Ie[2],Ie[1],Ie[0])}for(let Le=0;Le<ie;Le++){let Ie=Se[Le];ze(Ie[0]+X*u,Ie[1]+X*u,Ie[2]+X*u)}}n.addGroup(pe,s.length/3-pe,0)}function qe(){let pe=s.length/3,Le=0;Ee(F,Le),Le+=F.length;for(let Ie=0,Fe=L.length;Ie<Fe;Ie++){let Be=L[Ie];Ee(Be,Le),Le+=Be.length}n.addGroup(pe,s.length/3-pe,1)}function Ee(pe,Le){let Ie=pe.length;for(;--Ie>=0;){let Fe=Ie,Be=Ie-1;Be<0&&(Be=pe.length-1);for(let st=0,He=u+g*2;st<He;st++){let pt=X*st,xt=X*(st+1),Mt=Le+Fe+pt,Q=Le+Be+pt,Gt=Le+Be+xt,gt=Le+Fe+xt;Ge(Mt,Q,Gt,gt)}}}function We(pe,Le,Ie){c.push(pe),c.push(Le),c.push(Ie)}function ze(pe,Le,Ie){ot(pe),ot(Le),ot(Ie);let Fe=s.length/3,Be=T.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);nt(Be[0]),nt(Be[1]),nt(Be[2])}function Ge(pe,Le,Ie,Fe){ot(pe),ot(Le),ot(Fe),ot(Le),ot(Ie),ot(Fe);let Be=s.length/3,st=T.generateSideWallUV(n,s,Be-6,Be-3,Be-2,Be-1);nt(st[0]),nt(st[1]),nt(st[3]),nt(st[1]),nt(st[2]),nt(st[3])}function ot(pe){s.push(c[pe*3+0]),s.push(c[pe*3+1]),s.push(c[pe*3+2])}function nt(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new eh[s.type]().fromJSON(s)),new i(n,e.options)}},u0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Me(r,a),new Me(o,c),new Me(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],m=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],M=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-m),new Me(f,1-p),new Me(M,1-x)]:[new Me(o,1-c),new Me(u,1-m),new Me(d,1-p),new Me(g,1-x)]}};function f0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hn=class i extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,m=e/o,f=t/c,d=[],p=[],M=[],g=[];for(let x=0;x<u;x++){let T=x*f-a;for(let D=0;D<l;D++){let E=D*m-r;p.push(E,-T,0),M.push(0,0,1),g.push(D/o),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let T=0;T<o;T++){let D=T+l*x,E=T+l*(x+1),S=T+1+l*(x+1),U=T+1+l*x;d.push(D,E,U),d.push(E,S,U)}this.setIndex(d),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(M,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _a=class i extends xn{constructor(e=new Si([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(a,2));function l(u){let m=s.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Di.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=p.length;g<x;g++){let T=p[g];Di.isClockWise(T)===!0&&(p[g]=T.reverse())}let M=Di.triangulateShape(d,p);for(let g=0,x=p.length;g<x;g++){let T=p[g];d=d.concat(T)}for(let g=0,x=d.length;g<x;g++){let T=d[g];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let g=0,x=M.length;g<x;g++){let T=M[g],D=T[0]+m,E=T[1]+m,S=T[2]+m;n.push(D,E,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return d0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function d0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Un=class i extends xn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],m=new W,f=new W,d=[],p=[],M=[],g=[];for(let x=0;x<=n;x++){let T=[],D=x/n,E=a+D*o,S=e*Math.cos(E),U=Math.sqrt(e*e-S*S),_=0;x===0&&a===0?_=.5/t:x===n&&c===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){let G=I/t,v=s+G*r;m.x=-U*Math.cos(v),m.y=S,m.z=U*Math.sin(v),p.push(m.x,m.y,m.z),f.copy(m).normalize(),M.push(f.x,f.y,f.z),g.push(G+_,1-D),T.push(l++)}u.push(T)}for(let x=0;x<n;x++)for(let T=0;T<t;T++){let D=u[x][T+1],E=u[x][T],S=u[x+1][T],U=u[x+1][T+1];(x!==0||a>0)&&d.push(D,E,U),(x!==n-1||c<Math.PI)&&d.push(E,S,U)}this.setIndex(d),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(M,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uu(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function p0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var On={clone:Hs,merge:Wn},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xr=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Us=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ya=class extends Ui{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var vr=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Do(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=e,o=2*t-n;break;case Qc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jc:a=e,c=2*n-t;break;case Qc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),M=p*p,g=M*p,x=-f*g+2*f*M-f*p,T=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*p+1,D=(-1-d)*g+(1.5+d)*M+.5*p,E=d*g-d*M;for(let S=0;S!==o;++S)r[S]=x*a[u+S]+T*a[l+S]+D*a[c+S]+E*a[m+S];return r}},al=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),m=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*m+a[c+f]*u;return r}},ol=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let p=(n-t)/(s-t),M=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*M+a[c+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let M=a[l+p],g=a[c+p],x=d*f+p*2,T=m[x],D=m[x+1],E=e*f+p*2,S=u[E],U=u[E+1],_=v0(n,t,T,S,s);r[p]=Pf(_,M,D,U,g)}return r}};function Pf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function v0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Pf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=x0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Do(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Do(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Do(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&yp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let m=o*n,f=m-n,d=m+n;for(let p=0;p!==n;++p){let M=t[m+p];if(M!==t[f+p]||M!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[m+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Xo;var _s=class extends ri{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Kr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="color";var hl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="number";var ul=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Sn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ma=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ri{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Kr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,m){return l.push(u,m),this},this.removeHandler=function(u){let m=l.indexOf(u);return m!==-1&&l.splice(m,2),this},this.getHandler=function(u){for(let m=0,f=l.length;m<f;m+=2){let d=l[m],p=l[m+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new dl,pl=class{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yr=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zc=new Tt,Bu=new W,zu=new W,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lo=new W,No=new Sn,Ii=new W,Sa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,No,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,No,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Lo,No,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,No,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new W,ku=new Me,Hu=new Me,Nn=class extends Sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Hu),t.subVectors(Hu,ku)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sh=class extends ba{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends _r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fs=class extends Sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends ba{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ar=-90,or=1,br=class extends Tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(ar,or,e,t);s.layers=this.layers,this.add(s);let r=new Nn(ar,or,e,t);r.layers=this.layers,this.add(r);let a=new Nn(ar,or,e,t);a.layers=this.layers,this.add(a);let o=new Nn(ar,or,e,t);o.layers=this.layers,this.add(o);let c=new Nn(ar,or,e,t);c.layers=this.layers,this.add(c);let l=new Nn(ar,or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ml=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ta=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _0(){this._document.hidden===!1&&this.reset()}var Ch="\\[\\]\\.:\\/",y0=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",M0="[^"+Ch.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",Ph),S0=/(WCOD+)?/.source.replace("WCOD",M0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),w0=new RegExp("^"+b0+S0+T0+E0+"$"),A0=["material","materials","bones","map"],ah=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(e){let t=w0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=ah;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var Fh=class Fh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fh.prototype.isMatrix2=!0;var oh=Fh;function Ih(i,e,t,n){let s=R0(n);switch(t){case _h:return i*e;case Tl:return i*e/s.components*s.byteLength;case El:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case yh:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case Ll:case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Ba:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case za:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(i){switch(i){case Vn:case mh:return{byteLength:1,components:1};case wr:case gh:case un:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case Ti:case Ml:case pi:return{byteLength:4,components:1};case xh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function N0(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,m=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,c,l){let u=c.array,m=c.updateRanges;if(i.bindBuffer(l,o),m.length===0)i.bufferSubData(l,0,u);else{m.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<m.length;d++){let p=m[f],M=m[d];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++f,m[f]=M)}m.length=f+1;for(let d=0,p=m.length;d<p;d++){let M=m[d];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Dm=`uniform sampler2D dfgLUT;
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
}`,Lm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,ox=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:U0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:B0,alphatest_fragment:z0,alphatest_pars_fragment:k0,aomap_fragment:H0,aomap_pars_fragment:G0,batching_pars_vertex:V0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:$0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:Q0,color_fragment:em,color_pars_fragment:tm,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:dm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:wm,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:vm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:bm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Dm,lights_fragment_begin:Lm,lights_fragment_maps:Nm,lights_fragment_end:Um,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:km,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:$m,morphnormal_vertex:Zm,morphtarget_pars_vertex:Km,morphtarget_vertex:Jm,normal_fragment_begin:jm,normal_fragment_maps:Qm,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:vg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:bg,skinnormal_vertex:Sg,specularmap_fragment:Tg,specularmap_pars_fragment:Eg,tonemapping_fragment:wg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Dg,worldpos_vertex:Lg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:kg,depth_frag:Hg,distance_vert:Gg,distance_frag:Vg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:$g,meshbasic_frag:Zg,meshlambert_vert:Kg,meshlambert_frag:Jg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:ex,meshnormal_frag:tx,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ax,meshtoon_frag:ox,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},Ye={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},zi={basic:{uniforms:Wn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Wn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Wn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Wn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Wn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new at(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Wn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Wn([Ye.points,Ye.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Wn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Wn([Ye.common,Ye.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Wn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Wn([Ye.sprite,Ye.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Wn([Ye.common,Ye.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Wn([Ye.lights,Ye.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};zi.physical={uniforms:Wn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var rc={r:0,b:0,g:0},px=new Tt,ed=new _t;ed.set(-1,0,0,0,1,0,0,0,1);function mx(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,c,l,u=null,m=0,f=null;function d(T){let D=T.isScene===!0?T.background:null;if(D&&D.isTexture){let E=T.backgroundBlurriness>0;D=e.get(D,E)}return D}function p(T){let D=!1,E=d(T);E===null?g(a,o):E&&E.isColor&&(g(E,1),D=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,D){let E=d(D);E&&E.isCubeTexture?(l===void 0&&(l=new ft(new on(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Hs(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,U,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(D.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ed),l.material.toneMapped=Dt.getTransfer(E.colorSpace)!==kt,(u!==E||m!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,m=E.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ft(new hn(2,2),new Yt({name:"BackgroundMaterial",uniforms:Hs(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(E.colorSpace)!==kt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||m!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,m=E.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function g(T,D){T.getRGB(rc,Rh(i)),t.buffers.color.setClear(rc.r,rc.g,rc.b,D,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,D=1){a.set(T),o=D,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,g(a,o)},render:p,addToRenderList:M,dispose:x}}function gx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,z,b,O,F){let H=!1,X=m(L,O,b,z);r!==X&&(r=X,l(r.object)),H=d(L,O,b,F),H&&p(L,O,b,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,E(L,z,b,O),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function m(L,z,b,O){let F=O.wireframe===!0,H=n[z.id];H===void 0&&(H={},n[z.id]=H);let X=L.isInstancedMesh===!0?L.id:0,ee=H[X];ee===void 0&&(ee={},H[X]=ee);let V=ee[b.id];V===void 0&&(V={},ee[b.id]=V);let Y=V[F];return Y===void 0&&(Y=f(c()),V[F]=Y),Y}function f(L){let z=[],b=[],O=[];for(let F=0;F<t;F++)z[F]=0,b[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:b,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,z,b,O){let F=r.attributes,H=z.attributes,X=0,ee=b.getAttributes();for(let V in ee)if(ee[V].location>=0){let se=F[V],ge=H[V];if(ge===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),se===void 0||se.attribute!==ge||ge&&se.data!==ge.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function p(L,z,b,O){let F={},H=z.attributes,X=0,ee=b.getAttributes();for(let V in ee)if(ee[V].location>=0){let se=H[V];se===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));let ge={};ge.attribute=se,se&&se.data&&(ge.data=se.data),F[V]=ge,X++}r.attributes=F,r.attributesNum=X,r.index=O}function M(){let L=r.newAttributes;for(let z=0,b=L.length;z<b;z++)L[z]=0}function g(L){x(L,0)}function x(L,z){let b=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;b[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),F[L]!==z&&(i.vertexAttribDivisor(L,z),F[L]=z)}function T(){let L=r.newAttributes,z=r.enabledAttributes;for(let b=0,O=z.length;b<O;b++)z[b]!==L[b]&&(i.disableVertexAttribArray(b),z[b]=0)}function D(L,z,b,O,F,H,X){X===!0?i.vertexAttribIPointer(L,z,b,F,H):i.vertexAttribPointer(L,z,b,O,F,H)}function E(L,z,b,O){M();let F=O.attributes,H=b.getAttributes(),X=z.defaultAttributeValues;for(let ee in H){let V=H[ee];if(V.location>=0){let Y=F[ee];if(Y===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let se=Y.normalized,ge=Y.itemSize,Se=e.get(Y);if(Se===void 0)continue;let ie=Se.buffer,ve=Se.type,Pe=Se.bytesPerElement,qe=ve===i.INT||ve===i.UNSIGNED_INT||Y.gpuType===Ml;if(Y.isInterleavedBufferAttribute){let Ee=Y.data,We=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,ze=Y.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Ge=0;Ge<V.locationSize;Ge++)x(V.location+Ge,Ee.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ge=0;Ge<V.locationSize;Ge++)g(V.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ge=0;Ge<V.locationSize;Ge++)D(V.location+Ge,ge/V.locationSize,ve,se,We*Pe,(ze+ge/V.locationSize*Ge)*Pe,qe)}else{if(Y.isInstancedBufferAttribute){for(let Ee=0;Ee<V.locationSize;Ee++)x(V.location+Ee,Y.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)g(V.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ee=0;Ee<V.locationSize;Ee++)D(V.location+Ee,ge/V.locationSize,ve,se,ge*Pe,ge/V.locationSize*Ee*Pe,qe)}}else if(X!==void 0){let se=X[ee];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(V.location,se);break;case 3:i.vertexAttrib3fv(V.location,se);break;case 4:i.vertexAttrib4fv(V.location,se);break;default:i.vertexAttrib1fv(V.location,se)}}}}T()}function S(){G();for(let L in n){let z=n[L];for(let b in z){let O=z[b];for(let F in O){let H=O[F];for(let X in H)u(H[X].object),delete H[X];delete O[F]}}delete n[L]}}function U(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let b in z){let O=z[b];for(let F in O){let H=O[F];for(let X in H)u(H[X].object),delete H[X];delete O[F]}}delete n[L.id]}function _(L){for(let z in n){let b=n[z];for(let O in b){let F=b[O];if(F[L.id]===void 0)continue;let H=F[L.id];for(let X in H)u(H[X].object),delete H[X];delete F[L.id]}}}function I(L){for(let z in n){let b=n[z],O=L.isInstancedMesh===!0?L.id:0,F=b[O];if(F!==void 0){for(let H in F){let X=F[H];for(let ee in X)u(X[ee].object),delete X[ee];delete F[H]}delete b[O],Object.keys(b).length===0&&delete n[z]}}}function G(){v(),a=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:U,releaseStatesOfObject:I,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:T}}function xx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let I=_===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Vn&&_!==pi&&!I&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ut("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),U=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:T,maxVaryings:D,maxFragmentUniforms:E,maxSamples:S,samples:U}}function _x(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yi,o=new _t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let d=m.length!==0||f||n!==0||s;return s=f,n=m.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=u(m,f,0)},this.setState=function(m,f,d){let p=m.clippingPlanes,M=m.clipIntersection,g=m.clipShadows,x=i.get(m);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let T=r?0:n,D=T*4,E=x.clippingState||null;c.value=E,E=u(p,f,D,d);for(let S=0;S!==D;++S)E[S]=t[S];x.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,f,d,p){let M=m!==null?m.length:0,g=null;if(M!==0){if(g=c.value,p!==!0||g===null){let x=d+M*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<x)&&(g=new Float32Array(x));for(let D=0,E=d;D!==M;++D,E+=4)a.copy(m[D]).applyMatrix4(T,o),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}var Va=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Pn});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===ns&&(t.minFilter=qn),new br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Df=256,yx=3,Mx=20,td=256,nd=16,bx=3,Sx=new W,Tx=new at,Rr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new br(1,10,null),this._boxMesh=new ft(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Sx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Tx));let g=new br(n,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Df,Mf(e))}_fromTexture(e,t){e.mapping===ks||e.mapping===Er?this._setSize(e.image.length===0?Df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lf(e,!1,!1),n=Math.log2(e)-yx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ks||e.mapping===Er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ex(),this._integrationMaterial=wx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-bx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ax());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Lf(i,e,t){return new Va(i,{minFilter:ns,generateMipmaps:e,type:un,colorSpace:Jr,depthBuffer:t})}function Wa(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:Fn,blending:Pn,depthTest:!1,depthWrite:!1})}function Ex(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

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
	`)}function wx(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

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
	`)}function Ax(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Nf(){return Wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(){return Wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===vl||d===_l)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let M=new Va(p.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",l),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===vl||d===_l,M=d===ks||d===Er;if(p||M){let g=t.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Rr(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let T=f.image;return p&&T&&T.height>0||M&&T&&c(T)?(n===null&&(n=new Rr(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===vl?f.mapping=ks:d===_l&&(f.mapping=Er),f}function c(f){let d=0,p=6;for(let M=0;M<p;M++)f[M]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Cx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(e.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(p){let M=p.attributes;for(let g in M)e.update(M[g],i.ARRAY_BUFFER)}function m(p){let M=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let T=M!==null?M.array.length:g.array.length/3-1,D=g.count>=65535?ra:sa,E=new D(Math.ceil(T/3)*6,1),S=E.array;if(M!==null){let _=M.array;x=M.version;for(let I=0,G=0;I<T;I+=3){let v=_[I+0],L=_[I+1],z=_[I+2];S[G++]=v,S[G++]=L,S[G++]=L,S[G++]=z,S[G++]=z,S[G++]=v}}else{x=g.version;for(let _=0,I=0;_<T;_+=3){let G=_+0,v=_+1,L=_+2;S[I++]=G,S[I++]=v,S[I++]=v,S[I++]=L,S[I++]=L,S[I++]=G}}E.version=x;let U=r.get(p);U&&e.remove(U),r.set(p,E)}function f(p){let M=r.get(p);if(M){let g=p.index;g!==null&&M.version<g.version&&m(p)}else m(p);return r.get(p)}function d(){for(let p in s){let M=s[p].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function Ix(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function l(m,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,m*a,d),t.update(f,n,d))}function u(m,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,d);let M=0;for(let g=0;g<d;g++)M+=f[g];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lx(i,e,t){let n=new WeakMap,s=new en;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==m){let G=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],D=0;d===!0&&(D=1),p===!0&&(D=2),M===!0&&(D=3);let E=o.attributes.position.count*D,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let U=new Float32Array(E*S*4*m),_=new ta(U,E,S,m);_.type=pi,_.needsUpdate=!0;let I=D*4;for(let v=0;v<m;v++){let L=g[v],z=x[v],b=T[v],O=E*S*4*v;for(let F=0;F<L.count;F++){let H=F*I;d===!0&&(s.fromBufferAttribute(L,F),U[O+H+0]=s.x,U[O+H+1]=s.y,U[O+H+2]=s.z,U[O+H+3]=0),p===!0&&(s.fromBufferAttribute(z,F),U[O+H+4]=s.x,U[O+H+5]=s.y,U[O+H+6]=s.z,U[O+H+7]=0),M===!0&&(s.fromBufferAttribute(b,F),U[O+H+8]=s.x,U[O+H+9]=s.y,U[O+H+10]=s.z,U[O+H+11]=b.itemSize===4?s.w:1)}}f={count:m,texture:_,size:new Me(E,S)},n.set(o,f),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Nx(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,m=l.geometry,f=e.get(l,m);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ux={[Aa]:"LINEAR_TONE_MAPPING",[Ra]:"REINHARD_TONE_MAPPING",[Ca]:"CINEON_TONE_MAPPING",[zs]:"ACES_FILMIC_TONE_MAPPING",[Ia]:"AGX_TONE_MAPPING",[Da]:"NEUTRAL_TONE_MAPPING",[Pa]:"CUSTOM_TONE_MAPPING"};function Fx(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new xn;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let m=new xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ft(u,m),d=new Fs(-1,1,1,-1,0,1),p=null,M=null,g=!1,x,T=null,D=[],E=!1;this.setSize=function(S,U){a.setSize(S,U),o!==null&&o.setSize(S,U),c!==null&&c.setSize(S,U);for(let _=0;_<D.length;_++){let I=D[_];I.setSize&&I.setSize(S,U)}},this.setEffects=function(S){D=S,E=D.length>0&&D[0].isRenderPass===!0;let U=a.width,_=a.height;D.length>0&&o===null&&(o=new tn(U,_,{type:un,depthBuffer:!1,stencilBuffer:!1}),c=new tn(U,_,{type:un,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&D.some(G=>G.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Mi(U,_),r===!0&&(l.format=Ei,l.type=is)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let G=0;G<D.length;G++){let v=D[G];v.setSize&&v.setSize(U,_),I&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(l)}},this.begin=function(S,U){if(g||S.toneMapping===Oi&&D.length===0)return!1;if(T=U,U!==null){let _=U.width,I=U.height;(a.width!==_||a.height!==I)&&this.setSize(_,I)}return E===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=Oi,!0},this.hasRenderPass=function(){return E},this.end=function(S,U){S.toneMapping=x,g=!0;let _=a,I=o;for(let G=0;G<D.length;G++){let v=D[G];v.enabled!==!1&&(v.render(S,I,_,U),v.needsSwap!==!1&&(_=I,I=I===o?c:o))}if(p!==S.outputColorSpace||M!==S.toneMapping){p=S.outputColorSpace,M=S.toneMapping,m.defines={},Dt.getTransfer(p)===kt&&(m.defines.SRGB_TRANSFER="");let G=Ux[M];G&&(m.defines[G]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(T),S.render(f,d),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var id=new Yn,sd=new Mi(1,1),rd=new la(1),ad=new ta,od=new Zo,ld=new oa,Ff=[],Of=[],Bf=new Float32Array(16),zf=new Float32Array(9),kf=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(En(t,n))return;kf.set(n),i.uniformMatrix2fv(this.addr,!1,kf),wn(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(En(t,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),wn(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(En(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),wn(t,n)}}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(sd):r=id,t.setTexture2D(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||od,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(rd):r=ld,t.setTextureCube(e||r,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ad,s)}function nv(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Hx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return $x;case 36294:return Zx;case 36295:return Kx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(i,e){i.uniform1fv(this.addr,e)}function sv(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function rv(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function av(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function ov(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lv(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cv(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hv(i,e){i.uniform1iv(this.addr,e)}function uv(i,e){i.uniform2iv(this.addr,e)}function fv(i,e){i.uniform3iv(this.addr,e)}function dv(i,e){i.uniform4iv(this.addr,e)}function pv(i,e){i.uniform1uiv(this.addr,e)}function mv(i,e){i.uniform2uiv(this.addr,e)}function gv(i,e){i.uniform3uiv(this.addr,e)}function xv(i,e){i.uniform4uiv(this.addr,e)}function vv(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(sd):a=id;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _v(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||od,r[a])}function yv(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(rd):a=ld;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Mv(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ad,r[a])}function bv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return av;case 35674:return ov;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function Sv(i,e,t){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hf(t,l===void 0?new zh(o,i,e):new kh(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Hh(o),Hf(t,m)),t=m}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Sv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tv=37297,Ev=0;function wv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vf=new _t;function Av(i){Dt._getMatrix(Vf,Dt.workingColorSpace,i);let e=`mat3( ${Vf.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wv(i.getShaderSource(e),o)}else return r}function Rv(i,e){let t=Av(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cv={[Aa]:"Linear",[Ra]:"Reinhard",[Ca]:"Cineon",[zs]:"ACESFilmic",[Ia]:"AgX",[Da]:"Neutral",[Pa]:"Custom"};function Pv(i,e){let t=Cv[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new W;function Iv(){Dt.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Lv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ga(i){return i!==""}function Xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(Uv,Fv)}function Fv(i,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gh(t)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(Ov,Bv)}function Bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zv={[Os]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function kv(i){return zv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[Er]:"ENVMAP_MODE_REFRACTION"};function Gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vv={[dh]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function Wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vv[i.combine]||"ENVMAP_BLENDING_NONE"}function Xv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=kv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gv(t),m=Wv(t),f=Dv(t),d=Lv(r),p=s.createProgram(),M,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ga).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(M=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Rv("linearToOutputTexel",t.outputColorSpace),Iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=Gh(a),a=Xf(a,t),a=qf(a,t),o=Gh(o),o=Xf(o,t),o=qf(o,t),a=Yf(a),o=Yf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+M+a,D=x+g+o,E=Gf(s,s.VERTEX_SHADER,T),S=Gf(s,s.FRAGMENT_SHADER,D);s.attachShader(p,E),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function U(v){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(E)||"",b=s.getShaderInfoLog(S)||"",O=L.trim(),F=z.trim(),H=b.trim(),X=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,S);else{let V=Wf(s,E,"vertex"),Y=Wf(s,S,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+O+`
`+V+`
`+Y)}else O!==""?ut("WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(ee=!1);ee&&(v.diagnostics={runnable:X,programLog:O,vertexShader:{log:F,prefix:M},fragmentShader:{log:H,prefix:g}})}s.deleteShader(E),s.deleteShader(S),_=new Ar(s,p),I=Nv(s,p)}let _;this.getUniforms=function(){return _===void 0&&U(this),_};let I;this.getAttributes=function(){return I===void 0&&U(this),I};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(p,Tv)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ev++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=S,this}var qv=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wh(e),t.set(e,n)),n}},Wh=class{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}};function Yv(i){return i===Ss||i===Ba||i===za}function $v(i,e,t,n,s,r){let a=new na,o=new Vh,c=new Set,l=[],u=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,I,G,v,L,z){let b=v.fog,O=L.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?v.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||F,H),ee=f[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&ut("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=Y!==void 0?Y.length:0,ge=0;O.morphAttributes.position!==void 0&&(ge=1),O.morphAttributes.normal!==void 0&&(ge=2),O.morphAttributes.color!==void 0&&(ge=3);let Se,ie,ve,Pe;if(ee){let le=zi[ee];Se=le.vertexShader,ie=le.fragmentShader}else{Se=_.vertexShader,ie=_.fragmentShader;let le=o.getVertexShaderStage(_),Ae=o.getFragmentShaderStage(_);o.update(_,le,Ae),ve=le.id,Pe=Ae.id}let qe=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,ze=L.isBatchedMesh===!0,Ge=!!_.map,ot=!!_.matcap,nt=!!X,pe=nt&&X.isPMREMTexture===!0,Le=!!_.aoMap,Ie=!!_.lightMap,Fe=!!_.bumpMap&&_.wireframe===!1,Be=!!_.normalMap,st=!!_.displacementMap,He=!!_.emissiveMap,pt=!!_.metalnessMap,xt=!!_.roughnessMap,Mt=_.anisotropy>0,Q=_.clearcoat>0,Gt=_.diffuseRoughness>0,gt=_.dispersion>0,bt=_.retroreflectivity>0,Re=_.iridescence>0,Nt=_.sheen>0,$e=_.transmission>0,et=Mt&&!!_.anisotropyMap,k=Q&&!!_.clearcoatMap,w=Q&&!!_.clearcoatNormalMap,re=Q&&!!_.clearcoatRoughnessMap,ye=Gt&&!!_.diffuseRoughnessMap,me=Re&&!!_.iridescenceMap,we=Re&&!!_.iridescenceThicknessMap,Te=Nt&&!!_.sheenColorMap,de=Nt&&!!_.sheenRoughnessMap,fe=!!_.specularMap,De=!!_.specularColorMap,q=!!_.specularIntensityMap,R=$e&&!!_.transmissionMap,h=$e&&!!_.thicknessMap,A=!!_.gradientMap,C=!!_.alphaMap,B=_.alphaTest>0,K=!!_.alphaHash,te=!!_.extensions,Z=Oi;_.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Z=i.toneMapping);let he=pe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ue={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Se,fragmentShader:ie,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:ze,batchingColor:ze&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:ot,envMap:nt,envMapMode:nt&&X.mapping,envMapPMREM:pe,envMapMaxLod:pe?he.length-1:null,envMapSize:pe?he[0].width:null,aoMap:Le,lightMap:Ie,bumpMap:Fe,normalMap:Be,displacementMap:st,emissiveMap:He,normalMapObjectSpace:Be&&_.normalMapType===hf,normalMapTangentSpace:Be&&_.normalMapType===ka,packedNormalMap:Be&&_.normalMapType===ka&&Yv(_.normalMap.format),metalnessMap:pt,roughnessMap:xt,anisotropy:Mt,anisotropyMap:et,clearcoat:Q,clearcoatMap:k,clearcoatNormalMap:w,clearcoatRoughnessMap:re,diffuseRoughness:Gt,diffuseRoughnessMap:ye,dispersion:gt,retroreflection:bt,iridescence:Re,iridescenceMap:me,iridescenceThicknessMap:we,sheen:Nt,sheenColorMap:Te,sheenRoughnessMap:de,specularMap:fe,specularColorMap:De,specularIntensityMap:q,transmission:$e,transmissionMap:R,thicknessMap:h,gradientMap:A,opaque:_.transparent===!1&&_.blending===Tr&&_.alphaToCoverage===!1,alphaMap:C,alphaTest:B,alphaHash:K,combine:_.combine,mapUv:Ge&&d(_.map.channel),aoMapUv:Le&&d(_.aoMap.channel),lightMapUv:Ie&&d(_.lightMap.channel),bumpMapUv:Fe&&d(_.bumpMap.channel),normalMapUv:Be&&d(_.normalMap.channel),displacementMapUv:st&&d(_.displacementMap.channel),emissiveMapUv:He&&d(_.emissiveMap.channel),metalnessMapUv:pt&&d(_.metalnessMap.channel),roughnessMapUv:xt&&d(_.roughnessMap.channel),anisotropyMapUv:et&&d(_.anisotropyMap.channel),clearcoatMapUv:k&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:de&&d(_.sheenRoughnessMap.channel),specularMapUv:fe&&d(_.specularMap.channel),specularColorMapUv:De&&d(_.specularColorMap.channel),specularIntensityMapUv:q&&d(_.specularIntensityMap.channel),transmissionMapUv:R&&d(_.transmissionMap.channel),thicknessMapUv:h&&d(_.thicknessMap.channel),alphaMapUv:C&&d(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Be||Mt),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ge||C),fog:!!b,useFog:_.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ee,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ge,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:z.filter(le=>le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Z,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&Dt.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:He&&_.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jn,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function M(_){let I=[];if(_.shaderID?I.push(_.shaderID):(I.push(_.customVertexShaderID),I.push(_.customFragmentShaderID)),_.defines!==void 0)for(let G in _.defines)I.push(G),I.push(_.defines[G]);return _.isRawShaderMaterial===!1&&(g(I,_),x(I,_),I.push(i.outputColorSpace)),I.push(_.customProgramCacheKey),I.join()}function g(_,I){_.push(I.precision),_.push(I.outputColorSpace),_.push(I.envMapMode),_.push(I.envMapPMREM),_.push(I.envMapMaxLod),_.push(I.envMapSize),_.push(I.mapUv),_.push(I.alphaMapUv),_.push(I.lightMapUv),_.push(I.aoMapUv),_.push(I.bumpMapUv),_.push(I.normalMapUv),_.push(I.displacementMapUv),_.push(I.emissiveMapUv),_.push(I.metalnessMapUv),_.push(I.roughnessMapUv),_.push(I.anisotropyMapUv),_.push(I.clearcoatMapUv),_.push(I.clearcoatNormalMapUv),_.push(I.clearcoatRoughnessMapUv),_.push(I.diffuseRoughnessMapUv),_.push(I.iridescenceMapUv),_.push(I.iridescenceThicknessMapUv),_.push(I.sheenColorMapUv),_.push(I.sheenRoughnessMapUv),_.push(I.specularMapUv),_.push(I.specularColorMapUv),_.push(I.specularIntensityMapUv),_.push(I.transmissionMapUv),_.push(I.thicknessMapUv),_.push(I.combine),_.push(I.fogExp2),_.push(I.sizeAttenuation),_.push(I.morphTargetsCount),_.push(I.numSunLights),_.push(I.numDirLights),_.push(I.numPointLights),_.push(I.numSpotLights),_.push(I.numSpotLightMaps),_.push(I.numHemiLights),_.push(I.numRectAreaLights),_.push(I.numSunLightShadows),_.push(I.numDirLightShadows),_.push(I.numPointLightShadows),_.push(I.numSpotLightShadows),_.push(I.numSpotLightShadowsWithMaps),_.push(I.numLightProbes),_.push(I.numLightProbeGrids),_.push(I.shadowMapType),_.push(I.toneMapping),_.push(I.numClippingPlanes),_.push(I.numClipIntersection),_.push(I.depthPacking)}function x(_,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function T(_){let I=f[_.type],G;if(I){let v=zi[I];G=On.clone(v.uniforms)}else G=_.uniforms;return G}function D(_,I){let G=u.get(I);return G!==void 0?++G.usedTimes:(G=new Xv(i,I,_,s),l.push(G),u.set(I,G)),G}function E(_){if(--_.usedTimes===0){let I=l.indexOf(_);l[I]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function U(){o.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:T,acquireProgram:D,releaseProgram:E,releaseShaderCache:S,programs:l,dispose:U}}function Zv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,M,g,x){let T=i[e];return T===void 0?(T={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:x},i[e]=T):(T.id=f.id,T.object=f,T.geometry=d,T.material=p,T.materialVariant=a(f),T.groupOrder=M,T.renderOrder=f.renderOrder,T.z=g,T.group=x),e++,T}function c(f,d,p,M,g,x,T){T.reversedDepth===!0&&(g=-g);let D=o(f,d,p,M,g,x);p.transmission>0?n.push(D):p.transparent===!0?s.push(D):t.push(D)}function l(f,d,p,M,g,x){let T=o(f,d,p,M,g,x);p.transmission>0?n.unshift(T):p.transparent===!0?s.unshift(T):t.unshift(T)}function u(f,d){t.length>1&&t.sort(f||Kv),n.length>1&&n.sort(d||Zf),s.length>1&&s.sort(d||Zf)}function m(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:u}}function Jv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Kf,i.set(n,[a])):s>=r.length?(a=new Kf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new at};break;case"SpotLight":t={position:new W,direction:new W,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e_=0;function t_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n_(i){let e=new jv,t=Qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new Tt,a=new Tt;function o(l){let u=0,m=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,p=0,M=0,g=0,x=0,T=0,D=0,E=0,S=0,U=0,_=0,I=0,G=0,v=0;l.sort(t_);for(let z=0,b=l.length;z<b;z++){let O=l[z],F=O.color,H=O.intensity,X=O.distance,ee=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ss?ee=O.shadow.map.texture:ee=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=F.r*H,m+=F.g*H,f+=F.b*H;else if(O.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(O.sh.coefficients[V],H);v++}else if(O.isSunLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,se=t.get(O);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=se,n.sunShadowMap[p]=ee;let ge=Y.getViewportCount();for(let Se=0;Se<ge;Se++)n.sunShadowMatrix[M+Se]=Y.getMatrix(Se),n.sunShadowCascade[M+Se]=Y._cascadeData[Se];M+=ge,p++}n.sun[d]=V,d++}else if(O.isDirectionalLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,se=t.get(O);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize=Y.mapSize,n.directionalShadow[g]=se,n.directionalShadowMap[g]=ee,n.directionalShadowMatrix[g]=O.shadow.matrix,S++}n.directional[g]=V,g++}else if(O.isSpotLight){let V=e.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=X,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,n.spot[T]=V;let Y=O.shadow;if(O.map&&(n.spotLightMap[I]=O.map,I++,Y.updateMatrices(O),O.castShadow&&G++),n.spotLightMatrix[T]=Y.matrix,O.castShadow){let se=t.get(O);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize=Y.mapSize,n.spotShadow[T]=se,n.spotShadowMap[T]=ee,_++}T++}else if(O.isRectAreaLight){let V=e.get(O);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),n.rectArea[D]=V,D++}else if(O.isPointLight){let V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){let Y=O.shadow,se=t.get(O);se.shadowIntensity=Y.intensity,se.shadowBias=Y.bias,se.shadowNormalBias=Y.normalBias,se.shadowRadius=Y.radius,se.shadowMapSize=Y.mapSize,se.shadowCameraNear=Y.camera.near,se.shadowCameraFar=Y.camera.far,n.pointShadow[x]=se,n.pointShadowMap[x]=ee,n.pointShadowMatrix[x]=O.shadow.matrix,U++}n.point[x]=V,x++}else if(O.isHemisphereLight){let V=e.get(O);V.skyColor.copy(O.color).multiplyScalar(H),V.groundColor.copy(O.groundColor).multiplyScalar(H),n.hemi[E]=V,E++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==x||L.spotLength!==T||L.rectAreaLength!==D||L.hemiLength!==E||L.numSunShadows!==p||L.numDirectionalShadows!==S||L.numPointShadows!==U||L.numSpotShadows!==_||L.numSpotMaps!==I||L.numLightProbes!==v)&&(n.sun.length=d,n.directional.length=g,n.spot.length=T,n.rectArea.length=D,n.point.length=x,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=U,n.pointShadowMap.length=U,n.pointShadowMatrix.length=U,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+I-G,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=v,L.sunLength=d,L.directionalLength=g,L.pointLength=x,L.spotLength=T,L.rectAreaLength=D,L.hemiLength=E,L.numSunShadows=p,L.numDirectionalShadows=S,L.numPointShadows=U,L.numSpotShadows=_,L.numSpotMaps=I,L.numLightProbes=v,n.version=e_++)}function c(l,u){let m=0,f=0,d=0,p=0,M=0,g=0,x=u.matrixWorldInverse;for(let T=0,D=l.length;T<D;T++){let E=l[T];if(E.isSunLight){let S=n.sun[m];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(x),m++}else if(E.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(E.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(E.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(x),d++}else if(E.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:n}}function Jf(i){let e=new n_(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function c(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function l(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function i_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jf(i),e.set(s,[o])):r>=a.length?(o=new Jf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,a_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],o_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],jf=new Tt,Ha=new W,Bh=new W;function l_(i,e,t){let n=new ms,s=new Me,r=new Me,a=new en,o=new vr,c=new sl,l={},u=t.maxTextureSize,m={[bs]:Fn,[Fn]:bs,[Jn]:Jn},f=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new xn;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ft(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let x=this.type;this.render=function(U,_,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||U.length===0)return;this.type===Wu&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let G=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Pn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let b=x!==this.type;b&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(F=>F.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,F=U.length;O<F;O++){let H=U[O],X=H.shadow;if(X===void 0){ut("WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ee=X.getFrameExtents();s.multiply(ee),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,X.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=V,X.map===null||b===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Sr){if(H.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new tn(s.x,s.y,{format:Ss,type:un,minFilter:qn,magFilter:qn,generateMipmaps:!1}),X.map.texture.name=H.name+".shadowMap",X.map.depthTexture=new Mi(s.x,s.y,pi),X.map.depthTexture.name=H.name+".shadowMapDepth",X.map.depthTexture.format=ji,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn}else H.isPointLight?(X.map=new Va(s.x),X.map.depthTexture=new la(s.x,Ti)):(X.map=new tn(s.x,s.y),X.map.depthTexture=new Mi(s.x,s.y,Ti)),X.map.depthTexture.name=H.name+".shadowMap",X.map.depthTexture.format=ji,this.type===Os?(X.map.depthTexture.compareFunction=V?Sh:bh,X.map.depthTexture.minFilter=qn,X.map.depthTexture.magFilter=qn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Y=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();H.isPointLight!==!0&&X.updateMatrices(H,I);let se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:I.layers;for(let ge=0;ge<Y;ge++){let Se=X.getCamera(ge);if(H.isPointLight){let ie=X.camera,ve=X.matrix,Pe=H.distance||ie.far;Pe!==ie.far&&(ie.far=Pe,ie.updateProjectionMatrix()),Ha.setFromMatrixPosition(H.matrixWorld),ie.position.copy(Ha),Bh.copy(ie.position),Bh.add(a_[ge]),ie.up.copy(o_[ge]),ie.lookAt(Bh),ie.updateMatrixWorld(),ve.makeTranslation(-Ha.x,-Ha.y,-Ha.z),jf.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),X._frustum.setFromProjectionMatrix(jf,ie.coordinateSystem,ie.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(X.map),i.clear());let ie=X.getViewport(ge);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),z.viewport(a)}n=X.getFrustum(ge),E(_,I,Se,H,se,this.type)}X.isPointLightShadow!==!0&&this.type===Sr&&T(X,I),X.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(G,v,L)};function T(U,_){let I=e.update(M);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,d.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),U.mapPass===null?U.mapPass=new tn(s.x,s.y,{format:Ss,type:un}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),f.uniforms.shadow_pass.value=U.map.depthTexture,f.uniforms.resolution.value.set(U.map.width,U.map.height),f.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(_,null,I,f,M,null),d.uniforms.shadow_pass.value=U.mapPass.texture,d.uniforms.resolution.value.set(U.map.width,U.map.height),d.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(_,null,I,d,M,null)}function D(U,_,I,G){let v=null,L=I.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(L!==void 0)v=L;else if(v=I.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=v.uuid,b=_.uuid,O=l[z];O===void 0&&(O={},l[z]=O);let F=O[b];F===void 0&&(F=v.clone(),O[b]=F,_.addEventListener("dispose",S)),v=F}if(v.visible=_.visible,v.wireframe=_.wireframe,G===Sr?v.side=_.shadowSide!==null?_.shadowSide:_.side:v.side=_.shadowSide!==null?_.shadowSide:m[_.side],v.alphaMap=_.alphaMap,v.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,v.map=_.map,v.clipShadows=_.clipShadows,v.clippingPlanes=_.clippingPlanes,v.clipIntersection=_.clipIntersection,v.displacementMap=_.displacementMap,v.displacementScale=_.displacementScale,v.displacementBias=_.displacementBias,v.wireframeLinewidth=_.wireframeLinewidth,v.linewidth=_.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=i.properties.get(v);z.light=I}return v}function E(U,_,I,G,v,L){if(U.visible===!1)return;if(U.layers.test(v)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&L===Sr)&&(!U.frustumCulled||U.intersectsFrustum(n))){U.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,U.matrixWorld);let O=e.update(U),F=U.material;if(Array.isArray(F)){let H=O.groups;for(let X=0,ee=H.length;X<ee;X++){let V=H[X],Y=F[V.materialIndex];if(Y&&Y.visible){let se=D(U,Y,G,L);U.onBeforeShadow(i,U,_,I,O,se,V),i.renderBufferDirect(I,null,O,se,U,V),U.onAfterShadow(i,U,_,I,O,se,V)}}}else if(F.visible){let H=D(U,F,G,L);U.onBeforeShadow(i,U,_,I,O,H,null),i.renderBufferDirect(I,null,O,H,U,null),U.onAfterShadow(i,U,_,I,O,H,null)}}let b=U.children;for(let O=0,F=b.length;O<F;O++)E(b[O],_,I,G,v,L)}function S(U){U.target.removeEventListener("dispose",S);for(let I in l){let G=l[I],v=U.target.uuid;v in G&&(G[v].dispose(),delete G[v])}}}function c_(i,e){function t(){let q=!1,R=new en,h=null,A=new en(0,0,0,0);return{setMask:function(C){h!==C&&!q&&(i.colorMask(C,C,C,C),h=C)},setLocked:function(C){q=C},setClear:function(C,B,K,te,Z){Z===!0&&(C*=te,B*=te,K*=te),R.set(C,B,K,te),A.equals(R)===!1&&(i.clearColor(C,B,K,te),A.copy(R))},reset:function(){q=!1,h=null,A.set(-1,0,0,0)}}}function n(){let q=!1,R=!1,h=null,A=null,C=null;return{setReversed:function(B){if(R!==B){let K=e.get("EXT_clip_control");B?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),R=B;let te=C;C=null,this.setClear(te)}},getReversed:function(){return R},setTest:function(B){B?Ee(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(B){h!==B&&!q&&(i.depthMask(B),h=B)},setFunc:function(B){if(R&&(B=yf[B]),A!==B){switch(B){case Oo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}A=B}},setLocked:function(B){q=B},setClear:function(B){C!==B&&(C=B,R&&(B=1-B),i.clearDepth(B))},reset:function(){q=!1,h=null,A=null,C=null,R=!1}}}function s(){let q=!1,R=null,h=null,A=null,C=null,B=null,K=null,te=null,Z=null;return{setTest:function(he){q||(he?Ee(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(he){R!==he&&!q&&(i.stencilMask(he),R=he)},setFunc:function(he,ue,le){(h!==he||A!==ue||C!==le)&&(i.stencilFunc(he,ue,le),h=he,A=ue,C=le)},setOp:function(he,ue,le){(B!==he||K!==ue||te!==le)&&(i.stencilOp(he,ue,le),B=he,K=ue,te=le)},setLocked:function(he){q=he},setClear:function(he){Z!==he&&(i.clearStencil(he),Z=he)},reset:function(){q=!1,R=null,h=null,A=null,C=null,B=null,K=null,te=null,Z=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},m={},f={},d=new WeakMap,p=[],M=null,g=!1,x=null,T=null,D=null,E=null,S=null,U=null,_=null,I=new at(0,0,0),G=0,v=!1,L=null,z=null,b=null,O=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ee=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=ee>=2);let Y=null,se={},ge=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),ie=new en().fromArray(ge),ve=new en().fromArray(Se);function Pe(q,R,h,A){let C=new Uint8Array(4),B=i.createTexture();i.bindTexture(q,B),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let K=0;K<h;K++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(R,0,i.RGBA,1,1,A,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(R+K,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return B}let qe={};qe[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(i.DEPTH_TEST),a.setFunc(cr),Fe(!1),Be(lh),Ee(i.CULL_FACE),Le(Pn);function Ee(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function We(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function ze(q,R){return f[q]!==R?(i.bindFramebuffer(q,R),f[q]=R,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=R),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=R),!0):!1}function Ge(q,R){let h=p,A=!1;if(q){h=d.get(R),h===void 0&&(h=[],d.set(R,h));let C=q.textures;if(h.length!==C.length||h[0]!==i.COLOR_ATTACHMENT0){for(let B=0,K=C.length;B<K;B++)h[B]=i.COLOR_ATTACHMENT0+B;h.length=C.length,A=!0}}else h[0]!==i.BACK&&(h[0]=i.BACK,A=!0);A&&i.drawBuffers(h)}function ot(q){return M!==q?(i.useProgram(q),M=q,!0):!1}let nt={[di]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};nt[Yu]=i.MIN,nt[$u]=i.MAX;let pe={[Bs]:i.ZERO,[Zu]:i.ONE,[Ku]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[ef]:i.SRC_ALPHA_SATURATE,[wa]:i.DST_COLOR,[Ea]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(q,R,h,A,C,B,K,te,Z,he){if(q===Pn){g===!0&&(We(i.BLEND),g=!1);return}if(g===!1&&(Ee(i.BLEND),g=!0),q!==xl){if(q!==x||he!==v){if((T!==di||S!==di)&&(i.blendEquation(i.FUNC_ADD),T=di,S=di),he)switch(q){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",q);break}else switch(q){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",q);break}D=null,E=null,U=null,_=null,I.set(0,0,0),G=0,x=q,v=he}return}C=C||R,B=B||h,K=K||A,(R!==T||C!==S)&&(i.blendEquationSeparate(nt[R],nt[C]),T=R,S=C),(h!==D||A!==E||B!==U||K!==_)&&(i.blendFuncSeparate(pe[h],pe[A],pe[B],pe[K]),D=h,E=A,U=B,_=K),(te.equals(I)===!1||Z!==G)&&(i.blendColor(te.r,te.g,te.b,Z),I.copy(te),G=Z),x=q,v=!1}function Ie(q,R){q.side===Jn?We(i.CULL_FACE):Ee(i.CULL_FACE);let h=q.side===Fn;R&&(h=!h),Fe(h),q.blending===Tr&&q.transparent===!1?Le(Pn):Le(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let A=q.stencilWrite;o.setTest(A),A&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),He(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(q){L!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),L=q)}function Be(q){q!==Gu?(Ee(i.CULL_FACE),q!==z&&(q===lh?i.cullFace(i.BACK):q===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),z=q}function st(q){q!==b&&(X&&i.lineWidth(q),b=q)}function He(q,R,h){q?(Ee(i.POLYGON_OFFSET_FILL),(O!==R||F!==h)&&(O=R,F=h,a.getReversed()&&(R=-R,h=-h),i.polygonOffset(R,h))):We(i.POLYGON_OFFSET_FILL)}function pt(q){q?Ee(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function xt(q){q===void 0&&(q=i.TEXTURE0+H-1),Y!==q&&(i.activeTexture(q),Y=q)}function Mt(q,R,h){h===void 0&&(Y===null?h=i.TEXTURE0+H-1:h=Y);let A=se[h];A===void 0&&(A={type:void 0,texture:void 0},se[h]=A),(A.type!==q||A.texture!==R)&&(Y!==h&&(i.activeTexture(h),Y=h),i.bindTexture(q,R||qe[q]),A.type=q,A.texture=R)}function Q(){let q=se[Y];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function bt(){try{i.texSubImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function Re(){try{i.texSubImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function et(){try{i.texStorage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function k(){try{i.texStorage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function w(){try{i.texImage2D(...arguments)}catch(q){dt("WebGLState:",q)}}function re(){try{i.texImage3D(...arguments)}catch(q){dt("WebGLState:",q)}}function ye(q){return m[q]!==void 0?m[q]:i.getParameter(q)}function me(q,R){m[q]!==R&&(i.pixelStorei(q,R),m[q]=R)}function we(q){ie.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ie.copy(q))}function Te(q){ve.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),ve.copy(q))}function de(q,R){let h=l.get(R);h===void 0&&(h=new WeakMap,l.set(R,h));let A=h.get(q);A===void 0&&(A=i.getUniformBlockIndex(R,q.name),i.uniformBlockBinding(R,A,A),h.set(q,A))}function fe(q,R,h){let C=l.get(R).get(q);c[C]!==h&&(i.bindBufferBase(i.UNIFORM_BUFFER,C,h),c[C]=h)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},Y=null,se={},f={},c={},d=new WeakMap,p=[],M=null,g=!1,x=null,T=null,D=null,E=null,S=null,U=null,_=null,I=new at(0,0,0),G=0,v=!1,L=null,z=null,b=null,O=null,F=null,ie.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:We,bindFramebuffer:ze,drawBuffers:Ge,useProgram:ot,setBlending:Le,setMaterial:Ie,setFlipSided:Fe,setCullFace:Be,setLineWidth:st,setPolygonOffset:He,setScissorTest:pt,activeTexture:xt,bindTexture:Mt,unbindTexture:Q,compressedTexImage2D:Gt,compressedTexImage3D:gt,texImage2D:w,texImage3D:re,pixelStorei:me,getParameter:ye,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:et,texStorage3D:k,texSubImage2D:bt,texSubImage3D:Re,compressedTexSubImage2D:Nt,compressedTexSubImage3D:$e,scissor:we,viewport:Te,reset:De}}function h_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,m=new Set,f,d=new WeakMap,p=new Set,M=new FinalizationRegistry(k=>p.delete(k)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,w){return g?new OffscreenCanvas(k,w):Qr("canvas")}function T(k,w,re){let ye=1,me=et(k);if((me.width>re||me.height>re)&&(ye=re/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let we=Math.floor(ye*me.width),Te=Math.floor(ye*me.height);f===void 0&&(f=x(we,Te));let de=w?x(we,Te):f;return de.width=we,de.height=Te,de.getContext("2d").drawImage(k,0,0,we,Te),ut("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+we+"x"+Te+")."),de}else return"data"in k&&ut("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),k;return k}function D(k){return k.generateMipmaps}function E(k){i.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(k,w,re,ye,me,we=!1){if(k!==null){if(i[k]!==void 0)return i[k];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Te;ye&&(Te=e.get("EXT_texture_norm16"),Te||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=w;if(w===i.RED&&(re===i.FLOAT&&(de=i.R32F),re===i.HALF_FLOAT&&(de=i.R16F),re===i.UNSIGNED_BYTE&&(de=i.R8),re===i.UNSIGNED_SHORT&&Te&&(de=Te.R16_EXT),re===i.SHORT&&Te&&(de=Te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(de=i.R8UI),re===i.UNSIGNED_SHORT&&(de=i.R16UI),re===i.UNSIGNED_INT&&(de=i.R32UI),re===i.BYTE&&(de=i.R8I),re===i.SHORT&&(de=i.R16I),re===i.INT&&(de=i.R32I)),w===i.RG&&(re===i.FLOAT&&(de=i.RG32F),re===i.HALF_FLOAT&&(de=i.RG16F),re===i.UNSIGNED_BYTE&&(de=i.RG8),re===i.UNSIGNED_SHORT&&Te&&(de=Te.RG16_EXT),re===i.SHORT&&Te&&(de=Te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(de=i.RG8UI),re===i.UNSIGNED_SHORT&&(de=i.RG16UI),re===i.UNSIGNED_INT&&(de=i.RG32UI),re===i.BYTE&&(de=i.RG8I),re===i.SHORT&&(de=i.RG16I),re===i.INT&&(de=i.RG32I)),w===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(de=i.RGB8UI),re===i.UNSIGNED_SHORT&&(de=i.RGB16UI),re===i.UNSIGNED_INT&&(de=i.RGB32UI),re===i.BYTE&&(de=i.RGB8I),re===i.SHORT&&(de=i.RGB16I),re===i.INT&&(de=i.RGB32I)),w===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),re===i.UNSIGNED_INT&&(de=i.RGBA32UI),re===i.BYTE&&(de=i.RGBA8I),re===i.SHORT&&(de=i.RGBA16I),re===i.INT&&(de=i.RGBA32I)),w===i.RGB&&(re===i.UNSIGNED_SHORT&&Te&&(de=Te.RGB16_EXT),re===i.SHORT&&Te&&(de=Te.RGB16_SNORM_EXT),re===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),re===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),w===i.RGBA){let fe=we?jr:Dt.getTransfer(me);re===i.FLOAT&&(de=i.RGBA32F),re===i.HALF_FLOAT&&(de=i.RGBA16F),re===i.UNSIGNED_BYTE&&(de=fe===kt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT&&Te&&(de=Te.RGBA16_EXT),re===i.SHORT&&Te&&(de=Te.RGBA16_SNORM_EXT),re===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function _(k,w){let re;return k?w===null||w===Ti||w===is?re=i.DEPTH24_STENCIL8:w===pi?re=i.DEPTH32F_STENCIL8:w===wr&&(re=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ti||w===is?re=i.DEPTH_COMPONENT24:w===pi?re=i.DEPTH_COMPONENT32F:w===wr&&(re=i.DEPTH_COMPONENT16),re}function I(k,w){return D(k)===!0||k.isFramebufferTexture&&k.minFilter!==gn&&k.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?w.mipmaps.length:1}function G(k){let w=new WeakRef(k);n.get(k).__ref=w,p.add(w),M.register(k,w,w)}function v(k){let w=n.get(k).__ref;w!==void 0&&(p.delete(w),M.unregister(w))}function L(k){b(k.target)}function z(k){O(k.target)}function b(k){k.removeEventListener("dispose",L),v(k),H(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&m.delete(k)}function O(k){k.removeEventListener("dispose",z),v(k),ee(k)}function F(){for(let k of p){let w=k.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):b(w))}p.clear(),m.clear()}function H(k){let w=n.get(k);if(w.__webglInit===void 0)return;let re=k.source,ye=d.get(re);if(ye){let me=ye[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&X(k),Object.keys(ye).length===0&&d.delete(re)}n.remove(k)}function X(k){let w=n.get(k);i.deleteTexture(w.__webglTexture);let re=k.source,ye=d.get(re);delete ye[w.__cacheKey],a.memory.textures--}function ee(k){let w=n.get(k);w.__depthDisposeCallback&&w.__depthDisposeCallback();let re=k.depthTexture;if(re&&re.renderTarget===k&&b(re),k.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let we=0;we<w.__webglFramebuffer[me].length;we++)i.deleteFramebuffer(w.__webglFramebuffer[me][we]);else i.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)i.deleteFramebuffer(w.__webglFramebuffer[me]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ye=k.textures;for(let me=0,we=ye.length;me<we;me++){let Te=n.get(ye[me]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(ye[me])}n.remove(k)}let V=0;function Y(){V=0}function se(){return V}function ge(k){V=k}function Se(){let k=V;return k>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,k}function ie(k){let w=[];return w.push(k.wrapS),w.push(k.wrapT),w.push(k.wrapR||0),w.push(k.magFilter),w.push(k.minFilter),w.push(k.anisotropy),w.push(k.internalFormat),w.push(k.format),w.push(k.type),w.push(k.generateMipmaps),w.push(k.mipmapsAutoUpdate),w.push(k.premultiplyAlpha),w.push(k.flipY),w.push(k.unpackAlignment),w.push(k.colorSpace),w.join()}function ve(k,w){let re=n.get(k);if(k.isVideoTexture&&Nt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&re.__version!==k.version){let ye=k.image;if(ye===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(re,k,w);return}}else k.isExternalTexture&&(re.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+w)}function Pe(k,w){let re=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&re.__version!==k.version){Ie(re,k,w);return}else k.isExternalTexture&&(re.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+w)}function qe(k,w){let re=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&re.__version!==k.version){Ie(re,k,w);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+w)}function Ee(k,w){let re=n.get(k);if(k.version>0&&re.__version!==k.version){Fe(re,k,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+w)}let We={[ui]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},ze={[gn]:i.NEAREST,[lf]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[yl]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},Ge={[ff]:i.NEVER,[Th]:i.ALWAYS,[df]:i.LESS,[bh]:i.LEQUAL,[pf]:i.EQUAL,[Sh]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function ot(k,w){if(w.type===pi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qn||w.magFilter===yl||w.magFilter===La||w.magFilter===ns||w.minFilter===qn||w.minFilter===yl||w.minFilter===La||w.minFilter===ns)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,We[w.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,We[w.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,We[w.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ze[w.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ze[w.minFilter]),w.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==La&&w.minFilter!==ns||w.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function nt(k,w){let re=!1;k.__webglInit===void 0&&(k.__webglInit=!0,w.addEventListener("dispose",L),G(w));let ye=w.source,me=d.get(ye);me===void 0&&(me={},d.set(ye,me));let we=ie(w);if(we!==k.__cacheKey){me[we]===void 0&&(me[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,re=!0),me[we].usedTimes++;let Te=me[k.__cacheKey];Te!==void 0&&(me[k.__cacheKey].usedTimes--,Te.usedTimes===0&&X(w)),k.__cacheKey=we,k.__webglTexture=me[we].texture}return re}function pe(k,w,re){return Math.floor(Math.floor(k/re)/w)}function Le(k,w,re,ye){let we=k.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,re,ye,w.data);else{we.sort((q,R)=>q.start-R.start);let Te=0;for(let q=1;q<we.length;q++){let R=we[Te],h=we[q],A=R.start+R.count,C=pe(h.start,w.width,4),B=pe(R.start,w.width,4);h.start<=A+1&&C===B&&pe(h.start+h.count-1,w.width,4)===C?R.count=Math.max(R.count,h.start+h.count-R.start):(++Te,we[Te]=h)}we.length=Te+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let q=0,R=we.length;q<R;q++){let h=we[q],A=Math.floor(h.start/4),C=Math.ceil(h.count/4),B=A%w.width,K=Math.floor(A/w.width),te=C,Z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,B),t.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,B,K,te,Z,re,ye,w.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function Ie(k,w,re){let ye=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ye=i.TEXTURE_3D);let me=nt(k,w),we=w.source;t.bindTexture(ye,k.__webglTexture,i.TEXTURE0+re);let Te=n.get(we);if(we.version!==Te.__version||me===!0){if(t.activeTexture(i.TEXTURE0+re),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Z=Dt.getPrimaries(Dt.workingColorSpace),he=w.colorSpace===ss?null:Dt.getPrimaries(w.colorSpace),ue=w.colorSpace===ss||Z===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let fe=T(w.image,!1,s.maxTextureSize);fe=$e(w,fe);let De=r.convert(w.format,w.colorSpace),q=r.convert(w.type),R=U(w.internalFormat,De,q,w.normalized,w.colorSpace,w.isVideoTexture);ot(ye,w);let h,A=w.mipmaps,C=w.isVideoTexture!==!0,B=Te.__version===void 0||me===!0,K=we.dataReady,te=I(w,fe);if(w.isDepthTexture)R=_(w.format===Ei,w.type),B&&(C?t.texStorage2D(i.TEXTURE_2D,1,R,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,R,fe.width,fe.height,0,De,q,null));else if(w.isDataTexture)if(A.length>0){C&&B&&t.texStorage2D(i.TEXTURE_2D,te,R,A[0].width,A[0].height);for(let Z=0,he=A.length;Z<he;Z++)h=A[Z],C?K&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,h.width,h.height,De,q,h.data):t.texImage2D(i.TEXTURE_2D,Z,R,h.width,h.height,0,De,q,h.data);w.generateMipmaps=!1}else C?(B&&t.texStorage2D(i.TEXTURE_2D,te,R,fe.width,fe.height),K&&Le(w,fe,De,q)):t.texImage2D(i.TEXTURE_2D,0,R,fe.width,fe.height,0,De,q,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){C&&B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,R,A[0].width,A[0].height,fe.depth);for(let Z=0,he=A.length;Z<he;Z++)if(h=A[Z],w.format!==ai)if(De!==null)if(C){if(K)if(w.layerUpdates.size>0){let ue=Ih(h.width,h.height,w.format,w.type);for(let le of w.layerUpdates){let Ae=h.data.subarray(le*ue/h.data.BYTES_PER_ELEMENT,(le+1)*ue/h.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,le,h.width,h.height,1,De,Ae)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,h.width,h.height,fe.depth,De,h.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,R,h.width,h.height,fe.depth,0,h.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,h.width,h.height,fe.depth,De,q,h.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,R,h.width,h.height,fe.depth,0,De,q,h.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{C&&B&&t.texStorage2D(i.TEXTURE_2D,te,R,A[0].width,A[0].height);for(let Z=0,he=A.length;Z<he;Z++)h=A[Z],w.format!==ai?De!==null?C?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,h.width,h.height,De,h.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,R,h.width,h.height,0,h.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?K&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,h.width,h.height,De,q,h.data):t.texImage2D(i.TEXTURE_2D,Z,R,h.width,h.height,0,De,q,h.data)}else if(w.isDataArrayTexture)if(C){if(B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,R,fe.width,fe.height,fe.depth),K)if(w.layerUpdates.size>0){let Z=Ih(fe.width,fe.height,w.format,w.type);for(let he of w.layerUpdates){let ue=fe.data.subarray(he*Z/fe.data.BYTES_PER_ELEMENT,(he+1)*Z/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,fe.width,fe.height,1,De,q,ue)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,De,q,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,fe.width,fe.height,fe.depth,0,De,q,fe.data);else if(w.isData3DTexture)C?(B&&t.texStorage3D(i.TEXTURE_3D,te,R,fe.width,fe.height,fe.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,De,q,fe.data)):t.texImage3D(i.TEXTURE_3D,0,R,fe.width,fe.height,fe.depth,0,De,q,fe.data);else if(w.isFramebufferTexture){if(B)if(C)t.texStorage2D(i.TEXTURE_2D,te,R,fe.width,fe.height);else{let Z=fe.width,he=fe.height;for(let ue=0;ue<te;ue++)t.texImage2D(i.TEXTURE_2D,ue,R,Z,he,0,De,q,null),Z>>=1,he>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Z=i.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),fe.parentNode!==Z){Z.appendChild(fe),m.add(w),Z.onpaint=he=>{let ue=he.changedElements;for(let le of m)ue.includes(le.image)&&(le.needsUpdate=!0)},Z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let ue=i.RGBA,le=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,le,Ae,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(A.length>0){if(C&&B){let Z=et(A[0]);t.texStorage2D(i.TEXTURE_2D,te,R,Z.width,Z.height)}for(let Z=0,he=A.length;Z<he;Z++)h=A[Z],C?K&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,De,q,h):t.texImage2D(i.TEXTURE_2D,Z,R,De,q,h);w.generateMipmaps=!1}else if(C){if(B){let Z=et(fe);t.texStorage2D(i.TEXTURE_2D,te,R,Z.width,Z.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,q,fe)}else t.texImage2D(i.TEXTURE_2D,0,R,De,q,fe);D(w)&&w.mipmapsAutoUpdate===!0&&E(ye),Te.__version=we.version,w.onUpdate&&w.onUpdate(w)}k.__version=w.version}function Fe(k,w,re){if(w.image.length!==6)return;let ye=nt(k,w),me=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+re);let we=n.get(me);if(me.version!==we.__version||ye===!0){t.activeTexture(i.TEXTURE0+re);let Te=Dt.getPrimaries(Dt.workingColorSpace),de=w.colorSpace===ss?null:Dt.getPrimaries(w.colorSpace),fe=w.colorSpace===ss||Te===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let De=w.isCompressedTexture||w.image[0].isCompressedTexture,q=w.image[0]&&w.image[0].isDataTexture,R=[];for(let le=0;le<6;le++)!De&&!q?R[le]=T(w.image[le],!0,s.maxCubemapSize):R[le]=q?w.image[le].image:w.image[le],R[le]=$e(w,R[le]);let h=R[0],A=r.convert(w.format,w.colorSpace),C=r.convert(w.type),B=U(w.internalFormat,A,C,w.normalized,w.colorSpace),K=w.isVideoTexture!==!0,te=we.__version===void 0||ye===!0,Z=me.dataReady,he=I(w,h);ot(i.TEXTURE_CUBE_MAP,w);let ue;if(w.isDepthTexture){if(B=_(w.format===Ei,w.type),te)if(K)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,B,h.width,h.height);else for(let le=0;le<6;le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,B,h.width,h.height,0,A,C,null)}else if(De){K&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,B,h.width,h.height);for(let le=0;le<6;le++){ue=R[le].mipmaps;for(let Ae=0;Ae<ue.length;Ae++){let Ne=ue[Ae];w.format!==ai?A!==null?K?Z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Ne.width,Ne.height,A,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,B,Ne.width,Ne.height,0,Ne.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Ne.width,Ne.height,A,C,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,B,Ne.width,Ne.height,0,A,C,Ne.data)}}}else{if(ue=w.mipmaps,K&&te){ue.length>0&&he++;let le=et(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,B,le.width,le.height)}for(let le=0;le<6;le++)if(q){K?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,R[le].width,R[le].height,A,C,R[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,B,R[le].width,R[le].height,0,A,C,R[le].data);for(let Ae=0;Ae<ue.length;Ae++){let Ue=ue[Ae].image[le].image;K?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,Ue.width,Ue.height,A,C,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,B,Ue.width,Ue.height,0,A,C,Ue.data)}}else{K?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,A,C,R[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,B,A,C,R[le]);for(let Ae=0;Ae<ue.length;Ae++){let Ne=ue[Ae];K?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,A,C,Ne.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,B,A,C,Ne.image[le])}}}D(w)&&w.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),we.__version=me.version,w.onUpdate&&w.onUpdate(w)}k.__version=w.version}function Be(k,w,re,ye,me,we){let Te=r.convert(re.format,re.colorSpace),de=r.convert(re.type),fe=U(re.internalFormat,Te,de,re.normalized,re.colorSpace),De=n.get(w),q=n.get(re);if(q.__renderTarget=w,!De.__hasExternalTextures){let R=Math.max(1,w.width>>we),h=Math.max(1,w.height>>we);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,we,fe,R,h,w.depth,0,Te,de,null):t.texImage2D(me,we,fe,R,h,0,Te,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,me,q.__webglTexture,0,bt(w)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,me,q.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(k,w,re){if(i.bindRenderbuffer(i.RENDERBUFFER,k),w.depthBuffer){let ye=w.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,we=_(w.stencilBuffer,me),Te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(w),we,w.width,w.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(w),we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,k)}else{let ye=w.textures;for(let me=0;me<ye.length;me++){let we=ye[me],Te=r.convert(we.format,we.colorSpace),de=r.convert(we.type),fe=U(we.internalFormat,Te,de,we.normalized,we.colorSpace);Re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(w),fe,w.width,w.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(k,w,re){let ye=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(w.depthTexture);me.__renderTarget=w;let we=ye?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),ye?Ee(w.depthTexture,0):ve(w.depthTexture,0);let Te=me.__webglTexture,de=bt(w),fe=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+re:i.TEXTURE_2D,De=w.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ji)Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,Te,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,Te,0);else if(w.depthTexture.format===Ei)Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,Te,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(k){let w=n.get(k),re=k.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==k.depthTexture){let ye=k.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ye){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=ye}if(k.depthTexture&&!w.__autoAllocateDepthBuffer)if(re)for(let ye=0;ye<6;ye++)He(w.__webglFramebuffer[ye],k,ye);else k.texture.mipmaps.length>0?He(w.__webglFramebuffer[0],k,0):He(w.__webglFramebuffer,k,0);else if(re){w.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ye]),w.__webglDepthbuffer[ye]===void 0)w.__webglDepthbuffer[ye]=i.createRenderbuffer(),st(w.__webglDepthbuffer[ye],k,!1);else{let me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,we)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,k,!1);else{let me=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(k,w,re){let ye=n.get(k);w!==void 0&&Be(ye.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&pt(k)}function Mt(k){let w=k.texture,re=n.get(k),ye=n.get(w);k.addEventListener("dispose",z),G(k);let me=k.textures,we=k.isWebGLCubeRenderTarget===!0,Te=me.length>1;if(Te||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=w.version,a.memory.textures++),we){re.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps.length>0){re.__webglFramebuffer[de]=[];for(let fe=0;fe<w.mipmaps.length;fe++)re.__webglFramebuffer[de][fe]=i.createFramebuffer()}else re.__webglFramebuffer[de]=i.createFramebuffer()}else{if(w.mipmaps.length>0){re.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)re.__webglFramebuffer[de]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(Te)for(let de=0,fe=me.length;de<fe;de++){let De=n.get(me[de]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Re(k)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){let fe=me[de];re.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[de]);let De=r.convert(fe.format,fe.colorSpace),q=r.convert(fe.type),R=U(fe.internalFormat,De,q,fe.normalized,fe.colorSpace,k.isXRRenderTarget===!0),h=bt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,h,R,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,re.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),st(re.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),ot(i.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Be(re.__webglFramebuffer[de][fe],k,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Be(re.__webglFramebuffer[de],k,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);D(w)?E(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let de=0,fe=me.length;de<fe;de++){let De=me[de],q=n.get(De),R=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(R=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,q.__webglTexture),ot(R,De),Be(re.__webglFramebuffer,k,De,i.COLOR_ATTACHMENT0+de,R,0),D(De)&&E(R)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(de=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ye.__webglTexture),ot(de,w),w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)Be(re.__webglFramebuffer[fe],k,w,i.COLOR_ATTACHMENT0,de,fe);else Be(re.__webglFramebuffer,k,w,i.COLOR_ATTACHMENT0,de,0);D(w)?E(de):w.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&pt(k)}function Q(k){let w=k.textures;for(let re=0,ye=w.length;re<ye;re++){let me=w[re];if(D(me)&&me.mipmapsAutoUpdate===!0){let we=S(k),Te=n.get(me).__webglTexture;t.bindTexture(we,Te),E(we),t.unbindTexture()}}}let Gt=[];function gt(k){if(k.samples>0){if(Re(k)===!1){let w=k.textures,re=k.width,ye=k.height,me=i.COLOR_BUFFER_BIT,we=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(k),de=w.length>1;if(de)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let De=0;De<w.length;De++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let q=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,re,ye,0,0,re,ye,me,i.NEAREST),c===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+De),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Gt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let q=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){let w=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function bt(k){return Math.min(s.maxSamples,k.samples)}function Re(k){let w=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nt(k){let w=a.render.frame;u.get(k)!==w&&(u.set(k,w),k.update())}function $e(k,w){let re=k.colorSpace,ye=k.format,me=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||re!==Jr&&re!==ss&&(Dt.getTransfer(re)===kt?(ye!==ai||me!==Vn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",re)),w}function et(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=Se,this.resetTextureUnits=Y,this.getTextureUnits=se,this.setTextureUnits=ge,this.setTexture2D=ve,this.setTexture2DArray=Pe,this.setTexture3D=qe,this.setTextureCube=Ee,this.rebindTextures=xt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Re,this.dispose=F}function u_(i,e){function t(n,s=ss){let r,a=Dt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===yh)return i.RGB;if(n===ai)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Tl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===Oa)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Ll||n===Nl||n===Ul||n===Fl||n===Ba||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Ll)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Kl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Ql||n===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===za||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,m=null,f=null,d=null,p=null,M=typeof XRWebGLBinding<"u",g=new Xh,x={},T=t.getContextAttributes(),D=null,E=null,S=[],U=[],_=new Me,I=null,G=null,v=new Nn;v.viewport=new en;let L=new Nn;L.viewport=new en;let z=[v,L],b=new ml,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ve=S[ie];return ve===void 0&&(ve=new dr,S[ie]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ie){let ve=S[ie];return ve===void 0&&(ve=new dr,S[ie]=ve),ve.getGripSpace()},this.getHand=function(ie){let ve=S[ie];return ve===void 0&&(ve=new dr,S[ie]=ve),ve.getHandSpace()};function H(ie){let ve=U.indexOf(ie.inputSource);if(ve===-1)return;let Pe=S[ve];Pe!==void 0&&(Pe.update(ie.inputSource,ie.frame,l||a),Pe.dispatchEvent({type:ie.type,data:ie.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ee);for(let ie=0;ie<S.length;ie++){let ve=U[ie];ve!==null&&(U[ie]=null,S[ie].disconnect(ve))}O=null,F=null,g.reset();for(let ie in x)delete x[ie];if(e.setRenderTarget(D),d=null,f=null,m=null,s=null,E=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(_.width,_.height,!1),G!==null){let ie=G.camera;ie.fov=G.fov,ie.zoom=G.zoom,ie.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ee),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,qe=null,Ee=null;T.depth&&(Ee=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=T.stencil?Ei:ji,qe=T.stencil?is:Ti);let We={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new tn(f.textureWidth,f.textureHeight,{format:ai,type:Vn,depthTexture:new Mi(f.textureWidth,f.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new tn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(ie){for(let ve=0;ve<ie.removed.length;ve++){let Pe=ie.removed[ve],qe=U.indexOf(Pe);qe>=0&&(U[qe]=null,S[qe].disconnect(Pe))}for(let ve=0;ve<ie.added.length;ve++){let Pe=ie.added[ve],qe=U.indexOf(Pe);if(qe===-1){for(let We=0;We<S.length;We++)if(We>=U.length){U.push(Pe),qe=We;break}else if(U[We]===null){U[We]=Pe,qe=We;break}if(qe===-1)break}let Ee=S[qe];Ee&&Ee.connect(Pe)}}function V(ie,ve){ve===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ve.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ve=ie.near,Pe=ie.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Pe=g.depthFar)),b.near=L.near=v.near=ve,b.far=L.far=v.far=Pe,(O!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),O=b.near,F=b.far),b.layers.mask=ie.layers.mask|6,v.layers.mask=b.layers.mask&-5,L.layers.mask=b.layers.mask&-3;let qe=ie.parent,Ee=b.cameras;V(b,qe);for(let We=0;We<Ee.length;We++)V(Ee[We],qe);b.projectionMatrix.copy(v.projectionMatrix),b.projectionMatrixInverse.copy(v.projectionMatrixInverse),G===null&&ie.isPerspectiveCamera&&(G={camera:ie,fov:ie.fov,zoom:ie.zoom}),Y(ie,b,qe)};function Y(ie,ve,Pe){Pe===null?ie.matrix.copy(ve.matrixWorld):(ie.matrix.copy(Pe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ve.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=qo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ie){c=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)},this.getCameraTexture=function(ie){return x[ie]};let se=null;function ge(ie,ve){if(u=ve.getViewerPose(l||a),p=ve,u!==null){let Pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let qe=!1;Pe.length!==b.cameras.length&&(b.cameras.length=0,qe=!0);for(let Ge=0;Ge<Pe.length;Ge++){let ot=Pe[Ge],nt=null;if(d!==null)nt=d.getViewport(ot);else{let Le=m.getViewSubImage(f,ot);nt=Le.viewport,Ge===0&&(e.setRenderTargetTextures(E,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(E))}let pe=z[Ge];pe===void 0&&(pe=new Nn,pe.layers.enable(Ge),pe.viewport=new en,z[Ge]=pe),pe.matrix.fromArray(ot.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ot.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(nt.x,nt.y,nt.width,nt.height),Ge===0&&(b.matrix.copy(pe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),qe===!0&&b.cameras.push(pe)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Ge=m.getDepthInformation(Pe[0]);Ge&&Ge.isValid&&Ge.texture&&g.init(Ge,s.renderState)}if(Ee&&Ee.includes("camera-access")&&M){e.state.unbindTexture(),m=n.getBinding();for(let Ge=0;Ge<Pe.length;Ge++){let ot=Pe[Ge].camera;if(ot){let nt=x[ot];nt||(nt=new ca,x[ot]=nt);let pe=m.getCameraImage(ot);nt.sourceTexture=pe}}}}for(let Pe=0;Pe<S.length;Pe++){let qe=U[Pe],Ee=S[Pe];qe!==null&&Ee!==void 0&&Ee.update(qe,ve,l||a)}se&&se(ie,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}let Se=new Qf;Se.setAnimationLoop(ge),this.setAnimationLoop=function(ie){se=ie},this.dispose=function(){}}},p_=new Tt,cd=new _t;cd.set(-1,0,0,0,1,0,0,0,1);function m_(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Rh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,T,D,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),m(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,E)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),M(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?c(g,x,T,D):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Fn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Fn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let T=e.get(x),D=T.envMap,E=T.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(E)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,T,D){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*T,g.scale.value=D*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function m(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,T){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Fn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function M(g,x){let T=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g_(i,e,t,n){let s={},r={};function a(T,D){let E=D.program;n.uniformBlockBinding(T,E,s[T.id])}function o(T,D){let E=s[T.id];E===void 0&&(p(T),E=c(T),s[T.id]=E,T.addEventListener("dispose",g));let S=D.program;n.updateUBOMapping(T,S);let U=e.render.frame;r[T.id]!==U&&(l(T),r[T.id]=U)}function c(T){let D=i.createBuffer(),E=T.__size,S=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function l(T){let D=s[T.id],E=T.uniforms,S=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let U=0,_=E.length;U<_;U++){let I=E[U];if(Array.isArray(I))for(let G=0,v=I.length;G<v;G++)u(I[G],U,G,S);else u(I,U,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,D,E,S){if(f(T,D,E,S)===!0){let U=T.__offset,_=T.value;if(Array.isArray(_)){let I=0;for(let G=0;G<_.length;G++){let v=_[G],L=M(v,!0);m(v,T.__data,I),I+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,U,T.__data)}}function m(T,D,E){typeof T=="number"||typeof T=="boolean"?D[E]=T:T.isMatrix3?(D[E]=T.elements[0],D[E+1]=T.elements[1],D[E+2]=T.elements[2],D[E+3]=0,D[E+4]=T.elements[3],D[E+5]=T.elements[4],D[E+6]=T.elements[5],D[E+7]=0,D[E+8]=T.elements[6],D[E+9]=T.elements[7],D[E+10]=T.elements[8],D[E+11]=0):ArrayBuffer.isView(T)?D.set(T.subarray(0,D.length-E),E):T.toArray(D,E)}function f(T,D,E,S){let U=T.value,_=D+"_"+E;if(Array.isArray(U)){S[_]===void 0&&(S[_]=[]);let I=S[_],G=!1;for(let v=0;v<U.length;v++)d(U[v],I,v)===!0&&(G=!0);return G}return d(U,S,_)}function d(T,D,E){if(D[E]===void 0)return typeof T=="number"||typeof T=="boolean"?D[E]=T:ArrayBuffer.isView(T)?D[E]=T.slice():D[E]=T.clone(),!0;{let S=D[E];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return D[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(S.equals(T)===!1)return S.copy(T),!0}}return!1}function p(T){let D=T.uniforms,E=0,S=16;for(let _=0,I=D.length;_<I;_++){let G=Array.isArray(D[_])?D[_]:[D[_]];for(let v=0,L=G.length;v<L;v++){let z=G[v],b=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(D[_])||Array.isArray(z.value),F=E;for(let X=0,ee=b.length;X<ee;X++){let V=b[X],Y=M(V,O),se=E%S,ge=se%Y.boundary,Se=se+ge;E+=ge,Se!==0&&S-Se<Y.storage&&(E+=S-Se),X===0&&(F=E),E+=Y.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((E-F)/Float32Array.BYTES_PER_ELEMENT),z.__offset=F}}let U=E%S;return U>0&&(E+=S-U),T.__size=E,T.__cache={},this}function M(T,D){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",T),D===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(T){let D=T.target;D.removeEventListener("dispose",g),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function x(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:x}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function v_(){return Bi===null&&(Bi=new es(x_,16,16,Ss,un),Bi.name="DFG_LUT",Bi.minFilter=qn,Bi.magFilter=qn,Bi.wrapS=Gn,Bi.wrapT=Gn,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var oc=class{constructor(e={}){let{canvas:t=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let M=d,g=new Set([Al,wl,El]),x=new Set([Vn,Ti,wr,is,bl,Sl]),T=new Uint32Array(4),D=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},S=null,U=null,_=[],I=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,L=!1,z=null,b=null,O=null,F=null;this._outputColorSpace=bn;let H=0,X=0,ee=null,V=-1,Y=null,se=new en,ge=new en,Se=null,ie=new at(0),ve=0,Pe=t.width,qe=t.height,Ee=1,We=null,ze=null,Ge=new en(0,0,Pe,qe),ot=new en(0,0,Pe,qe),nt=!1,pe=new ms,Le=new Jo,Ie=!1,Fe=!1,Be=new Tt,st=new W,He=new en,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Mt(){return ee===null?Ee:1}let Q=n;function Gt(P,j){return t.getContext(P,j)}let gt,bt,Re,Nt,$e,et,k,w,re,ye,me,we,Te,de,fe,De,q,R,h,A,C,B,K;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",le,!1),Q===null){let j="webgl2";if(Q=Gt(j,P),Q===null)throw Gt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(P){throw t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",le,!1),dt("WebGLRenderer: "+P.message),P}function te(){gt=new Cx(Q),gt.init(),C=new u_(Q,gt),bt=new vx(Q,gt,e,C),Re=new c_(Q,gt),bt.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),b=Q.createFramebuffer(),O=Q.createFramebuffer(),F=Q.createFramebuffer(),Nt=new Dx(Q),$e=new Zv,et=new h_(Q,gt,Re,$e,bt,C,Nt),k=new Rx(v),w=new N0(Q),B=new gx(Q,w),re=new Px(Q,w,Nt,B),ye=new Nx(Q,re,w,B,Nt),R=new Lx(Q,bt,et),fe=new _x($e),me=new $v(v,k,gt,bt,B,fe),we=new m_(v,$e),Te=new Jv,de=new i_(gt),q=new mx(v,k,Re,ye,p,c),De=new l_(v,ye,bt),K=new g_(Q,Nt,bt,Re),h=new xx(Q,gt,Nt),A=new Ix(Q,gt,Nt),Nt.programs=me.programs,v.capabilities=bt,v.extensions=gt,v.properties=$e,v.renderLists=Te,v.shadowMap=De,v.state=Re,v.info=Nt}M!==Vn&&(G=new Fx(M,t.width,t.height,o,s,r));let Z=new qh(v,Q);this.xr=Z,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let P=gt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=gt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(P){P!==void 0&&(Ee=P,this.setSize(Pe,qe,!1))},this.getSize=function(P){return P.set(Pe,qe)},this.setSize=function(P,j,ce=!0){if(Z.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=P,qe=j,t.width=Math.floor(P*Ee),t.height=Math.floor(j*Ee),ce===!0&&(t.style.width=P+"px",t.style.height=j+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(Pe*Ee,qe*Ee).floor()},this.setDrawingBufferSize=function(P,j,ce){Pe=P,qe=j,Ee=ce,t.width=Math.floor(P*ce),t.height=Math.floor(j*ce),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(M===Vn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(se)},this.getViewport=function(P){return P.copy(Ge)},this.setViewport=function(P,j,ce,ne){P.isVector4?Ge.set(P.x,P.y,P.z,P.w):Ge.set(P,j,ce,ne),Re.viewport(se.copy(Ge).multiplyScalar(Mt()).round())},this.getScissor=function(P){return P.copy(ot)},this.setScissor=function(P,j,ce,ne){P.isVector4?ot.set(P.x,P.y,P.z,P.w):ot.set(P,j,ce,ne),Re.scissor(ge.copy(ot).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(P){Re.setScissorTest(nt=P)},this.setOpaqueSort=function(P){We=P},this.setTransparentSort=function(P){ze=P},this.getClearColor=function(P){return P.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,ce=!0){let ne=0;if(P){let ae=!1;if(ee!==null){let ke=ee.texture.format;ae=g.has(ke)}if(ae){let ke=ee.texture.type,Ze=x.has(ke),Oe=q.getClearColor(),Xe=q.getClearAlpha(),tt=Oe.r,vt=Oe.g,Pt=Oe.b;Ze?(T[0]=tt,T[1]=vt,T[2]=Pt,T[3]=Xe,Q.clearBufferuiv(Q.COLOR,0,T)):(D[0]=tt,D[1]=vt,D[2]=Pt,D[3]=Xe,Q.clearBufferiv(Q.COLOR,0,D))}else ne|=Q.COLOR_BUFFER_BIT}j&&(ne|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ne|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&Q.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),z=P},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",le,!1),q.dispose(),Te.dispose(),de.dispose(),et.dispose(),$e.dispose(),k.dispose(),ye.dispose(),re.dispose(),B.dispose(),K.dispose(),me.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Rt),Z.removeEventListener("sessionend",ln),It.stop()};function he(P){P.preventDefault(),ea("WebGLRenderer: Context Lost."),L=!0}function ue(){ea("WebGLRenderer: Context Restored."),L=!1;let P=Nt.autoReset,j=De.enabled,ce=De.autoUpdate,ne=De.needsUpdate,ae=De.type;te(),Nt.autoReset=P,De.enabled=j,De.autoUpdate=ce,De.needsUpdate=ne,De.type=ae}function le(P){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ae(P){let j=P.target;j.removeEventListener("dispose",Ae),Ne(j)}function Ne(P){Ue(P),$e.remove(P)}function Ue(P){let j=$e.get(P).programs;j!==void 0&&(j.forEach(function(ce){me.releaseProgram(ce)}),P.isShaderMaterial&&me.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ce,ne,ae,ke){j===null&&(j=pt);let Ze=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Oe=Es(P,j,ce,ne,ae);Re.setMaterial(ne,Ze);let Xe=ce.index,tt=1;if(ne.wireframe===!0){if(Xe=re.getWireframeAttribute(ce),Xe===void 0)return;tt=2}let vt=ce.drawRange,Pt=ce.attributes.position,je=vt.start*tt,At=(vt.start+vt.count)*tt;ke!==null&&(je=Math.max(je,ke.start*tt),At=Math.min(At,(ke.start+ke.count)*tt)),Xe!==null?(je=Math.max(je,0),At=Math.min(At,Xe.count)):Pt!=null&&(je=Math.max(je,0),At=Math.min(At,Pt.count));let rn=At-je;if(rn<0||rn===1/0)return;B.setup(ae,ne,Oe,ce,Xe);let it,Ht=h;if(Xe!==null&&(it=w.get(Xe),Ht=A,Ht.setIndex(it)),ae.isMesh)ne.wireframe===!0?(Re.setLineWidth(ne.wireframeLinewidth*Mt()),Ht.setMode(Q.LINES)):Ht.setMode(Q.TRIANGLES);else if(ae.isLine){let _n=ne.linewidth;_n===void 0&&(_n=1),Re.setLineWidth(_n*Mt()),ae.isLineSegments?Ht.setMode(Q.LINES):ae.isLineLoop?Ht.setMode(Q.LINE_LOOP):Ht.setMode(Q.LINE_STRIP)}else ae.isPoints?Ht.setMode(Q.POINTS):ae.isSprite&&Ht.setMode(Q.TRIANGLES);if(ae.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let _n=ae._multiDrawStarts,Qe=ae._multiDrawCounts,Dn=ae._multiDrawCount,Bt=Xe?w.get(Xe).bytesPerElement:1,Pi=$e.get(ne).currentProgram.getUniforms();for(let jt=0;jt<Dn;jt++)Pi.setValue(Q,"_gl_DrawID",jt),Ht.render(_n[jt]/Bt,Qe[jt])}else if(ae.isInstancedMesh)Ht.renderInstances(je,rn,ae.count);else if(ce.isInstancedBufferGeometry){let _n=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Qe=Math.min(ce.instanceCount,_n);Ht.renderInstances(je,rn,Qe)}else Ht.render(je,rn)};function wt(P,j,ce,ne){z!==null&&P.isNodeMaterial&&z.setObject(ne,P),Ie===!0&&fe.setState(P,ce,!1),P.transparent===!0&&P.side===Jn&&P.forceSinglePass===!1?(P.side=Fn,P.needsUpdate=!0,Bn(P,j,ne),P.side=bs,P.needsUpdate=!0,Bn(P,j,ne),P.side=Jn):Bn(P,j,ne)}this.compile=function(P,j,ce=null){ce===null&&(ce=P),z!==null&&z.renderStart(P,j,ce),U=de.get(ce),U.init(j),I.push(U),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(j.layers)&&(U.pushLight(ae),ae.castShadow&&U.pushShadow(ae))}),P!==ce&&P.traverseVisible(function(ae){ae.isLight&&ae.layers.test(j.layers)&&(U.pushLight(ae),ae.castShadow&&U.pushShadow(ae))}),U.setupLights(),z!==null&&z.updateLights(U.state.lightsArray),Fe=this.localClippingEnabled,Ie=fe.init(this.clippingPlanes,Fe),Ie===!0&&fe.setGlobalState(this.clippingPlanes,j),z!==null&&De.render(U.state.shadowsArray,ce,j);let ne=new Set;return P.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let ke=ae.material;if(ke)if(Array.isArray(ke))for(let Ze=0;Ze<ke.length;Ze++){let Oe=ke[Ze];wt(Oe,ce,j,ae),ne.add(Oe)}else wt(ke,ce,j,ae),ne.add(ke)}),U=I.pop(),z!==null&&z.renderEnd(),ne},this.compileAsync=function(P,j,ce=null){let ne=this.compile(P,j,ce);return new Promise(ae=>{function ke(){if(ne.forEach(function(Ze){let Xe=$e.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&ne.delete(Ze)}),ne.size===0){ae(P);return}setTimeout(ke,10)}gt.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let zt=null;function dn(P){zt&&zt(P)}function Rt(){It.stop()}function ln(){It.start()}let It=new Qf;It.setAnimationLoop(dn),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(P){zt=P,Z.setAnimationLoop(P),P===null?It.stop():It.start()},Z.addEventListener("sessionstart",Rt),Z.addEventListener("sessionend",ln),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(P,j);let ce=Z.enabled===!0&&Z.isPresenting===!0,ne=G!==null&&(ee===null||ce)&&G.begin(v,ee);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(j),j=Z.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,j,ee),U=de.get(P,I.length),U.init(j),U.state.textureUnits=et.getTextureUnits(),I.push(U),Be.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Le.setFromArrayCamera(j):pe.setFromProjectionMatrix(Be,hi,j.reversedDepth),Fe=this.localClippingEnabled,Ie=fe.init(this.clippingPlanes,Fe),S=Te.get(P,_.length),S.init(),_.push(S),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let Ze=v.xr.getDepthSensingMesh();Ze!==null&&Vt(Ze,j,-1/0,v.sortObjects)}Vt(P,j,0,v.sortObjects),S.finish(),z!==null&&z.updateLights(U.state.lightsArray),v.sortObjects===!0&&S.sort(We,ze),xt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,xt&&q.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&fe.beginShadows();let ae=U.state.shadowsArray;if(De.render(ae,P,j),Ie===!0&&fe.endShadows(),(ne&&G.hasRenderPass())===!1){let Ze=S.opaque,Oe=S.transmissive;if(U.setupLights(),j.isArrayCamera){let Xe=j.cameras;if(Oe.length>0)for(let tt=0,vt=Xe.length;tt<vt;tt++){let Pt=Xe[tt];Qn(Ze,Oe,P,Pt)}xt&&q.render(P);for(let tt=0,vt=Xe.length;tt<vt;tt++){let Pt=Xe[tt];jn(S,P,Pt,Pt.viewport)}}else Oe.length>0&&Qn(Ze,Oe,P,j),xt&&q.render(P),jn(S,P,j)}ee!==null&&X===0&&(et.updateMultisampleRenderTarget(ee),et.updateRenderTargetMipmap(ee)),ne&&G.end(v),P.isScene===!0&&P.onAfterRender(v,P,j),B.resetDefaultState(),V=-1,Y=null,I.pop(),I.length>0?(U=I[I.length-1],et.setTextureUnits(U.state.textureUnits),Ie===!0&&fe.setGlobalState(v.clippingPlanes,U.state.camera)):U=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,z!==null&&z.renderEnd()};function Vt(P,j,ce,ne){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ce=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)U.pushLight(P),P.castShadow&&U.pushShadow(P);else if(P.isSprite){let Ze=j.isArrayCamera?Le:pe;if(!P.frustumCulled||P.intersectsFrustum(Ze)){ne&&He.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Be);let Oe=ye.update(P),Xe=P.material;Xe.visible&&S.push(P,Oe,Xe,ce,He.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let Ze=j.isArrayCamera?Le:pe;if(!P.frustumCulled||P.intersectsFrustum(Ze)){let Oe=ye.update(P),Xe=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),He.copy(P.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),He.copy(Oe.boundingSphere.center)),He.applyMatrix4(P.matrixWorld).applyMatrix4(Be)),Array.isArray(Xe)){let tt=Oe.groups;for(let vt=0,Pt=tt.length;vt<Pt;vt++){let je=tt[vt],At=Xe[je.materialIndex];At&&At.visible&&S.push(P,Oe,At,ce,He.z,je,j)}}else Xe.visible&&S.push(P,Oe,Xe,ce,He.z,null,j)}}}let ke=P.children;for(let Ze=0,Oe=ke.length;Ze<Oe;Ze++)Vt(ke[Ze],j,ce,ne)}function jn(P,j,ce,ne){let{opaque:ae,transmissive:ke,transparent:Ze}=P;U.setupLightsView(ce),Ie===!0&&fe.setGlobalState(v.clippingPlanes,ce),ne&&Re.viewport(se.copy(ne)),ae.length>0&&sn(ae,j,ce),ke.length>0&&sn(ke,j,ce),Ze.length>0&&sn(Ze,j,ce),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Qn(P,j,ce,ne){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[ne.id]===void 0){let je=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[ne.id]=new tn(1,1,{generateMipmaps:!0,type:je?un:Vn,minFilter:ns,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let ke=U.state.transmissionRenderTarget[ne.id],Ze=ne.viewport||se;ke.setSize(Ze.z*v.transmissionResolutionScale,Ze.w*v.transmissionResolutionScale);let Oe=v.getRenderTarget(),Xe=v.getActiveCubeFace(),tt=v.getActiveMipmapLevel();v.setRenderTarget(ke),v.getClearColor(ie),ve=v.getClearAlpha(),ve<1&&v.setClearColor(16777215,.5),v.clear(),xt&&q.render(ce);let vt=v.toneMapping;v.toneMapping=Oi;let Pt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),U.setupLightsView(ne),Ie===!0&&fe.setGlobalState(v.clippingPlanes,ne),sn(P,ce,ne),et.updateMultisampleRenderTarget(ke),et.updateRenderTargetMipmap(ke),gt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let At=0,rn=j.length;At<rn;At++){let it=j[At],{object:Ht,geometry:_n,material:Qe,group:Dn}=it;if(Qe.side===Jn&&Ht.layers.test(ne.layers)){let Bt=Qe.side;Qe.side=Fn,Qe.needsUpdate=!0,gi(Ht,ce,ne,_n,Qe,Dn),Qe.side=Bt,Qe.needsUpdate=!0,je=!0}}je===!0&&(et.updateMultisampleRenderTarget(ke),et.updateRenderTargetMipmap(ke))}v.setRenderTarget(Oe,Xe,tt),v.setClearColor(ie,ve),Pt!==void 0&&(ne.viewport=Pt),v.toneMapping=vt}function sn(P,j,ce){let ne=j.isScene===!0?j.overrideMaterial:null;for(let ae=0,ke=P.length;ae<ke;ae++){let Ze=P[ae],{object:Oe,geometry:Xe,group:tt}=Ze,vt=Ze.material;vt.allowOverride===!0&&ne!==null&&(vt=ne),Oe.layers.test(ce.layers)&&gi(Oe,j,ce,Xe,vt,tt)}}function gi(P,j,ce,ne,ae,ke){z!==null&&ae.isNodeMaterial&&z.setObject(P,ae),P.onBeforeRender(v,j,ce,ne,ae,ke),P.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ae.onBeforeRender(v,j,ce,ne,P,ke),ae.transparent===!0&&ae.side===Jn&&ae.forceSinglePass===!1?(ae.side=Fn,ae.needsUpdate=!0,v.renderBufferDirect(ce,j,ne,ae,P,ke),ae.side=bs,ae.needsUpdate=!0,v.renderBufferDirect(ce,j,ne,ae,P,ke),ae.side=Jn):v.renderBufferDirect(ce,j,ne,ae,P,ke),P.onAfterRender(v,j,ce,ne,ae,ke)}function vn(P){let j=0;for(let ce of P)ce.texture!==null&&j++;return j}function Bn(P,j,ce){j.isScene!==!0&&(j=pt);let ne=$e.get(P),ae=U.state.lights,ke=U.state.shadowsArray,Ze=ae.state.version,Oe=me.getParameters(P,ae.state,ke,j,ce,U.state.lightProbeGridArray),Xe=me.getProgramCacheKey(Oe),tt=ne.programs;ne.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,ne.fog=j.fog;let vt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ne.envMap=k.get(P.envMap||ne.environment,vt),ne.envMapRotation=ne.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,tt===void 0&&(P.addEventListener("dispose",Ae),tt=new Map,ne.programs=tt,ne.programVariants=new Map);let Pt=tt.get(Xe);if(Pt!==void 0){if(ne.currentProgram===Pt&&ne.lightsStateVersion===Ze)return os(P,Oe),Pt}else Oe.uniforms=me.getUniforms(P),z!==null&&P.isNodeMaterial&&z.build(P,ce,Oe),P.onBeforeCompile(Oe,v),Pt=me.acquireProgram(Oe,Xe),tt.set(Xe,Pt),ne.uniforms=Oe.uniforms;let je=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=fe.uniform),os(P,Oe),ne.needsLights=no(P),ne.lightsStateVersion=Ze,ne.needsLights&&(je.ambientLightColor.value=ae.state.ambient,je.lightProbe.value=ae.state.probe,je.sunLights.value=ae.state.sun,je.sunLightShadows.value=ae.state.sunShadow,je.directionalLights.value=ae.state.directional,je.directionalLightShadows.value=ae.state.directionalShadow,je.spotLights.value=ae.state.spot,je.spotLightShadows.value=ae.state.spotShadow,je.rectAreaLights.value=ae.state.rectArea,je.ltc_1.value=ae.state.rectAreaLTC1,je.ltc_2.value=ae.state.rectAreaLTC2,je.pointLights.value=ae.state.point,je.pointLightShadows.value=ae.state.pointShadow,je.hemisphereLights.value=ae.state.hemi,je.sunShadowMatrix.value=ae.state.sunShadowMatrix,je.sunShadowCascade.value=ae.state.sunShadowCascade,je.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,je.spotLightMatrix.value=ae.state.spotLightMatrix,je.spotLightMap.value=ae.state.spotLightMap,je.pointShadowMatrix.value=ae.state.pointShadowMatrix),ne.numLightProbeGrids=vn(U.state.lightProbeGridArray),ne.currentProgram=Pt,ne.uniformsList=null,Pt}function as(P,j,ce,ne,ae){let ke=$e.get(P),Ze=ke.currentProgram.id+","+ne+","+ae,Oe=ke.programVariants.get(Ze);return Oe===void 0?(Oe=Bn(P,j,ce),ke.programVariants.set(Ze,Oe)):(ke.currentProgram=Oe,ke.uniformsList=null,ke.outputColorSpace=ne,ke.toneMapping=ae),Oe}function Gi(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=Ar.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function os(P,j){let ce=$e.get(P);ce.outputColorSpace=j.outputColorSpace,ce.batching=j.batching,ce.batchingColor=j.batchingColor,ce.instancing=j.instancing,ce.instancingColor=j.instancingColor,ce.instancingMorph=j.instancingMorph,ce.skinning=j.skinning,ce.morphTargets=j.morphTargets,ce.morphNormals=j.morphNormals,ce.morphColors=j.morphColors,ce.morphTargetsCount=j.morphTargetsCount,ce.numClippingPlanes=j.numClippingPlanes,ce.numIntersection=j.numClipIntersection,ce.vertexAlphas=j.vertexAlphas,ce.vertexTangents=j.vertexTangents,ce.toneMapping=j.toneMapping}function Es(P,j,ce,ne,ae){j.isScene!==!0&&(j=pt),et.resetTextureUnits();let ke=j.fog,Ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?j.environment:null,Oe=ee===null?v.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Dt.workingColorSpace,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,tt=k.get(ne.envMap||Ze,Xe),vt=ne.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Pt=!!ce.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!ce.morphAttributes.position,At=!!ce.morphAttributes.normal,rn=!!ce.morphAttributes.color,it=Oi;ne.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(it=v.toneMapping);let Ht=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,_n=Ht!==void 0?Ht.length:0,Qe=$e.get(ne),Dn=U.state.lights;if(Ie===!0&&(Fe===!0||P!==Y)){let Zt=P===Y&&ne.id===V;fe.setState(ne,P,Zt)}let Bt=!1,Pi=!1;ne.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Dn.state.version||ae.isBatchedMesh&&Qe.batching===!1||!ae.isBatchedMesh&&Qe.batching===!0||ae.isBatchedMesh&&Qe.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Qe.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Qe.instancing===!1||!ae.isInstancedMesh&&Qe.instancing===!0||ae.isSkinnedMesh&&Qe.skinning===!1||!ae.isSkinnedMesh&&Qe.skinning===!0||ae.isInstancedMesh&&Qe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Qe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Qe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Qe.instancingMorph===!1&&ae.morphTexture!==null||Qe.envMap!==tt||ne.fog===!0&&Qe.fog!==ke||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==fe.numPlanes||Qe.numIntersection!==fe.numIntersection)||Qe.vertexAlphas!==vt||Qe.vertexTangents!==Pt||Qe.morphTargets!==je||Qe.morphNormals!==At||Qe.morphColors!==rn||Qe.morphTargetsCount!==_n||Qe.numLightProbeGrids!==vn(U.state.lightProbeGridArray)?Bt=!0:(Qe.outputColorSpace!==Oe||Qe.toneMapping!==it)&&(Pi=!0):(Bt=!0,Qe.__version=ne.version);let jt=Qe.currentProgram;(Bt===!0||Pi===!0)&&(jt=Pi===!0?as(ne,j,ae,Oe,it):Bn(ne,j,ae),z&&ne.isNodeMaterial&&z.onUpdateProgram(ne,jt,Qe));let ei=!1,zn=!1,Vi=!1,St=jt.getUniforms(),Mn=Qe.uniforms;if(Re.useProgram(jt.program)&&(ei=!0,zn=!0,Vi=!0),ne.id!==V&&(V=ne.id,zn=!0),ei||Y!==P){Re.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),St.setValue(Q,"projectionMatrix",P.projectionMatrix),St.setValue(Q,"viewMatrix",P.matrixWorldInverse);let pn=St.map.cameraPosition;pn!==void 0&&pn.setValue(Q,st.setFromMatrixPosition(P.matrixWorld)),bt.logarithmicDepthBuffer&&St.setValue(Q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&St.setValue(Q,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,zn=!0,Vi=!0)}if(Qe.needsLights&&(Dn.state.sunShadowMap.length>0&&St.setValue(Q,"sunShadowMap",Dn.state.sunShadowMap,et),Dn.state.directionalShadowMap.length>0&&St.setValue(Q,"directionalShadowMap",Dn.state.directionalShadowMap,et),Dn.state.spotShadowMap.length>0&&St.setValue(Q,"spotShadowMap",Dn.state.spotShadowMap,et),Dn.state.pointShadowMap.length>0&&St.setValue(Q,"pointShadowMap",Dn.state.pointShadowMap,et)),ae.isSkinnedMesh){St.setOptional(Q,ae,"bindMatrix"),St.setOptional(Q,ae,"bindMatrixInverse");let Zt=ae.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),St.setValue(Q,"boneTexture",Zt.boneTexture,et))}ae.isBatchedMesh&&(St.setOptional(Q,ae,"batchingTexture"),St.setValue(Q,"batchingTexture",ae._matricesTexture,et),St.setOptional(Q,ae,"batchingIdTexture"),St.setValue(Q,"batchingIdTexture",ae._indirectTexture,et),St.setOptional(Q,ae,"batchingColorTexture"),ae._colorsTexture!==null&&St.setValue(Q,"batchingColorTexture",ae._colorsTexture,et));let Zn=ce.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&R.update(ae,ce,jt),(zn||Qe.receiveShadow!==ae.receiveShadow)&&(Qe.receiveShadow=ae.receiveShadow,St.setValue(Q,"receiveShadow",ae.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&j.environment!==null&&(Mn.envMapIntensity.value=j.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=v_()),zn){if(St.setValue(Q,"toneMappingExposure",v.toneMappingExposure),Qe.needsLights&&Ci(Mn,Vi),ke&&ne.fog===!0&&we.refreshFogUniforms(Mn,ke),we.refreshMaterialUniforms(Mn,ne,Ee,qe,U.state.transmissionRenderTarget[P.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Zt=E,pn=0;for(let li of U.state.lightProbeGridArray)li.texture!==null&&(Zt.textures[pn]=li.texture,Zt.min[pn]=li.boundingBox.min,Zt.max[pn]=li.boundingBox.max,Zt.resolution[pn]=li.resolution,pn++);for(let li in Zt)Zt[li].length=pn;Mn.probesSH.value=Zt.textures,Mn.probesMin.value=Zt.min,Mn.probesMax.value=Zt.max,Mn.probesResolution.value=Zt.resolution}Ar.upload(Q,Gi(Qe),Mn,et)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ar.upload(Q,Gi(Qe),Mn,et),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&St.setValue(Q,"center",ae.center),St.setValue(Q,"modelViewMatrix",ae.modelViewMatrix),St.setValue(Q,"normalMatrix",ae.normalMatrix),St.setValue(Q,"modelMatrix",ae.matrixWorld),ne.uniformsGroups!==void 0){let Zt=ne.uniformsGroups;for(let pn=0,li=Zt.length;pn<li;pn++){let io=Zt[pn];K.update(io,jt),K.bind(io,jt)}}return jt}function Ci(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function no(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(P,j,ce){let ne=$e.get(P);ne.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),$e.get(P.texture).__webglTexture=j,$e.get(P.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ce,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let ce=$e.get(P);ce.__webglFramebuffer=j,ce.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,ce=0){ee=P,H=j,X=ce;let ne=null,ae=!1,ke=!1;if(P){let Oe=$e.get(P);if(Oe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(Q.FRAMEBUFFER,Oe.__webglFramebuffer),se.copy(P.viewport),ge.copy(P.scissor),Se=P.scissorTest,Re.viewport(se),Re.scissor(ge),Re.setScissorTest(Se),V=-1;return}else if(Oe.__webglFramebuffer===void 0)et.setupRenderTarget(P);else if(Oe.__hasExternalTextures)et.rebindTextures(P,$e.get(P.texture).__webglTexture,$e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let vt=P.depthTexture;if(Oe.__boundDepthTexture!==vt){if(vt!==null&&$e.has(vt)&&(P.width!==vt.image.width||P.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ke=!0);let tt=$e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(tt[j])?ne=tt[j][ce]:ne=tt[j],ae=!0):P.samples>0&&et.useMultisampledRTT(P)===!1?ne=$e.get(P).__webglMultisampledFramebuffer:Array.isArray(tt)?ne=tt[ce]:ne=tt,se.copy(P.viewport),ge.copy(P.scissor),Se=P.scissorTest}else se.copy(Ge).multiplyScalar(Ee).floor(),ge.copy(ot).multiplyScalar(Ee).floor(),Se=nt;if(ce!==0&&(ne=b),Re.bindFramebuffer(Q.FRAMEBUFFER,ne)&&Re.drawBuffers(P,ne),Re.viewport(se),Re.scissor(ge),Re.setScissorTest(Se),ae){let Oe=$e.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,ce)}else if(ke){let Oe=j;for(let Xe=0;Xe<P.textures.length;Xe++){let tt=$e.get(P.textures[Xe]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Xe,tt.__webglTexture,ce,Oe)}}else if(P!==null&&ce!==0){let Oe=$e.get(P.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Oe.__webglTexture,ce)}V=-1};function Gs(P){let j=$e.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=bt.textureFormatReadable(P.format),j.__typeReadable=bt.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,ce,ne,ae,ke,Ze,Oe=0){if(!(P&&P.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){Re.bindFramebuffer(Q.FRAMEBUFFER,Xe);try{let tt=P.textures[Oe],vt=tt.format,Pt=tt.type;P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Oe);let je=Gs(tt);if(je.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-ne&&ce>=0&&ce<=P.height-ae&&Q.readPixels(j,ce,ne,ae,C.convert(vt),C.convert(Pt),ke)}finally{let tt=ee!==null?$e.get(ee).__webglFramebuffer:null;Re.bindFramebuffer(Q.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(P,j,ce,ne,ae,ke,Ze,Oe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(j>=0&&j<=P.width-ne&&ce>=0&&ce<=P.height-ae){Re.bindFramebuffer(Q.FRAMEBUFFER,Xe);let tt=P.textures[Oe],vt=tt.format,Pt=tt.type;P.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Oe);let je=Gs(tt);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,At),Q.bufferData(Q.PIXEL_PACK_BUFFER,ke.byteLength,Q.STREAM_READ),Q.readPixels(j,ce,ne,ae,C.convert(vt),C.convert(Pt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);let rn=ee!==null?$e.get(ee).__webglFramebuffer:null;Re.bindFramebuffer(Q.FRAMEBUFFER,rn);let it=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await _f(Q,it,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,At),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ke),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(At),Q.deleteSync(it),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,ce=0){let ne=Math.pow(2,-ce),ae=Math.floor(P.image.width*ne),ke=Math.floor(P.image.height*ne),Ze=j!==null?j.x:0,Oe=j!==null?j.y:0;et.setTexture2D(P,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ce,0,0,Ze,Oe,ae,ke),Re.unbindTexture()},this.copyTextureToTexture=function(P,j,ce=null,ne=null,ae=0,ke=0){let Ze,Oe,Xe,tt,vt,Pt,je,At,rn,it=P.isCompressedTexture?P.mipmaps[ke]:P.image;if(ce!==null)Ze=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,Xe=ce.isBox3?ce.max.z-ce.min.z:1,tt=ce.min.x,vt=ce.min.y,Pt=ce.isBox3?ce.min.z:0;else{let St=Math.pow(2,-ae);Ze=Math.floor(it.width*St),Oe=Math.floor(it.height*St),P.isDataArrayTexture?Xe=it.depth:P.isData3DTexture?Xe=Math.floor(it.depth*St):Xe=1,tt=0,vt=0,Pt=0}ne!==null?(je=ne.x,At=ne.y,rn=ne.z):(je=0,At=0,rn=0);let Ht=C.convert(j.format),_n=C.convert(j.type),Qe;j.isData3DTexture?(et.setTexture3D(j,0),Qe=Q.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(et.setTexture2DArray(j,0),Qe=Q.TEXTURE_2D_ARRAY):(et.setTexture2D(j,0),Qe=Q.TEXTURE_2D),Re.activeTexture(Q.TEXTURE0),Re.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,j.flipY),Re.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Re.pixelStorei(Q.UNPACK_ALIGNMENT,j.unpackAlignment);let Dn=Re.getParameter(Q.UNPACK_ROW_LENGTH),Bt=Re.getParameter(Q.UNPACK_IMAGE_HEIGHT),Pi=Re.getParameter(Q.UNPACK_SKIP_PIXELS),jt=Re.getParameter(Q.UNPACK_SKIP_ROWS),ei=Re.getParameter(Q.UNPACK_SKIP_IMAGES);Re.pixelStorei(Q.UNPACK_ROW_LENGTH,it.width),Re.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,it.height),Re.pixelStorei(Q.UNPACK_SKIP_PIXELS,tt),Re.pixelStorei(Q.UNPACK_SKIP_ROWS,vt),Re.pixelStorei(Q.UNPACK_SKIP_IMAGES,Pt);let zn=P.isDataArrayTexture||P.isData3DTexture,Vi=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let St=$e.get(P),Mn=$e.get(j),Zn=$e.get(St.__renderTarget),Zt=$e.get(Mn.__renderTarget);Re.bindFramebuffer(Q.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let pn=0;pn<Xe;pn++)zn&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$e.get(P).__webglTexture,ae,Pt+pn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$e.get(j).__webglTexture,ke,rn+pn)),Q.blitFramebuffer(tt,vt,tt+Ze,vt+Oe,je,At,je+Ze,At+Oe,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Re.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ae!==0||P.isRenderTargetTexture||$e.has(P)){let St=$e.get(P),Mn=$e.get(j);Re.bindFramebuffer(Q.READ_FRAMEBUFFER,O),Re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,F);for(let Zn=0;Zn<Xe;Zn++)zn?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,St.__webglTexture,ae,Pt+Zn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,St.__webglTexture,ae),Vi?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Mn.__webglTexture,ke,rn+Zn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Mn.__webglTexture,ke),ae!==0?Q.blitFramebuffer(tt,vt,tt+Ze,vt+Oe,je,At,je+Ze,At+Oe,Q.COLOR_BUFFER_BIT,Q.NEAREST):Vi?Q.copyTexSubImage3D(Qe,ke,je,At,rn+Zn,tt,vt,Ze,Oe):Q.copyTexSubImage2D(Qe,ke,je,At,tt,vt,Ze,Oe);Re.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Re.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Vi?P.isDataTexture||P.isData3DTexture?Q.texSubImage3D(Qe,ke,je,At,rn,Ze,Oe,Xe,Ht,_n,it.data):j.isCompressedArrayTexture?Q.compressedTexSubImage3D(Qe,ke,je,At,rn,Ze,Oe,Xe,Ht,it.data):Q.texSubImage3D(Qe,ke,je,At,rn,Ze,Oe,Xe,Ht,_n,it):P.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ke,je,At,Ze,Oe,Ht,_n,it.data):P.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ke,je,At,it.width,it.height,Ht,it.data):Q.texSubImage2D(Q.TEXTURE_2D,ke,je,At,Ze,Oe,Ht,_n,it);Re.pixelStorei(Q.UNPACK_ROW_LENGTH,Dn),Re.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Bt),Re.pixelStorei(Q.UNPACK_SKIP_PIXELS,Pi),Re.pixelStorei(Q.UNPACK_SKIP_ROWS,jt),Re.pixelStorei(Q.UNPACK_SKIP_IMAGES,ei),ke===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Q.generateMipmap(Qe),Re.unbindTexture()},this.initRenderTarget=function(P){$e.get(P).__webglFramebuffer===void 0&&et.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?et.setTextureCube(P,0):P.isData3DTexture?et.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?et.setTexture2DArray(P,0):et.setTexture2D(P,0),Re.unbindTexture()},this.resetState=function(){H=0,X=0,ee=null,Re.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var qa=class i extends ft{constructor(){let e=i.SkyShader,t=new Yt({name:e.name,uniforms:On.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Fn,depthWrite:!1});super(new on(1,1,1),t),this.isSky=!0}};qa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new W},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ki={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var $n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},__=new Fs(-1,1,1,-1,0,1),Yh=class extends xn{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}},y_=new Yh,Hi=class{constructor(e){this._mesh=new ft(y_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,__)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Pr=class extends $n{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=On.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Hi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ya=class extends $n{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hc=class extends $n{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var uc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(ki),this.copyPass.material.blending=Pn,this.timer=new Ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(a instanceof Ya?n=!0:a instanceof hc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $a=class extends $n{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new at}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var hd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ir=class i extends $n{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new at(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let m=new tn(r,a,{type:un,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+u,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let f=new tn(r,a,{type:un,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=hd;this.highPassUniforms=On.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=On.clone(ki.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:ki.vertexShader,fragmentShader:ki.fragmentShader,premultipliedAlpha:!0,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new at,this._oldClearAlpha=1,this._basic=new Kn,this._fsQuad=new Hi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Yt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ir.BlurDirectionX=new Me(1,0);Ir.BlurDirectionY=new Me(0,1);var Za={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fc=class extends $n{constructor(){super(),this.isOutputPass=!0,this.uniforms=On.clone(Za.uniforms),this.material=new xr({name:Za.name,uniforms:this.uniforms,vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader}),this._fsQuad=new Hi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Me},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Tt},cameraProjectionMatrixInverse:{value:new Tt},cameraWorldMatrix:{value:new Tt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new W(-1,-1,-1)},sceneBoxMax:{value:new W(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ja={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},dc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ud(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=M_(e),n=t.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],c=2*Math.PI*o/n,l=new W(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new es(s,e,e);return r.wrapS=ui,r.wrapT=ui,r.needsUpdate=!0,r}function M_(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=a++;r++,s--}return n}var ja={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:$h(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Me},cameraProjectionMatrixInverse:{value:new Tt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function $h(i,e,t){let n=b_(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function b_(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,a=Math.pow(s/(i-1),t);n.push(new W(Math.cos(r),Math.sin(r),a))}return n}var pc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),u=(3-Math.sqrt(3))/6,m=(c+l)*u,f=c-m,d=l-m,p=e-f,M=t-d,g,x;p>M?(g=1,x=0):(g=0,x=1);let T=p-g+u,D=M-x+u,E=p-1+2*u,S=M-1+2*u,U=c&255,_=l&255,I=this.perm[U+this.perm[_]]%12,G=this.perm[U+g+this.perm[_+x]]%12,v=this.perm[U+1+this.perm[_+1]]%12,L=.5-p*p-M*M;L<0?n=0:(L*=L,n=L*L*this._dot(this.grad3[I],p,M));let z=.5-T*T-D*D;z<0?s=0:(z*=z,s=z*z*this._dot(this.grad3[G],T,D));let b=.5-E*E-S*S;return b<0?r=0:(b*=b,r=b*b*this._dot(this.grad3[v],E,S)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o,l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),m=Math.floor(t+l),f=Math.floor(n+l),d=1/6,p=(u+m+f)*d,M=u-p,g=m-p,x=f-p,T=e-M,D=t-g,E=n-x,S,U,_,I,G,v;T>=D?D>=E?(S=1,U=0,_=0,I=1,G=1,v=0):T>=E?(S=1,U=0,_=0,I=1,G=0,v=1):(S=0,U=0,_=1,I=1,G=0,v=1):D<E?(S=0,U=0,_=1,I=0,G=1,v=1):T<E?(S=0,U=1,_=0,I=0,G=1,v=1):(S=0,U=1,_=0,I=1,G=1,v=0);let L=T-S+d,z=D-U+d,b=E-_+d,O=T-I+2*d,F=D-G+2*d,H=E-v+2*d,X=T-1+3*d,ee=D-1+3*d,V=E-1+3*d,Y=u&255,se=m&255,ge=f&255,Se=this.perm[Y+this.perm[se+this.perm[ge]]]%12,ie=this.perm[Y+S+this.perm[se+U+this.perm[ge+_]]]%12,ve=this.perm[Y+I+this.perm[se+G+this.perm[ge+v]]]%12,Pe=this.perm[Y+1+this.perm[se+1+this.perm[ge+1]]]%12,qe=.6-T*T-D*D-E*E;qe<0?s=0:(qe*=qe,s=qe*qe*this._dot3(this.grad3[Se],T,D,E));let Ee=.6-L*L-z*z-b*b;Ee<0?r=0:(Ee*=Ee,r=Ee*Ee*this._dot3(this.grad3[ie],L,z,b));let We=.6-O*O-F*F-H*H;We<0?a=0:(We*=We,a=We*We*this._dot3(this.grad3[ve],O,F,H));let ze=.6-X*X-ee*ee-V*V;return ze<0?o=0:(ze*=ze,o=ze*ze*this._dot3(this.grad3[Pe],X,ee,V)),32*(s+r+a+o)}noise4d(e,t,n,s){let r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,u,m,f,d,p,M=(e+t+n+s)*c,g=Math.floor(e+M),x=Math.floor(t+M),T=Math.floor(n+M),D=Math.floor(s+M),E=(g+x+T+D)*l,S=g-E,U=x-E,_=T-E,I=D-E,G=e-S,v=t-U,L=n-_,z=s-I,b=G>v?32:0,O=G>L?16:0,F=v>L?8:0,H=G>z?4:0,X=v>z?2:0,ee=L>z?1:0,V=b+O+F+H+X+ee,Y=a[V][0]>=3?1:0,se=a[V][1]>=3?1:0,ge=a[V][2]>=3?1:0,Se=a[V][3]>=3?1:0,ie=a[V][0]>=2?1:0,ve=a[V][1]>=2?1:0,Pe=a[V][2]>=2?1:0,qe=a[V][3]>=2?1:0,Ee=a[V][0]>=1?1:0,We=a[V][1]>=1?1:0,ze=a[V][2]>=1?1:0,Ge=a[V][3]>=1?1:0,ot=G-Y+l,nt=v-se+l,pe=L-ge+l,Le=z-Se+l,Ie=G-ie+2*l,Fe=v-ve+2*l,Be=L-Pe+2*l,st=z-qe+2*l,He=G-Ee+3*l,pt=v-We+3*l,xt=L-ze+3*l,Mt=z-Ge+3*l,Q=G-1+4*l,Gt=v-1+4*l,gt=L-1+4*l,bt=z-1+4*l,Re=g&255,Nt=x&255,$e=T&255,et=D&255,k=o[Re+o[Nt+o[$e+o[et]]]]%32,w=o[Re+Y+o[Nt+se+o[$e+ge+o[et+Se]]]]%32,re=o[Re+ie+o[Nt+ve+o[$e+Pe+o[et+qe]]]]%32,ye=o[Re+Ee+o[Nt+We+o[$e+ze+o[et+Ge]]]]%32,me=o[Re+1+o[Nt+1+o[$e+1+o[et+1]]]]%32,we=.6-G*G-v*v-L*L-z*z;we<0?u=0:(we*=we,u=we*we*this._dot4(r[k],G,v,L,z));let Te=.6-ot*ot-nt*nt-pe*pe-Le*Le;Te<0?m=0:(Te*=Te,m=Te*Te*this._dot4(r[w],ot,nt,pe,Le));let de=.6-Ie*Ie-Fe*Fe-Be*Be-st*st;de<0?f=0:(de*=de,f=de*de*this._dot4(r[re],Ie,Fe,Be,st));let fe=.6-He*He-pt*pt-xt*xt-Mt*Mt;fe<0?d=0:(fe*=fe,d=fe*fe*this._dot4(r[ye],He,pt,xt,Mt));let De=.6-Q*Q-Gt*Gt-gt*gt-bt*bt;return De<0?p=0:(De*=De,p=De*De*this._dot4(r[me],Q,Gt,gt,bt)),27*(u+m+f+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Dr=class i extends $n{constructor(e,t,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ud(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new tn(this.width,this.height,{type:un,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Yt({defines:Object.assign({},Ka.defines),uniforms:On.clone(Ka.uniforms),vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,blending:Pn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ya,this.normalMaterial.blending=Pn,this.pdMaterial=new Yt({defines:Object.assign({},ja.defines),uniforms:On.clone(ja.uniforms),vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Yt({defines:Object.assign({},Ja.defines),uniforms:On.clone(Ja.uniforms),vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,blending:Pn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Yt({uniforms:On.clone(ki.uniforms),vertexShader:ki.vertexShader,fragmentShader:ki.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:wa,blendDst:Bs,blendEquation:di,blendSrcAlpha:Ea,blendDstAlpha:Bs,blendEquationAlpha:di}),this.blendMaterial=new Yt({uniforms:On.clone(dc.uniforms),vertexShader:dc.vertexShader,fragmentShader:dc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:xl,blendSrc:wa,blendDst:Bs,blendEquation:di,blendSrcAlpha:Ea,blendDstAlpha:Bs,blendEquationAlpha:di}),this._fsQuad=new Hi(null),this._originalClearColor=new at,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Mi;s.format=Ei,s.type=is,this.normalRenderTarget=new tn(this.width,this.height,{minFilter:gn,magFilter:gn,type:un,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=$h(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Pn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new pc,n=e*e*4,s=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let c=a,l=o;s[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new es(s,e,e,ai,Vn);return r.wrapS=ui,r.wrapT=ui,r.needsUpdate=!0,r}};Dr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function mc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new xn;c.morphTargetsRelative=o;let l=0;for(let u=0;u<i.length;++u){let m=i[u],f=0,d=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in m.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(m.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in m.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(m.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=m.index.count;else if(m.attributes.position!==void 0)p=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,m=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)m.push(d.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(m)}for(let u in r){let m=fd(r[u]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,m)}for(let u in a){let m=a[u][0].length;if(m!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<m;++f){let d=[];for(let M=0;M<a[u].length;++M)d.push(a[u][M][f]);let p=fd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function fd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new cn(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let m=c/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let M=u.getComponent(f,p);o.setComponent(f+m,p,M)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var fn=(i,e,t)=>i<e?e:i>t?t:i,Lr=(i,e,t)=>i+(e-i)*t,Et=(i,e)=>i+Math.random()*(e-i);var Nr=i=>i[Math.floor(Math.random()*i.length)],Zh=Math.PI*2,In=(i,e)=>{let t=(e-i)%Zh;return t>Math.PI&&(t-=Zh),t<-Math.PI&&(t+=Zh),t};function Wt(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var gc=new at;function S_(i,e){gc.set(e),i.index&&(i=i.toNonIndexed());let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n[s*3]=gc.r,n[s*3+1]=gc.g,n[s*3+2]=gc.b;return i.setAttribute("color",new cn(n,3)),i.attributes.uv||i.setAttribute("uv",new cn(new Float32Array(t*2),2)),i}var dd=new Tt,pd=new Sn,md=new Cn,gd=new W,T_=new W(1,1,1),Ot=class{constructor(){this.parts=[]}add(e,t,n=0,s=0,r=0,a=0,o=0,c=0){return e=S_(e,t),md.set(a,o,c),pd.setFromEuler(md),gd.set(n,s,r),dd.compose(gd,pd,T_),e.applyMatrix4(dd),this.parts.push(e),this}box(e,t,n,s,r,a,o,c,l,u){return this.add(new on(e,t,n),s,r,a,o,c,l,u)}cyl(e,t,n,s,r,a,o,c=12,l,u,m){return this.add(new bi(e,t,n,c),s,r,a,o,l,u,m)}sph(e,t,n,s,r,a=1,o=1,c=1,l=12){let u=new Un(e,l,Math.max(6,l*.7|0));return u.scale(a,o,c),this.add(u,t,n,s,r)}cap(e,t,n,s,r,a,o,c,l){return this.add(new gs(e,t,4,10),n,s,r,a,o,c,l)}cone(e,t,n,s,r,a,o=10,c,l,u){return this.add(new Ls(e,t,o),n,s,r,a,c,l,u)}merged(){if(!this.parts.length)return null;let e=mc(this.parts,!1);return this.parts.forEach(t=>t.dispose()),this.parts=[],e.computeBoundingSphere(),e}mesh(e){return new ft(this.merged(),e)}};function qt(i,e,t,n={}){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new Ds(s);return n.color!==!1&&(a.colorSpace=bn),a.anisotropy=8,a.wrapS=a.wrapT=ui,a}function wi(i,e=1,t=0,n=0){let s=i.attributes.position,r=i.attributes.normal,a=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let c=Math.abs(r.getX(o)),l=Math.abs(r.getY(o)),u=Math.abs(r.getZ(o)),m,f;l>=c&&l>=u?(m=s.getX(o),f=s.getZ(o)):c>=u?(m=s.getZ(o),f=s.getY(o)):(m=s.getX(o),f=s.getY(o)),a[o*2]=m/e+t,a[o*2+1]=f/e+n}return i.setAttribute("uv",new cn(a,2)),i}function oi(i,e,t,n,s=1,r=!0){let a=i.getImageData(0,0,e,t),o=a.data,c=Wt(s);for(let l=0;l<o.length;l+=4){let u=(c()-.5)*n;r?(o[l]+=u,o[l+1]+=u,o[l+2]+=u):(o[l]+=(c()-.5)*n,o[l+1]+=(c()-.5)*n,o[l+2]+=(c()-.5)*n)}i.putImageData(a,0,0)}var Ai=(i,e,t)=>`hsl(${i},${e}%,${t}%)`;function xd(){return qt(256,256,(i,e,t)=>{let n=t/8;for(let r=0;r<8;r++){let a=r*n,o=i.createLinearGradient(0,a,0,a+n);o.addColorStop(0,"#f4f4f4"),o.addColorStop(.85,"#d8d8d8"),o.addColorStop(1,"#b8b8b8"),i.fillStyle=o,i.fillRect(0,a,e,n),i.fillStyle="rgba(0,0,0,.38)",i.fillRect(0,a+n-3,e,3),i.fillStyle="rgba(255,255,255,.5)",i.fillRect(0,a,e,1.5)}let s=Wt(7);i.strokeStyle="rgba(0,0,0,.05)";for(let r=0;r<260;r++){let a=s()*t,o=s()*e;i.beginPath(),i.moveTo(o,a),i.lineTo(o+20+s()*60,a+(s()-.5)),i.stroke()}oi(i,e,t,10,3)})}function vd(){return qt(512,512,(i,e,t)=>{let n=Wt(11),s=10,r=t/s;i.fillStyle="#3b2c24",i.fillRect(0,0,e,t);for(let a=0;a<s;a++){let o=-n()*60;for(;o<e;){let c=40+n()*50,l=22+n()*16,u=18+n()*14;i.fillStyle=Ai(u,22+n()*14,l),i.fillRect(o,a*r,c-2,r-3);for(let m=0;m<40;m++)i.fillStyle=`rgba(${n()<.5?"0,0,0":"255,240,220"},${.08+n()*.12})`,i.fillRect(o+n()*c,a*r+n()*r,2,2);o+=c}i.fillStyle="rgba(0,0,0,.45)",i.fillRect(0,a*r+r-4,e,4)}oi(i,e,t,18,5)})}function _d(){return qt(512,512,(i,e,t)=>{i.fillStyle="#4d7a2a",i.fillRect(0,0,e,t);let n=Wt(21);for(let s=0;s<9e3;s++){let r=n()*e,a=n()*t,o=22+n()*26,c=70+n()*35;i.strokeStyle=Ai(c,40+n()*25,o),i.lineWidth=1+n(),i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*4,a-4-n()*7),i.stroke()}oi(i,e,t,16,9)})}function Kh(i=!0){return qt(512,512,(e,t,n)=>{e.fillStyle=i?"#202124":"#4a4b4e",e.fillRect(0,0,t,n);let s=Wt(i?31:32);for(let r=0;r<14e3;r++){let a=(i?40:70)+s()*70;e.fillStyle=`rgba(${a},${a},${a+4},${.25+s()*.5})`,e.fillRect(s()*t,s()*n,1+s()*1.6,1+s()*1.6)}if(!i){e.strokeStyle="rgba(20,20,20,.5)",e.lineWidth=2;for(let r=0;r<6;r++){e.beginPath();let a=s()*t,o=s()*n;e.moveTo(a,o);for(let c=0;c<8;c++)a+=(s()-.5)*50,o+=(s()-.5)*50,e.lineTo(a,o);e.stroke()}}oi(e,t,n,14,33)})}function yd(){return qt(512,512,(i,e,t)=>{i.fillStyle="#b7b3aa",i.fillRect(0,0,e,t);let n=Wt(41);for(let s=0;s<60;s++){let r=n()*e,a=n()*t,o=20+n()*70,c=i.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,`rgba(${n()<.5?"90,85,80":"230,228,220"},.12)`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(r-o,a-o,o*2,o*2)}for(let s=0;s<5e3;s++){let r=120+n()*90;i.fillStyle=`rgba(${r},${r},${r},.35)`,i.fillRect(n()*e,n()*t,1.5,1.5)}i.fillStyle="rgba(60,60,60,.45)",i.fillRect(0,0,e,2),i.fillRect(0,0,2,t),oi(i,e,t,10,43)})}function Md(){return qt(256,256,(i,e,t)=>{i.fillStyle="#6d6b67",i.fillRect(0,0,e,t);let n=Wt(51);for(let s=0;s<1300;s++){let r=90+n()*120,a=n()*e,o=n()*t,c=2+n()*5;i.fillStyle=`rgb(${r},${r-4},${r-8})`,i.beginPath(),i.ellipse(a,o,c,c*(.6+n()*.4),n()*3,0,7),i.fill(),i.fillStyle="rgba(255,255,255,.25)",i.beginPath(),i.arc(a-c*.3,o-c*.3,c*.35,0,7),i.fill()}})}function bd(){return qt(256,256,(i,e,t)=>{i.fillStyle="#3a2618",i.fillRect(0,0,e,t);let n=Wt(52);for(let s=0;s<1600;s++)i.fillStyle=Ai(18+n()*14,40,12+n()*18),i.save(),i.translate(n()*e,n()*t),i.rotate(n()*3),i.fillRect(-5,-1.2,6+n()*8,2.4),i.restore()})}function Sd(){return qt(512,512,(i,e,t)=>{i.fillStyle="#3c3833",i.fillRect(0,0,e,t);let n=Wt(61),s=0;for(;s<t;){let r=14+n()*26,a=-n()*40;for(;a<e;){let o=40+n()*110,c=42+n()*30,l=25+n()*20;i.fillStyle=Ai(l,8+n()*14,c),i.fillRect(a+2,s+2,o-3,r-3),i.fillStyle="rgba(255,255,255,.12)",i.fillRect(a+2,s+2,o-3,3),i.fillStyle="rgba(0,0,0,.2)",i.fillRect(a+2,s+r-5,o-3,3),a+=o}s+=r}oi(i,e,t,22,63)})}function Td(i="#cfc2ad"){return qt(256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),oi(e,t,n,34,71)})}function Ed(){return qt(256,256,(i,e,t)=>{let n=Wt(81),s=2,r=e/s;for(let a=0;a<s;a++)for(let o=0;o<s;o++)i.fillStyle=Ai(36,20+n()*8,72+n()*6),i.fillRect(a*r,o*r,r,r);oi(i,e,t,14,83,!1),i.fillStyle="#8f877a";for(let a=0;a<=s;a++)i.fillRect(a*r-2,0,4,t),i.fillRect(0,a*r-2,e,4)})}function wd(){return qt(512,512,(i,e,t)=>{let n=Wt(91),s=e/6;for(let r=0;r<6;r++){let a=-n()*200;for(;a<t;){let o=150+n()*250;i.fillStyle=Ai(28+n()*8,40+n()*15,30+n()*14),i.fillRect(r*s,a,s-2,o-2);for(let c=0;c<30;c++)i.fillStyle=`rgba(0,0,0,${.05+n()*.08})`,i.fillRect(r*s+n()*s,a,1,o);a+=o}}oi(i,e,t,12,93)})}function Ad(){return qt(256,256,(i,e,t)=>{i.fillStyle="#c9a06a",i.fillRect(0,0,e,t);let n=Wt(101);for(let s=0;s<160;s++){let r=n()*e;i.strokeStyle=`rgba(${n()<.5?"120,80,40":"240,210,160"},${.1+n()*.15})`,i.lineWidth=1+n()*2,i.beginPath(),i.moveTo(r,0),i.bezierCurveTo(r+(n()-.5)*20,t*.3,r+(n()-.5)*20,t*.7,r+(n()-.5)*10,t),i.stroke()}oi(i,e,t,10,103)})}function Rd(){return qt(128,128,(i,e,t)=>{i.fillStyle="#ededed",i.fillRect(0,0,e,t),oi(i,e,t,8,111)})}function Cd(){return qt(128,128,(i,e,t)=>{i.fillStyle="#d0d0d0",i.fillRect(0,0,e,t),oi(i,e,t,30,121)})}function Pd(){return qt(256,256,(i,e,t)=>{i.fillStyle="#f2f2ef",i.fillRect(0,0,e,t);for(let n=0;n<4;n++){i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,n*64+61,e,3);for(let s=0;s<4;s++)i.strokeStyle="rgba(0,0,0,.12)",i.lineWidth=3,i.strokeRect(s*64+8,n*64+10,48,42)}oi(i,e,t,8,131)})}function Id(){return qt(64,128,(i,e,t)=>{i.fillStyle="#d0d0d0",i.fillRect(0,0,e,t);for(let n=0;n<16;n++){let s=n*8;i.fillStyle="#efefef",i.fillRect(0,s,e,4),i.fillStyle="#8a8a8a",i.fillRect(0,s+5,e,3)}})}function Dd(){return qt(128,128,(i,e,t)=>{i.fillStyle="#f4f2ec",i.fillRect(0,0,e,t),i.fillStyle="rgba(0,0,0,.14)";for(let n=0;n<8;n++)i.fillRect(n*16,0,2,t)})}function Qa(i=1,e=95,t=32){return qt(256,256,(n,s,r)=>{let a=Wt(i);for(let o=0;o<260;o++){let c=a()*6.283,l=Math.sqrt(a())*110,u=s/2+Math.cos(c)*l,m=r/2+Math.sin(c)*l*.9,f=7+a()*9;n.fillStyle=Ai(e+(a()-.5)*26,45+a()*25,t+(a()-.3)*22),n.save(),n.translate(u,m),n.rotate(a()*6.3),n.beginPath(),n.ellipse(0,0,f,f*.55,0,0,7),n.fill(),n.strokeStyle="rgba(0,0,0,.18)",n.lineWidth=1,n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}})}function Ld(){return qt(64,256,(i,e,t)=>{let n=Wt(141);for(let s=0;s<3;s++){let r=14+s*18;i.strokeStyle="#5a6a2a",i.lineWidth=1.2,i.beginPath(),i.moveTo(r,0),i.quadraticCurveTo(r+(n()-.5)*10,t/2,r+(n()-.5)*8,t-4),i.stroke();for(let a=4;a<t-6;a+=4+n()*3){let o=r+(n()-.5)*6+a/t*(n()-.5)*6,c=n()<.5?-1:1,l=7+n()*8;i.fillStyle=Ai(78+n()*22,45+n()*20,32+n()*22),i.save(),i.translate(o,a),i.rotate(c*(.25+n()*.4)),i.beginPath(),i.ellipse(c*l/2,0,l/2,1.6,0,0,7),i.fill(),i.restore()}}})}function Nd(){let i=qt(64,64,(e,t,n)=>{let s=e.createRadialGradient(32,32,0,32,32,30);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.22,"rgba(15,12,10,.95)"),s.addColorStop(.35,"rgba(60,50,40,.55)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,t,n)});return i.wrapS=i.wrapT=Gn,i}function Ud(){let i=qt(128,128,(e,t,n)=>{e.translate(64,64);for(let r=0;r<7;r++){e.rotate(Math.PI*2/7+.2);let a=e.createLinearGradient(0,0,60,0);a.addColorStop(0,"rgba(255,240,200,1)"),a.addColorStop(1,"rgba(255,140,30,0)"),e.fillStyle=a,e.beginPath(),e.moveTo(0,-7),e.lineTo(60,0),e.lineTo(0,7),e.fill()}let s=e.createRadialGradient(0,0,0,0,0,34);s.addColorStop(0,"rgba(255,255,240,1)"),s.addColorStop(.4,"rgba(255,200,90,.85)"),s.addColorStop(1,"rgba(255,120,0,0)"),e.fillStyle=s,e.fillRect(-64,-64,128,128)});return i.wrapS=i.wrapT=Gn,i}function Fd(){let i=qt(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)});return i.wrapS=i.wrapT=Gn,i}function xc(i){return qt(128,96,(e,t,n)=>{let s=Wt(i),r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,Ai(200+s()*30,50,65)),r.addColorStop(1,Ai(30+s()*30,60,75)),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=Ai(100+s()*40,30,30),e.beginPath(),e.moveTo(0,n*.7);for(let a=0;a<=t;a+=8)e.lineTo(a,n*(.55+s()*.15));e.lineTo(t,n),e.lineTo(0,n),e.fill(),e.strokeStyle="#3a2a1a",e.lineWidth=8,e.strokeRect(0,0,t,n)})}function eo(){return qt(256,144,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#173a6a"),n.addColorStop(1,"#0a1428"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#ffd23f",i.font="900 28px Arial Black,Arial",i.textAlign="center",i.fillText("DUECK TV",e/2,t/2+4),i.fillStyle="#fff8",i.font="700 12px Arial",i.fillText("the duck is safe. probably.",e/2,t/2+26)})}function Od(){let i=qt(128,64,(e,t,n)=>{e.fillStyle="#000",e.fillRect(0,0,t,n);let s=Wt(151);for(let r=0;r<14;r++){let a=8+r*8.5+s()*4,o=26+s()*26,c=e.createLinearGradient(0,n,0,n-o);c.addColorStop(0,"#ffb040"),c.addColorStop(.15,"#ff8a10"),c.addColorStop(.6,"#e04a00"),c.addColorStop(1,"rgba(120,20,0,0)"),e.fillStyle=c,e.beginPath(),e.moveTo(a-6,n-6),e.quadraticCurveTo(a-5,n-o*.5,a+(s()-.5)*4,n-o),e.quadraticCurveTo(a+5,n-o*.5,a+6,n-6),e.fill()}e.fillStyle="#3a2a20",e.fillRect(0,n-7,t,7),e.fillStyle="#5a4030";for(let r=0;r<5;r++)e.fillRect(4+r*25,n-11,20,6)});return i.wrapS=i.wrapT=Gn,i}function Bd(){let i=qt(128,128,e=>{for(let t=0;t<14;t++){let n=Math.random()*6.283,s=Math.random()*26,r=64+Math.cos(n)*s,a=64+Math.sin(n)*s,o=22+Math.random()*20,c=e.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(255,255,255,.35)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)}});return i.wrapS=i.wrapT=Gn,i}var nn=8,oe=.35,Ce=3.25,An=3,kd={value:0};function mt(i){return new $t(i)}function Jh(i,e=.06,t=1.6){return i.onBeforeCompile=n=>{n.uniforms.uTime=kd,n.vertexShader=`uniform float uTime;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wp = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 wp = vec3(0.0);
      #endif
      float sway = sin(uTime * ${t.toFixed(2)} + wp.x * 0.35 + wp.z * 0.27) + 0.4 * sin(uTime * ${(t*2.3).toFixed(2)} + wp.x);
      float k = ${e.toFixed(3)} * WINDK;
      transformed.x += sway * k; transformed.z += cos(uTime * ${(t*.8).toFixed(2)} + wp.z * 0.3) * k * 0.6;`),i.userData.tweak&&i.userData.tweak(n)},i.customProgramCacheKey=()=>"windy"+e+"_"+t+"_"+(i.userData.key||""),i}function Hd(i,e){let t={siding:xd(),shingles:vd(),grass:_d(),asph:Kh(!0),street:Kh(!1),conc:yd(),gravel:Md(),mulch:bd(),stone:Sd(),carpet:Td(),tile:Ed(),wood:wd(),maple:Ad(),paint:Rd(),leather:Cd(),gdoor:Pd(),louver:Id(),bead:Dd()},n={siding:[mt({color:"#857a64",map:t.siding,bumpMap:t.siding,bumpScale:1.5,roughness:.72}),1.2],sidingW:[mt({color:"#e8e6e0",map:t.siding,bumpMap:t.siding,bumpScale:1.5,roughness:.7}),1.2],trim:[mt({color:"#f2f0e8",roughness:.45}),1],shutter:[mt({color:"#4b2520",map:t.louver,roughness:.55}),.5],roof:[mt({color:"#ffffff",map:t.shingles,bumpMap:t.shingles,bumpScale:2,roughness:.92}),1.6],roofW:[mt({color:"#8a8a8a",map:t.shingles,roughness:.9}),1.6],dry:[mt({color:"#efebe2",map:t.paint,roughness:.9}),2],found:[mt({color:"#a09c93",map:t.conc,roughness:.95}),2],conc:[mt({color:"#ffffff",map:t.conc,roughness:.9}),3],asph:[mt({color:"#ffffff",map:t.asph,roughness:.55}),4],street:[mt({color:"#ffffff",map:t.street,roughness:.85}),6],gravel:[mt({color:"#ffffff",map:t.gravel,roughness:.9}),1.4],mulch:[mt({color:"#ffffff",map:t.mulch,roughness:1}),1.5],stone:[mt({color:"#ffffff",map:t.stone,bumpMap:t.stone,bumpScale:3,roughness:.9}),1.3],carpet:[mt({color:"#ffffff",map:t.carpet,roughness:1}),1],carpetB:[mt({color:"#c7c0d6",map:t.carpet,roughness:1}),1],tile:[mt({color:"#ffffff",map:t.tile,roughness:.35}),.9],wood:[mt({color:"#ffffff",map:t.wood,roughness:.45}),1.6],maple:[mt({color:"#ffffff",map:t.maple,roughness:.5}),.7],tan:[mt({color:"#b99f7d",map:t.paint,roughness:.85}),2],burg:[mt({color:"#701c22",map:t.paint,roughness:.8}),2],beige:[mt({color:"#ddd0bb",map:t.paint,roughness:.85}),2],blue:[mt({color:"#a8b8c6",map:t.paint,roughness:.85}),2],sage:[mt({color:"#b2bb98",map:t.paint,roughness:.85}),2],gwall:[mt({color:"#d9d7d0",map:t.paint,roughness:.95}),2],gdoor:[mt({color:"#ffffff",map:t.gdoor,roughness:.6}),2.3],bead:[mt({color:"#ffffff",map:t.bead,roughness:.7}),.5],counter:[mt({color:"#1d1e21",roughness:.42,metalness:.05}),1],steel:[mt({color:"#cfd2d6",roughness:.28,metalness:1}),1],black:[mt({color:"#121214",roughness:.5}),1]},s=mt({vertexColors:!0,roughness:.62}),r=mt({vertexColors:!0,roughness:.42,map:t.leather}),a=mt({vertexColors:!0,roughness:.25,metalness:.85}),o=new Us({color:"#9db4c4",metalness:0,roughness:.04,transparent:!0,opacity:.26,depthWrite:!1,side:Jn,envMapIntensity:1.6}),c=mt({color:"#1d2830",roughness:.08,metalness:.6,envMapIntensity:1.4}),l=new Map,u=[],m=[],f=[],d=(h,A)=>{A.index&&(A=A.toNonIndexed());let C=l.get(h);C||l.set(h,C=[]),C.push(A)};function p(h,A,C,B,K,te,Z,he){if(K<A&&([A,K]=[K,A]),te<C&&([C,te]=[te,C]),Z<B&&([B,Z]=[Z,B]),h){let ue=new on(K-A,te-C,Z-B);ue.translate((A+K)/2,(C+te)/2,(B+Z)/2),wi(ue,n[h][1]),d(h,ue)}if(he){let ue={x0:A,y0:C,z0:B,x1:K,y1:te,z1:Z,P:he.includes("P"),R:he.includes("R"),on:!0};return u.push(ue),ue}}function M(h,A,C,B,K=[]){let te=[],Z=h;for(let he of[...K].sort((ue,le)=>ue.a0-le.a0)){let ue=Math.max(he.a0,h),le=Math.min(he.a1,A);if(le<=ue)continue;ue>Z&&te.push([Z,ue,C,B]);let Ae=Math.max(he.y0,C),Ne=Math.min(he.y1,B);Ae>C&&te.push([ue,le,C,Math.min(Ae,B)]),Ne<B&&te.push([ue,le,Math.max(Ne,C),B]),Z=le}return Z<A&&te.push([Z,A,C,B]),te.filter(he=>he[1]-he[0]>.002&&he[3]-he[2]>.002)}function g(h,A,C){return{box(B,K,te,Z,he,ue,le,Ae){let Ne=A+C*ue,Ue=A+C*le;return h==="z"?p(B,K,Z,Ne,te,he,Ue,Ae):p(B,Ne,Z,K,Ue,he,te,Ae)},pt(B,K,te){return h==="z"?new W(B,K,A+C*te):new W(A+C*te,K,B)}}}function x(h,A,C,B,K,te,Z,he,ue="siding",le=0){let Ae=g(h,A,C);for(let Ne of M(B,K,Math.max(oe,le),te,Z))Ae.box(ue,Ne[0],Ne[1],Ne[2],Ne[3],-.045,0);for(let Ne of M(B-.03,K+.03,le,oe,Z))Ae.box("found",Ne[0],Ne[1],Ne[2],Ne[3],-.06,.025);for(let Ne of M(B,K,le,te,Z))Ae.box(null,Ne[0],Ne[1],Ne[2],Ne[3],-.2,0,"PR");for(let Ne of he)for(let Ue of M(Math.max(B,Ne.a0),Math.min(K,Ne.a1),Ne.y0,Ne.y1,Z))Ae.box(Ne.k,Ue[0],Ue[1],Ue[2],Ue[3],-.2,-.165);Ae.box("trim",B-.02,B+.11,oe,te,-.03,.025),Ae.box("trim",K-.11,K+.02,oe,te,-.03,.025)}function T(h,A,C,B,K,te,Z,he,ue,le=.12){let Ae=g(h,A,-1),Ne=g(h,A,1);for(let Ue of M(C,B,K,te,Z))Ae.box(he,Ue[0],Ue[1],Ue[2],Ue[3],0,le/2),Ne.box(ue,Ue[0],Ue[1],Ue[2],Ue[3],0,le/2),Ne.box(null,Ue[0],Ue[1],Ue[2],Ue[3],-le/2,le/2,"PR");for(let Ue of Z){for(let wt of[Ae,Ne])wt.box("trim",Ue.a0-.08,Ue.a0,K,Ue.y1+.08,le/2,le/2+.02),wt.box("trim",Ue.a1,Ue.a1+.08,K,Ue.y1+.08,le/2,le/2+.02),wt.box("trim",Ue.a0-.08,Ue.a1+.08,Ue.y1,Ue.y1+.08,le/2,le/2+.02);Ne.box("trim",Ue.a0,Ue.a0+.02,K,Ue.y1,-le/2,le/2),Ne.box("trim",Ue.a1-.02,Ue.a1,K,Ue.y1,-le/2,le/2),Ne.box("trim",Ue.a0,Ue.a1,Ue.y1-.02,Ue.y1,-le/2,le/2)}for(let Ue of M(C,B,K,K+.1,Z))Ae.box("trim",Ue[0],Ue[1],Ue[2],Ue[3],le/2,le/2+.015),Ne.box("trim",Ue[0],Ue[1],Ue[2],Ue[3],le/2,le/2+.015)}function D(h,A,C,B,K,te,Z,he={}){let ue=g(h,A,C),le=K-B,Ae=Z-te,Ne=.1;ue.box("trim",B-Ne,B,te-.02,Z+Ne,-.03,.03),ue.box("trim",K,K+Ne,te-.02,Z+Ne,-.03,.03),ue.box("trim",B-Ne-.03,K+Ne+.03,Z+Ne-.02,Z+Ne+.05,-.03,.05),ue.box("trim",B-Ne-.02,K+Ne+.02,te-.06,te,-.03,.07),he.deco||(ue.box("trim",B,B+.04,te,Z,-.2,0),ue.box("trim",K-.04,K,te,Z,-.2,0),ue.box("trim",B,K,Z-.04,Z,-.2,0),ue.box("trim",B,K,te,te+.04,-.2,0),ue.box("trim",B-.08,K+.08,te-.04,te+.02,-.26,-.15),he.door||ue.box(null,B,K,te,Z,-.2,0,"P"));let Ue=he.deco?.012:-.085;ue.box("trim",B,K,te+Ae*.5-.025,te+Ae*.5+.025,Ue-.03,Ue+.015);let wt=he.cols||(le>1.4?4:2);if(he.grid!==!1){for(let Rt=1;Rt<wt;Rt++){let ln=B+le*Rt/wt;ue.box("trim",ln-.012,ln+.012,te+Ae*.5,Z,Ue-.01,Ue+.012),he.grid==="full"&&ue.box("trim",ln-.012,ln+.012,te,te+Ae*.5,Ue-.01,Ue+.012)}ue.box("trim",B,K,te+Ae*.75-.012,te+Ae*.75+.012,Ue-.01,Ue+.012)}le>1.6&&ue.box("trim",(B+K)/2-.04,(B+K)/2+.04,te,Z,Ue-.03,Ue+.015);let zt=new ft(new hn(le,Ae),he.deco?c:o),dn=ue.pt((B+K)/2,(te+Z)/2,he.deco?.008:-.1);if(zt.position.copy(dn),h==="x"&&(zt.rotation.y=Math.PI/2),zt.renderOrder=2,i.add(zt),!he.deco){let Rt=h==="z"?{x0:B,x1:K,z0:A+C*-.11,z1:A+C*-.09}:{z0:B,z1:K,x0:A+C*-.11,x1:A+C*-.09};Rt.x1<Rt.x0&&([Rt.x0,Rt.x1]=[Rt.x1,Rt.x0]),Rt.z1<Rt.z0&&([Rt.z0,Rt.z1]=[Rt.z1,Rt.z0]),Rt.y0=te,Rt.y1=Z,m.push({mesh:zt,b:Rt,broken:!1,door:!!he.door,center:dn})}if(he.sh){let Rt=Math.min(.55,le*.46);ue.box("shutter",B-Ne-.05-Rt,B-Ne-.05,te-.02,Z+.06,0,.04),ue.box("shutter",K+Ne+.05,K+Ne+.05+Rt,te-.02,Z+.06,0,.04)}he.blind&&ue.box("maple",B+.02,K-.02,Z-Ae*he.blind,Z-.03,-.24,-.22)}function E(h,A,C,B,K,te,Z,he,ue,le=.4,Ae={}){let Ne=Math.atan2(B-te,K),Ue=Math.cos(Ne),wt=Math.sin(Ne),zt=(K+le)/Ue+.06,dn=ue-he,Rt=(Qn,sn,gi)=>{let vn=new on(zt,sn,dn),Bn=vn.attributes.position,as=new Float32Array(Bn.count*2),Gi=n[Qn][1];for(let Ci=0;Ci<Bn.count;Ci++)as[Ci*2]=(Bn.getZ(Ci)+(he+ue)/2)/Gi,as[Ci*2+1]=-(Bn.getX(Ci)+zt/2)*1/Gi;vn.setAttribute("uv",new cn(as,2));let os=Z*(zt/2-.06)*Ue,Es=B-(zt/2-.06)*wt;return vn.translate(0,-sn/2-gi,0),vn.rotateZ(-Z*Ne),vn.translate(os,Es,0),vn},ln=[["roof",Rt(Ae.key||"roof",.09,0)]];Ae.under&&ln.push([Ae.under,Rt(Ae.under,.02,.2)]);let It=Z*(K+le),Vt=te-le*(B-te)/K,jn=new on(.05,.22,dn);jn.translate(It,Vt-.08,0),wi(jn,1),ln.push(["trim",jn]);for(let[Qn,sn]of ln)h==="x"&&sn.rotateY(Math.PI/2),sn.translate(A,0,C+(h==="z"?(he+ue)/2:0)),h==="x"&&sn.translate((he+ue)/2,0,0),d(Qn,sn)}function S(h,A,C,B,K,te,Z,he="siding"){let ue=new Si;ue.moveTo(B,te),ue.lineTo(K,te),ue.lineTo((B+K)/2,Z),ue.lineTo(B,te);let le=new xs(ue,{depth:.045,bevelEnabled:!1});h==="z"?le.translate(0,0,C>0?A-.045:A):(le.rotateY(-Math.PI/2),le.translate(C>0?A:A+.045,0,0)),wi(le,n[he][1]),d(he,le);let Ae=Math.hypot((K-B)/2,Z-te),Ne=Math.atan2(Z-te,(K-B)/2);for(let Ue of[-1,1]){let wt=new on(Ae+.3,.2,.06);wt.rotateZ(Ue<0?Ne:-Ne),wt.translate((B+K)/2+Ue*(K-B)/4,(te+Z)/2-.05,0),h==="z"?wt.translate(0,0,A+C*.05):(wt.rotateY(-Math.PI/2),wt.translate(A+C*.05,0,0)),wi(wt,1),d("trim",wt)}}let U=new hn(400,400,100,100);U.rotateX(-Math.PI/2);{let h=U.attributes.position,A=new Float32Array(h.count*3),C=Wt(5);for(let K=0;K<h.count;K++){let te=h.getX(K),Z=h.getZ(K),he=Math.sin(te*.13+1.3)*Math.cos(Z*.11)*.5+Math.sin(te*.041-Z*.057)*.5+(C()-.5)*.15,ue=fn(.35+he*.45+(te>0&&Z>4&&Z<34?.25:0),0,1);A[K*3]=.8+ue*.55,A[K*3+1]=.95+ue*.12,A[K*3+2]=.75+ue*.05}U.setAttribute("color",new cn(A,3));let B=U.attributes.uv;for(let K=0;K<B.count;K++)B.setXY(K,h.getX(K)/3,h.getZ(K)/3)}let _=new ft(U,mt({map:t.grass,vertexColors:!0,roughness:.95,color:"#a9b98f"}));_.receiveShadow=!0,i.add(_);function I(h,A,C){let B=new Si(A.map(([te,Z])=>new Me(te,-Z))),K=new _a(B,12);K.rotateX(-Math.PI/2),K.translate(0,C,0),wi(K,n[h][1]),d(h,K)}p("street",-200,-.05,34.8,200,.012,46),p("conc",-200,0,34.5,200,.08,34.8),p("conc",-200,0,46,200,.08,46.3),I("asph",[[-5.7,34.6],[-1.1,34.6],[-.9,13],[-.35,6],[-.35,2.8],[-10.7,2.8],[-10.9,5.2],[-6.8,9.5],[-6,14]],.016),I("asph",[[15.1,34.6],[19.6,34.6],[19.6,-9.9],[13.05,-9.9],[13.05,-3],[15.1,.2]],.016);let G=[];for(let h=0;h<=24;h++){let A=h/24,C=-.2+A*13.4;G.push([C,C<5?3+(C+.2)/5.2*1.6+Math.sin(A*7)*.15:nn+1.7+Math.sin(A*9)*.2])}I("gravel",[[-.2,.1],...G,[13.2,nn],[5,nn],[5,.1]],.03);for(let h=0;h<G.length-1;h++){let[A,C]=G[h],[B,K]=G[h+1],te=new on(Math.hypot(B-A,K-C)+.02,.07,.04);te.rotateY(-Math.atan2(K-C,B-A)),te.translate((A+B)/2,.035,(C+K)/2),wi(te,1),d("black",te)}{let h=[];for(let A=0;A<24;A++){let C=A/24*Math.PI*2;h.push([-14+Math.cos(C)*1.6,6+Math.sin(C)*1.6])}I("mulch",h,.025)}p("conc",-2.2,0,-13.6,5.2,oe-.05,-10,"PR");let v=5.8,L=4.3,z=3.6,b=8.95,O=8.55,F=7.2,H=[{a0:-10,a1:-3,y0:oe,y1:An,k:"tan"}],X=[{a0:-7.5,a1:-5,y0:.95,y1:2.45},{a0:-8.35,a1:-7.35,y0:3.75,y1:5.2},{a0:-5.75,a1:-4.75,y0:3.75,y1:5.2},{a0:-1.9,a1:-1,y0:oe,y1:2.45},{a0:2.1,a1:3.5,y0:.95,y1:2.45}];x("z",0,1,-10,-3,v,X,[...H,{a0:-10,a1:-3,y0:Ce,y1:5.75,k:"blue"}]),x("z",0,1,-3,5,L,X,[{a0:-3,a1:5,y0:oe,y1:An,k:"beige"}]),D("z",0,1,-7.5,-5,.95,2.45,{blind:.3,cols:4}),D("z",0,1,-8.35,-7.35,3.75,5.2,{sh:1}),D("z",0,1,-5.75,-4.75,3.75,5.2,{sh:1}),D("z",0,1,2.1,3.5,.95,2.45,{sh:1,cols:3}),x("z",nn,1,5,13,z,[{a0:6.2,a1:7.3,y0:.95,y1:2.45},{a0:10.7,a1:11.8,y0:.95,y1:2.45}],[{a0:5,a1:13,y0:.1,y1:An,k:"gwall"}],"siding",0),D("z",nn,1,6.2,7.3,.95,2.45,{sh:1}),D("z",nn,1,10.7,11.8,.95,2.45,{sh:1}),x("x",5,-1,0,nn,z,[{a0:2,a1:3.1,y0:.95,y1:2.45},{a0:5.2,a1:6.3,y0:.95,y1:2.45}],[{a0:0,a1:nn,y0:.1,y1:An,k:"gwall"}],"siding",0),D("x",5,-1,2,3.1,.95,2.45,{sh:1}),D("x",5,-1,5.2,6.3,.95,2.45,{sh:1});let V=[{a0:-8,a1:-6.8,y0:1.3,y1:2.35},{a0:-7.2,a1:-6.2,y0:3.75,y1:5.2},{a0:-2.4,a1:-1.4,y0:1.1,y1:2.35},{a0:.8,a1:2.8,y0:oe,y1:2.45},{a0:8.4,a1:9.4,y0:1.2,y1:2.2}];x("z",-10,-1,-10,-3,v,V,[{a0:-10,a1:-3,y0:oe,y1:An,k:"burg"},{a0:-10,a1:-3,y0:Ce,y1:5.75,k:"sage"}]),x("z",-10,-1,-3,5,L,V,[{a0:-3,a1:5,y0:oe,y1:An,k:"burg"}]),x("z",-10,-1,5,13,z,V,[{a0:5,a1:13,y0:.1,y1:An,k:"gwall"}],"siding",0),D("z",-10,-1,-8,-6.8,1.3,2.35,{blind:.35}),D("z",-10,-1,-7.2,-6.2,3.75,5.2,{sh:1}),D("z",-10,-1,-2.4,-1.4,1.1,2.35,{}),D("z",-10,-1,8.4,9.4,1.2,2.2,{grid:!1}),D("z",-10,-1,.8,2.8,oe,2.45,{door:!0,grid:!1});let Y=[{a0:-1.3,a1:-.5,y0:1,y1:2.45},{a0:-8.6,a1:-7.6,y0:1.3,y1:2.35},{a0:-2.9,a1:-2,y0:3.75,y1:5.2},{a0:-8,a1:-7.1,y0:3.75,y1:5.2}];x("x",-10,-1,-10,0,v,Y,[{a0:-5,a1:0,y0:oe,y1:An,k:"tan"},{a0:-10,a1:-5,y0:oe,y1:An,k:"burg"},{a0:-5,a1:0,y0:Ce,y1:5.75,k:"blue"},{a0:-10,a1:-5,y0:Ce,y1:5.75,k:"sage"}]);for(let h of Y)D("x",-10,-1,h.a0,h.a1,h.y0,h.y1,{blind:h.y0<2?.3:0});x("x",13,1,-10,nn,z,[{a0:-9.2,a1:-3.6,y0:.1,y1:2.4}],[{a0:-10,a1:nn,y0:.1,y1:An,k:"gwall"}],"siding",0);{let h=g("x",13,1);h.box("trim",-9.35,-9.2,.1,2.5,-.2,.03),h.box("trim",-3.6,-3.45,.1,2.5,-.2,.03),h.box("trim",-9.35,-3.45,2.4,2.55,-.2,.03)}p("gdoor",10.4,2.42,-9.15,12.95,2.47,-3.65),p("black",10.4,2.47,-6.5,12.9,2.52,-6.3),S("z",0,1,-10,-3,v,b),S("z",-10,-1,-10,-3,v,b),S("z",nn,1,5,13,z,F),S("z",-10,-1,5,13,z,F),S("x",5,1,-10,0,L,O),S("x",-3,-1,-10,0,L,O),D("z",0,1,-6.9,-6.1,7,7.8,{deco:1,grid:!1}),p("shutter",-6.85,7.05,.02,-6.15,7.75,.06),D("z",nn,1,8.5,9.5,4.3,5.5,{deco:1}),E("z",-6.5,0,b,3.5,v,-1,-10.4,.4,.4),E("z",-6.5,0,b,3.5,v,1,-10.4,.4,0),E("x",0,-5,O,5,L,-1,-3,5.35,.4,{under:"dry"}),E("x",0,-5,O,5,L,1,-3,5.35,.4,{under:"dry"}),E("z",9,0,F,4,z,-1,-10.35,nn+.35,0),E("z",9,0,F,4,z,1,-10.35,nn+.35,.35);for(let h of[-.6,2.2]){let C=L+.3825,B=6.15,K=-(B-L)/.85,te=.62;p("siding",h-te,C-.05,-.45-.04,h+te,B,-.45);for(let Z of[-1,1]){let he=new Si;he.moveTo(-.45,C-.05),he.lineTo(-.45,B),he.lineTo(K,B),he.lineTo(-.45,C-.05);let ue=new xs(he,{depth:.04,bevelEnabled:!1});ue.rotateY(-Math.PI/2),ue.translate(h+Z*te+(Z>0?0:.04),0,0),wi(ue,1.2),d("siding",ue)}S("z",-.45,1,h-te-.02,h+te+.02,B,B+.55),E("z",h,0,B+.55,te,B,-1,K-.1,-.45+.18,.12),E("z",h,0,B+.55,te,B,1,K-.1,-.45+.18,.12),D("z",-.45,1,h-.38,h+.38,C+.25,B-.18,{deco:1,cols:2})}p("conc",-10.15,0,0,-.45,oe,2.75,"PR");for(let h of[-9.85,-7,-4.1,-.75])p("trim",h-.11,oe,2.34,h+.11,2.9,2.56,"PR"),p("trim",h-.15,oe,2.3,h+.15,oe+.18,2.6),p("trim",h-.15,2.75,2.3,h+.15,2.9,2.6);p("trim",-10.15,2.9,2.3,-.45,3.12,2.62),p("bead",-10.15,3.08,0,-.45,3.12,2.6),E("x",0,0,3.62,2.6,3.15,-1,-10.25,-.35,.3);let se=new Xt;se.position.set(-1.9,oe,-.1),i.add(se);{let h=new Ot;h.box(.9,2.1,.05,"#ece9e1",.45,1.05,0);for(let[C,B]of[[.55,.7],[1.55,.8]])for(let K of[.25,.65])h.box(.3,B,.02,"#ddd9ce",K,C,.03),h.box(.3,B,.02,"#ddd9ce",K,C,-.03);h.sph(.035,"#c9a45a",.8,1,.06),h.sph(.035,"#c9a45a",.8,1,-.06),h.box(.05,.08,.03,"#c9a45a",.8,1.12,.06);let A=h.mesh(a);A.castShadow=!0,se.add(A)}let ge=p(null,-1.9,oe,-.18,-1,2.45,-.02,"PR");p("trim",-2,oe,-.2,-1.9,2.55,.03),p("trim",-1,oe,-.2,-.9,2.55,.03),p("trim",-2,2.45,-.2,-.9,2.55,.03);{let h=new Ot;h.box(.16,.26,.14,"#18181a",0,0,0),h.box(.11,.18,.1,"#ffe2a0",0,0,.03),h.cone(.13,.08,"#18181a",0,.17,0,4);let A=h.mesh(mt({vertexColors:!0,roughness:.5,emissive:"#3a2a10"}));A.position.set(-2.25,1.85,.1),i.add(A)}{let h=new Ot;h.box(.02,.12,.09,"#111",0,0,0),h.box(.02,.12,.09,"#111",0,0,.12);let A=h.mesh(s);A.position.set(-.63,2.4,2.42),i.add(A)}for(let[h,A]of[[-8.7,.25],[-7.65,-.15]]){let C=new Ot,B="#1c2420";for(let te=0;te<6;te++)C.box(.09,.03,.55,B,-.25+te*.1,.38,.02,-.12);for(let te=0;te<6;te++)C.box(.08,.75,.025,B,-.25+te*.1,.78,-.33-(te%2?.01:0),-.35);for(let te of[-1,1])C.box(.12,.025,.62,B,te*.38,.6,.02),C.box(.04,.6,.04,B,te*.38,.3,.27),C.box(.04,.4,.04,B,te*.3,.2,-.22);let K=C.mesh(s);K.position.set(h,oe,1.3),K.rotation.y=A,K.castShadow=!0,i.add(K),p(null,h-.45,oe,.95,h+.45,oe+.7,1.65,"P")}{let h=new Ot;h.cyl(.3,.3,.03,"#2a2a2a",0,.72,0,20),h.cyl(.02,.02,.7,"#2a2a2a",0,.36,0),h.cyl(.2,.22,.02,"#2a2a2a",0,.01,0);for(let C of[-1,1]){h.cyl(.2,.2,.03,"#c9c9c4",C*.6,.45,0,14);for(let B of[0,1.6,3.2,4.8])h.cyl(.012,.012,.45,"#c9c9c4",C*.6+Math.cos(B)*.15,.22,Math.sin(B)*.15);h.box(.36,.4,.03,"#c9c9c4",C*.6+C*.17,.66,0,0,Math.PI/2)}let A=h.mesh(a);A.position.set(-5.2,oe,1.5),A.castShadow=!0,i.add(A),p(null,-6,oe,1.2,-4.4,oe+.75,1.8,"P")}for(let h of[-7,-4.1]){let A=new Ot;A.cyl(.004,.004,.4,"#222",0,-.2,0),A.cyl(.2,.13,.18,"#3a2a1e",0,-.48,0);let C=Wt(h*9|0);for(let K=0;K<26;K++){let te=C()*6.3,Z=C()*.2;A.sph(.06+C()*.04,K%3?"#3f7a2a":C()<.5?"#e05a9a":"#f2f2f2",Math.cos(te)*Z,-.38+C()*.12-(Z>.15?C()*.2:0),Math.sin(te)*Z,1,1,1,6)}let B=A.mesh(s);B.position.set(h,2.9,2.2),i.add(B)}p("found",-10,0,-10,5,oe-.05,0,"PR"),p("carpet",-10,oe-.05,-5,-3,oe,0),p("wood",-3,oe-.05,-5,5,oe,0),p("tile",-10,oe-.05,-10,5,oe,-5),p("conc",5,0,-10,13,.1,nn,"PR");let Se=(h,A,C,B,K)=>{p("dry",h,An,A,C,Ce-.05,B,"PR"),p(K,h,Ce-.05,A,C,Ce,B)};Se(-10,-10,-3,0,"carpet"),Se(-3,-10,.4,0,"carpetB"),Se(.4,-10,4,-4.9,"carpetB"),Se(.4,-3.8,4,0,"carpetB"),Se(4,-10,5,0,"carpetB"),p("dry",5,An,-10,13,3.08,nn,"R"),p("dry",-10,5.75,-10,-3,5.83,0,"R"),p("dry",-3,5.75,-8.15,5,5.82,-1.85,"R"),p(null,-3,4.62,-1.85,5,5.8,-.6,"R"),p(null,-3,4.62,-9.4,5,5.8,-8.15,"R"),T("x",-3,-5,0,oe,An,[{a0:-3.8,a1:-1.4,y0:oe,y1:2.45}],"tan","beige"),T("z",-5,-10,-3,oe,An,[{a0:-7,a1:-4,y0:oe,y1:2.45}],"burg","tan"),T("z",-5,-3,5,oe,An,[{a0:-2.5,a1:-.5,y0:oe,y1:2.45}],"burg","beige"),T("x",5,-10,-5,.1,An,[{a0:-8.8,a1:-7.9,y0:.1,y1:2.15}],"burg","gwall"),T("x",5,-5,0,.1,An,[],"beige","gwall"),T("x",-3,-10,0,Ce,5.75,[{a0:-3.4,a1:-2.5,y0:Ce,y1:Ce+2.1}],"blue","beige"),T("z",-5,-10,-3,Ce,5.75,[{a0:-5,a1:-4.1,y0:Ce,y1:Ce+2.1}],"sage","blue"),T("z",-.6,-3,5,Ce,4.62,[],"beige","beige"),T("z",-9.4,-3,5,Ce,4.62,[],"beige","beige"),T("x",4.94,-10,0,Ce,5.75,[],"beige","beige");let ie=15,ve=.4,Pe=4,qe=(Pe-ve)/ie,Ee=(Ce-oe)/ie;for(let h=0;h<ie;h++){let A=ve+h*qe,C=oe+Ee*(h+1);p(null,A,oe,-4.9,Pe,C,-3.8,"PR"),p("wood",A,C-.04,-4.9,A+qe+.02,C,-3.8),p("trim",A,C-Ee,-3.82,A+qe,C-.04,-3.8),p("trim",A-.005,C-Ee,-4.9,A+.015,C-.04,-3.82)}{let h=new Si;h.moveTo(ve,oe),h.lineTo(Pe,oe),h.lineTo(Pe,Ce-.1),h.lineTo(ve,oe);let A=new xs(h,{depth:.02,bevelEnabled:!1});A.translate(0,0,-3.8),wi(A,2),d("beige",A)}let We=(h,A,C,B,K,te)=>{p("trim",h,te-.06,A,C,te,B,"P");let Z=Math.max(2,Math.round(Math.hypot(C-h,B-A)/.14));for(let he=0;he<=Z;he++){let ue=h+(C-h)*he/Z,le=A+(B-A)*he/Z;p("trim",ue-.017,K,le-.017,ue+.017,te-.05,le+.017)}};We(ve,-3.8,Pe,-3.7,Ce,Ce+.95),We(ve-.1,-4.9,ve,-3.7,Ce,Ce+.95),We(ve,-5,Pe,-4.9,Ce,Ce+.95);for(let h=0;h<ie;h+=1){let A=ve+h*qe+qe/2,C=oe+Ee*(h+1);p("trim",A-.017,C,-3.86,A+.017,C+.9,-3.83)}{let h=Math.hypot(Pe-ve,Ce-oe),A=new on(h,.06,.07);A.rotateZ(Math.atan2(Ce-oe,Pe-ve)),A.translate((ve+Pe)/2,(oe+Ce)/2+.95,-3.845),wi(A,1),d("trim",A)}p("trim",Pe-.06,oe,-3.9,Pe+.04,Ce+1,-3.8);let ze=new Ot,Ge=new Ot,ot=new Ot,nt=(h,A,C,B,K,te,Z,he,ue="PR")=>{h.box(K-A,te-C,Z-B,he,(A+K)/2,(C+te)/2,(B+Z)/2),ue&&p(null,A,C,B,K,te,Z,ue)};p("stone",-10,oe,-3.6,-9.4,An,-1.4,"PR"),p("black",-9.42,oe+.25,-3,-9.38,oe+.95,-2),p("maple",-9.45,1.72,-3.75,-9.15,1.8,-1.25),p("conc",-10,oe,-3.9,-9,oe+.06,-1.1);{let h=Od(),A=new ft(new hn(.85,.5),mt({color:"#000",emissive:"#ffffff",emissiveMap:h,emissiveIntensity:2.4,transparent:!0,alphaMap:h}));A.userData.fire=1,f.fire=A,A.rotation.y=Math.PI/2,A.position.set(-9.37,oe+.52,-2.5),i.add(A);let C=new ft(new hn(1.1,.6),mt({map:xc(3),roughness:.6}));C.rotation.y=Math.PI/2,C.position.set(-9.39,2.2,-2.5),i.add(C)}let pe=(h,A,C)=>{ze.cyl(.08,.06,.25,"#7a3a2a",h,A+.12,C,10);for(let B=0;B<9;B++)ze.sph(.05,B%2?"#c03a2a":"#3a6a2a",h+Math.sin(B*2.1)*.12,A+.32+B%3*.06,C+Math.cos(B*2.1)*.12,1,1,1,6)};pe(-9.3,1.8,-1.9),nt(ze,-9.95,oe,-4.75,-9.45,oe+.55,-3.75,"#2a1c14");{let h=new ft(new hn(1,.58),mt({map:eo(),emissive:"#ffffff",emissiveMap:eo(),emissiveIntensity:.35,roughness:.2}));h.rotation.y=Math.PI/2,h.position.set(-9.6,oe+.95,-4.25),i.add(h),ze.box(.06,.62,1.06,"#101010",-9.64,oe+.95,-4.25)}let Le=(h,A,C,B,K)=>{Ge.box(C-h,.42,B-A,"#5a2a1a",(h+C)/2,oe+.21,(A+B)/2);let te=K[1]==="z"?"x":"z",Z=K[0]==="+"?-1:1;if(te==="x"){let he=Z<0?A+.12:B-.12;Ge.box(C-h,.5,.24,"#4e2416",(h+C)/2,oe+.62,he);for(let ue of[h+.1,C-.1])Ge.box(.2,.25,B-A,"#4e2416",ue,oe+.55,(A+B)/2);for(let ue=0;ue<3;ue++)Ge.box((C-h-.4)/3-.02,.12,B-A-.3,"#61301e",h+.2+(ue+.5)*(C-h-.4)/3,oe+.47,(A+B)/2-Z*.1)}else{let he=Z<0?h+.12:C-.12;Ge.box(.24,.5,B-A,"#4e2416",he,oe+.62,(A+B)/2);for(let ue of[A+.1,B-.1])Ge.box(C-h,.25,.2,"#4e2416",(h+C)/2,oe+.55,ue);for(let ue=0;ue<3;ue++)Ge.box(C-h-.3,.12,(B-A-.4)/3-.02,"#61301e",(h+C)/2-Z*.1,oe+.47,A+.2+(ue+.5)*(B-A-.4)/3)}p(null,h,oe,A,C,oe+.85,B,"PR")};Le(-8.6,-.95,-5.7,-.12,"-z"),Le(-9.2,-4.85,-7.3,-4,"+z"),Ge.box(.8,.4,.8,"#3e1c10",-7.25,oe+.2,-2.55),p(null,-7.65,oe,-2.95,-6.85,oe+.4,-2.15,"P"),Ge.box(.15,.06,.6,"#7a2a1a",-5.95,oe+.53,-.6);for(let[h,A]of[[-9.3,-.5],[-5.3,-.4]])ze.cyl(.02,.02,1.45,"#222",h,oe+.73,A),ze.cyl(.15,.15,.02,"#222",h,oe+.01,A),ze.cyl(.13,.2,.3,"#efe4c8",h,oe+1.5,A,14);ze.box(2.6,.01,1.9,"#7a5a3c",-7,oe+.005,-2.6);{let h=new Ot;h.cyl(.02,.02,.3,"#555",0,-.15,0),h.cyl(.12,.1,.12,"#555",0,-.32,0),h.sph(.12,"#f4e8c8",0,-.42,0,1,.6,1);for(let C=0;C<5;C++){let B=C/5*Math.PI*2;h.box(.6,.015,.14,"#6b4a2a",Math.cos(B)*.4,-.3,Math.sin(B)*.4,0,-B,.08)}let A=h.mesh(s);A.position.set(-6.5,An,-2.5),i.add(A),f.fan=A}nt(ze,4.5,oe,-2.6,4.9,oe+.8,-1.2,"#3a2a1e"),ze.box(.02,.9,.7,"#c8d6e0",4.93,1.7,-1.9),pe(4.7,oe+.8,-1.9);let Ie=(h,A,C,B)=>{p("maple",h,oe,A,C,oe+.88,B,"PR"),p("counter",h-(B-A>.7?0:.02),oe+.88,A-.02,C+.02,oe+.92,B+.02)};Ie(-9.95,-9.95,-6.1,-9.35),Ie(-5.1,-9.95,-4.35,-9.35),Ie(-9.95,-9.35,-9.35,-6.8),p("steel",-6.1,oe,-9.95,-5.12,oe+.9,-9.3,"PR"),p("black",-6.1,oe+.9,-9.95,-5.12,oe+.94,-9.35),p("steel",-6.1,oe+1.45,-9.95,-5.12,oe+1.85,-9.55,"R"),p("black",-5.9,oe+1.52,-9.555,-5.45,oe+1.78,-9.54),p("steel",-4.3,oe,-9.95,-3.35,oe+1.82,-9.2,"PR"),p("black",-3.83,oe+.1,-9.205,-3.82,oe+1.75,-9.19);for(let h of[-3.88,-3.77])p("steel",h-.015,oe+.7,-9.18,h+.015,oe+1.3,-9.15);p("black",-4.15,oe+1.15,-9.2,-3.98,oe+1.45,-9.18);let Fe=(h,A)=>{p("maple",h,oe+1.45,-9.95,A,oe+2.3,-9.62);let C=Math.max(1,Math.round((A-h)/.45));for(let B=0;B<C;B++){let K=h+(A-h)*B/C;p("maple",K+.03,oe+1.49,-9.62,K+(A-h)/C-.03,oe+2.26,-9.6)}};Fe(-9.95,-8.15),Fe(-6.65,-6.1),Fe(-5.1,-4.35),Fe(-4.3,-3.35),p("maple",-9.95,oe+1.45,-9.35,-9.62,oe+2.3,-8.65);for(let h=0;h<9;h++){let A=-9.95+h*.43;if(A>-6.2)break;p("maple",A+.03,oe+.08,-9.35,A+.4,oe+.84,-9.33)}p("steel",-7.75,oe+.86,-9.85,-7.05,oe+.93,-9.45),ot.cyl(.015,.015,.3,"#ccc",-7.4,oe+1.08,-9.85),ot.cyl(.012,.012,.18,"#ccc",-7.4,oe+1.22,-9.76,8,Math.PI/2),p("maple",-7.7,oe,-7.7,-5.55,oe+.9,-6.6,"PR"),p("counter",-7.85,oe+.9,-7.8,-5.4,oe+.95,-6.3);for(let h of[-7.25,-6.6,-5.95]){ze.cyl(.19,.19,.06,"#9a6a3a",h,oe+.68,-6.05,14);for(let[A,C]of[[-1,-1],[1,-1],[-1,1],[1,1]])ze.cyl(.018,.018,.68,"#7a4a2a",h+A*.12,oe+.34,-6.05+C*.12,6);p(null,h-.2,oe,-6.25,h+.2,oe+.7,-5.85,"P")}ze.cyl(.14,.12,.1,"#e8d8a8",-6.8,oe+1,-7.1,14);for(let h=0;h<4;h++)ze.sph(.045,"#ffd23f",-6.8+Math.sin(h)*.06,oe+1.07,-7.1+Math.cos(h)*.06,1.6,.8,1,6);nt(ze,1.2,oe+.72,-7.6,3,oe+.76,-6.4,"#5a3a22","P");for(let[h,A]of[[1.25,-7.55],[2.95,-7.55],[1.25,-6.45],[2.95,-6.45]])ze.box(.06,.72,.06,"#4a2e1a",h,oe+.36,A);p(null,1.2,oe,-7.6,3,oe+.76,-6.4,"P");for(let[h,A,C]of[[1.6,-8,0],[2.6,-8,0],[1.6,-6,Math.PI],[2.6,-6,Math.PI]]){let B=new Ot;B.box(.42,.05,.42,"#5a3a22",0,.46,0);for(let[te,Z]of[[-1,-1],[1,-1],[-1,1],[1,1]])B.box(.04,.46,.04,"#4a2e1a",te*.18,.23,Z*.18);B.box(.42,.5,.04,"#4a2e1a",0,.74,-.19);let K=B.mesh(s);K.position.set(h,oe,A),K.rotation.y=C,K.castShadow=!0,i.add(K),p(null,h-.22,oe,A-.22,h+.22,oe+.5,A+.22,"P")}{let h=new Ot,A="#9aa1a8";h.box(4.5,.62,1.8,A,0,.6,0),h.box(2.4,.55,1.62,A,-.15,1.18,0),h.box(2.3,.48,1.64,"#1a2026",-.15,1.2,0),h.box(.05,.2,1.5,"#d8d8d8",2.26,.65,0),h.box(.05,.2,1.5,"#7a1010",-2.26,.7,0);for(let[B,K]of[[1.45,.86],[-1.45,.86],[1.45,-.86],[-1.45,-.86]])h.cyl(.34,.34,.24,"#141414",B,.34,K,16,Math.PI/2),h.cyl(.2,.2,.25,"#bfc3c8",B,.34,K,12,Math.PI/2);let C=h.mesh(mt({vertexColors:!0,roughness:.25,metalness:.6}));C.position.set(9.3,.1,-7.7),C.castShadow=!0,i.add(C),p(null,7.05,.1,-8.6,11.55,1.35,-6.8,"PR")}for(let h=0;h<4;h++)p("maple",5.3,.1+.15+h*.5,-9.95,8.6,.1+.18+h*.5,-9.45);for(let h of[5.35,6.95,8.55])p("black",h-.03,.1,-9.95,h+.03,2,-9.45);p(null,5.3,.1,-9.95,8.6,2,-9.45,"PR");{let h=Wt(77);for(let A=0;A<12;A++){let C=5.5+h()*2.9,B=.28+Math.floor(h()*4)*.5,K=["#c84a2a","#2a5ac8","#e8c84a","#3a8a3a","#6a6a6a"][A%5];ze.box(.25+h()*.3,.2+h()*.2,.35,K,C,B+.12,-9.7)}}nt(ze,5.15,.1,-5.2,5.75,.95,-3.2,"#6a4a2a");for(let h=0;h<6;h++)ze.box(.04,.2,.02,"#888",5.1,1.5+h%2*.25,-5+h*.3);ot.cyl(.3,.3,1.5,"#d8d8d0",12.4,.85,.3),p(null,12.1,.1,0,12.7,1.6,.6,"PR");{let h=new Ot;h.box(1.8,.12,.9,"#1a1a1a",0,.75,0),h.box(1.72,.01,.82,"#f4f4f4",0,.815,0),h.box(.01,.012,.82,"#c02020",0,.82,0),h.cyl(.04,.04,.02,"#c02020",-.6,.83,.1),h.cyl(.04,.04,.02,"#2040c0",.55,.83,-.1);for(let[C,B]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.box(.08,.7,.08,"#1a1a1a",C*.8,.35,B*.38);h.box(1.8,.08,.06,"#c02020",0,.62,.45),h.box(1.8,.08,.06,"#c02020",0,.62,-.45);let A=h.mesh(s);A.position.set(2.5,Ce,-2.5),A.castShadow=!0,i.add(A),p(null,1.6,Ce,-2.95,3.4,Ce+.82,-2.05,"PR")}Be(-.6,-7.4,.3,-5.4);function Be(h,A,C,B){Ge.box(C-h,.42,B-A,"#2e2e34",(h+C)/2,Ce+.21,(A+B)/2),Ge.box(.24,.5,B-A,"#26262c",C-.12,Ce+.62,(A+B)/2);for(let K of[A+.1,B-.1])Ge.box(C-h,.25,.2,"#26262c",(h+C)/2,Ce+.55,K);p(null,h,Ce,A,C,Ce+.85,B,"PR")}nt(ze,-2.95,Ce,-7,-2.55,Ce+.5,-5.8,"#4a3020");{let h=new ft(new hn(1,.58),mt({map:eo(),emissive:"#fff",emissiveMap:eo(),emissiveIntensity:.4}));h.rotation.y=Math.PI/2,h.position.set(-2.72,Ce+.88,-6.4),i.add(h),ze.box(.05,.62,1.06,"#101010",-2.76,Ce+.88,-6.4)}nt(ze,-1.7,Ce,-6.8,-1.1,Ce+.42,-6,"#5a3a22");for(let h of[-8.9,-8.3]){nt(ze,4.5,Ce,h-.28,4.88,Ce+1.3,h+.28,"#6a4a2a","PR");let A=Wt(h*100|0);for(let C=0;C<4;C++)for(let B=0;B<6;B++)ze.box(.2,.18+A()*.08,.05+A()*.03,["#8a2a2a","#2a4a8a","#e8d8b0","#3a6a3a","#222"][Math.floor(A()*5)],4.62,Ce+.15+C*.31,h-.2+B*.08)}ze.cyl(.32,.32,.04,"#222",-2,Ce+1,-1.6,16),ze.cyl(.04,.04,1,"#222",-2,Ce+.5,-1.6),ze.cyl(.22,.25,.03,"#222",-2,Ce+.015,-1.6);for(let[h,A]of[[-2.45,-1.6],[-1.55,-1.6]])ze.cyl(.16,.16,.05,"#2a2a2a",h,Ce+.75,A,12),ze.cyl(.025,.025,.75,"#888",h,Ce+.37,A);p(null,-2.5,Ce,-2,-1.5,Ce+1,-1.2,"P"),ze.box(3.2,.01,2.2,"#6a2a2a",.5,Ce+.005,-6.4);let st=(h,A,C,B,K)=>{nt(ze,h,Ce,A,C,Ce+.55,B,"#f4f2ea"),ze.box(C-h-.3,.06,B-A+.02,K,(h+C)/2+.15,Ce+.56,(A+B)/2),ze.box(.1,1.1,B-A+.1,"#4a2e1a",h+.05,Ce+.55,(A+B)/2),ze.box(.4,.14,.6,"#fff",h+.35,Ce+.63,A+.4),ze.box(.4,.14,.6,"#fff",h+.35,Ce+.63,B-.4)};st(-9.95,-3.5,-7.8,-1.5,"#3a5a8a"),nt(ze,-9.95,Ce,-4.2,-9.45,Ce+.55,-3.7,"#4a2e1a"),nt(ze,-9.95,Ce,-1.3,-9.45,Ce+.55,-.8,"#4a2e1a"),nt(ze,-6.4,Ce,-4.9,-4.9,Ce+.95,-4.4,"#4a2e1a"),st(-9.95,-8.8,-8.4,-7,"#8a3a5a"),nt(ze,-4,Ce,-9.9,-3.2,Ce+.75,-9.3,"#6a4a2a");{let h=new ft(new hn(.9,.6),mt({map:xc(9)}));h.position.set(-6.5,Ce+1.5,-4.93),i.add(h);let A=new ft(new hn(.7,.5),mt({map:xc(17)}));A.rotation.y=-Math.PI/2,A.position.set(-3.08,1.6,-.9),i.add(A)}{let h=new Ot;h.cyl(.55,.55,.04,"#2a2a2a",0,.72,0,20),h.cyl(.03,.03,.72,"#2a2a2a",0,.36,0),h.cyl(.02,.02,2.2,"#ddd",0,1.1,0),h.cone(1.3,.5,"#1f5a3a",0,2,0,8);let A=h.mesh(s);A.position.set(-.4,oe-.05,-12),A.castShadow=!0,i.add(A),p(null,-.95,oe,-12.55,.15,oe+.75,-11.45,"PR")}{let h=new Ot;h.box(1.2,.5,.6,"#151515",0,.95,0),h.cyl(.3,.3,1.2,"#151515",0,1.2,0,14,0,0,Math.PI/2);for(let C of[-.5,.5])h.box(.05,.7,.5,"#333",C,.35,0);let A=h.mesh(a);A.position.set(4.2,oe-.05,-12.4),A.castShadow=!0,i.add(A),p(null,3.5,oe,-12.75,4.9,oe+1.4,-12.05,"PR")}for(let[h,A]of[[ze,s],[Ge,r],[ot,a]]){let C=h.mesh(A);C.castShadow=!0,C.receiveShadow=!0,i.add(C)}let He=new W(2.6,Ce,-7.9),pt=new Us({color:"#e89a10",metalness:1,roughness:.28,emissive:"#7a4a00",emissiveIntensity:.35,envMapIntensity:1.3}),xt=new Xt;{let h=new ft(new Un(.2,32,24),pt);h.scale.set(1.25,.85,1),h.position.set(0,.16,0);let A=new ft(new Un(.12,28,20),pt);A.position.set(.17,.38,0);let C=new ft(new Un(.07,20,12),pt);C.scale.set(1.3,.45,.9),C.position.set(.3,.36,0);let B=new ft(new Ls(.08,.16,16),pt);B.rotation.z=1.1,B.position.set(-.25,.26,0);let K=mt({color:"#111",roughness:.2});for(let te of[-1,1]){let Z=new ft(new Un(.022,10,8),K);Z.position.set(.24,.43,te*.075),xt.add(Z)}for(let te of[h,A,C,B])te.castShadow=!0,xt.add(te)}let Mt=new Xt;Mt.position.set(He.x,He.y+1.12,He.z),Mt.add(xt),i.add(Mt);{let h=new Ot;h.box(.62,.1,.62,"#2a2a2e",0,.05,0),h.box(.46,.9,.46,"#efeee8",0,.55,0),h.box(.6,.08,.6,"#2a2a2e",0,1.04,0),h.box(.3,.06,.012,"#c9a45a",0,.75,.236);let A=h.mesh(mt({vertexColors:!0,roughness:.35,metalness:.2}));A.position.copy(He),A.castShadow=!0,A.receiveShadow=!0,i.add(A),p(null,He.x-.31,Ce,He.z-.31,He.x+.31,Ce+1.08,He.z+.31,"PR");let C=new ft(new on(.56,.62,.56),new Us({color:"#d8e6ee",roughness:.03,transparent:!0,opacity:.1,depthWrite:!1,envMapIntensity:.5}));C.position.set(He.x,Ce+1.39,He.z),i.add(C),Mt.userData.case=C}let Q=Qa(3,96,34),Gt=Qa(8,88,30),gt=Qa(13,350,28),bt=Ld(),Re=Qa(21,80,40),Nt=(h,A)=>{let C=Jh(mt({map:h,alphaTest:.45,side:Jn,roughness:.8}),A);return C.defines={WINDK:"1.0"},C},$e=h=>new vr({depthPacking:Mh,map:h,alphaTest:.45}),et=new Ot;function k(h,A,C,B=.05){let K=new hn(C,C),te=new ts(K,Nt(h,B),A.length),Z=new Tt,he=new Sn,ue=new Cn,le=new at;return A.forEach((Ae,Ne)=>{ue.set(Ae.rx,Ae.ry,Ae.rz),he.setFromEuler(ue),Z.compose(new W(Ae.x,Ae.y,Ae.z),he,new W(Ae.s,Ae.s,Ae.s)),te.setMatrixAt(Ne,Z),le.setHSL(.27+(Ae.h||0),.4,.42+(Ae.l||0)),te.setColorAt(Ne,le.set("#ffffff").multiplyScalar(.8+(Ae.l||0)*2))}),te.castShadow=!0,te.receiveShadow=!0,te.customDepthMaterial=$e(h),i.add(te),te}function w(h,A,C,B,K=Q,te=170){let Z=Wt(B);et.cyl(.09*C,.16*C,3.2*C,"#5b4a3a",h,1.6*C,A,8);for(let ue=0;ue<5;ue++){let le=Z()*6.3,Ae=1.4*C;et.cyl(.03*C,.07*C,Ae,"#5b4a3a",h+Math.cos(le)*Ae*.3,3*C+ue*.2*C,A+Math.sin(le)*Ae*.3,6,Math.sin(le)*.7,0,-Math.cos(le)*.7)}let he=[];for(let ue=0;ue<te;ue++){let le=Z()*2-1,Ae=Z()*6.283,Ne=Math.cbrt(Z()),Ue=Math.sqrt(1-le*le);he.push({x:h+Math.cos(Ae)*Ue*Ne*2.1*C,y:4*C+le*Ne*2*C,z:A+Math.sin(Ae)*Ue*Ne*2.1*C,rx:Z()*3,ry:Z()*3,rz:Z()*3,s:(.8+Z()*.5)*C,l:(Z()-.5)*.15})}k(K,he,1.5),p(null,h-.15*C,0,A-.15*C,h+.15*C,3*C,A+.15*C,"PR")}function re(h,A){let C=Wt(99);et.cyl(.18,.3,2.6,"#4e4236",h,1.3,A,10);for(let wt=0;wt<6;wt++){let zt=wt/6*6.3+C()*.5;et.cyl(.05,.12,2.6,"#4e4236",h+Math.cos(zt)*.7,3.4,A+Math.sin(zt)*.7,6,Math.sin(zt)*.6,0,-Math.cos(zt)*.6)}let B=new hn(.7,1);B.translate(0,-.5,0);let K=e?260:520,te=Jh(mt({map:bt,alphaTest:.4,side:Jn,roughness:.8}),0,1.2);te.defines={WINDK:"1.0"},te.userData.key="willow",te.userData.tweak=wt=>{wt.vertexShader=wt.vertexShader.replace("float k = 0.000 * WINDK;","float k = -position.y * 0.18;")};let Z=new ts(B,te,K),he=new Tt,ue=new Sn,le=new Cn,Ae=3.6,Ne=3.4;for(let wt=0;wt<K;wt++){let zt=C()*6.283,dn=Ae*Math.pow(C(),.45),Rt=Math.sqrt(Math.max(0,1-dn/Ae*(dn/Ae))),ln=Ne+Rt*3+C()*.25,It=Math.max(.8,(ln-.5)*(.35+(1-Rt)*.6)*(.75+C()*.35));le.set((C()-.5)*.15,C()*3.2,(C()-.5)*.15),ue.setFromEuler(le),he.compose(new W(h+Math.cos(zt)*dn,ln,A+Math.sin(zt)*dn),ue,new W(.9+C()*.4,It,1)),Z.setMatrixAt(wt,he)}Z.castShadow=!0,Z.receiveShadow=!0,Z.customDepthMaterial=$e(bt),i.add(Z),p(null,h-.3,0,A-.3,h+.3,3,A+.3,"PR");let Ue=[];for(let wt=0;wt<70;wt++){let zt=C(),dn=C()*6.283,Rt=Ae*.85*Math.sqrt(zt);Ue.push({x:h+Math.cos(dn)*Rt,y:Ne+Math.sqrt(Math.max(0,1-zt))*2.9+C()*.3,z:A+Math.sin(dn)*Rt,rx:C()*3,ry:C()*3,rz:C()*3,s:1.1+C()*.5,l:.05})}k(Re,Ue,1.6,.03)}function ye(h,A,C,B,K,te=1){let Z=Wt(K),he=[];for(let ue=0;ue<14;ue++){let le=Z()*6.3,Ae=Z()*C*.6;he.push({x:h+Math.cos(le)*Ae,y:C*te*(.45+Z()*.6),z:A+Math.sin(le)*Ae,rx:Z()*3,ry:Z()*3,rz:Z()*3,s:C*(.9+Z()*.4),l:(Z()-.5)*.1})}return he}re(-14,6),w(2.2,3.3,.95,4,Q,150);{let h=[],A=[],C=Wt(55);for(let[B,K,te]of[[.8,1.2,.75],[4,1.9,.65],[4.2,3.9,.55],[8.4,nn+.9,.6],[12.4,nn+.8,.7],[-.1,1.9,.5]])h.push(...ye(B,K,te,Gt,B*13|0,1.4));for(let[B,K,te]of[[6,nn+.9,.6],[9.6,nn+1,.65],[11.1,nn+.8,.55],[3,2.6,.45]])A.push(...ye(B,K,te,gt,B*17|0,1.1));k(Gt,h,1,.02),k(gt,A,.9,.02)}let me=Wt(31);for(let[h,A,C]of[[-24,-18,1.4],[-30,12,1.2],[24,-22,1.5],[30,16,1],[-8,-26,1.6],[10,-30,1.3],[-40,-6,1.5],[44,-10,1.4],[-20,58,1.3],[18,60,1.5],[52,55,1.2],[-55,52,1.4]])w(h,A,C,me()*1e3|0,me()<.5?Q:Gt,e?90:140);{let h=et.mesh(mt({vertexColors:!0,roughness:.95}));h.castShadow=!0,i.add(h)}function we(h,A,C,B,K,te,Z=0){let he=new Xt;he.position.set(h,0,A),he.rotation.y=Z,i.add(he);let ue=n[K][0],le=n[te][0],Ae=new on(C,5.6,B);Ae.translate(0,2.8,0),wi(Ae,1.2);let Ne=new ft(Ae,ue);Ne.castShadow=Ne.receiveShadow=!0,he.add(Ne);let Ue=new Si;Ue.moveTo(-C/2-.4,0),Ue.lineTo(C/2+.4,0),Ue.lineTo(0,2.8),Ue.lineTo(-C/2-.4,0);let wt=new xs(Ue,{depth:B+.6,bevelEnabled:!1});wt.translate(0,5.6,-B/2-.3);let zt=wt.attributes.position,dn=new Float32Array(zt.count*2);for(let Vt=0;Vt<zt.count;Vt++)dn[Vt*2]=zt.getZ(Vt)/1.6,dn[Vt*2+1]=(zt.getY(Vt)+Math.abs(zt.getX(Vt)))/1.6;wt.setAttribute("uv",new cn(dn,2));let Rt=new ft(wt,le);Rt.castShadow=!0,he.add(Rt);for(let Vt of[B/2+.01])for(let[jn,Qn]of[[-C/4,1.6],[C/4,1.6],[-C/4,4.2],[C/4,4.2],[0,4.2]]){let sn=new ft(new hn(1,1.3),c);sn.position.set(jn,Qn,Vt),he.add(sn);let gi=new ft(new hn(1.2,1.5),n.trim[0]);gi.position.set(jn,Qn,Vt-.005),he.add(gi)}let ln=new ft(new hn(2.6,2.3),n.gdoor[0]);ln.position.set(C/2-1.8,1.15,B/2+.01),he.add(ln);let It=Math.abs(Math.sin(Z))>.5;u.push({x0:h-(It?B:C)/2,y0:0,z0:A-(It?C:B)/2,x1:h+(It?B:C)/2,y1:8,z1:A+(It?C:B)/2,P:!0,R:!0,on:!0})}we(31,-5,10,11,"sidingW","roofW"),we(-33,-4,11,10,"siding","roof"),we(-14,62,12,10,"sidingW","roof",Math.PI),we(16,63,11,10,"siding","roofW",Math.PI),p(null,-48,0,-40,-47,6,50,"P"),p(null,47,0,-40,48,6,50,"P"),p(null,-48,0,-41,48,6,-40,"P"),p(null,-48,0,49,48,6,50,"P");for(let[h,A]of l){let C=mc(A,!1);A.forEach(K=>K.dispose());let B=new ft(C,n[h][0]);B.castShadow=!["street","asph","gravel","mulch","carpet","carpetB","tile","wood","bead"].includes(h),B.receiveShadow=!0,i.add(B)}let Te=(h,A,C,B,K,te="#ffd9a8")=>{let Z=new Ms(te,B*.42,K,1.4);return Z.position.set(h,A,C),i.add(Z),f.push(Z),Z};Te(-6.5,2.2,-2.5,14,9),Te(-5.5,2.25,-7.5,14,10),Te(1.2,2.2,-2.4,10,8),Te(9,2.4,-5,12,10,"#e8f0ff"),Te(.5,5,-5,16,10),Te(-6.5,5,-4.6,10,9);let de=Te(He.x,Ce+2.3,He.z+1.1,2.6,4,"#ffd070");e&&f.slice(3,6).forEach(h=>{h.intensity=0,h.visible=!1});let fe=[[-3.5,33,0],[-3.3,20,0],[-5.5,6.5,0],[-5.5,1.5,oe],[-1.45,1.2,oe],[-13,1,0],[-13,-14,0],[1.8,-14.5,0],[1.8,-11.2,oe],[16.5,-14,0],[16.5,-6.4,0],[16.5,4,0],[17,30,0],[-1.45,-.9,oe],[1.2,-2.2,oe],[-3,-2.6,oe],[-5.8,-2.6,oe],[-5.5,-5,oe],[-4,-8.2,oe],[-1.5,-5,oe],[1.8,-9.25,oe],[5,-8.35,oe],[6.2,-5.9,.1],[9.8,-5,.1],[13,-5,.1],[-.25,-4.35,oe],[4.45,-4.35,Ce],[4.45,-6.2,Ce],[0,-6.4,Ce],[-2.2,-4,Ce],[0,-2.4,Ce],[-3,-2.95,Ce],[-6.2,-2.5,Ce],[-4.55,-5,Ce],[-6,-7.4,Ce]].map(([h,A,C],B)=>({i:B,x:h,z:A,y:C,nb:[]})),De=[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[7,8],[7,9],[9,10],[10,11],[11,1],[11,12],[12,0],[4,13,"door"],[13,14],[14,25],[14,15],[15,16],[16,17],[17,18],[14,19],[19,18],[18,20],[20,8,"slider"],[20,21],[21,22],[22,23],[23,24],[24,10],[25,26],[26,27],[27,28],[28,29],[29,30],[29,31],[31,32],[32,33],[33,34]];for(let[h,A,C]of De)fe[h].nb.push({j:A,gate:C}),fe[A].nb.push({j:h,gate:C});let q=m.find(h=>h.door);q.block=p(null,.8,oe,-10.2,2.8,2.45,-9.8,"P");let R={boxes:u,glass:m,nav:fe,lights:f,duckRoot:Mt,duckLight:de,DUCK:He,door:se,doorBox:ge,slider:q,doorOpen:!1,spawn:new W(-3.5,0,32.5),van:new W(-6.5,0,38.6),frontDoor:new W(-1.45,oe,.55),medkits:[new W(-4.6,oe,-9),new W(-2.2,Ce,-8.4),new W(-9.2,Ce,-6)],ammo:[new W(6.2,.1,-9.1),new W(3.9,Ce,-1.2),new W(-8.8,oe,-6)],guards:[[-5.5,oe,1.6,0,[3,2]],[1.8,0,-14.5,3.1,[7,6]],[16.5,0,-6.4,1.6,[10,11]],[-6,oe,-1.8,-1.2,null,"hold"],[-3.5,oe,-7.6,2.2,null],[10.2,.1,-4.6,1.2,null,"hold"],[2.4,oe,-1.4,.4,null],[-6.8,Ce,-3.2,.6,null,"hold"],[-5.5,Ce,-7.8,1,null,"hold"],[-1,Ce,-6.6,-.6,null,"hold"],[.6,Ce,-2,.2,null],[4,Ce,-7.4,-2.6,null,"hold"]],inside(h){return h.x>-10&&h.x<13&&h.z>-10&&h.z<(h.x>5?nn:0)&&h.y>-.5},openDoor(){R.doorOpen||(R.doorOpen=!0,ge.on=!1)},update(h,A){kd.value=A,R.doorOpen&&se.rotation.y<1.62&&(se.rotation.y=Math.min(1.62,se.rotation.y+h*3.2)),f.fan&&(f.fan.rotation.y+=h*3),f.fire&&(f.fire.material.emissiveIntensity=2.2+Math.sin(A*13)*.25+Math.sin(A*31)*.15)}};return R}function Gd(i,e,t){if(!t)return null;let n=new xn,s=[],r=[],a=Wt(17);for(let x=0;x<4;x++){let T=x/4*Math.PI+a()*.5,D=(a()-.5)*.18,E=(a()-.5)*.18,S=.16+a()*.14,U=.035,_=(a()-.5)*.12,I=Math.cos(T)*U,G=Math.sin(T)*U,v=D+Math.cos(T+1.5)*_,L=E+Math.sin(T+1.5)*_;s.push(D-I,0,E-G,D+I,0,E+G,v,S,L);let z=[.025,.05,.01],b=[.11,.19,.035];r.push(...z,...z,...b),s.push(D+I,0,E+G,D-I,0,E-G,v,S,L),r.push(...z,...z,...b)}n.setAttribute("position",new Ft(s,3)),n.setAttribute("color",new Ft(r,3)),n.computeVertexNormals();let o=n.attributes.normal;for(let x=0;x<o.count;x++)o.setXYZ(x,0,1,0);let c=Jh(new $t({vertexColors:!0,roughness:1}),0,2);c.defines={WINDK:"1.0"},c.userData.key="grass",c.userData.tweak=x=>{x.vertexShader=x.vertexShader.replace("float k = 0.000 * WINDK;","float k = position.y * 0.25;")};let l=new ts(n,c,t),u=new Tt,m=new Sn,f=new Cn,d=new at,p=(x,T)=>T>34.3||x>-10.6&&x<13.3&&T>-10.3&&T<(x>4.8?nn+.2:2.9)||T>2.7&&T<34.6&&x>-6.2+(T<14?-(14-T)*.55:0)&&x<-.8+(T<13?.5:0)||x>15&&x<19.7&&T<34.6&&T>-10||x>-.4&&x<13.3&&T<(x<5?5:nn+2)&&T>0||x>-2.3&&x<5.3&&T<-9.9&&T>-13.7||Math.hypot(x+14,T-6)<1.7,M=0,g=0;for(;M<t&&g<t*4;){g++;let x=(a()-.5)*84,T=-36+a()*70;if(p(x,T))continue;let D=.8+a()*.7;f.set(0,a()*6.3,0),m.setFromEuler(f),u.compose(new W(x,0,T),m,new W(D,D*(.8+a()*.5),D)),l.setMatrixAt(M,u);let E=x>0&&T>4?.25:0;d.setRGB(.85+E+a()*.2,.95+a()*.1,.7+a()*.15),l.setColorAt(M,d),M++}return l.count=M,l.receiveShadow=!0,l.frustumCulled=!1,i.add(l),l}function Vd(){let i=new Ot,e="#17181b";i.box(5.4,1.9,2.05,e,0,1.35,0),i.box(1.2,1,2,e,2.6,.9,0),i.box(.9,.75,1.9,"#1c2630",2.75,1.75,0),i.box(1.2,.6,2.07,"#1c2630",1.7,1.9,0),i.box(.1,.25,1.9,"#d8d8d8",3.21,.85,0);for(let[s,r]of[[2,.95],[-1.8,.95],[2,-.95],[-1.8,-.95]])i.cyl(.42,.42,.3,"#0c0c0c",s,.42,r,18,Math.PI/2),i.cyl(.24,.24,.31,"#6a6a6a",s,.42,r,12,Math.PI/2);i.box(.08,.2,2,"#8a1010",-2.72,1.1,0);let t=i.mesh(new $t({vertexColors:!0,roughness:.3,metalness:.55})),n=E_();for(let s of[-1,1]){let r=new ft(new hn(2.8,1.2),new $t({map:n,transparent:!0,roughness:.4}));r.position.set(-.7,1.45,s*1.03),s<0&&(r.rotation.y=Math.PI),t.add(r)}return t.castShadow=!0,t}function E_(){let i=document.createElement("canvas");i.width=512,i.height=220;let e=i.getContext("2d");e.fillStyle="#ffc52e",e.beginPath(),e.ellipse(100,130,70,48,0,0,7),e.fill(),e.beginPath(),e.arc(150,70,38,0,7),e.fill(),e.fillStyle="#ff8c1a",e.beginPath(),e.ellipse(196,76,26,12,0,0,7),e.fill(),e.fillStyle="#111",e.beginPath(),e.arc(160,60,6,0,7),e.fill(),e.fillStyle="#ffc52e",e.font="900 54px Arial Black, Arial",e.fillText("QUACK &",230,95),e.fillText("SONS",230,150),e.font="700 26px Arial",e.fillStyle="#ddd",e.fillText("PLUMBING \xB7 24/7",232,190);let t=new Ds(i);return t.colorSpace=bn,t}function Wd(){let i=new Ot,e="#0b0b0d";i.box(4.9,1,2,e,0,.95,0),i.box(3.2,.8,1.9,e,-.4,1.85,0),i.box(3.1,.6,1.92,"#141b22",-.4,1.9,0),i.box(.08,.18,1.6,"#e8e8e8",2.46,1.05,0);for(let n of[-1,1])i.box(.06,.12,.25,"#2a5aff",2.47,1.25,n*.5);for(let[n,s]of[[1.6,.95],[-1.6,.95],[1.6,-.95],[-1.6,-.95]])i.cyl(.45,.45,.32,"#0a0a0a",n,.45,s,18,Math.PI/2),i.cyl(.26,.26,.33,"#444",n,.45,s,12,Math.PI/2);let t=i.mesh(new $t({vertexColors:!0,roughness:.2,metalness:.7}));return t.castShadow=!0,t}function Xd(i){let e=i.boxes;function t(l,u,m,f){let d=0;for(let p=0;p<e.length;p++){let M=e[p];if(!M.on||!M.P||M.y1>f+.45+.01||M.y1<=d)continue;let g=l<M.x0?M.x0:l>M.x1?M.x1:l,x=u<M.z0?M.z0:u>M.z1?M.z1:u;(l-g)*(l-g)+(u-x)*(u-x)<m*m&&(d=M.y1)}return d}function n(l,u,m,f){let d=99;for(let p=0;p<e.length;p++){let M=e[p];if(!M.on||!M.P||M.y0<f||M.y0>=d)continue;let g=l<M.x0?M.x0:l>M.x1?M.x1:l,x=u<M.z0?M.z0:u>M.z1?M.z1:u;(l-g)*(l-g)+(u-x)*(u-x)<m*m&&(d=M.y0)}return d}function s(l,u,m){let f=!1;for(let d=0;d<2;d++)for(let p=0;p<e.length;p++){let M=e[p];if(!M.on||!M.P||M.y1<=l.y+.45||M.y0>=l.y+m||l.x+u<M.x0||l.x-u>M.x1||l.z+u<M.z0||l.z-u>M.z1)continue;let g=l.x<M.x0?M.x0:l.x>M.x1?M.x1:l.x,x=l.z<M.z0?M.z0:l.z>M.z1?M.z1:l.z,T=l.x-g,D=l.z-x,E=T*T+D*D;if(!(E>=u*u))if(f=!0,E>1e-9){let S=Math.sqrt(E),U=(u-S)/S;l.x+=T*U,l.z+=D*U}else{let S=l.x-M.x0,U=M.x1-l.x,_=l.z-M.z0,I=M.z1-l.z,G=Math.min(S,U,_,I);G===S?l.x=M.x0-u:G===U?l.x=M.x1+u:G===_?l.z=M.z0-u:l.z=M.z1+u}}return f}let r={t:0,nx:0,ny:0,nz:0,b:null};function a(l,u,m,f,d,p,M,g="R"){let x=M,T=null,D=0,E=1/(f||1e-12),S=1/(d||1e-12),U=1/(p||1e-12);for(let _=0;_<e.length;_++){let I=e[_];if(!I.on||!I[g])continue;let G=(I.x0-l)*E,v=(I.x1-l)*E,L=0;if(G>v){let H=G;G=v,v=H}let z=(I.y0-u)*S,b=(I.y1-u)*S;if(z>b){let H=z;z=b,b=H}z>G&&(G=z,L=1),b<v&&(v=b);let O=(I.z0-m)*U,F=(I.z1-m)*U;if(O>F){let H=O;O=F,F=H}O>G&&(G=O,L=2),F<v&&(v=F),!(v<G||v<0||G>x)&&(G<0||(x=G,T=I,D=L))}return T?(r.t=x,r.b=T,r.nx=D===0?-Math.sign(f):0,r.ny=D===1?-Math.sign(d):0,r.nz=D===2?-Math.sign(p):0,r):null}function o(l,u,m,f,d,p,M="R"){let g=f-l,x=d-u,T=p-m,D=Math.hypot(g,x,T);return D<1e-6?!0:!a(l,u,m,g/D,x/D,T/D,D,M)}function c(l,u,m,f,d,p=.3){let M=m-l,g=f-u,x=Math.hypot(M,g);if(x<.05)return!0;let T=-g/x*p,D=M/x*p;for(let E of[.6,1.3])for(let S of[-1,0,1])if(!o(l+T*S,d+E,u+D*S,m+T*S,d+E,f+D*S,"P"))return!1;return!0}return{groundAt:t,ceilingAt:n,collide:s,ray:a,clear:o,walkable:c}}var to=new W;function mi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;to.copy(e),to[n]=0,to.normalize();let l=.5*a/(a+o),u=1-to.angleTo(i)/c;return Math.sign(to[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Ur=class i extends on{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new W,l=new W,u=new W(e,t,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=m.length/6,M=new W,g=.5/a;for(let x=0,T=0;x<m.length;x+=3,T+=2)switch(c.fromArray(m,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),m[x+0]=u.x*Math.sign(c.x)+l.x*r,m[x+1]=u.y*Math.sign(c.y)+l.y*r,m[x+2]=u.z*Math.sign(c.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/p)){case 0:M.set(1,0,0),d[T+0]=mi(M,l,"z","y",r,n),d[T+1]=1-mi(M,l,"y","z",r,t);break;case 1:M.set(-1,0,0),d[T+0]=1-mi(M,l,"z","y",r,n),d[T+1]=1-mi(M,l,"y","z",r,t);break;case 2:M.set(0,1,0),d[T+0]=1-mi(M,l,"x","z",r,e),d[T+1]=mi(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),d[T+0]=1-mi(M,l,"x","z",r,e),d[T+1]=1-mi(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),d[T+0]=1-mi(M,l,"x","y",r,e),d[T+1]=1-mi(M,l,"y","x",r,t);break;case 5:M.set(0,0,-1),d[T+0]=mi(M,l,"x","y",r,e),d[T+1]=1-mi(M,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var w_=["#e9bf9f","#c99372","#8d5a3c","#f1cfb5","#a8724f","#5e3a26"],A_=["#1b1410","#3a2618","#6b4a2a","#111","#2a2a2a"],Fr=3.9,jh=1.45,R_=[[1.66,.15,1],[1.3,.25,0],[.98,.24,0],[.62,.2,0],[.25,.18,0]],Ri={torso:new Ur(.46,.6,.27,3,.07),hips:new Ur(.4,.2,.25,2,.06),limb:new gs(.075,.32,4,10),arm:new gs(.062,.24,4,8),head:new Un(.115,20,16),shoe:new Ur(.12,.08,.27,2,.03),hand:new Un(.045,10,8)};Ri.limb.translate(0,-.2,0);Ri.arm.translate(0,-.16,0);function C_(i){let e=new $t({color:Nr(w_),roughness:.6}),t=new $t({color:"#141519",roughness:.82,envMapIntensity:.5}),n=new $t({color:"#f2f2f0",roughness:.6}),s=new $t({color:"#0b0b0c",roughness:.25,metalness:.4}),r=new $t({color:Nr(A_),roughness:.8}),a=[e,t,n],o=(E,S,U=0,_=0,I=0)=>{let G=new ft(E,S);return G.position.set(U,_,I),G.castShadow=!0,G},c=new Xt,l=new Xt;l.position.y=.93,c.add(l),l.add(o(Ri.hips,t,0,0,0));let u=[],m=[];for(let E of[-1,1]){let S=new Xt;S.position.set(E*.1,-.02,0),l.add(S),S.add(o(Ri.limb,t));let U=new Xt;U.position.y=-.45,S.add(U),U.add(o(Ri.limb,t)),U.add(o(Ri.shoe,s,0,-.44,.05)),u.push(S),m.push(U)}let f=new Xt;f.position.y=.06,l.add(f),f.add(o(Ri.torso,t,0,.3,0));{let E=new Ot;E.box(.12,.42,.02,"#f2f2f0",0,.38,.13),E.box(.045,.34,.022,"#141414",0,.36,.143),E.box(.03,.06,.02,"#888",.14,.5,.13),f.add(E.mesh(new $t({vertexColors:!0,roughness:.5})))}let d=new Xt;d.position.y=.62,f.add(d),d.add(o(new bi(.05,.055,.1,10),e,0,.02,0));let p=o(Ri.head,e,0,.14,.01);p.scale.set(1,1.15,1.05),d.add(p);let M=o(new Un(.12,16,10,0,Math.PI*2,0,Math.PI*.5),r,0,.17,-.005);M.scale.set(1.02,.9,1.06),d.add(M);{let E=new Ot;E.box(.2,.045,.02,"#050505",0,.16,.115),E.box(.012,.01,.13,"#050505",.1,.165,.05),E.box(.012,.01,.13,"#050505",-.1,.165,.05),E.sph(.016,"#e8e8e8",-.118,.12,0),E.cyl(.004,.004,.12,"#d8d8d8",-.115,.06,-.01),d.add(E.mesh(new $t({vertexColors:!0,roughness:.15,metalness:.6})))}let g=[],x=[];for(let E of[-1,1]){let S=new Xt;S.position.set(E*.27,.53,0),f.add(S),S.add(o(Ri.arm,t));let U=new Xt;U.position.y=-.31,S.add(U),U.add(o(Ri.arm,t)),U.add(o(Ri.hand,e,0,-.33,0)),g.push(S),x.push(U)}let T=new Xt;T.position.set(.04,.36,.3),f.add(T);{let E=new Ot;E.box(.06,.1,.5,"#1c1d20",0,0,0),E.box(.05,.05,.3,"#2a2b2e",0,.01,.38),E.cyl(.013,.013,.2,"#111",0,.01,.6,8,Math.PI/2),E.box(.045,.16,.07,"#141414",0,-.12,.08,.25),E.box(.05,.08,.22,"#1c1d20",0,-.02,-.33),E.box(.035,.04,.08,"#0c0c0c",0,.075,.05);let S=E.mesh(new $t({vertexColors:!0,roughness:.4,metalness:.5}));S.castShadow=!0,T.add(S)}let D=new Tn;return D.position.set(0,.01,.72),T.add(D),c.traverse(E=>{E.isMesh&&(E.castShadow=!0)}),{root:c,hips:l,torso:f,head:d,legs:u,shins:m,arms:g,fores:x,gun:T,muzzle:D,mats:a}}function qd(i,e,t,n,s){let r=[],a=new Fi({map:s,color:"#ffd8a0",blending:fi,depthWrite:!1,transparent:!0}),o=!1,c=e.nav;function l(v,L,z,b,O,F,H={}){let X=C_(),ee=new Qi(a);ee.scale.set(.5,.5,.5),ee.visible=!1,X.muzzle.add(ee),i.add(X.root);let V=Object.assign({m:X,fl:ee,x:v,y:L,z,yaw:b,vy:0,hp:100,state:O?"patrol":"idle",patrol:O,pi:0,wait:Et(0,2),post:{x:v,y:L,z,yaw:b},path:null,pathFor:null,repath:0,target:null,last:null,seen:!1,seeT:0,lostT:0,detect:0,fireT:0,burst:0,react:0,strafe:1,strafeT:0,ph:Math.random()*6,spd:0,check:Math.random()*.1,deadT:0,fall:0,look:0,lookT:0,stuck:0,sx:v,sz:z,aimPitch:0,flashT:0,shoutT:0,hitT:0,searchT:0,hold:F==="hold",stunT:0,markT:0,guardT:0,droneT:0,droneSee:0},H);return r.push(V),u(V),V}function u(v){v.m.root.position.set(v.x,v.y,v.z),v.m.root.rotation.y=v.yaw}for(let[v,L,z,b,O,F]of e.guards)l(v,L,z,b,O,F);function m(v,L,z){let b=null,O=1e9,F=null,H=1e9;for(let X of c){if(Math.abs(X.y-L)>1.4)continue;let ee=Math.hypot(X.x-v,X.z-z);ee<H&&(H=ee,F=X),ee<O&&ee<16&&t.walkable(v,z,X.x,X.z,L)&&(O=ee,b=X)}return b||F}function f(v,L){if(!v||!L)return null;if(v===L)return[L];let z=new Map([[v.i,0]]),b=new Map,O=[v];for(;O.length;){O.sort((ee,V)=>z.get(ee.i)-z.get(V.i));let X=O.shift();if(X===L)break;for(let ee of X.nb){if(ee.gate==="slider"&&!e.slider.broken)continue;let V=c[ee.j],Y=z.get(X.i)+Math.hypot(V.x-X.x,V.z-X.z)+Math.abs(V.y-X.y)*2;Y<(z.has(V.i)?z.get(V.i):1e9)&&(z.set(V.i,Y),b.set(V.i,X),O.includes(V)||O.push(V))}}if(!b.has(L.i))return null;let F=[L],H=L;for(;b.has(H.i)&&b.get(H.i)!==v;)H=b.get(H.i),F.unshift(H);return F}function d(v,L,z,b,O,F){let H=Math.hypot(L-v.x,b-v.z),X=Math.abs(z-v.y)<1.2,ee=L,V=b;v.repath-=F;let Y=X&&H<18&&(v.repath>0?v.direct:v.direct=t.walkable(v.x,v.z,L,b,v.y));if(v.repath<=0)if(v.repath=.6,Y)v.path=null;else{let ie=m(v.x,v.y,v.z),ve=m(L,z,b);v.path=f(ie,ve)}if(!Y&&v.path&&v.path.length){let ie=v.path[0];Math.hypot(ie.x-v.x,ie.z-v.z)<.55&&Math.abs(ie.y-v.y)<1.2&&v.path.shift(),v.path.length&&(ee=v.path[0].x,V=v.path[0].z,!e.doorOpen&&Math.hypot(e.frontDoor.x-v.x,e.frontDoor.z-.6-v.z)<1.8&&(e.openDoor(),n.doorOpened&&n.doorOpened()))}let se=ee-v.x,ge=V-v.z,Se=Math.hypot(se,ge);if(Se>.05){let ie=Math.atan2(se,ge);v.seen||(v.yaw+=In(v.yaw,ie)*Math.min(1,F*8));let ve=Math.min(O,Se/F);v.vx=se/Se*ve,v.vz=ge/Se*ve}else v.vx=0,v.vz=0;return H}function p(v,L){let z=v.x,b=v.z;v.x+=(v.vx||0)*L,v.z+=(v.vz||0)*L,t.collide(v,.3,1.8);let O=t.groundAt(v.x,v.z,.2,v.y);v.y>O+.02?(v.vy-=20*L,v.y=Math.max(O,v.y+v.vy*L)):(v.y=O,v.vy=0),v.spd=Math.hypot(v.x-z,v.z-b)/Math.max(L,1e-4),(v.vx||v.vz)&&v.spd<.25?(v.stuck+=L,v.stuck>.8&&(v.stuck=0,v.repath=0,v.direct=!1,v.x+=Et(-.15,.15),v.z+=Et(-.15,.15))):v.stuck=0}function M(v,L,z,b,O,F,H,X){for(let ee of r){if(ee.state==="dead"||ee.state==="combat")continue;Math.hypot(ee.x-v,(ee.y-L)*2.5,ee.z-z)<b&&x(ee,O,F,H,X)}}function g(v,L,z,b,O){v.state==="dead"||v.state==="combat"||(v.state!=="guard"&&n.heard&&n.heard(v,O),v.state="guard",v.target={x:L,y:z,z:b},v.guardT=o?1e9:28,v.detect=Math.max(v.detect,.25))}function x(v,L,z,b,O){if(!(v.state==="dead"||v.state==="combat")){if(v.hold)return g(v,L,z,b,O);v.state!=="alert"&&n.heard&&n.heard(v,O),v.state="alert",v.target={x:L,y:z,z:b},v.repath=0,v.searchT=0}}function T(v,L){if(v.state==="dead")return;let z=v.state;v.state="combat",v.react=z==="alert"?Et(.2,.4):Et(.45,.8),v.last={x:L.x,y:L.y,z:L.z},v.lostT=0,v.detect=1,v.burst=0,v.fireT=v.react,v.shoutT<=0&&(v.shoutT=6,n.shout&&n.shout(v)),M(v.x,v.y,v.z,11,L.x,L.y,L.z,"shout"),n.spotted&&n.spotted(v,z)}let D=new W;function E(v,L,z){for(let b of r){if(b.state==="dead"){_(b,v);continue}if(b.shoutT-=v,b.hitT-=v,b.markT-=v,b.stunT>0){b.stunT-=v,b.seen=!1,b.vx=0,b.vz=0,p(b,v),U(b,v,L),b.stunT<=0&&b.state!=="combat"&&x(b,L.x,L.y,L.z,"flash");continue}let O=b.x,F=b.y+1.62,H=b.z,X=L.x-b.x,ee=L.z-b.z,V=Math.hypot(X,ee,(L.y-b.y)*1.5);if(b.check-=v,b.check<=0){b.check=.1;let Y=!1;if(L.alive&&V<42){let ge=Math.abs(In(b.yaw,Math.atan2(X,ee))),Se=b.state==="combat"?1.9:b.state==="alert"||b.state==="guard"?1.3:1.05,ie=n.smoke||(()=>!1);(ge<Se||V<2.2)&&t.clear(O,F,H,L.x,L.y+L.eye,L.z)&&!ie(O,F,H,L.x,L.y+L.eye,L.z)&&(Y=!0),!Y&&(ge<Se||V<2.2)&&t.clear(O,F,H,L.x,L.y+.9,L.z)&&!ie(O,F,H,L.x,L.y+.9,L.z)&&(Y=!0)}let se=n.drone&&n.drone();if(b.droneSee=0,se&&!Y&&b.state!=="combat"){let ge=se.x-b.x,Se=se.z-b.z,ie=Math.hypot(ge,Se,(se.y-b.y)*1.5);ie<9&&(Math.abs(In(b.yaw,Math.atan2(ge,Se)))<1.2||ie<2)&&t.clear(O,F,H,se.x,se.y,se.z)&&!(n.smoke&&n.smoke(O,F,H,se.x,se.y,se.z))&&(b.droneSee=ie)}if(b.seen=Y,Y){if(b.last={x:L.x,y:L.y,z:L.z},b.lostT=0,b.state!=="combat"){let ge=V<3.5?6:10/(V+1.5);L.crouch&&(ge*=.45),L.speed>5&&(ge*=1.6),(b.state==="alert"||b.state==="guard")&&(ge*=3),L.inside===!1&&(V>12&&(ge*=.45),V>22&&(ge*=.4)),o&&(ge*=4),b.detect+=ge*.1,b.detect>=1?T(b,L):b.detect>.35&&b.state!=="alert"&&b.state!=="guard"&&(b.state="sus",b.susT=2.5)}}else b.state!=="combat"&&(b.detect=Math.max(0,b.detect-.035))}if(b.vx=0,b.vz=0,b.droneSee&&b.state!=="combat"){let Y=n.drone();b.yaw+=In(b.yaw,Math.atan2(Y.x-b.x,Y.z-b.z))*Math.min(1,v*6),b.droneT+=v,b.droneT>.7&&(b.fireT-=v,b.fireT<=0&&(b.fireT=Et(.25,.5),b.fl.visible=!0,b.fl.material.rotation=Math.random()*6,b.flashT=.05,b.m.muzzle.getWorldPosition(D),n.shootDrone&&n.shootDrone(b,Math.random()<.45,D.clone()))),p(b,v),U(b,v,L,!0),b.flashT>0&&(b.flashT-=v,b.flashT<=0&&(b.fl.visible=!1));continue}if(b.droneT=0,b.state==="guard"){let Y=b.target||b.post;Math.hypot(b.post.x-b.x,b.post.z-b.z)>.6?d(b,b.post.x,b.post.y,b.post.z,Fr*.7,v):b.yaw+=In(b.yaw,Math.atan2(Y.x-b.x,Y.z-b.z)+Math.sin(z*.5+b.ph)*.35)*Math.min(1,v*3),b.guardT-=v,b.guardT<=0&&(b.state="idle")}else if(b.state==="idle"){b.lookT-=v,b.lookT<=0&&(b.lookT=Et(2.5,6),b.look=Et(-.9,.9));let Y=b.post.yaw+b.look;b.yaw+=In(b.yaw,Y)*Math.min(1,v*1.5),Math.hypot(b.post.x-b.x,b.post.z-b.z)>.6&&d(b,b.post.x,b.post.y,b.post.z,jh,v)}else if(b.state==="patrol"){let Y=c[b.patrol[b.pi]];b.wait>0?b.wait-=v:d(b,Y.x,Y.y,Y.z,jh,v)<.6&&(b.pi=(b.pi+1)%b.patrol.length,b.wait=Et(1.5,3.5))}else if(b.state==="sus")b.yaw+=In(b.yaw,Math.atan2(X,ee))*Math.min(1,v*2.5),b.susT-=v,b.susT<=0&&b.detect<.3&&(b.state=b.patrol?"patrol":"idle"),b.detect>.6&&b.last&&!b.hold&&d(b,b.last.x,b.last.y,b.last.z,jh,v);else if(b.state==="alert"){let Y=b.target||b.last||b.post;if(d(b,Y.x,Y.y,Y.z,o?Fr:Fr*.8,v)<1.2&&(b.searchT+=v,b.yaw+=v*1.6*Math.sin(z*.7+b.ph),b.searchT>3.5)){b.searchT=0;let ge=Nr(c.filter(Se=>Math.abs(Se.y-b.y)<1.4&&Math.hypot(Se.x-b.x,Se.z-b.z)<12))||b.post;b.target={x:ge.x,y:ge.y,z:ge.z}}}else if(b.state==="combat")if(b.seen){b.yaw+=In(b.yaw,Math.atan2(X,ee))*Math.min(1,v*9),b.react-=v,b.strafeT-=v,b.strafeT<=0&&(b.strafeT=Et(.8,2),b.strafe=Math.random()<.5?-1:1,Math.random()<.25&&(b.strafe=0));let Y=0,se=0,ge=X/(V||1),Se=ee/(V||1);if(V>15&&!b.hold?(Y+=ge,se+=Se):V<3.5&&(Y-=ge*.7,se-=Se*.7),Y+=-Se*b.strafe*.8,se+=ge*b.strafe*.8,b.hold){let ve=b.post.x-b.x,Pe=b.post.z-b.z,qe=Math.hypot(ve,Pe);qe>2.2&&(Y=ve/qe,se=Pe/qe)}let ie=Math.hypot(Y,se);if(ie>.01){let ve=V>15?Fr:1.7;b.vx=Y/ie*ve,b.vz=se/ie*ve}S(b,L,v,V)}else{b.lostT+=v;let Y=b.last||L;b.hold?(Math.hypot(b.post.x-b.x,b.post.z-b.z)>.6?d(b,b.post.x,b.post.y,b.post.z,Fr*.7,v):b.yaw+=In(b.yaw,Math.atan2(Y.x-b.x,Y.z-b.z))*Math.min(1,v*4),b.lostT>4&&(b.state="guard",b.target={x:Y.x,y:Y.y,z:Y.z},b.guardT=o?1e9:30)):d(b,Y.x,Y.y,Y.z,Fr,v)<1&&b.lostT>5&&(b.state="alert",b.target={x:Y.x,y:Y.y,z:Y.z},b.searchT=2)}p(b,v),U(b,v,L),b.flashT>0&&(b.flashT-=v,b.flashT<=0&&(b.fl.visible=!1))}}function S(v,L,z,b){if(v.react>0||!L.alive||(v.fireT-=z,v.fireT>0))return;v.burst<=0&&(v.burst=3+(Math.random()*3|0)),v.burst--,v.fireT=v.burst>0?.11:Et(.55,1.15);let O=.6-b*.017;L.speed>4.5?O-=.16:L.speed>2&&(O-=.07),L.crouch&&(O-=.08),v.hitT>0&&(O-=.2),O=fn(O*n.accuracy(),.05,.6),v.fl.visible=!0,v.fl.material.rotation=Math.random()*6,v.flashT=.05,v.m.muzzle.getWorldPosition(D),n.shoot(v,Math.random()<O,D.clone(),b)}function U(v,L,z,b){let O=v.m,F=v.spd>.2,H=v.spd>2.5;v.ph+=L*(H?10:6.5)*(F?1:0);let X=F?H?.75:.45:0;O.legs[0].rotation.x=Math.sin(v.ph)*X,O.legs[1].rotation.x=-Math.sin(v.ph)*X,O.shins[0].rotation.x=Math.max(0,-Math.sin(v.ph-.6))*X*1.4,O.shins[1].rotation.x=Math.max(0,Math.sin(v.ph-.6))*X*1.4,O.hips.position.y=.93+(F?Math.abs(Math.cos(v.ph))*.04-.02:Math.sin(performance.now()/900+v.ph)*.005);let ee=v.state==="combat"||v.state==="alert"||v.state==="guard"||b,V=v.state==="combat"&&v.seen?Math.atan2(z.y+1.2-(v.y+1.4),Math.hypot(z.x-v.x,z.z-v.z)):0;v.aimPitch+=(V-v.aimPitch)*Math.min(1,L*8),O.torso.rotation.x=-v.aimPitch*.8+(H&&!v.seen?.12:0),O.torso.rotation.y=0;let[Y,se]=O.arms,[ge,Se]=O.fores;if(ee?(se.rotation.set(-1.15,0,-.25),Se.rotation.set(-.9,0,0),Y.rotation.set(-1.25,0,.55),ge.rotation.set(-.35,0,0),O.gun.position.set(.06,.45,.32),O.gun.rotation.set(0,0,0)):(se.rotation.set(-.55,0,-.2),Se.rotation.set(-1,0,0),Y.rotation.set(-.75,0,.6),ge.rotation.set(-.9,0,0),O.gun.position.set(.05,.3,.28),O.gun.rotation.set(.55,-.35,0)),F&&!ee&&(Y.rotation.x+=Math.sin(v.ph)*.15,se.rotation.x-=Math.sin(v.ph)*.15),v.stunT>0){let ie=Math.sin(performance.now()/120+v.ph)*.12;Y.rotation.set(-2.4+ie,0,.5),ge.rotation.set(-1.6,0,0),se.rotation.set(-2.3-ie,0,-.5),Se.rotation.set(-1.7,0,0),O.torso.rotation.x=.35,O.gun.position.set(.15,.1,.3),O.gun.rotation.set(1.2,0,.4)}O.head.rotation.y=v.state==="idle"?Math.sin(performance.now()/1700+v.ph)*.35:0,u(v)}function _(v,L){if(v.fall<1){v.fall=Math.min(1,v.fall+L*2.4);let z=1-Math.pow(1-v.fall,3);v.m.root.rotation.set(-z*Math.PI/2*v.fallDir,v.yaw,0,"YXZ"),v.m.root.position.set(v.x,v.y+z*.14,v.z),v.m.legs[0].rotation.x=z*.3,v.m.arms[0].rotation.set(-z*2.6,0,.6),v.m.arms[1].rotation.set(-z*2.4,0,-.5),v.m.gun.position.set(.3*z,.3,.5*z)}}function I(v,L,z,b,O){if(v.state==="dead")return!1;v.hp-=L,v.hitT=.4;for(let F of v.m.mats)F.emissive.set("#ff2020"),F.emissiveIntensity=.7;return setTimeout(()=>{for(let F of v.m.mats)F.emissiveIntensity=0},70),v.hp<=0?(v.state="dead",v.fall=0,v.fl.visible=!1,v.fallDir=Math.cos(In(v.yaw,Math.atan2(b.x-v.x,b.z-v.z)))>0?1:-1,n.died(v,z,O),!0):(v.state!=="combat"&&v.stunT<=0&&(T(v,b),v.react=Et(.25,.5)),!1)}function G(v,L,z,b,O,F,H){let X=null,ee=H;for(let V of r){if(V.state==="dead")continue;let Y=V.x-v,se=V.z-z;if(!(Y*Y+se*se>(ee+1)*(ee+1)))for(let[ge,Se,ie]of R_){let ve=V.x+Math.sin(V.yaw)*(ie?.02:0),Pe=V.y+ge,qe=V.z+Math.cos(V.yaw)*(ie?.02:0),Ee=ve-v,We=Pe-L,ze=qe-z,Ge=Ee*b+We*O+ze*F;if(Ge<0)continue;let ot=Ee*Ee+We*We+ze*ze-Ge*Ge;if(ot>Se*Se)continue;let nt=Ge-Math.sqrt(Se*Se-ot);nt<ee&&(ee=nt,X={g:V,t:nt,head:!!ie})}}return X}return{list:r,spawn:l,update:E,damage:I,rayHit:G,toCombat:T,toAlert:x,noise(v,L,z,b,O){M(v,L,z,b,v,L,z,O)},setAlarm(v,L){if(o=v,v)for(let z of r)z.state!=="dead"&&z.state!=="combat"&&x(z,L.x,L.y,L.z,"alarm")},radio(v){for(let L of r)L.state==="alert"?L.target={x:v.x,y:v.y,z:v.z}:L.state==="guard"?L.target={x:v.x,y:v.y,z:v.z}:L.state==="combat"&&!L.seen&&!L.hold&&(L.last={x:v.x,y:v.y,z:v.z})},flash(v,L,z,b){let O=[];for(let F of r){if(F.state==="dead")continue;let H=Math.hypot(F.x-v,F.y+1.5-L,F.z-z);if(H>b||!t.clear(F.x,F.y+1.6,F.z,v,L,z))continue;let X=Math.cos(In(F.yaw,Math.atan2(v-F.x,z-F.z))),ee=(H<2.5?5.5:4.5*(1-H/b)+1.5)*(X>0?1:.6);F.stunT=Math.max(F.stunT,ee),F.seen=!1,F.burst=0,F.fl.visible=!1,O.push(F)}return O},alive(){return r.filter(v=>v.state!=="dead").length}}}function Yd(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;let e=new i,t=e.createGain();t.gain.value=.8,t.connect(e.destination);let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,n.connect(t);let s=e.createGain();s.connect(n);let r=e.createGain();r.gain.value=0,r.connect(n);let a=e.createGain();a.gain.value=.5,a.connect(n);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=o.getChannelData(0);for(let F=0;F<c.length;F++)c[F]=Math.random()*2-1;let l=e.createConvolver();{let F=e.sampleRate*1.1,H=e.createBuffer(2,F,e.sampleRate);for(let X=0;X<2;X++){let ee=H.getChannelData(X);for(let V=0;V<F;V++)ee[V]=(Math.random()*2-1)*Math.pow(1-V/F,3.2)}l.buffer=H}let u=e.createGain();u.gain.value=.22,l.connect(u).connect(n);function m(F=1,H=0,X=0){let ee=e.createGain();ee.gain.value=F;let V=ee;if(H&&e.createStereoPanner){let Y=e.createStereoPanner();Y.pan.value=Math.max(-1,Math.min(1,H)),ee.connect(Y),V=Y}if(V.connect(s),X){let Y=e.createGain();Y.gain.value=X,V.connect(Y).connect(l)}return ee}function f(F,H,X,ee,V,Y,se){let ge=e.currentTime+(Y||0),Se=e.createOscillator(),ie=e.createGain();Se.type=X||"sine",Se.frequency.setValueAtTime(F,ge),V&&Se.frequency.exponentialRampToValueAtTime(Math.max(20,F+V),ge+H),ie.gain.setValueAtTime(1e-4,ge),ie.gain.exponentialRampToValueAtTime(ee,ge+.005),ie.gain.exponentialRampToValueAtTime(1e-4,ge+H),Se.connect(ie).connect(se||m()),Se.start(ge),Se.stop(ge+H+.05)}function d(F,H,X,ee,V,Y,se,ge=1){let Se=e.currentTime+(Y||0),ie=e.createBufferSource(),ve=e.createBiquadFilter(),Pe=e.createGain();ie.buffer=o,ie.loopStart=Math.random(),ve.type=V||"bandpass",ve.Q.value=ge,ve.frequency.setValueAtTime(H,Se),ve.frequency.exponentialRampToValueAtTime(Math.max(30,X),Se+F),Pe.gain.setValueAtTime(ee,Se),Pe.gain.exponentialRampToValueAtTime(1e-4,Se+F),ie.connect(ve).connect(Pe).connect(se||m()),ie.start(Se,Math.random()*1.5),ie.stop(Se+F+.05)}let p=0,M=0,g=e.createOscillator(),x=e.createBiquadFilter(),T=e.createGain();g.type="sawtooth",g.frequency.value=62,x.type="lowpass",x.frequency.value=180,T.gain.value=.012,g.connect(x).connect(T).connect(a),g.start();function D(){let F=m(.04+Math.random()*.05,Math.random()*2-1);F.disconnect(),F.connect(a);let H=2400+Math.random()*2600,X=2+(Math.random()*4|0);for(let ee=0;ee<X;ee++)f(H*(1+(Math.random()-.5)*.2),.07+Math.random()*.06,"sine",.5,(Math.random()-.4)*1400,ee*(.09+Math.random()*.05),F)}let E=0,S=0,U=0,_=0,I=0,G=[38,38,41,38,36,38,43,41],v=F=>440*Math.pow(2,(F-69)/12);function L(){let F=e.currentTime+.2;for(;_<F;){let H=U%16,X=Math.floor(U/16)%8;if(H%2===0){let ee=e.createOscillator(),V=e.createBiquadFilter(),Y=e.createGain();ee.type="sawtooth",ee.frequency.value=v(G[X]+(H===6||H===14?12:0)),V.type="lowpass",V.frequency.setValueAtTime(900,_),V.frequency.exponentialRampToValueAtTime(140,_+.12),Y.gain.setValueAtTime(1e-4,_),Y.gain.exponentialRampToValueAtTime(.3,_+.005),Y.gain.exponentialRampToValueAtTime(1e-4,_+.14),ee.connect(V).connect(Y).connect(r),ee.start(_),ee.stop(_+.2)}if(H===0||H===8||I>1&&H===10){let ee=e.createOscillator(),V=e.createGain();ee.frequency.setValueAtTime(120,_),ee.frequency.exponentialRampToValueAtTime(40,_+.15),V.gain.setValueAtTime(.5,_),V.gain.exponentialRampToValueAtTime(1e-4,_+.2),ee.connect(V).connect(r),ee.start(_),ee.stop(_+.25)}if(H%2===1||I>1){let ee=e.createBufferSource(),V=e.createBiquadFilter(),Y=e.createGain();ee.buffer=o,V.type="highpass",V.frequency.value=7e3,Y.gain.setValueAtTime(H%4===2?.12:.05,_),Y.gain.exponentialRampToValueAtTime(1e-4,_+.04),ee.connect(V).connect(Y).connect(r),ee.start(_,Math.random()),ee.stop(_+.06)}if(H===4||H===12){let ee=e.createBufferSource(),V=e.createBiquadFilter(),Y=e.createGain();ee.buffer=o,V.type="bandpass",V.frequency.value=1800,Y.gain.setValueAtTime(.18*(I>0?1:0),_),Y.gain.exponentialRampToValueAtTime(1e-4,_+.12),ee.connect(V).connect(Y).connect(r),ee.start(_,Math.random()),ee.stop(_+.14)}U++,_+=60/132/4}}let z=null,b=null,O={ac:e,muted:!1,resume(){e.state!=="running"&&e.resume()},setMute(F){O.muted=F,t.gain.setTargetAtTime(F?0:.8,e.currentTime,.05)},tick(F,H){p+=F,M-=F,a.gain.setTargetAtTime(H?.55:.18,e.currentTime,.4),M<=0&&(M=.8+Math.random()*3,D())},music(F){I=F,F&&!E&&(E=1,_=e.currentTime+.05,U=0,S=setInterval(L,50)),r.gain.setTargetAtTime(F?F>1?.5:.3:1e-4,e.currentTime,F?.3:1.2),!F&&E&&setTimeout(()=>{I||(clearInterval(S),E=0)},3e3)},rifle(){let F=m(.85,0,.5);d(.12,4e3,600,.9,"lowpass",0,F),d(.04,6e3,2500,.7,"highpass",0,F),f(110,.16,"sine",.9,-70,0,F),f(58,.22,"triangle",.6,-20,0,F),d(.35,900,120,.25,"lowpass",.03,F)},pistol(){let F=m(.55,0,.15);d(.08,1600,300,.6,"bandpass",0,F,.7),f(180,.05,"triangle",.25,-100,0,F),d(.03,5e3,3e3,.12,"highpass",.04,F)},enemyShot(F,H,X){let ee=Math.max(.04,Math.min(.75,7/(F+4))),V=m(ee,H,X?.6:.2),Y=Math.max(800,6e3-F*90);d(.14,Y,400,.9,"lowpass",0,V),f(95,.14,"sine",.7,-50,0,V),d(.04,5e3,2200,.4*(F<15?1:.3),"highpass",0,V)},whiz(F){let H=m(.25,F);d(.12,3e3,6e3,.5,"bandpass",0,H,4)},impact(F){let H=m(.22,0);F==="flesh"?d(.08,900,200,.6,"lowpass",0,H):(d(.06,2400,900,.5,"bandpass",0,H),f(1800+Math.random()*1200,.03,"square",.04,0,0,H))},hit(){f(1900,.05,"square",.08),f(2600,.04,"square",.05,0,.01)},head(){f(2400,.18,"sine",.22),f(3600,.12,"sine",.12,0,.02),d(.05,4e3,2e3,.15,"highpass")},kill(){f(880,.08,"square",.06),f(1320,.12,"square",.06,0,.06)},reload(F){let H=m(.5);d(.05,2500,1200,.5,"bandpass",.05,H),d(.04,1800,900,.6,"bandpass",F*.45,H),f(400,.04,"square",.12,-200,F*.45,H),d(.06,3e3,1500,.6,"bandpass",F*.9,H),f(900,.03,"square",.12,0,F*.92,H)},dry(){f(1200,.03,"square",.08),d(.02,3e3,2e3,.15,"highpass")},swap(){d(.12,1500,800,.25,"bandpass"),f(600,.04,"square",.05,200,.08)},knife(){d(.18,1200,5e3,.35,"bandpass",0,null,2)},step(F,H){let X=m(H?.22:.1);F==="grass"?d(.09,1400,500,.4,"bandpass",0,X,.8):F==="carpet"?d(.07,500,200,.4,"lowpass",0,X):(d(.05,900,250,.6,"lowpass",0,X),f(140,.04,"sine",.3,-60,0,X))},land(){d(.12,600,120,.4,"lowpass")},hurt(){f(160,.18,"sawtooth",.12,-80),d(.12,800,200,.3,"lowpass")},heart(){f(55,.12,"sine",.5,-15),f(52,.12,"sine",.4,-15,.18)},glass(F=2){let H=Math.max(.1,Math.min(.9,6/(F+3))),X=m(H,0,.4);d(.4,7e3,2500,.6,"highpass",0,X);for(let ee=0;ee<12;ee++)f(2500+Math.random()*5e3,.08+Math.random()*.2,"sine",.08,-400,Math.random()*.35,X)},pick(){f(2200+Math.random()*600,.025,"square",.04),d(.02,4e3,3e3,.08,"highpass")},unlock(){f(700,.05,"square",.12),f(500,.08,"square",.12,0,.06),d(.4,400,200,.2,"lowpass",.1),f(220,.6,"sawtooth",.04,90,.15)},spotted(){f(880,.12,"triangle",.12),f(660,.16,"triangle",.1,0,.1)},shout(F){let H=m(.2,F);f(240,.22,"sawtooth",.25,60,0,H),f(300,.2,"sawtooth",.15,-40,.18,H)},quack(){let F=m(.7);for(let H=0;H<2;H++){let X=H*.22,ee=e.createOscillator(),V=e.createBiquadFilter(),Y=e.createGain(),se=e.currentTime+X;ee.type="sawtooth",ee.frequency.setValueAtTime(520,se),ee.frequency.exponentialRampToValueAtTime(330,se+.16),V.type="bandpass",V.frequency.value=1300,V.Q.value=3,Y.gain.setValueAtTime(1e-4,se),Y.gain.exponentialRampToValueAtTime(.6,se+.02),Y.gain.exponentialRampToValueAtTime(1e-4,se+.18),ee.connect(V).connect(Y).connect(F),ee.start(se),ee.stop(se+.2)}},grab(){[0,4,7,12,16,19,24].forEach((F,H)=>f(v(72+F),.3,"triangle",.12,0,H*.06)),O.quack()},pickup(){f(900,.06,"square",.07),f(1350,.09,"square",.06,0,.05)},heal(){[0,7,12].forEach((F,H)=>f(v(76+F),.15,"sine",.12,0,H*.05))},alarm(F){if(F&&!z){z=e.createOscillator();let H=e.createOscillator(),X=e.createGain(),ee=e.createBiquadFilter();b=e.createGain(),z.type="square",z.frequency.value=800,H.type="square",H.frequency.value=1.6,X.gain.value=180,H.connect(X).connect(z.frequency),ee.type="lowpass",ee.frequency.value=2200,b.gain.value=.045,z.connect(ee).connect(b).connect(s),z.start(),H.start(),z._lfo=H}else if(!F&&z){try{z.stop(),z._lfo.stop()}catch{}z=null}},engine(F){let H=m(Math.max(.05,Math.min(.6,10/(F+5))));f(60,1.6,"sawtooth",.3,30,0,H),d(1.4,400,200,.3,"lowpass",0,H),f(400,.5,"sine",.05,-100,1.2,H)},clink(){f(2600+Math.random()*800,.04,"triangle",.08)},pin(){f(1800,.03,"square",.06),d(.06,3e3,1500,.15,"highpass")},bang(F=3){let H=Math.max(.15,Math.min(1,8/(F+3))),X=m(H,0,.5);d(.25,7e3,400,1,"lowpass",0,X),d(.05,9e3,4e3,.9,"highpass",0,X),f(70,.4,"sine",.8,-40,0,X)},ring(F=1){f(3600,2.6*F,"sine",.09*F),f(3720,2.2*F,"sine",.05*F)},hiss(){d(1.6,5e3,1800,.25,"highpass",0,m(.5,0,.3))},beep(F){f(F?2400:1800,.05,"square",.07)},boom(F=3){let H=Math.max(.2,Math.min(1,10/(F+3))),X=m(H,0,.6);d(.9,2500,60,1,"lowpass",0,X),f(55,.8,"sine",.9,-30,0,X),d(.5,4e3,900,.4,"bandpass",.05,X)},whir(F){f(220+F*160,.09,"sawtooth",.025,40)},ping(){f(1400,.08,"sine",.12),f(2100,.12,"sine",.1,0,.06)},zap(){d(.3,6e3,600,.5,"bandpass",0,null,3),f(300,.3,"square",.08,-200)},win(){[0,4,7,12,7,12,16,19].forEach((F,H)=>f(v(67+F),.25,"triangle",.14,0,H*.11))},lose(){[12,7,3,0].forEach((F,H)=>f(v(57+F),.4,"sawtooth",.08,0,H*.2))},destroy(){clearInterval(S),O.alarm(!1);try{g.stop(),e.close()}catch{}}};return O}var Qh=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function $d(){if(!document.getElementById("gh-font")){let e=document.createElement("link");e.id="gh-font",e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=DM+Sans:wght@400;500;700;800&display=swap",document.head.appendChild(e)}if(document.getElementById("gh-css"))return;let i=document.createElement("style");i.id="gh-css",i.textContent=`
.gh{position:absolute;inset:0;overflow:hidden;background:#0d0f12;color:#fff;font-family:"DM Sans",system-ui,sans-serif;user-select:none;-webkit-user-select:none}
.gh canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gh.play{cursor:none}
.gh button{font-family:inherit;cursor:pointer}
.gh [hidden]{display:none!important}
.gh-d{font-family:"Abril Fatface",Georgia,serif;letter-spacing:.02em}
.gh-load{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:radial-gradient(circle at 50% 40%,#2a2414,#0b0b0d 70%)}
.gh-load b{font:34px "DM Sans",sans-serif;font-weight:800;color:#ffc52e;text-shadow:0 0 24px rgba(255,197,46,.4)}
.gh-load i{display:block;width:240px;height:4px;border-radius:2px;background:#ffffff1a;overflow:hidden}.gh-load i:after{content:"";display:block;height:100%;width:40%;background:#ffc52e;animation:ghl 1s ease-in-out infinite}
@keyframes ghl{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
.gh-title{position:absolute;left:5vw;top:7vh;z-index:5;pointer-events:none}
.gh-title h1{margin:0;font:clamp(44px,7.4vw,96px)/.88 "DM Sans",sans-serif;font-weight:800;color:#ffc52e;text-shadow:0 3px 0 #7a5200,0 10px 30px rgba(0,0,0,.6);letter-spacing:.01em}
.gh-title h1 small{display:block;font-size:.42em;color:#fff;letter-spacing:.35em;text-shadow:0 2px 0 #000a,0 8px 20px #0009;margin-bottom:6px}
.gh-title p{margin:16px 0 0;max-width:min(470px,88vw);font-size:17px;line-height:1.4;font-weight:500;text-shadow:0 2px 8px #000}
.gh-panel{position:absolute;z-index:6;background:linear-gradient(180deg,rgba(18,20,24,.9),rgba(10,11,14,.92));border:1px solid rgba(255,255,255,.1);border-left:3px solid #ffc52e;box-shadow:0 20px 60px rgba(0,0,0,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:22px}
.gh-menu{left:5vw;bottom:6vh;width:min(440px,90vw)}
.gh-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}
.gh-stats div{background:rgba(255,255,255,.05);padding:8px 6px;text-align:center;border-top:2px solid rgba(255,197,46,.35)}
.gh-stats small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#a9a9a9}
.gh-stats b{font:20px "DM Sans",sans-serif;font-weight:800;color:#ffc52e}
.gh-go{width:100%;border:0;padding:15px;font:26px "DM Sans",sans-serif;font-weight:800;letter-spacing:.06em;color:#1a1200;background:linear-gradient(#ffd75a,#f0a800);clip-path:polygon(0 0,100% 0,100% 70%,96% 100%,0 100%);transition:filter .15s}
.gh-go:hover{filter:brightness(1.1)}
.gh-row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.gh-btn{flex:1;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#eee;padding:10px 12px;font:700 15px "DM Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase}
.gh-btn:hover{background:rgba(255,255,255,.14)}
.gh-btn.on{border-color:#ffc52e;color:#ffc52e}
.gh-set{display:flex;align-items:center;gap:10px;margin-top:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px;color:#bbb}
.gh-set input{flex:1;accent-color:#ffc52e}
.gh-keys{margin-top:14px;font-size:14px;line-height:1.75;color:#c9c9c9}
.gh-keys kbd{display:inline-block;min-width:18px;text-align:center;padding:0 6px;margin-right:2px;border:1px solid #fff4;border-bottom-width:2px;border-radius:4px;font:700 12px "DM Sans",sans-serif;color:#fff;background:#ffffff12}
.gh-hud{position:absolute;inset:0;z-index:3;pointer-events:none}
.gh-ch{position:absolute;left:50%;top:50%;width:0;height:0}
.gh-ch i{position:absolute;background:#fff;box-shadow:0 0 2px #000,0 0 1px #000}
.gh-ch i:nth-child(1),.gh-ch i:nth-child(2){width:2px;height:9px;left:-1px}
.gh-ch i:nth-child(3),.gh-ch i:nth-child(4){height:2px;width:9px;top:-1px}
.gh-ch b{position:absolute;left:-1.5px;top:-1.5px;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:0 0 2px #000}
.gh-hm{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;opacity:0;transition:opacity .15s}
.gh-hm:before,.gh-hm:after{content:"";position:absolute;left:12px;top:0;width:2px;height:26px;background:linear-gradient(#fff 0 35%,transparent 35% 65%,#fff 65%);transform:rotate(45deg)}
.gh-hm:after{transform:rotate(-45deg)}
.gh-hm.k:before,.gh-hm.k:after{background:linear-gradient(#ff3030 0 35%,transparent 35% 65%,#ff3030 65%)}
.gh-obj{position:absolute;left:24px;top:22px;max-width:380px;padding:10px 14px 10px 16px;border-left:3px solid #ffc52e;background:linear-gradient(90deg,rgba(0,0,0,.55),transparent)}
.gh-obj small{display:block;font:700 12px "DM Sans",sans-serif;letter-spacing:.22em;color:#ffc52e}
.gh-obj span{font:700 19px/1.25 "DM Sans",sans-serif;text-shadow:0 1px 3px #000}
.gh-obj em{display:block;font-style:normal;font-size:14px;color:#ddd;font-weight:500;margin-top:2px}
.gh-top{position:absolute;left:50%;top:16px;transform:translateX(-50%);text-align:center}
.gh-time{font:24px "DM Sans",sans-serif;font-weight:800;text-shadow:0 2px 6px #000}
.gh-alarm{margin-top:6px;padding:4px 16px;font:18px "DM Sans",sans-serif;font-weight:800;letter-spacing:.12em;color:#fff;background:#c4141480;border:1px solid #ff5050;animation:gha .8s steps(2) infinite}
@keyframes gha{50%{background:#ff1a1acc}}
.gh-ammo{position:absolute;right:30px;bottom:26px;text-align:right}
.gh-ammo .n{font:52px/1 "DM Sans",sans-serif;font-weight:800;text-shadow:0 2px 8px #000}.gh-ammo .n small{font-size:.45em;color:#bbb;margin-left:6px}
.gh-ammo .w{font:700 15px "DM Sans",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#ddd}
.gh-ammo .r{font:700 16px "DM Sans",sans-serif;color:#ffc52e;letter-spacing:.12em;height:20px}
.gh-ammo .n.low{color:#ff5a4a}
.gh-hp{position:absolute;left:28px;bottom:30px;width:260px}
.gh-hp small{font:700 12px "DM Sans",sans-serif;letter-spacing:.22em;color:#ddd}
.gh-hp i{display:block;height:8px;margin-top:4px;background:rgba(255,255,255,.15);clip-path:polygon(0 0,100% 0,97% 100%,0 100%)}
.gh-hp i b{display:block;height:100%;background:linear-gradient(90deg,#e8e8e8,#fff);transition:width .15s}
.gh-hp i b.low{background:linear-gradient(90deg,#c41414,#ff5a4a)}
.gh-carry{margin-top:10px;display:inline-flex;align-items:center;gap:8px;padding:4px 10px;font:16px "DM Sans",sans-serif;font-weight:800;color:#ffc52e;background:rgba(0,0,0,.5);border:1px solid #ffc52e80}
.gh-prompt{position:absolute;left:50%;top:62%;transform:translateX(-50%);text-align:center;font:700 19px "DM Sans",sans-serif;text-shadow:0 1px 4px #000}
.gh-prompt kbd{display:inline-block;padding:0 8px;margin-right:6px;border:1px solid #fff;border-radius:4px;background:#0008;font:700 16px "DM Sans",sans-serif}
.gh-prompt i{display:block;width:220px;height:5px;margin:8px auto 0;background:#fff3}.gh-prompt i b{display:block;height:100%;width:0;background:#ffc52e}
.gh-feed{position:absolute;left:50%;top:58%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px}
.gh-feed div{font:20px "DM Sans",sans-serif;font-weight:800;color:#fff;text-shadow:0 2px 4px #000;animation:ghf 1.4s forwards}
.gh-feed div.h{color:#ffc52e}
@keyframes ghf{0%{transform:scale(1.4);opacity:0}12%{transform:scale(1);opacity:1}75%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
.gh-vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(160,0,0,.75) 100%);opacity:0}
.gh-flash{position:absolute;inset:0;background:#ff0000;opacity:0}
.gh-dirs,.gh-dets{position:absolute;left:50%;top:50%;width:0;height:0}
.gh-dirs i{position:absolute;left:-70px;top:-150px;width:140px;height:40px;border-top:5px solid rgba(255,40,40,.95);border-radius:50% 50% 0 0/100% 100% 0 0;transform-origin:70px 150px;filter:drop-shadow(0 0 6px #f00)}
.gh-dets i{position:absolute;left:-22px;top:-120px;width:44px;height:14px;border-top:4px solid #fff;border-radius:50% 50% 0 0/100% 100% 0 0;transform-origin:22px 120px;filter:drop-shadow(0 0 3px #000)}
.gh-wp{position:absolute;left:0;top:0;transform:translate(-50%,-50%);text-align:center;font:700 14px "DM Sans",sans-serif;color:#ffc52e;text-shadow:0 1px 3px #000;white-space:nowrap}
.gh-wp:before{content:"";display:block;width:16px;height:16px;margin:0 auto 2px;border:2px solid #ffc52e;transform:rotate(45deg);box-shadow:0 0 8px #ffc52e80;background:#ffc52e30}
.gh-msg{position:absolute;left:0;right:0;top:28%;text-align:center;pointer-events:none}
.gh-msg b{display:block;font:clamp(28px,4.4vw,54px) "DM Sans",sans-serif;font-weight:800;color:#ffc52e;text-shadow:0 3px 0 #6a4600,0 10px 30px #000}
.gh-msg span{font:700 20px "DM Sans",sans-serif;text-shadow:0 2px 6px #000}
.gh-msg.show{animation:ghm 3.4s forwards}
@keyframes ghm{0%{opacity:0;transform:scale(1.15)}8%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}
.gh-pause{left:50%;top:50%;transform:translate(-50%,-50%);width:min(380px,90vw);text-align:center}
.gh-pause h2,.gh-over h2{margin:0 0 14px;font:38px "DM Sans",sans-serif;font-weight:800;color:#ffc52e}
.gh-over{left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,92vw);text-align:center}
.gh-over h2.bad{color:#ff5a4a}
.gh-over .sub{margin:-6px 0 16px;color:#ccc;font-size:17px}
.gh-over .gh-stats{grid-template-columns:repeat(3,1fr)}
.gh-pay{margin:4px 0 16px;font:22px "DM Sans",sans-serif;font-weight:800;color:#9cff7a}
.gh-x{position:absolute;right:14px;top:12px;z-index:9;width:40px;height:40px;border:1px solid #fff3;background:#0007;color:#fff;font-size:20px}
.gh-x:hover{background:#c41414}
.gh-lock{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);z-index:7;padding:10px 18px;background:#000b;border:1px solid #ffc52e;font:700 18px "DM Sans",sans-serif;letter-spacing:.06em}

/* ---- Call of Dueck look ---- */
.gh-load b{font:400 40px "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10}.gh-load b i{font-style:normal;color:#ffcf3a}
.gh-title{left:50%;top:6vh;transform:translateX(-50%);text-align:center}
.gh-title h1{font:400 clamp(44px,6.4vw,78px)/1 "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10,0 10px 30px rgba(0,0,0,.6)}
.gh-title h1 i{font-style:normal;color:#ffcf3a}
.gh-title h1 small{font:800 13px "DM Sans",sans-serif;color:#ffcf3a;letter-spacing:.2em;text-transform:uppercase;margin:12px 0 0;text-shadow:0 2px 6px #000;order:2}
.gh-title p{margin:12px auto 0;color:#e8e0d0;font-size:15px}
.gh-panel{border:0;border-radius:18px;background:linear-gradient(180deg,rgba(38,34,30,.96),rgba(24,22,20,.97));box-shadow:0 0 0 1px rgba(255,220,140,.18),0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.06);padding:22px 24px}
.gh-menu{left:50%;top:auto;bottom:5vh;transform:translateX(-50%);width:min(520px,92vw)}
.gh-stats div{border:0;border-radius:10px;background:rgba(255,255,255,.07)}
.gh-stats small{color:#b8ad98;letter-spacing:.06em}
.gh-stats b{font:800 20px "DM Sans",sans-serif;color:#ffcf3a}
.gh-go{border-radius:12px;clip-path:none;padding:15px;font:700 17px "DM Sans",sans-serif;letter-spacing:0;color:#fff;background:linear-gradient(180deg,#3fae5a,#2a8a44);box-shadow:inset 0 -4px 0 rgba(0,0,0,.25),0 6px 20px rgba(60,180,90,.3)}
.gh-btn{border:0;border-radius:12px;background:rgba(255,255,255,.08);box-shadow:inset 0 -3px 0 rgba(0,0,0,.3);font:700 14px "DM Sans",sans-serif;text-transform:none;letter-spacing:0;color:#fff}
.gh-btn.on{background:linear-gradient(180deg,#d88a2a,#a8601a);color:#fff}
.gh-set{font:700 13px "DM Sans",sans-serif;text-transform:none;letter-spacing:0;color:#d8cfbd}.gh-set input{accent-color:#ffcf3a}
.gh-keys{font-size:12.5px;color:#d8cfbd;text-align:center}
.gh-keys kbd{font:600 11px "DM Sans",sans-serif;background:#eee8da;color:#2a1a12;border:0;border-radius:4px;box-shadow:inset 0 -1px 0 rgba(0,0,0,.2)}
.gh-pause h2,.gh-over h2{font:400 46px/1 "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10}
.gh-over h2 i,.gh-pause h2 i{font-style:normal;color:#ffcf3a}.gh-over h2.bad{color:#fff}.gh-over h2.bad i{color:#ff5a4a}
.gh-over .sub{color:#d8cfbd}
.gh-pay{font:700 18px "DM Sans",sans-serif;color:#9ff0a0}
.gh-x{border-radius:10px}
/* HUD */
.gh-obj{left:18px;top:12px;padding:0;border:0;background:none}
.gh-obj small{font:800 13px "DM Sans",sans-serif;letter-spacing:0;color:#ffcf3a;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-obj span{font:700 15px/1.4 "DM Sans",sans-serif;text-shadow:1px 1px 0 rgba(0,0,0,.55)}.gh-obj span:before{content:"\u25C6 "}
.gh-obj em{font-size:13px;color:#d8cfbd;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-time{font:700 16px "DM Sans",sans-serif;color:#fff;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-alarm{font:800 13px "DM Sans",sans-serif;border-radius:8px}
.gh-ammo{right:18px;bottom:16px;width:212px;height:70px;padding:8px 14px 0 0;box-sizing:border-box;background:rgba(0,0,0,.4)}
.gh-ammo .n{font:800 30px/1 "DM Sans",sans-serif;text-shadow:1px 1px 0 rgba(0,0,0,.55)}.gh-ammo .n small{font:500 15px "DM Sans",sans-serif;color:#d8cfbd;margin-left:6px}.gh-ammo .n small:before{content:"/ "}
.gh-ammo .w{margin-top:6px;font:700 13px "DM Sans",sans-serif;letter-spacing:0;text-transform:none;color:#ffcf3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh-ammo .r{position:fixed;left:50%;top:calc(50% + 46px);transform:translateX(-50%);height:auto;font:700 14px "DM Sans",sans-serif;letter-spacing:0;color:#ffe9a0;text-shadow:1px 1px 0 rgba(0,0,0,.6)}
.gh-hp{left:18px;bottom:20px;width:180px}
.gh-hp small{display:none}
.gh-hp i{height:14px;padding:2px;box-sizing:border-box;background:rgba(0,0,0,.4);clip-path:none}
.gh-hp i b{background:#e8e0d0}.gh-hp i b.low{background:#ff5a4a}
.gh-carry{position:absolute;left:0;bottom:24px;margin:0;border:0;border-radius:8px;font:800 13px "DM Sans",sans-serif;color:#2a1a00;background:#ffcf3a;white-space:nowrap}
.gh canvas.gh-mm{position:absolute;inset:auto;left:18px;bottom:44px;width:170px;height:170px;outline:1px solid rgba(255,255,255,.3)}
.gh-score{position:absolute;right:18px;bottom:96px;font:700 12px "DM Sans",sans-serif;color:#d8cfbd;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-feed{left:auto;right:18px;top:14px;transform:none;align-items:flex-end;gap:3px}
.gh-feed div{font:700 13px "DM Sans",sans-serif;color:#fff;text-shadow:1px 1px 0 rgba(0,0,0,.55);animation:ghk 3s forwards}
.gh-feed div.h{color:#ffcf3a}
@keyframes ghk{0%{opacity:0;transform:translateX(10px)}6%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0}}
.gh-ch b{display:none}.gh-ch i{background:rgba(255,255,255,.9);box-shadow:none}
.gh-hm.h:before,.gh-hm.h:after{background:linear-gradient(#ffd84a 0 35%,transparent 35% 65%,#ffd84a 65%)}
.gh-msg b{font:400 clamp(30px,4.4vw,52px) "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10,0 10px 30px #000}
.gh-msg span{font:700 17px "DM Sans",sans-serif;color:#ffcf3a}
.gh-prompt{font:700 16px "DM Sans",sans-serif;color:#ffe9a0;text-shadow:1px 1px 0 rgba(0,0,0,.6)}.gh-prompt kbd{color:#fff}
.gh-wp{font:700 12px "DM Sans",sans-serif;color:#ffe9a0}.gh-wp:before{width:12px;height:12px;border:0;background:#ffd84a;box-shadow:none}
.gh-vig{background:radial-gradient(ellipse at center,transparent 30%,rgba(120,0,0,.85) 100%)}
.gh-dirs i{border-top:0;border-radius:0;width:0;height:0;left:-28px;top:-140px;border-left:28px solid transparent;border-right:28px solid transparent;border-bottom:22px solid rgba(255,40,30,.8);transform-origin:28px 140px;filter:none}
.gh-lock{border-radius:12px;border:0;font:700 16px "DM Sans",sans-serif;box-shadow:0 0 0 1px rgba(255,220,140,.25)}

/* tactical gear */
.gh-gear{position:absolute;right:18px;bottom:118px;display:flex;gap:6px}
.gh-gear div{position:relative;width:50px;height:54px;border-radius:8px;background:rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 11px "DM Sans",sans-serif;color:#fff}
.gh-gear div svg{width:24px;height:24px}
.gh-gear div kbd{position:absolute;left:4px;top:3px;font:800 10px "DM Sans",sans-serif;color:#ffcf3a;background:none;border:0;padding:0}
.gh-gear div b{position:absolute;right:5px;top:3px;font:800 12px "DM Sans",sans-serif}
.gh-gear div.none{opacity:.35}.gh-gear div.on{outline:2px solid #ffcf3a}
.gh-white{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.gh-marks{position:absolute;inset:0;pointer-events:none}
.gh-marks i{position:absolute;width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-top:13px solid #ff3a2a;margin:-13px 0 0 -9px;filter:drop-shadow(0 0 3px #000)}
.gh-marks i.c{border-top-color:#ffb02a}
.gh-marks u{position:absolute;margin:0 0 0 -20px;width:40px;text-align:center;font:700 11px "DM Sans",sans-serif;color:#fff;text-decoration:none;text-shadow:1px 1px 0 #000}
.gh-drone{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 3px),radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,.7) 100%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
.gh-drone .dl{position:absolute;left:50%;top:58px;transform:translateX(-50%);font:800 16px "DM Sans",sans-serif;color:#ff4a3a;letter-spacing:.1em;animation:ghblink 1s steps(2) infinite}
.gh-drone .db{position:absolute;right:26px;top:24px;width:70px;height:14px;border:2px solid #fff;border-radius:3px}.gh-drone .db i{display:block;height:100%;background:#7ef07a}
.gh-drone .dr{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border:2px solid rgba(255,255,255,.7);border-radius:50%}
.gh-drone .dh{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);font:600 14px "DM Sans",sans-serif;color:#fff;text-shadow:1px 1px 0 #000;white-space:nowrap}
.gh-drone .dh kbd,.gh-gear kbd{font-family:"DM Sans",sans-serif}
@keyframes ghblink{50%{opacity:.3}}
.gh.drone .gh-ch,.gh.drone .gh-ammo,.gh.drone .gh-hp,.gh.drone .gh-gear{display:none}
`,document.head.appendChild(i)}function Zd(i,e){let t=document.createElement("div");t.className="gh",i.appendChild(t),t.innerHTML=`<canvas></canvas>
  <div class="gh-hud" hidden>
    <div class="gh-marks"></div><div class="gh-vig"></div><div class="gh-flash"></div><div class="gh-white"></div>
    <div class="gh-drone" hidden><div class="dl">\u25CF ${e("DRONE CAM","DRONE")}</div><div class="db"><i></i></div><div class="dr"></div><div class="dh">${e("<kbd>WASD</kbd> drive \xB7 <kbd>Space</kbd> hop \xB7 <kbd>click</kbd> ping guard \xB7 <kbd>X</kbd> back","<kbd>WASD</kbd> guida \xB7 <kbd>Spazio</kbd> salta \xB7 <kbd>click</kbd> segnala \xB7 <kbd>X</kbd> esci")}</div></div>
    <div class="gh-dirs"></div><div class="gh-dets"></div><div class="gh-wps"></div>
    <div class="gh-ch"><i></i><i></i><i></i><i></i><b></b></div><div class="gh-hm"></div>
    <div class="gh-obj"><small>${e("GOLDEN DUECK HEIST","IL COLPO DEL DUECK")}</small><span></span><em></em></div>
    <div class="gh-top"><div class="gh-time">0:00</div><div class="gh-alarm" hidden>${e("ALARM \xB7 GET TO THE VAN","ALLARME \xB7 AL FURGONE")}</div></div>
    <div class="gh-hp"><small>${e("HEALTH","SALUTE")}</small><i><b></b></i><div class="gh-carry" hidden>\u{1F986} ${e("GOLDEN DUECK","DUECK D'ORO")}</div></div>
    <div class="gh-ammo"><div class="r"></div><div class="n">30<small>/120</small></div><div class="w"></div></div>
    <div class="gh-gear"></div>
    <div class="gh-prompt" hidden><span></span><i><b></b></i></div>
    <div class="gh-feed"></div><canvas class="gh-mm" width="340" height="340"></canvas><div class="gh-score"></div>
    <div class="gh-msg"><b></b><span></span></div>
  </div>
  <div class="gh-title" hidden><h1>${e("Golden <i>Dueck</i> Heist","Il Colpo del <i>Dueck</i>")}<small>${e("The House Job","Il Colpo in Villa")}</small></h1><p>${e("A quiet street, a nice house with a porch, and upstairs in the bonus room, the Golden Dueck. Private security is guarding it. Get in, take the duck, get back to the van.","Una via tranquilla, una bella casa col portico e, di sopra, il Dueck d'Oro. La sicurezza privata lo sorveglia. Entra, prendi il papero, torna al furgone.")}</p></div>
  <div class="gh-panel gh-menu" hidden></div>
  <div class="gh-panel gh-pause" hidden></div>
  <div class="gh-panel gh-over" hidden></div>
  <div class="gh-lock" hidden>${e("Click to play","Clicca per giocare")}</div>
  <button class="gh-x" title="${e("Back to the games","Torna ai giochi")}">\u2715</button>
  <div class="gh-load"><b>Golden <i>Dueck</i> Heist</b><i></i><span>${e("Building the house\u2026","Costruisco la casa\u2026")}</span></div>`;let n=s=>t.querySelector(s);return{root:t,canvas:n("canvas"),hud:n(".gh-hud"),title:n(".gh-title"),menu:n(".gh-menu"),pause:n(".gh-pause"),over:n(".gh-over"),load:n(".gh-load"),lock:n(".gh-lock"),x:n(".gh-x"),vig:n(".gh-vig"),flash:n(".gh-flash"),dirs:n(".gh-dirs"),dets:n(".gh-dets"),wps:n(".gh-wps"),ch:n(".gh-ch"),hm:n(".gh-hm"),obj:n(".gh-obj span"),objSub:n(".gh-obj em"),time:n(".gh-time"),alarm:n(".gh-alarm"),hp:n(".gh-hp i b"),carry:n(".gh-carry"),ammoN:n(".gh-ammo .n"),ammoW:n(".gh-ammo .w"),ammoR:n(".gh-ammo .r"),prompt:n(".gh-prompt"),promptT:n(".gh-prompt span"),promptB:n(".gh-prompt i b"),promptBar:n(".gh-prompt i"),feed:n(".gh-feed"),msg:n(".gh-msg"),mm:n(".gh-mm"),score:n(".gh-score"),marks:n(".gh-marks"),white:n(".gh-white"),drone:n(".gh-drone"),droneBat:n(".gh-drone .db i"),droneR:n(".gh-drone .dr"),gear:n(".gh-gear")}}var rs={ar:{name:["Tomato Blaster","Lanciapomodori"],mag:30,res:120,max:240,rpm:640,auto:!0,dmg:34,head:120,hip:.03,ads:.0025,bloom:.011,recoil:.0105,reload:2.1,noise:38,fov:50},pistol:{name:["Breadstick Pistol \xB7 Napkin Suppressor","Pistola Grissino \xB7 Silenziatore Tovagliolo"],mag:12,res:48,max:96,rpm:400,auto:!1,dmg:40,head:120,hip:.02,ads:.002,bloom:.016,recoil:.02,reload:1.5,noise:3.5,fov:60}},eu=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function qb(i,e){let t=!!i.it,n=(y,N)=>t?N:y,s=y=>t?y[1]:y[0],r=i.data();$d();let a=Zd(e,n);await eu(),await eu();let o=r.gfx==="lo",c=new oc({canvas:a.canvas,antialias:!1,powerPreference:"high-performance",stencil:!1});c.setPixelRatio(Math.min(devicePixelRatio||1,o?1:1.5)),c.outputColorSpace=bn,c.toneMapping=zs,c.toneMappingExposure=1,c.shadowMap.enabled=!0,c.shadowMap.type=Os;let l=new Is;l.fog=new ia("#cbd8e4",90,330);let u=new Nn(74,1,.05,1e3);u.rotation.order="YXZ";let m=new W(-.78,.42,.5).normalize(),f=()=>{let y=new qa;y.scale.setScalar(900);let N=y.material.uniforms;return N.turbidity.value=3.2,N.rayleigh.value=1.3,N.mieCoefficient.value=.004,N.mieDirectionalG.value=.82,N.sunPosition.value.copy(m),y};{let y=f();y.material.fragmentShader=y.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor, vec3( 1.5 ) ), 1.0 );"),l.add(y)}let d=new Rr(c);{let y=new Is;y.add(f());let N=new ft(new ha(400,24),new Kn({color:"#55574a"}));N.rotation.x=-Math.PI/2,N.position.y=-2,y.add(N),l.environment=d.fromScene(y,.02,.1,1e3).texture,l.environmentIntensity=.4}let p=new Mr("#ffe0b5",3.2);p.target.position.set(2,0,-3),p.position.copy(m).multiplyScalar(80).add(p.target.position),p.castShadow=!0,p.shadow.mapSize.set(o?2048:4096,o?2048:4096),Object.assign(p.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:10,far:190}),p.shadow.camera.updateProjectionMatrix(),p.shadow.bias=-3e-4,p.shadow.normalBias=.03,p.shadow.radius=o?1:2.5,l.add(p,p.target);let M=new yr("#c9dcff","#806a52",.36);l.add(M);let g=Hd(l,o);await eu(),Gd(l,g,o?0:26e3);let x=Xd(g),T=Vd();T.position.copy(g.van),l.add(T),g.boxes.push({x0:g.van.x-2.75,y0:0,z0:g.van.z-1.05,x1:g.van.x+3.25,y1:2.4,z1:g.van.z+1.05,P:!0,R:!0,on:!0});let D=Wd();D.visible=!1,D.rotation.y=Math.PI,l.add(D);let E={x0:8.5,y0:0,z0:40.3,x1:13.5,y1:2.3,z1:42.3,P:!0,R:!0,on:!1};g.boxes.push(E);let S=Yd();S&&S.setMute(!!r.mute);let U=Ud(),_=Nd(),I=Fd(),G=[];function v(y,N){let $=new Ot;y==="med"?($.box(.36,.22,.26,"#f2f2f2",0,.11,0),$.box(.2,.06,.262,"#d01818",0,.12,0),$.box(.06,.2,.262,"#d01818",0,.11,0),$.box(.12,.03,.04,"#333",0,.235,0)):($.box(.4,.22,.2,"#4a5530",0,.11,0),$.box(.12,.03,.05,"#222",0,.235,0),$.box(.3,.06,.202,"#c9a23a",0,.13,0));let J=$.mesh(new $t({vertexColors:!0,roughness:.5,emissive:"#222",emissiveIntensity:.3}));J.position.copy(N),J.castShadow=!0,l.add(J);let _e=new Qi(new Fi({map:I,color:y==="med"?"#ff6060":"#ffd060",blending:fi,depthWrite:!1,opacity:.5}));_e.scale.set(.9,.9,.9),_e.position.y=.2,J.add(_e);let be={kind:y,mesh:J,p:N.clone(),on:!0};return G.push(be),be}let L=600,z=[],b=new ts(new on(1,1,1),new Kn({color:"#fff"}),L);b.instanceColor=new ps(new Float32Array(L*3),3),b.count=0,b.frustumCulled=!1,l.add(b);let O=new Tt,F=new Sn,H=new W,X=new W,ee=new at,V=new Cn;function Y(y,N,$,J,_e,be=3,xe=.6,Ve=9,Ke=.03,Je=0,rt=1,lt=0){for(let Qt=0;Qt<J&&z.length<L;Qt++)z.push({x:y,y:N,z:$,vx:Et(-1,1)*be+Je*be,vy:Et(-.3,1)*be+rt*be*.6,vz:Et(-1,1)*be+lt*be,t:0,life:xe*Et(.6,1.3),c:Nr(_e),g:Ve,s:Ke*Et(.5,1.5),r:Et(0,6)})}let se=[],ge=new hn(.09,.09),Se=new Kn({map:_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});function ie(y,N,$,J,_e,be){let xe=se.length<140?null:se.shift();xe||(xe=new ft(ge,Se),l.add(xe)),xe.position.set(y+J*.004,N+_e*.004,$+be*.004),xe.lookAt(y+J,N+_e,$+be),xe.rotateZ(Math.random()*6);let Ve=Et(.7,1.2);xe.scale.set(Ve,Ve,Ve),se.push(xe)}let ve=[],Pe=new bi(.008,.008,1,4,1,!0);Pe.rotateX(Math.PI/2);let qe=new Kn({color:"#ffe7a8",transparent:!0,opacity:.85,blending:fi,depthWrite:!1});function Ee(y,N){let $=ve.find(_e=>_e.life<=0);$||($={mesh:new ft(Pe,qe),life:0},l.add($.mesh),ve.push($));let J=y.distanceTo(N);$.mesh.position.copy(y).lerp(N,.5),$.mesh.lookAt(N),$.mesh.scale.set(1,1,J),$.mesh.visible=!0,$.life=.06}let We=new Ms("#ffc070",0,9,1.6);l.add(We);let ze=new Is;ze.environment=l.environment,ze.environmentIntensity=.6;let Ge=new Nn(58,1,.01,10),ot=new yr("#dfe9ff","#4a4030",1.2),nt=new Mr("#fff0d8",2.2);nt.position.set(-.6,1,.4),ze.add(ot,nt);let pe=new $t({vertexColors:!0,roughness:.55,metalness:.25}),Le=new $t({vertexColors:!0,roughness:.75,metalness:0});function Ie(y,N,$,J,_e){let be=new W().subVectors($,N),xe=be.length(),Ve=new Sn().setFromUnitVectors(new W(0,1,0),be.normalize()),Ke=new Cn().setFromQuaternion(Ve);y.cap(J,xe,_e,(N.x+$.x)/2,(N.y+$.y)/2,(N.z+$.z)/2,Ke.x,Ke.y,Ke.z)}let Fe=(y,N,$)=>new W(y,N,$),Be="#2b2b30",st="#151518",He="#d8281c",pt="#5a3a1e",xt="#d9ad61",Mt="#f2d99a";function Q(){let y=new Xt,N=new Ot,$=.62,J=.085,_e=-$*.3;N.box(.068,.1,.372,Be,0,0,-$*.32),N.box(.06,.07,.1,He,0,.005,-$*.68),N.cyl(.014,.014,.174,st,0,.01,-$*.9,8,Math.PI/2),N.cyl(.035,.035,.06,He,0,.02,-$*.78,10,Math.PI/2),N.box(.024,.036,.22,st,0,.065,-$*.3),N.box(.012,.04,.012,st,0,.072,-$*.62),N.box(.052,.12,.06,st,0,-.08,-$*.08,-.15),N.box(.056,.09,.12,pt,0,-.025,.04),N.box(.032,.012,.06,st,0,J+.006,_e);for(let Je of[_e-.02,_e+.02]){N.box(.036,.006,.008,st,0,J+.047,Je);for(let rt of[-1,1])N.box(.006,.04,.008,st,rt*.015,J+.03,Je)}let be=N.mesh(pe);y.add(be);let xe=new ft(new Un(.0035,8,6),new Kn({color:"#ff2a1a"}));xe.position.set(0,J+.03,_e-.025),y.add(xe);let Ve=new Ot;Ve.box(.048,.14,.07,He,0,0,0);let Ke=Ve.mesh(pe);return Ke.position.set(0,-.1,-$*.4),y.add(Ke),{g:y,mag:Ke,magHome:Ke.position.clone(),muzzle:Fe(0,.01,-.66),hip:Fe(.17,-.175,-.5),adsP:Fe(0,-(J+.03),-.36),eject:Fe(.04,.02,-.12)}}function Gt(){let y=new Xt,N=new Ot,$=.3;N.box(.06,.08,.27,xt,0,0,-$*.4);for(let _e=0;_e<5;_e++)N.box(.062,.008,.024,Mt,0,.042,-$*.1-_e*.05);N.box(.052,.14,.064,st,0,-.08,-.02,-.12),N.box(.04,.04,.05,st,0,-.15,-.02),N.cyl(.024,.024,.15,st,0,0,-$*.85-.075,12,Math.PI/2),N.box(.006,.014,.006,"#f4f0e6",0,.052,-$*.75);for(let _e of[-1,1])N.box(.006,.014,.008,"#f4f0e6",_e*.01,.052,-.01);let J=N.mesh(pe);return y.add(J),{g:y,mag:null,muzzle:Fe(0,0,-.41),hip:Fe(.17,-.175,-.46),adsP:Fe(0,-.058,-.36),eject:Fe(.03,.03,-.08)}}function gt(){let y=new Xt,N=new Ot;N.box(.02,.03,.11,"#1a1a1a",0,0,.02),N.box(.004,.035,.17,"#d8dde2",0,.006,-.12),N.box(.03,.012,.01,"#555",0,0,-.035);let $=new Ot;return $.box(.05,.07,.08,"#1a1a1a",0,-.01,.03),Ie($,Fe(0,-.03,.06),Fe(.12,-.25,.32),.042,"#24282c"),y.add(N.mesh(pe),$.mesh(Le)),y.visible=!1,y}let bt={ar:Q(),pistol:Gt()},Re=gt(),Nt=new Xt;ze.add(Nt),Nt.add(bt.ar.g,bt.pistol.g,Re);let $e=new Qi(new Fi({map:U,blending:fi,depthWrite:!1,transparent:!0}));$e.visible=!1,Nt.add($e);let et=[],k=new bi(.0045,.0045,.022,6),w=new $t({color:"#d8a23a",metalness:1,roughness:.3}),re=new tn(1,1,{type:un,samples:o?0:4}),ye=new uc(c,re),me=new $a(l,u),we=new $a(ze,Ge);we.clear=!1,we.clearDepth=!0,ye.addPass(me);let Te=null;if(!o)try{Te=new Dr(l,u,1,1),Te.output=Dr.OUTPUT.Default,Te.blendIntensity=.85,Te.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1.1,samples:12,screenSpaceRadius:!1}),Te.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),Te._overrideVisibility=function(){let y=this._visibilityCache;this.scene.traverse(N=>{N.visible&&(N.isPoints||N.isLine||N.isSprite||N.isInstancedMesh&&N===b||N.material&&!Array.isArray(N.material)&&(N.material.transparent||N.material.blending===fi))&&(N.visible=!1,y.push(N))})},ye.addPass(Te)}catch{Te=null}ye.addPass(we);let de=new Ir(new Me(256,256),.24,.5,2.4);o||ye.addPass(de),ye.addPass(new fc);let fe=new Pr({uniforms:{tDiffuse:{value:null},vig:{value:.32},white:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float vig;uniform float white;varying vec2 vUv;
      void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;float l=dot(c,vec3(.299,.587,.114));
      c=mix(c,c*vec3(1.04,1.0,.94),smoothstep(.45,1.,l));c=mix(c,c*vec3(.93,.98,1.06),1.-smoothstep(0.,.35,l));
      c=(c-.5)*1.06+.5;c=mix(vec3(l),c,1.08);
      vec2 q=vUv-.5;c*=1.-vig*smoothstep(.25,.85,dot(q,q)*2.2);
      c=mix(c,vec3(1.),white);gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});ye.addPass(fe);function De(){let y=a.root.clientWidth||innerWidth,N=a.root.clientHeight||innerHeight;c.setSize(y,N,!1),ye.setSize(y,N),u.aspect=Ge.aspect=y/N,u.updateProjectionMatrix(),Ge.updateProjectionMatrix()}let q=new ResizeObserver(De);q.observe(a.root),De();let R={x:0,y:0,z:0,vx:0,vz:0,vy:0,yaw:0,pitch:0,ground:!0,crouch:!1,h:1.75,eye:1.62,eyeS:1.62,hp:100,alive:!0,speed:0,inside:!1},h=null,A=qd(l,g,x,{accuracy:()=>1,shoot(y,N,$,J){if(!h||It!=="play")return;let _e=fn(-Math.sin(In(R.yaw+Math.PI,Math.atan2(y.x-R.x,y.z-R.z))),-1,1)*.8;S&&S.enemyShot(J,_e,R.inside);let be=new W(R.x,R.y+R.eye-.35,R.z);N||(be.x+=Et(-.9,.9),be.y+=Et(-.5,.7),be.z+=Et(-.9,.9),J<25&&Math.random()<.5&&S&&S.whiz(_e));let xe=be.clone().sub($),Ve=xe.length();xe.divideScalar(Ve);let Ke=x.ray($.x,$.y,$.z,xe.x,xe.y,xe.z,Ve,"R");if(Ke){let Je=$.x+xe.x*Ke.t,rt=$.y+xe.y*Ke.t,lt=$.z+xe.z*Ke.t;Ee($,new W(Je,rt,lt)),ie(Je,rt,lt,Ke.nx,Ke.ny,Ke.nz),Y(Je,rt,lt,4,["#bbb","#888"],1.5,.4,6,.025,Ke.nx,Ke.ny,Ke.nz);return}rn($,xe,Ve),Ee($,be),N&&ke(7+Math.random()*3,y)},died(y,N,$){h.kills++,N&&h.heads++,$==="knife"&&h.knives++,ne(N?n("HEADSHOT","COLPO ALLA TESTA")+" +150":$==="knife"?n("SILENT TAKEDOWN","ELIMINAZIONE SILENZIOSA")+" +150":n("ELIMINATED","ELIMINATO")+" +100",N||$==="knife"),h.score+=N||$==="knife"?150:100,ce(!0),S&&S.kill();let J=new Ot;J.box(.05,.18,.09,"#222",0,.045,0,0,0,Math.PI/2),J.box(.052,.03,.092,"#d6a521",.08,.045,0,0,0,Math.PI/2);let _e=J.mesh(new $t({vertexColors:!0,roughness:.4,metalness:.4,emissive:"#3a2a00"}));_e.position.set(y.x+Math.sin(y.yaw)*.6,y.y+.02,y.z+Math.cos(y.yaw)*.6),l.add(_e),G.push({kind:"mag",mesh:_e,p:_e.position.clone(),on:!0})},spotted(y,N){h&&(h.spotted||(h.spotted=!0,ne(n("SPOTTED!","SCOPERTO!"),!1,!0)),S&&S.spotted())},shout(y){let N=fn(-Math.sin(In(R.yaw+Math.PI,Math.atan2(y.x-R.x,y.z-R.z))),-1,1);S&&S.shout(N)},heard(){},doorOpened(){},smoke:(y,N,$,J,_e,be)=>tu(y,N,$,J,_e,be),drone:()=>ct&&ct.alive&&ct.out?ct:null,shootDrone(y,N,$){if(!ct||!ct.alive)return;let J=new W(ct.x+(N?0:Et(-.5,.5)),ct.y+.12+(N?0:Et(-.2,.4)),ct.z+(N?0:Et(-.5,.5)));Ee($,J),S&&S.enemyShot(Math.hypot(y.x-R.x,y.z-R.z),0,R.inside),N&&(ct.hp-=34,Y(J.x,J.y,J.z,6,["#ffd27a","#fff2c0","#666"],2.5,.3,6,.015),ct.hp<=0&&np())}},U),C={},B=!1,K=!1,te=!1,Z=0,he=0,ue=(y,N)=>{if(It!=="play"){N&&y.code;return}if(C[y.code]=N,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(y.code)&&y.preventDefault(),!!N){if(y.code==="KeyX"&&ep(),h&&h.droneOn){y.code==="Space"&&tp(),y.code==="KeyP"&&Es();return}y.code==="KeyG"&&li("flash"),y.code==="KeyT"&&li("smoke"),y.code==="KeyB"&&Jd(),y.code==="KeyR"&&tt(),y.code==="Digit1"&&Xe("ar"),y.code==="Digit2"&&Xe("pistol"),(y.code==="KeyV"||y.code==="KeyF")&&Dn(),y.code==="KeyC"&&Pt(),y.code==="KeyP"&&Es(),y.code==="KeyM"&&(r.mute=!r.mute,S&&S.setMute(r.mute),i.save())}},le=y=>ue(y,!0),Ae=y=>ue(y,!1),Ne=y=>{te&&It==="play"&&!Vt&&(Z+=y.movementX||0,he+=y.movementY||0)},Ue=y=>{if(!(It!=="play"||Vt)){if(S&&S.resume(),te||ln(),h&&h.droneOn){y.button===0&&te&&ip();return}y.button===0&&(B=!0),y.button===2&&(K=!0)}},wt=y=>{y.button===0&&(B=!1),y.button===2&&(K=!1)},zt=y=>{It==="play"&&te&&!h.droneOn&&Xe(h.cur==="ar"?"pistol":"ar")},dn=y=>y.preventDefault(),Rt=()=>{te=document.pointerLockElement===a.canvas,a.lock.hidden=te||It!=="play"||Vt,!te&&It==="play"&&!Vt&&Es()};addEventListener("keydown",le),addEventListener("keyup",Ae),addEventListener("mousemove",Ne),a.canvas.addEventListener("mousedown",Ue),addEventListener("mouseup",wt),a.canvas.addEventListener("wheel",zt,{passive:!0}),a.root.addEventListener("contextmenu",dn),document.addEventListener("pointerlockchange",Rt);function ln(){try{let y=a.canvas.requestPointerLock({unadjustedMovement:!0});y&&y.catch&&y.catch(()=>{try{a.canvas.requestPointerLock()}catch{}})}catch{try{a.canvas.requestPointerLock()}catch{}}}let It="menu",Vt=!1,jn=0,Qn=performance.now(),sn=0,gi=0,vn=0,Bn=[];function as(){for(let y of g.glass)y.broken=!1,y.mesh.visible=!0;g.slider.broken=!1,g.slider.block.on=!0,g.doorOpen=!1,g.doorBox.on=!0,g.door.rotation.y=0,g.duckRoot.visible=!0,g.duckRoot.userData.case.visible=!0;for(let y of A.list)l.remove(y.m.root);A.list.length=0;for(let y of g.guards)A.spawn(y[0],y[1],y[2],y[3],y[4],y[5]);A.setAlarm(!1,R);for(let y of G)l.remove(y.mesh);G.length=0,g.medkits.forEach(y=>v("med",y)),g.ammo.forEach(y=>v("ammo",y));for(let y of se)l.remove(y);se.length=0,z.length=0,D.visible=!1,E.on=!1,Object.assign(R,{x:g.spawn.x,y:0,z:g.spawn.z,vx:0,vz:0,vy:0,yaw:-.08,pitch:.02,crouch:!1,h:1.75,eye:1.62,eyeS:1.62,hp:100,alive:!0,speed:0,ground:!0}),h={t:0,stage:0,kills:0,heads:0,knives:0,shots:0,hits:0,score:0,spotted:!1,cur:"ar",ammo:{ar:{mag:rs.ar.mag,res:rs.ar.res},pistol:{mag:rs.pistol.mag,res:rs.pistol.res}},fireCD:0,reload:0,swap:0,ads:0,bloom:0,kick:0,recoilDebt:0,knife:0,use:0,useKind:null,lastHurt:-9,stepD:0,bob:0,swayX:0,swayY:0,suvT:-1,radioT:0,heartT:0,alarm:!1,grabT:0,done:!1,lowAmmo:!1,gear:{flash:3,smoke:2,breach:2,drone:1},gearCD:0,blind:0,droneOn:!1},Bn.length=0,a.dirs.innerHTML="",a.feed.innerHTML="",Zt(),bt.ar.g.visible=!0,bt.pistol.g.visible=!1,Gi()}function Gi(){let y=h.stage;a.obj.textContent=y===0?n("Break into the house","Entra in casa"):y===1?n("Find the Golden Dueck","Trova il Dueck d'Oro"):n("Get back to the van!","Torna al furgone!"),a.objSub.textContent=y===0?n("Pick or breach the front door, shoot out the back slider, or try the open garage. Send the drone in first.","Scassina la porta, spara alla vetrata sul retro o prova il garage aperto."):y===1?n("It's upstairs, in the bonus room.","\xC8 di sopra, nella stanza dei giochi."):n("Security is calling in backup. Move!","La sicurezza chiama rinforzi. Muoviti!")}function os(){as(),It="play",Vt=!1,a.menu.hidden=!0,a.title.hidden=!0,a.over.hidden=!0,a.pause.hidden=!0,a.hud.hidden=!1,a.root.classList.add("play"),a.x.hidden=!0,S&&S.resume(),ln(),ae(n("GOLDEN DUECK HEIST","IL COLPO DEL DUECK D'ORO"),n("Get in. Get the duck. Get out.","Entra. Prendi il papero. Esci."))}function Es(){if(!(It!=="play"||Vt)){Vt=!0,B=K=!1;for(let y in C)C[y]=!1;document.pointerLockElement&&document.exitPointerLock(),a.pause.hidden=!1,a.lock.hidden=!0,a.x.hidden=!1,a.pause.innerHTML=`<h2>${n("Paused","In pausa")}</h2><button class="gh-go" data-a="resume">${n("Resume","Riprendi")}</button>
      <div class="gh-set">${n("Mouse","Mouse")} <input type="range" min="0.3" max="3" step="0.05" value="${r.sens||1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn" data-a="restart">${n("Restart","Ricomincia")}</button><button class="gh-btn" data-a="mute">${r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")}</button><button class="gh-btn" data-a="quit">${n("Quit","Esci")}</button></div>`}}function Ci(){Vt=!1,a.pause.hidden=!0,a.x.hidden=!0,Qn=performance.now(),ln()}function no(){It="menu",Vt=!1,a.hud.hidden=!0,a.over.hidden=!0,a.pause.hidden=!0,a.lock.hidden=!0,a.title.hidden=!1,a.menu.hidden=!1,a.x.hidden=!1,a.root.classList.remove("play"),document.pointerLockElement&&document.exitPointerLock();let y=r.best?Gs(r.best):"\u2014";a.menu.innerHTML=`<div class="gh-stats"><div><small>${n("Heists","Colpi")}</small><b>${r.wins||0}</b></div><div><small>${n("Best time","Record")}</small><b>${y}</b></div><div><small>${n("Takedowns","Eliminati")}</small><b>${r.kills||0}</b></div><div><small>${n("Headshots","Alla testa")}</small><b>${r.heads||0}</b></div></div>
      <button class="gh-go" data-a="play">${n("Start the heist","Inizia il colpo")}</button>
      <div class="gh-set">${n("Mouse","Mouse")} <input type="range" min="0.3" max="3" step="0.05" value="${r.sens||1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn ${r.gfx!=="lo"?"on":""}" data-a="gfx">${r.gfx==="lo"?n("Graphics: fast","Grafica: veloce"):n("Graphics: high","Grafica: alta")}</button><button class="gh-btn" data-a="mute">${r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")}</button></div>
      <div class="gh-keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${n("move","muoviti")} \xB7 ${n("mouse","mouse")} ${n("look","guarda")} \xB7 <kbd>click</kbd> ${n("shoot","spara")} \xB7 <kbd>right-click</kbd>/<kbd>Q</kbd> ${n("aim","mira")}<br><kbd>R</kbd> ${n("reload","ricarica")} \xB7 <kbd>1</kbd><kbd>2</kbd> ${n("rifle / silenced pistol","fucile / pistola silenziata")} \xB7 <kbd>V</kbd> ${n("knife","coltello")} \xB7 <kbd>E</kbd> ${n("use","usa")}<br><kbd>C</kbd> ${n("crouch","accovacciati")} \xB7 <kbd>Shift</kbd> ${n("sprint","corri")} \xB7 <kbd>Space</kbd> ${n("jump","salta")} \xB7 <kbd>Esc</kbd> ${n("pause","pausa")}<br><kbd>G</kbd> ${n("flashbang","flashbang")} \xB7 <kbd>T</kbd> ${n("smoke","fumogeno")} \xB7 <kbd>B</kbd> ${n("breach charge","carica da sfondamento")} \xB7 <kbd>X</kbd> ${n("recon drone (click to mark guards)","drone (click per segnalare)")}<br>${n("Some guards patrol and will hunt you down; the rest hold their rooms inside. Scout with the drone, flash a room, then go in.","Alcune guardie pattugliano e ti daranno la caccia; le altre difendono le stanze. Esplora col drone, flasha la stanza, poi entra.")}<br>${n("The rifle is loud and brings everyone running. The pistol is silenced. A knife from behind is silent too.","Il fucile \xE8 rumoroso e attira tutti. La pistola \xE8 silenziata. Anche il coltello alle spalle \xE8 silenzioso.")}</div>`}let Gs=y=>(y=Math.round(y),Math.floor(y/60)+":"+String(y%60).padStart(2,"0"));function P(y){if(It!=="play")return;It="over",h.done=!0,B=K=!1;for(let Ve in C)C[Ve]=!1;h.droneOn&&vc(),h.blind=0,fe.uniforms.white.value=0,a.white.style.opacity=0,document.pointerLockElement&&document.exitPointerLock(),S&&S.alarm(!1),S&&S.music(0),S&&(y?S.win():S.lose());let N=y&&!h.spotted,$=h.t,J=y?30+h.kills*1.5+h.heads+h.knives+(N?25:0)+Math.max(0,(300-$)/12):h.kills*.6,_e=J>0?i.pay(J):0;r.runs=(r.runs||0)+1,r.kills=(r.kills||0)+h.kills,r.heads=(r.heads||0)+h.heads,r.earned=(r.earned||0)+_e;let be=!1;y&&(r.wins=(r.wins||0)+1,N&&(r.ghosts=(r.ghosts||0)+1),(!r.best||$<r.best)&&(r.best=Math.round($),be=!0)),i.save();let xe=h.shots?Math.round(h.hits/h.shots*100):0;a.hud.hidden=!0,a.root.classList.remove("play"),a.over.hidden=!1,a.x.hidden=!1,a.lock.hidden=!0,a.over.innerHTML=`<h2 class="${y?"":"bad"}">${y?n("Heist <i>complete</i>","Colpo <i>riuscito</i>"):n("<i>Busted</i>","<i>Preso</i>")}</h2>
      <p class="sub">${y?N?n("In and out without anyone seeing you. A ghost.","Dentro e fuori senza farti vedere. Un fantasma."):n("The Golden Dueck is in the van. Drive!","Il Dueck d'Oro \xE8 nel furgone. Vai!"):n("Security got you. The duck stays in the house.","La sicurezza ti ha preso. Il papero resta in casa.")}</p>
      <div class="gh-stats"><div><small>${n("Time","Tempo")}</small><b>${Gs($)}${be?" \u2605":""}</b></div><div><small>${n("Takedowns","Eliminati")}</small><b>${h.kills}</b></div><div><small>${n("Headshots","Alla testa")}</small><b>${h.heads}</b></div><div><small>${n("Accuracy","Precisione")}</small><b>${xe}%</b></div><div><small>${n("Knife","Coltello")}</small><b>${h.knives}</b></div><div><small>${n("Score","Punti")}</small><b>${h.score+(y?1e3:0)}</b></div></div>
      ${_e?`<div class="gh-pay">+ ${Qh(i.fmt(_e))} Duecks</div>`:""}
      <button class="gh-go" data-a="play">${y?n("Do it again","Ancora"):n("Try again","Riprova")}</button>
      <div class="gh-row"><button class="gh-btn" data-a="menu">${n("Menu","Menu")}</button><button class="gh-btn" data-a="quit">${n("Back to the games","Torna ai giochi")}</button></div>`}a.root.addEventListener("click",y=>{let N=y.target.closest("[data-a]");if(!N||N.tagName==="INPUT")return;let $=N.dataset.a;S&&S.resume(),$==="play"?os():$==="resume"?Ci():$==="restart"?(a.pause.hidden=!0,os()):$==="menu"?no():$==="quit"?i.close():$==="mute"?(r.mute=!r.mute,S&&S.setMute(r.mute),i.save(),N.textContent=r.mute?n("Sound off","Audio off"):n("Sound on","Audio on")):$==="gfx"&&(r.gfx=r.gfx==="lo"?"hi":"lo",i.save(),N.textContent=r.gfx==="lo"?n("Graphics: fast (next time)","Grafica: veloce (alla prossima)"):n("Graphics: high (next time)","Grafica: alta (alla prossima)"),N.classList.toggle("on",r.gfx!=="lo"))}),a.root.addEventListener("input",y=>{y.target.dataset.a==="sens"&&(r.sens=+y.target.value,i.save())}),a.lock.addEventListener("click",()=>ln()),a.x.onclick=()=>i.close();let j=0;function ce(y,N){a.hm.classList.toggle("k",!!y),a.hm.classList.toggle("h",!y&&!!N),a.hm.style.opacity=1,j=.18}function ne(y,N,$){let J=document.createElement("div");for(J.textContent=y,N&&(J.className="h"),$&&(J.style.color="#ff5a4a"),a.feed.appendChild(J),setTimeout(()=>J.remove(),1500);a.feed.children.length>4;)a.feed.firstChild.remove()}function ae(y,N){a.msg.querySelector("b").textContent=y,a.msg.querySelector("span").textContent=N,a.msg.classList.remove("show"),a.msg.offsetWidth,a.msg.classList.add("show")}function ke(y,N){if(!R.alive)return;R.hp-=y,h.lastHurt=sn,vn=Math.min(1,vn+.35),a.flash.style.opacity=.25,S&&Math.random()<.4&&S.hurt();let $=document.createElement("i");a.dirs.appendChild($),Bn.push({el:$,x:N.x,z:N.z,t:1.2}),R.hp<=0&&(R.hp=0,R.alive=!1,setTimeout(()=>P(!1),1300),ae(n("DOWN","A TERRA"),""))}let Ze=()=>rs[h.cur],Oe=()=>h.ammo[h.cur];function Xe(y){!h||h.cur===y||h.swap>0||It!=="play"||(h.cur=y,h.swap=.45,h.reload=0,S&&S.swap())}function tt(){let y=Ze(),N=Oe();h.reload>0||h.swap>0||N.mag>=y.mag||N.res<=0||(h.reload=y.reload,S&&S.reload(y.reload/2))}function vt(){let y=Ze(),N=Oe(),$=Math.min(y.mag-N.mag,N.res);N.mag+=$,N.res-=$}function Pt(){R.crouch?x.ceilingAt(R.x,R.z,.3,R.y+1.2)>R.y+1.78&&(R.crouch=!1):R.crouch=!0}function je(y,N,$,J,_e,be,xe){let Ve=1/(J||1e-12),Ke=1/(_e||1e-12),Je=1/(be||1e-12),rt=(xe.x0-y)*Ve,lt=(xe.x1-y)*Ve;rt>lt&&([rt,lt]=[lt,rt]);let Qt=(xe.y0-N)*Ke,yt=(xe.y1-N)*Ke;Qt>yt&&([Qt,yt]=[yt,Qt]),rt=Math.max(rt,Qt),lt=Math.min(lt,yt);let Ut=(xe.z0-$)*Je,Kt=(xe.z1-$)*Je;return Ut>Kt&&([Ut,Kt]=[Kt,Ut]),rt=Math.max(rt,Ut),lt=Math.min(lt,Kt),lt>=rt&&lt>=0?Math.max(0,rt):-1}function At(y){if(y.broken)return;y.broken=!0,y.mesh.visible=!1,y.door&&(g.slider.broken=!0,g.slider.block.on=!1);let N=y.center;Y(N.x,N.y,N.z,40,["#cfe6f2","#ffffff","#9fc4d8"],2.2,1.2,10,.05),S&&S.glass(Math.hypot(N.x-R.x,N.z-R.z)),A.noise(N.x,N.y,N.z,y.door?16:12,"glass")}function rn(y,N,$){for(let J of g.glass){if(J.broken)continue;let _e=je(y.x,y.y,y.z,N.x,N.y,N.z,J.b);_e>=0&&_e<$&&At(J)}}let it=new W,Ht=new W,_n=new W;function Qe(){let y=Ze(),N=Oe(),$=bt[h.cur];N.mag--,h.fireCD=60/y.rpm,h.kick=1,h.shots++,S&&(h.cur==="ar"?S.rifle():S.pistol()),A.noise(R.x,R.y,R.z,y.noise,"shot"),$e.visible=!0,$e.material.rotation=Math.random()*6;let J=h.cur==="ar"?Et(.16,.22):.09;$e.scale.set(J,J,J),h.flashT=.045,u.getWorldDirection(it),We.position.copy(u.position).addScaledVector(it,.8),We.intensity=h.cur==="ar"?26:6;let _e=et.find(mn=>mn.life<=0);_e||(_e={mesh:new ft(k,w),life:0},Nt.add(_e.mesh),et.push(_e)),_e.mesh.position.copy($.eject).applyMatrix4($.g.matrix),_e.v=new W(Et(.8,1.3),Et(.9,1.4),Et(0,.3)),_e.life=.6,_e.mesh.visible=!0,_e.mesh.rotation.set(Et(0,3),Et(0,3),0);let be=Math.hypot(R.vx,R.vz),xe=Lr(y.hip,y.ads,h.ads)+h.bloom+(R.ground?0:.05)+be*(1-h.ads*.7)*.006-(R.crouch?.006:0);Ht.set(1,0,0).applyQuaternion(u.quaternion),_n.set(0,1,0).applyQuaternion(u.quaternion);let Ve=Math.random()*6.283,Ke=Math.sqrt(Math.random())*Math.max(0,xe),Je=it.clone().addScaledVector(Ht,Math.cos(Ve)*Ke).addScaledVector(_n,Math.sin(Ve)*Ke).normalize(),rt=u.position,lt=x.ray(rt.x,rt.y,rt.z,Je.x,Je.y,Je.z,200,"R"),Qt=lt?lt.t:200,yt=A.rayHit(rt.x,rt.y,rt.z,Je.x,Je.y,Je.z,Qt),Ut=yt?yt.t:Qt;if(rn(rt,Je,Ut),yt){h.hits++;let mn=rt.x+Je.x*yt.t,Ln=rt.y+Je.y*yt.t,ti=rt.z+Je.z*yt.t;Y(mn,Ln,ti,yt.head?14:8,["#8a0a0a","#b01515","#5a0505"],1.6,.5,8,.03,-Je.x,-Je.y,-Je.z),A.damage(yt.g,yt.head?y.head:y.dmg*Et(.9,1.1),yt.head,R,"gun")?yt.head&&S&&S.head():(ce(!1,yt.head),S&&(yt.head?S.head():S.hit()),h.score+=10)}else if(lt){let mn=rt.x+Je.x*Qt,Ln=rt.y+Je.y*Qt,ti=rt.z+Je.z*Qt;ie(mn,Ln,ti,lt.nx,lt.ny,lt.nz),Y(mn,Ln,ti,6,["#d8d2c4","#a8a296","#6a665e"],1.8,.5,7,.03,lt.nx,lt.ny,lt.nz),Math.random()<.3&&Y(mn,Ln,ti,3,["#ffd27a","#fff2c0"],3,.18,4,.012,lt.nx,lt.ny,lt.nz),S&&Math.hypot(mn-R.x,ti-R.z)<20&&S.impact("wall")}if(h.cur==="ar"&&h.shots%2===0){let mn=new W().copy($.muzzle).applyMatrix4($.g.matrix),Ln=u.position.clone().addScaledVector(it,.6).addScaledVector(Ht,.12).addScaledVector(_n,-.1);Ee(Ln,rt.clone().addScaledVector(Je,Math.min(Ut,60)))}h.bloom=Math.min(.08,h.bloom+y.bloom);let Kt=y.recoil*(1-h.ads*.35)*(R.crouch?.75:1);R.pitch+=Kt,h.recoilDebt+=Kt,R.yaw+=Et(-1,1)*y.recoil*.3}function Dn(){if(!h||h.knife>0||h.reload>0||It!=="play")return;h.knife=.55,S&&S.knife(),u.getWorldDirection(it);let y=null,N=2.1;for(let $ of A.list){if($.state==="dead")continue;let J=$.x-R.x,_e=$.z-R.z,be=Math.hypot(J,_e);be>N||Math.abs($.y-R.y)>1||Math.acos(fn((J*it.x+_e*it.z)/(be*Math.hypot(it.x,it.z)||1),-1,1))>.7||(y=$,N=be)}if(y){let $=Math.abs(In(y.yaw,Math.atan2(R.x-y.x,R.z-y.z)))>1.9,J=y.state!=="combat"||$;setTimeout(()=>{if(y.state==="dead"||!h||h.done)return;let _e=A.damage(y,J?999:60,!1,R,"knife");Y(y.x,y.y+1.2,y.z,10,["#8a0a0a","#b01515"],1.5,.5,8,.03),_e?h.score+=50:ce(!1)},140)}for(let $ of g.glass)if(!$.broken&&$.center.distanceTo(u.position)<1.6){At($);break}A.noise(R.x,R.y,R.z,1.5,"knife")}let Bt=new $t({vertexColors:!0,roughness:.45,metalness:.5});function Pi(y){let N=new Ot;y==="flash"?(N.cyl(.035,.035,.12,"#3a3d42",0,0,0,10),N.cyl(.037,.037,.02,"#e8c43a",0,.02,0,10),N.box(.016,.05,.02,"#888",.03,.05,0),N.cyl(.012,.012,.02,"#777",0,.07,0,6)):y==="smoke"?(N.cyl(.04,.04,.13,"#4f5d3a",0,0,0,10),N.cyl(.042,.042,.025,"#d8d8d0",0,.03,0,10),N.box(.016,.05,.02,"#888",.035,.05,0)):(N.box(.34,.26,.05,"#2c2f33",0,0,0),N.box(.3,.06,.055,"#c9a23a",0,.07,0),N.box(.07,.05,.06,"#151515",.1,-.06,.01),N.box(.2,.025,.06,"#8a1a12",0,-.03,.002));let $=N.mesh(Bt);return $.castShadow=!0,l.add($),$}let jt=[],ei=[],zn=[],Vi=Bd(),St=new Ms("#fff2d0",0,16,1.4);l.add(St);let Mn=new Kn({color:"#ff2a1a"}),Zn=new Un(.018,8,6);function Zt(){for(let y of jt)l.remove(y.mesh);jt.length=0;for(let y of ei)for(let N of y.sprites)l.remove(N);ei.length=0;for(let y of zn)l.remove(y.mesh);zn.length=0,ct&&(l.remove(ct.mesh),ct=null),a.root.classList.remove("drone"),a.drone.hidden=!0,a.white.style.opacity=0,fe.uniforms.white.value=0;for(let y of A.list)y.markT=0}function pn(){return!h||It!=="play"||Vt||!R.alive||h.droneOn}function li(y){if(pn()||h.gearCD>0)return;if(h.gear[y]<=0){S&&S.dry();return}h.gear[y]--,h.gearCD=.7,h.throwAnim=.4,u.getWorldDirection(it);let N=u.position.clone().addScaledVector(it,.45);N.y-=.1;let $=y==="flash"?14:12,J=it.clone().multiplyScalar($);J.y+=2.6,J.x+=R.vx*.6,J.z+=R.vz*.6,jt.push({kind:y,mesh:Pi(y),p:N,v:J,fuse:y==="flash"?1.5:1.1,spin:Et(8,14),bounces:0}),S&&S.pin(),ne(y==="flash"?n("FLASHBANG OUT","FLASHBANG LANCIATA"):n("SMOKE OUT","FUMOGENO LANCIATO"))}function io(y,N){y.v.y-=15*N;let $=y.v.length()*N;if($>1e-5){let _e=y.v.x*N/$,be=y.v.y*N/$,xe=y.v.z*N/$,Ve=x.ray(y.p.x,y.p.y,y.p.z,_e,be,xe,$+.04,"P")||x.ray(y.p.x,y.p.y,y.p.z,_e,be,xe,$+.04,"R");if(Ve){let Ke=g.glass.find(Je=>!Je.broken&&Ve.b===Je.b);if(Ke&&y.v.length()>6)At(Ke);else{y.p.x+=_e*Math.max(0,Ve.t-.04),y.p.y+=be*Math.max(0,Ve.t-.04),y.p.z+=xe*Math.max(0,Ve.t-.04);let Je=y.v.x*Ve.nx+y.v.y*Ve.ny+y.v.z*Ve.nz;y.v.x-=1.6*Je*Ve.nx,y.v.y-=1.6*Je*Ve.ny,y.v.z-=1.6*Je*Ve.nz,y.v.multiplyScalar(Ve.ny>.5?.55:.65),Ve.ny>.5&&Math.abs(y.v.y)<1.2&&(y.v.y=0,y.v.x*=.85,y.v.z*=.85,y.rest=!0),Math.abs(Je)>1.5&&y.bounces++<6&&S&&S.clink();return}}y.p.x+=y.v.x*N,y.p.y+=y.v.y*N,y.p.z+=y.v.z*N}let J=x.groundAt(y.p.x,y.p.z,.02,y.p.y+.3);y.p.y<J+.04&&(y.p.y=J+.04,y.v.y<0&&(y.v.y=Math.abs(y.v.y)>1.2?-y.v.y*.4:0),y.v.x*=.9,y.v.z*=.9)}function tu(y,N,$,J,_e,be){for(let xe of ei){if(xe.r<.6)continue;let Ve=J-y,Ke=_e-N,Je=be-$,rt=Ve*Ve+Ke*Ke+Je*Je||1,lt=fn(((xe.x-y)*Ve+(xe.y-N)*Ke+(xe.z-$)*Je)/rt,0,1),Qt=y+Ve*lt-xe.x,yt=N+Ke*lt-xe.y,Ut=$+Je*lt-xe.z;if(Qt*Qt+yt*yt*1.6+Ut*Ut<xe.r*xe.r*.8)return!0}return!1}function Kd(y){let{x:N,y:$,z:J}=y.p;l.remove(y.mesh);let _e=Math.hypot(N-R.x,$-R.y-1.4,J-R.z);if(y.kind==="flash"){S&&S.bang(_e),St.position.set(N,$+.3,J),St.color.set("#f4f8ff"),St.intensity=260,Y(N,$+.1,J,26,["#ffffff","#fff6d8","#cccccc"],4,.35,2,.02);let be=A.flash(N,$+.2,J,10);if(be.length&&(ne(n("STUNNED","STORDITI")+" \xD7"+be.length,!0),h.score+=25*be.length),A.noise(N,$,J,14,"flash"),_e<14&&x.clear(u.position.x,u.position.y,u.position.z,N,$+.15,J)){u.getWorldDirection(it);let xe=N-u.position.x,Ve=$-u.position.y,Ke=J-u.position.z,Je=Math.hypot(xe,Ve,Ke)||1,rt=(it.x*xe+it.y*Ve+it.z*Ke)/Je,lt=fn((1-_e/14)*(rt>.2?1:.35),0,1);lt>.05&&(h.blind=Math.max(h.blind,lt*3.2),S&&S.ring(lt),vn=Math.min(1,vn+.3*lt))}}else if(y.kind==="smoke"){S&&S.hiss();let be=$>Ce-.3?Ce:g.inside({x:N,y:$,z:J})&&N<5?oe:x.groundAt(N,J,.05,.4),xe={x:N,y:be+1.1,fl:be,z:J,r:.2,t:0,life:15,sprites:[]};for(let Ve=0;Ve<34;Ve++){let Ke=new Qi(new Fi({map:Vi,color:Ve%3?"#c9ccd0":"#b4b8bc",transparent:!0,depthWrite:!1,opacity:0,fog:!0})),Je=Math.random()*6.283,rt=Et(-.5,1),lt=Math.cbrt(Math.random());Ke.userData={ox:Math.cos(Je)*Math.cos(rt)*lt,oy:Math.sin(rt)*lt*.6,oz:Math.sin(Je)*Math.cos(rt)*lt,s:Et(1.8,3.2),rot:Et(-.3,.3)},Ke.material.rotation=Et(0,6),Ke.renderOrder=5,l.add(Ke),xe.sprites.push(Ke)}ei.push(xe)}}function Jd(){if(pn()||h.gearCD>0)return;if(h.gear.breach<=0){S&&S.dry();return}u.getWorldDirection(it);let y=u.position,N=x.ray(y.x,y.y,y.z,it.x,it.y,it.z,2.4,"R");if(!N||Math.abs(N.ny)>.5){ne(n("GET CLOSER TO A WALL OR DOOR","AVVICINATI A UN MURO O UNA PORTA"));return}h.gear.breach--,h.gearCD=.8;let $=Pi("breach"),J=y.x+it.x*N.t,_e=y.y+it.y*N.t,be=y.z+it.z*N.t;$.position.set(J+N.nx*.03,_e,be+N.nz*.03),$.lookAt(J+N.nx,_e,be+N.nz);let xe=new ft(Zn,Mn);xe.position.set(.12,.09,.03),$.add(xe),zn.push({mesh:$,led:xe,x:J,y:_e,z:be,nx:N.nx,nz:N.nz,fuse:2.6,beep:0}),S&&S.beep(!1),ne(n("BREACH CHARGE SET","CARICA PIAZZATA"))}function jd(y){l.remove(y.mesh);let{x:N,y:$,z:J}=y,_e=Math.hypot(N-R.x,$-R.y-1.2,J-R.z);S&&S.boom(_e),vn=Math.min(1,vn+fn(1.4-_e/10,.2,1)),St.position.set(N+y.nx*.5,$,J+y.nz*.5),St.color.set("#ffb060"),St.intensity=320,Y(N,$,J,40,["#ffb030","#ff6a10","#fff0a0"],5,.4,3,.04,y.nx,0,y.nz),Y(N,$,J,30,["#3a3530","#6a625a","#9a9288","#d8d0c4"],4,1.1,9,.05,y.nx,0,y.nz),!g.doorOpen&&Math.hypot(g.frontDoor.x-N,g.frontDoor.z-J)<2.4&&(g.openDoor(),ne(n("DOOR BREACHED","PORTA SFONDATA")));for(let be of g.glass)!be.broken&&be.center.distanceTo(new W(N,$,J))<3.2&&At(be);for(let be of A.list){if(be.state==="dead")continue;let xe=Math.hypot(be.x-N,be.y+1-$,be.z-J);xe<3.2?A.damage(be,xe<1.8?200:80,!1,R,"breach")||(be.stunT=Math.max(be.stunT,2.5),ce(!1)):xe<6&&(be.stunT=Math.max(be.stunT,1.6))}_e<3.5&&R.alive&&ke((3.5-_e)*22,{x:N,z:J}),A.noise(N,$,J,30,"boom")}let ct=null;function Qd(){let y=new Ot;y.box(.22,.08,.28,"#24272b",0,.12,0),y.box(.16,.05,.16,"#3a3e44",0,.18,-.02),y.cyl(.03,.03,.03,"#0a0a0a",0,.15,.15,12,Math.PI/2),y.sph(.018,"#3a6aff",0,.15,.168);for(let J of[-1,1])y.cyl(.1,.1,.05,"#151515",J*.15,.1,0,14,0,0,Math.PI/2),y.cyl(.05,.05,.055,"#c9a23a",J*.15,.1,0,10,0,0,Math.PI/2);y.cyl(.004,.004,.18,"#111",.07,.27,-.1,4);let N=y.mesh(Bt);N.castShadow=!0;let $=new ft(Zn,new Kn({color:"#30ff60"}));return $.position.set(0,.21,-.1),N.add($),l.add(N),N}function ep(){if(!h||It!=="play"||Vt||!R.alive)return;if(h.droneOn){vc();return}if(ct&&ct.alive&&ct.out){nu();return}if(h.gear.drone<=0){ne(n("NO DRONE LEFT","NESSUN DRONE"));return}h.gear.drone--,u.getWorldDirection(it);let y=Math.hypot(it.x,it.z)||1;ct={x:R.x,y:R.y+.6,z:R.z,vx:it.x/y*5,vz:it.z/y*5,vy:2,yaw:R.yaw,pitch:0,hp:100,alive:!0,out:!0,mesh:Qd(),whirT:0,ground:!1},S&&S.pin(),nu()}function nu(){h.droneOn=!0,B=K=!1,R.vx=R.vz=0,a.root.classList.add("drone"),a.drone.hidden=!1,ne(n("DRONE ONLINE","DRONE ATTIVO"))}function vc(){h.droneOn=!1,a.root.classList.remove("drone"),a.drone.hidden=!0;for(let y in C)/^Key[WASD]$/.test(y)&&(C[y]=!1)}function tp(){ct&&ct.ground&&(ct.vy=4.2,ct.ground=!1)}function np(){ct&&(ct.alive=!1,Y(ct.x,ct.y+.15,ct.z,24,["#ffd27a","#fff2c0","#444","#222"],3,.6,8,.03),S&&S.zap(),l.remove(ct.mesh),ne(n("DRONE DESTROYED","DRONE DISTRUTTO"),!1,!0),h.droneOn&&(vc(),a.white.style.opacity=.6))}function ip(){if(!ct||!ct.alive)return;u.getWorldDirection(it);let y=u.position,N=x.ray(y.x,y.y,y.z,it.x,it.y,it.z,30,"R"),$=N?N.t:30,J=null,_e=.09;for(let be of A.list)if(be.state!=="dead")for(let xe of[1.6,1.1,.5]){let Ve=be.x-y.x,Ke=be.y+xe-y.y,Je=be.z-y.z,rt=Math.hypot(Ve,Ke,Je);if(rt>30)continue;let lt=Math.acos(fn((Ve*it.x+Ke*it.y+Je*it.z)/rt,-1,1));lt<_e&&(rt<$+.5||x.clear(y.x,y.y,y.z,be.x,be.y+xe,be.z))&&!tu(y.x,y.y,y.z,be.x,be.y+xe,be.z)&&(_e=lt,J=be)}if(S&&S.ping(),J){let be=J.markT<=0;J.markT=45,be&&(h.marked=(h.marked||0)+1,h.score+=20),ne(n("GUARD MARKED","GUARDIA SEGNALATA")+(be?" +20":""),!0)}}function sp(y){if(!ct||!ct.alive)return;let N=ct;if(h.droneOn){let _e=(r.sens||1)*.0021;N.yaw-=Z*_e,N.pitch=fn(N.pitch-he*_e,-1.2,1),Z=he=0;let be=(C.KeyW?1:0)-(C.KeyS?1:0),xe=(C.KeyD?1:0)-(C.KeyA?1:0),Ve=-Math.sin(N.yaw),Ke=-Math.cos(N.yaw),Je=Math.cos(N.yaw),rt=-Math.sin(N.yaw),lt=Ve*be+Je*xe,Qt=Ke*be+rt*xe,yt=Math.hypot(lt,Qt);yt>0&&(lt/=yt,Qt/=yt);let Ut=N.ground?9:2;N.vx+=(lt*3.6-N.vx)*Math.min(1,y*Ut),N.vz+=(Qt*3.6-N.vz)*Math.min(1,y*Ut),N.whirT-=y,N.whirT<=0&&yt>0&&(N.whirT=.09,S&&S.whir(Math.hypot(N.vx,N.vz)/3.6))}else N.ground&&(N.vx*=Math.exp(-y*8),N.vz*=Math.exp(-y*8));N.x+=N.vx*y,N.z+=N.vz*y,x.collide(N,.17,.25),N.vy-=15*y;let $=N.y+N.vy*y,J=x.groundAt(N.x,N.z,.12,N.y);$<=J?(N.y=J,N.vy=0,N.ground=!0):(N.y=$,N.ground=!1),N.mesh.position.set(N.x,N.y,N.z),N.mesh.rotation.set(0,N.yaw+Math.PI,0),N.mesh.visible=!h.droneOn,Math.random()<y*2&&A.noise(N.x,N.y,N.z,1.2,"drone")}function rp(y){h.gearCD-=y,h.throwAnim=Math.max(0,(h.throwAnim||0)-y);for(let $=jt.length-1;$>=0;$--){let J=jt[$];J.fuse-=y,io(J,y),J.mesh.position.copy(J.p),J.rest||(J.mesh.rotation.x+=J.spin*y,J.mesh.rotation.z+=J.spin*.6*y),J.fuse<=0&&(jt.splice($,1),Kd(J))}for(let $=ei.length-1;$>=0;$--){let J=ei[$];J.t+=y,J.r=Math.min(3.4,.2+J.t*1.6)*(J.t>J.life-2.5?fn((J.life-J.t)/2.5,.25,1):1);let _e=fn(J.t*1.2,0,1)*fn((J.life-J.t)/3,0,1);if(J.t>=J.life){for(let be of J.sprites)l.remove(be);ei.splice($,1);continue}for(let be of J.sprites){let xe=be.userData,Ve=J.r;be.position.set(J.x+xe.ox*Ve,J.fl+.35+(xe.oy*.8+.5)*Math.min(2.1,Ve*.75),J.z+xe.oz*Ve);let Ke=xe.s*(.5+.5*Math.min(1,J.r/3));be.scale.set(Ke,Ke,Ke),be.material.opacity=_e*.72,be.material.rotation+=xe.rot*y}J.t<8&&Math.random()<y*20&&Y(J.x+Et(-.2,.2),J.fl+.1,J.z+Et(-.2,.2),1,["#d8dadc","#b8bcc0"],.8,.8,-.6,.06)}for(let $=zn.length-1;$>=0;$--){let J=zn[$];J.fuse-=y,J.beep-=y,J.beep<=0&&(J.beep=J.fuse<.8?.1:.32,J.led.visible=!0,S&&S.beep(J.fuse<.8),setTimeout(()=>{J.led.visible=!1},50)),J.fuse<=0&&(zn.splice($,1),jd(J))}St.intensity>0&&(St.intensity=Math.max(0,St.intensity-y*1400)),sp(y),h.blind>0&&(h.blind=Math.max(0,h.blind-y));let N=fn(h.blind,0,1);fe.uniforms.white.value=N,a.white.style.opacity=Math.max(N*.6,parseFloat(a.white.style.opacity||0)-y*1.5)}let ap={flash:'<svg viewBox="0 0 24 24"><rect x="8" y="6" width="8" height="15" rx="2" fill="#cfd3d8"/><rect x="8" y="9" width="8" height="2" fill="#ffcf3a"/><path d="M15 6l3-3" stroke="#cfd3d8" stroke-width="2"/></svg>',smoke:'<svg viewBox="0 0 24 24"><rect x="8" y="9" width="8" height="12" rx="2" fill="#8fa36a"/><circle cx="9" cy="6" r="3" fill="#ddd"/><circle cx="14" cy="4.5" r="3.4" fill="#eee"/></svg>',breach:'<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="11" rx="1.5" fill="#cfd3d8"/><rect x="4" y="9" width="16" height="2.4" fill="#ffcf3a"/><circle cx="17" cy="15" r="1.6" fill="#ff3a2a"/></svg>',drone:'<svg viewBox="0 0 24 24"><rect x="7" y="8" width="10" height="7" rx="2" fill="#cfd3d8"/><circle cx="5.5" cy="14" r="3.5" fill="#ffcf3a"/><circle cx="18.5" cy="14" r="3.5" fill="#ffcf3a"/><circle cx="12" cy="11" r="1.6" fill="#3a6aff"/></svg>'};function op(){let y="";for(let[_e,be]of[["flash","G"],["smoke","T"],["breach","B"],["drone","X"]]){let xe=h.gear[_e],Ve=_e==="drone"&&ct&&ct.alive&&ct.out;y+=`<div class="${xe<=0&&!Ve?"none":""} ${_e==="drone"&&h.droneOn?"on":""}"><kbd>${be}</kbd><b>${Ve?"\u25CF":xe}</b>${ap[_e]}</div>`}Wi(a.gear,"gear",y),h.droneOn&&ct&&(a.droneBat.style.width=Math.max(0,ct.hp)+"%");let N="",$=a.root.clientWidth,J=a.root.clientHeight;for(let _e of A.list){if(_e.state==="dead"||_e.markT<=0)continue;let be=so.set(_e.x,_e.y+2.05,_e.z).project(u);if(be.z>1)continue;let xe=(be.x*.5+.5)*$,Ve=(-be.y*.5+.5)*J;if(xe<-20||xe>$+20||Ve<-20||Ve>J+20)continue;let Ke=Math.round(Math.hypot(_e.x-u.position.x,_e.z-u.position.z));N+=`<i class="${_e.state==="combat"?"":"c"}" style="left:${xe|0}px;top:${Ve|0}px"></i><u style="left:${xe|0}px;top:${Ve+2|0}px">${Ke}m</u>`}Wi(a.marks,"marks",N)}let so=new W;function lp(y){if(sn+=y,g.update(y,sn),It==="play"&&!Vt)cp(y);else if(It!=="play"){gi+=y*.05;let $=Math.sin(gi)*.9,J=31;u.position.set(1.5+Math.sin($)*J,7.5+Math.sin(gi*.7)*1.2,-3+Math.cos($)*J),u.lookAt(1.5,3.6,-4),u.fov=50,u.updateProjectionMatrix(),A.update(y,{x:0,y:-50,z:200,alive:!1,eye:1.6,speed:0},sn)}let N=0;for(let $=z.length-1;$>=0;$--){let J=z[$];if(J.t+=y,J.t>=J.life){z.splice($,1);continue}J.vy-=J.g*y,J.x+=J.vx*y,J.y+=J.vy*y,J.z+=J.vz*y,J.vx*=.97,J.vz*=.97,J.y<.01&&(J.y=.01,J.vy*=-.3,J.vx*=.6,J.vz*=.6);let _e=1-J.t/J.life,be=J.s*(.4+_e*.6);V.set(J.r+J.t*5,J.r,0),F.setFromEuler(V),O.compose(H.set(J.x,J.y,J.z),F,X.set(be,be,be)),b.setMatrixAt(N,O),b.setColorAt(N,ee.set(J.c)),N++}b.count=N,N&&(b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0);for(let $ of ve)$.life>0&&($.life-=y,$.life<=0&&($.mesh.visible=!1));We.intensity>0&&(We.intensity=Math.max(0,We.intensity-y*600));for(let $ of G)$.on&&($.mesh.rotation.y+=y*1.5);g.duckRoot.visible&&(g.duckRoot.rotation.y+=y*.6,g.duckRoot.position.y=Ce+1.12+Math.sin(sn*1.4)*.015)}function cp(y){h.t+=y;let N=Ze(),$=Oe(),J=bt[h.cur];rp(y);let _e=(r.sens||1)*.0021*(1-h.ads*.45);R.yaw-=Z*_e,R.pitch-=he*_e,h.swayX+=Z*25e-5,h.swayY+=he*25e-5,Z=he=0;let be=(C.ArrowLeft?1:0)-(C.ArrowRight?1:0),xe=(C.ArrowUp?1:0)-(C.ArrowDown?1:0);if(R.yaw+=be*y*2.2*(r.sens||1),R.pitch+=xe*y*1.6*(r.sens||1),!B||$.mag===0){let ht=Math.min(h.recoilDebt,h.recoilDebt*y*7+y*.01);R.pitch-=ht,h.recoilDebt-=ht}if(R.pitch=fn(R.pitch,-1.45,1.45),R.alive&&!h.droneOn){let ht=(C.KeyW?1:0)-(C.KeyS?1:0),ao=(C.KeyD?1:0)-(C.KeyA?1:0),Vs=C.ShiftLeft&&ht>0&&!R.crouch&&h.ads<.3&&h.reload<=0,oo=R.crouch?2.2:h.ads>.5?2.7:Vs?6.6:4.4,mp=-Math.sin(R.yaw),gp=-Math.cos(R.yaw),xp=Math.cos(R.yaw),vp=-Math.sin(R.yaw),Mc=mp*ht+xp*ao,bc=gp*ht+vp*ao,Sc=Math.hypot(Mc,bc);Sc>0&&(Mc/=Sc,bc/=Sc);let ou=R.ground?12:2.5;R.vx+=(Mc*oo-R.vx)*Math.min(1,y*ou),R.vz+=(bc*oo-R.vz)*Math.min(1,y*ou),C.Space&&R.ground&&(R.vy=5.4,R.ground=!1,R.crouch&&Pt()),R.sprint=Vs}else R.vx*=.9,R.vz*=.9;let Ve=R.x,Ke=R.z;R.x+=R.vx*y,R.z+=R.vz*y,x.collide(R,.32,R.h),R.vy-=17*y;let Je=R.y+R.vy*y,rt=x.groundAt(R.x,R.z,.26,R.y);if(R.vy>0){let ht=x.ceilingAt(R.x,R.z,.3,R.y+.3);Je+R.h>ht&&(Je=ht-R.h,R.vy=0)}Je<=rt||R.ground&&R.vy<=0&&R.y-rt<.48?(!R.ground&&R.vy<-5&&S&&S.land(),rt>R.y+.02&&(R.eyeS-=rt-R.y),R.y=rt,R.vy=0,R.ground=!0):(R.y=Je,R.ground=!1),R.speed=Math.hypot(R.x-Ve,R.z-Ke)/y;let lt=R.crouch?1.15:1.75;if(R.h+=(lt-R.h)*Math.min(1,y*12),R.eye=R.h-.13,R.eyeS+=(R.eye-R.eyeS)*Math.min(1,y*14),R.inside=g.inside(R),R.ground&&R.speed>.5&&(h.stepD+=R.speed*y,h.bob+=R.speed*y*1.9,h.stepD>(R.sprint?1.9:1.6))){h.stepD=0;let ht=R.inside?R.y>2||R.x<-3&&R.z>-5?"carpet":"hard":R.z>34.4||R.x>-6&&R.x<-1&&R.z>2.8||R.x>15&&R.x<19.6?"hard":"grass";S&&S.step(ht,R.sprint),R.sprint?A.noise(R.x,R.y,R.z,7,"steps"):R.crouch||A.noise(R.x,R.y,R.z,2.2,"steps")}h.fireCD-=y,h.knife-=y,h.bloom=Math.max(0,h.bloom-y*.12),h.kick*=Math.exp(-y*16),h.flashT>0&&(h.flashT-=y,h.flashT<=0&&($e.visible=!1)),h.swap>0&&(h.swap-=y,bt.ar.g.visible=h.cur==="ar"||h.swap>.22&&h.cur!=="ar",bt.pistol.g.visible=!bt.ar.g.visible),h.reload>0&&(h.reload-=y,h.reload<=0&&vt());let Qt=(K||C.KeyQ)&&!h.droneOn&&h.reload<=0&&h.swap<=0&&!R.sprint&&h.knife<=0&&R.alive;h.ads+=((Qt?1:0)-h.ads)*Math.min(1,y*12),B&&R.alive&&!h.droneOn&&h.fireCD<=0&&h.reload<=0&&h.swap<=0&&h.knife<=0&&!R.sprint&&($.mag>0?(Qe(),N.auto||(B=!1)):(S&&S.dry(),h.fireCD=.3,B=!1,tt()));let yt=null;!g.doorOpen&&R.z>-.2&&Math.hypot(R.x-g.frontDoor.x,R.z-g.frontDoor.z)<1.3&&(yt={k:"door",need:2.2,txt:n("Hold <kbd>E</kbd> to pick the lock","Tieni premuto <kbd>E</kbd> per scassinare")}),h.stage<2&&Math.hypot(R.x-g.DUCK.x,R.z-g.DUCK.z)<1.9&&Math.abs(R.y-Ce)<.6&&(yt={k:"duck",need:.9,txt:n("Hold <kbd>E</kbd> to take the Golden Dueck","Tieni premuto <kbd>E</kbd> per prendere il Dueck d'Oro")}),h.droneOn&&(yt=null),yt&&C.KeyE&&R.alive?(h.useKind!==yt.k&&(h.useKind=yt.k,h.use=0),h.use+=y,yt.k==="door"&&Math.random()<y*9&&S&&S.pick(),h.use>=yt.need&&(h.use=0,h.useKind=null,hp(yt.k),yt=null)):(h.use=0,h.useKind=null),yt?(a.prompt.hidden=!1,a.promptT._h!==yt.txt&&(a.promptT.innerHTML=yt.txt,a.promptT._h=yt.txt),a.promptB.style.width=h.use/yt.need*100+"%",a.promptBar.style.visibility=h.use>0?"visible":"hidden"):a.prompt.hidden=!0;for(let ht of G)!ht.on||Math.abs(ht.p.y-R.y)>1||Math.hypot(ht.p.x-R.x,ht.p.z-R.z)>1.1||(ht.kind==="med"&&R.hp<100?(R.hp=100,_c(ht),ne(n("+ HEALTH","+ SALUTE")),S&&S.heal()):ht.kind==="ammo"?(h.ammo.ar.res=Math.max(h.ammo.ar.res,rs.ar.max*.75|0),h.ammo.pistol.res=Math.max(h.ammo.pistol.res,rs.pistol.max*.75|0),_c(ht),ne(n("+ AMMO","+ MUNIZIONI")),S&&S.pickup()):ht.kind==="mag"&&(h.ammo.ar.res=Math.min(rs.ar.max,h.ammo.ar.res+15),h.ammo.pistol.res=Math.min(rs.pistol.max,h.ammo.pistol.res+6),_c(ht),S&&S.pickup()));if(h.stage===0&&R.inside&&(h.stage=1,Gi()),h.stage===2&&Math.hypot(R.x-g.van.x,R.z-g.van.z)<4.2&&R.alive){P(!0);return}if(R.alive&&sn-h.lastHurt>4.5&&R.hp<100&&(R.hp=Math.min(100,R.hp+y*22)),R.alive&&R.hp<35&&(h.heartT-=y,h.heartT<=0&&(h.heartT=.9,S&&S.heart())),h.suvT>=0){h.suvT+=y;let ht=fn(h.suvT/3.2,0,1),ao=1-Math.pow(1-ht,3);if(D.visible=!0,D.position.set(Lr(80,11,ao),0,41.3),ht>=1&&!h.suvDone){h.suvDone=!0,E.on=!0;for(let Vs=0;Vs<4;Vs++){let oo=A.spawn(9+Vs*1.1,0,39.3,Math.PI,null);A.toAlert(oo,R.x,R.y,R.z,"alarm")}ne(n("BACKUP HAS ARRIVED","SONO ARRIVATI I RINFORZI"),!1,!0)}}h.alarm&&(h.radioT-=y,h.radioT<=0&&(h.radioT=3,A.radio(R))),A.update(y,R,sn),vn=Math.max(0,vn-y*2.5);let Ut=R.ground?Math.min(1,R.speed/4.4)*(1-h.ads*.85):0;u.position.set(R.x,R.y+R.eyeS+Math.abs(Math.cos(h.bob))*.045*Ut-.02*Ut,R.z),u.rotation.set(R.pitch+(Math.random()-.5)*vn*.02,R.yaw+(Math.random()-.5)*vn*.02,0);let Kt=Lr(74,N.fov,h.ads)+(R.sprint?4:0);Math.abs(u.fov-Kt)>.05&&(u.fov+=(Kt-u.fov)*Math.min(1,y*14),u.updateProjectionMatrix()),Ge.fov=Lr(58,44,h.ads),Ge.updateProjectionMatrix();let mn=R.inside;h.droneOn&&ct&&(u.position.set(ct.x,ct.y+.17,ct.z),u.rotation.set(ct.pitch,ct.yaw,0),Math.abs(u.fov-84)>.05&&(u.fov=84,u.updateProjectionMatrix()),mn=g.inside(ct)),c.toneMappingExposure+=((mn?1.12:.92)-c.toneMappingExposure)*Math.min(1,y*2),ot.intensity=R.inside?.55:1.15,nt.intensity=R.inside?.6:2.2,h.swayX*=Math.exp(-y*10),h.swayY*=Math.exp(-y*10);let Ln=J.hip.clone().lerp(J.adsP,h.ads),ti=Math.sin(h.bob)*.012*Ut,yc=-Math.abs(Math.cos(h.bob))*.01*Ut,pp=R.sprint?1:0;h.sprintK=(h.sprintK||0)+(pp-(h.sprintK||0))*Math.min(1,y*8);let Or=0;if(h.reload>0){let ht=1-h.reload/N.reload;Or=Math.sin(Math.min(1,ht)*Math.PI)}let ru=0;h.swap>0&&(ru=Math.sin((1-h.swap/.45)*Math.PI));let au=0;if(h.knife>0&&(au=Math.sin((1-h.knife/.55)*Math.PI)),J.g.position.set(Ln.x+ti-h.swayX*(1-h.ads*.8)+h.sprintK*.03,Ln.y+yc+h.swayY*(1-h.ads*.8)-Or*.06-ru*.25-au*.2-h.sprintK*.03-Math.sin((h.throwAnim||0)/.4*Math.PI)*.18,Ln.z+h.kick*(h.cur==="ar"?.045:.03)*(1-h.ads*.4)),J.g.rotation.set(h.kick*.06*(1-h.ads*.6)+Or*.3-h.sprintK*.25,h.sprintK*.6+Or*.15,Or*.5+h.sprintK*.15),J.mag&&(J.mag.position.copy(J.magHome),h.reload>0)){let ht=1-h.reload/N.reload;ht>.15&&ht<.6&&(J.mag.position.y-=Math.min(1,(ht-.15)/.15)*.25)}if(J.g.updateMatrix(),$e.position.copy(J.muzzle).applyMatrix4(J.g.matrix),Re.visible=h.knife>0,Re.visible){let ht=1-h.knife/.55;Re.position.set(.18-ht*.3,-.12+Math.sin(ht*Math.PI)*.05,-.3-Math.sin(ht*Math.PI)*.12),Re.rotation.set(-.3,.9-ht*1.8,-.6+ht*.4)}for(let ht of et)ht.life>0&&(ht.life-=y,ht.v.y-=6*y,ht.mesh.position.addScaledVector(ht.v,y*.35),ht.mesh.rotation.x+=y*20,ht.life<=0&&(ht.mesh.visible=!1));let ro=0;for(let ht of A.list){if(ht.state==="combat"){ro=2;break}ht.detect>.3&&ht.state!=="dead"&&(ro=1)}h.alarm&&(ro=2),S&&S.music(ro),S&&S.tick(y,!R.inside),up(y)}function _c(y){y.on=!1,l.remove(y.mesh)}function hp(y){if(y==="door"&&(g.openDoor(),S&&S.unlock(),ne(n("DOOR UNLOCKED","PORTA APERTA")),A.noise(g.frontDoor.x,g.frontDoor.y,g.frontDoor.z,3,"door")),y==="duck"){h.stage=2,h.alarm=!0,g.duckRoot.visible=!1,g.duckRoot.userData.case.visible=!1,h.ghostSoFar=!h.spotted,S&&S.grab(),setTimeout(()=>S&&h&&!h.done&&S.alarm(!0),700),A.setAlarm(!0,R),h.suvT=-1,setTimeout(()=>{h&&!h.done&&(h.suvT=0,S&&S.engine(Math.hypot(R.x-11,R.z-41)))},6e3),h.score+=500,ae(n("YOU HAVE THE GOLDEN DUECK","HAI IL DUECK D'ORO"),n("The alarm is going off. Get to the van!","L'allarme suona. Corri al furgone!")),a.alarm.hidden=!1,a.carry.hidden=!1,Gi();let N=g.duckRoot.position;Y(N.x,N.y+.2,N.z,30,["#ffd23f","#fff2a0","#ffb000"],2,.9,3,.03)}}let iu={},Wi=(y,N,$)=>{iu[N]!==$&&(iu[N]=$,y.innerHTML=$)};function up(y){let N=Ze(),$=Oe();Wi(a.time,"time",Gs(h.t)),Wi(a.ammoN,"ammo",`${$.mag}<small>/${$.res}</small>`),a.ammoN.classList.toggle("low",$.mag<=Math.ceil(N.mag*.25)),Wi(a.ammoW,"wn",Qh(s(N.name))),Wi(a.ammoR,"ar",h.reload>0?n("RELOADING","RICARICA"):$.mag===0&&$.res>0?n("PRESS R","PREMI R"):$.mag===0?n("NO AMMO","SENZA COLPI"):""),a.hp.style.width=R.hp+"%",a.hp.classList.toggle("low",R.hp<35),a.alarm.hidden=!h.alarm,a.carry.hidden=h.stage<2,a.vig.style.opacity=fn((100-R.hp)/70,0,1)*.95;let J=parseFloat(a.flash.style.opacity||0);J>0&&(a.flash.style.opacity=Math.max(0,J-y*1.6)),a.canvas.style.filter=R.hp<45?`saturate(${(.3+R.hp/45*.7).toFixed(2)})`:"";let _e=Math.hypot(R.vx,R.vz),xe=6+(Lr(N.hip,N.ads,h.ads)+h.bloom+_e*.006)*260,Ve=1-h.ads*1.4,Ke=a.ch.children;Ke[0].style.top=-xe-9+"px",Ke[1].style.top=xe+"px",Ke[2].style.left=-xe-9+"px",Ke[3].style.left=xe+"px",a.ch.style.opacity=Math.max(0,Ve),a.ch.style.display=R.sprint?"none":"",j>0&&(j-=y,j<=0&&(a.hm.style.opacity=0));for(let Ut=Bn.length-1;Ut>=0;Ut--){let Kt=Bn[Ut];if(Kt.t-=y,Kt.t<=0){Kt.el.remove(),Bn.splice(Ut,1);continue}let mn=In(R.yaw+Math.PI,Math.atan2(Kt.x-R.x,Kt.z-R.z));Kt.el.style.transform=`rotate(${-mn}rad)`,Kt.el.style.opacity=Math.min(1,Kt.t*1.5)}let Je="";for(let Ut of A.list){if(Ut.state==="dead"||Ut.state==="combat"||Ut.detect<.05)continue;let Kt=In(R.yaw+Math.PI,Math.atan2(Ut.x-R.x,Ut.z-R.z)),mn=Ut.detect>.6?"#ff5a4a":Ut.detect>.3?"#ffc52e":"#ffffff";Je+=`<i style="transform:rotate(${(-Kt).toFixed(3)}rad);border-color:${mn};opacity:${(.3+Ut.detect*.7).toFixed(2)}"></i>`}Wi(a.dets,"dets",Je);let rt=h.stage===0?so.set(g.frontDoor.x,g.frontDoor.y+1.2,g.frontDoor.z):h.stage===1?so.set(g.DUCK.x,g.DUCK.y+1.3,g.DUCK.z):so.set(g.van.x,2.6,g.van.z),lt=Math.hypot(rt.x-R.x,rt.z-R.z),Qt=!(h.stage===0&&R.inside)&&lt>2.5,yt="";if(Qt){let Ut=rt.clone().project(u),Kt=a.root.clientWidth,mn=a.root.clientHeight,Ln=(Ut.x*.5+.5)*Kt,ti=(-Ut.y*.5+.5)*mn;Ut.z>1&&(Ln=Kt-Ln,ti=mn-60),Ln=fn(Ln,50,Kt-50),ti=fn(ti,70,mn-90),yt=`<div class="gh-wp" style="left:${Ln|0}px;top:${ti|0}px">${Math.round(lt)} m</div>`}Wi(a.wps,"wp",yt),Wi(a.score,"sc",n(`Kills ${h.kills} \xB7 Score ${h.score}`,`Uccisioni ${h.kills} \xB7 Punti ${h.score}`)),dp(rt),op()}let fp=a.mm.getContext("2d");function dp(y){let N=fp,$=340,J=$/50,_e=$/2;N.setTransform(1,0,0,1,0,0),N.clearRect(0,0,$,$),N.fillStyle="rgba(10,14,20,.6)",N.fillRect(0,0,$,$),N.save(),N.translate(_e,_e),N.rotate(R.yaw);let be=R.y+1;N.fillStyle="rgba(200,190,170,.5)";for(let xe of g.boxes){if(!xe.on||!xe.P||xe.y1-xe.y0<1.2||xe.y0>be+.5||xe.y1<be-.5)continue;let Ve=(xe.x0-R.x)*J,Ke=(xe.z0-R.z)*J,Je=(xe.x1-xe.x0)*J,rt=(xe.z1-xe.z0)*J;Ve>$||Ke>$||Ve+Je<-$||Ke+rt<-$||N.fillRect(Ve,Ke,Je,rt)}for(let xe of A.list){if(xe.state==="dead")continue;let Ve=Math.hypot(xe.x-R.x,xe.z-R.z);xe.state!=="combat"&&Ve>10&&!h.alarm&&xe.markT<=0||(N.fillStyle=xe.markT>0&&xe.state!=="combat"?"#ffb02a":"#ff4a3a",N.beginPath(),N.arc((xe.x-R.x)*J,(xe.z-R.z)*J,6,0,7),N.fill())}ct&&ct.alive&&(N.fillStyle="#5ad0ff",N.fillRect((ct.x-R.x)*J-5,(ct.z-R.z)*J-5,10,10));{let xe=(y.x-R.x)*J,Ve=(y.z-R.z)*J,Ke=Math.hypot(xe,Ve),Je=Ke>$*.45?$*.45/Ke:1;N.fillStyle="#ffd84a",N.fillRect(xe*Je-8,Ve*Je-8,16,16)}N.restore(),N.fillStyle="#fff",N.beginPath(),N.moveTo(_e,_e-12),N.lineTo(_e+8,_e+8),N.lineTo(_e-8,_e+8),N.fill()}if(as(),no(),i.debug&&Object.assign(i.debug,{P:R,W:g,G:A,camera:u,scene:l,renderer:c,startGame:os,endRun:P,run:()=>h,state:()=>It,gear:()=>({nades:jt,clouds:ei,charges:zn,drone:ct}),keys:C,mouse:(y,N)=>{B=y,K=N},look:(y,N)=>{Z+=y,he+=N},setLocked:y=>{te=y}}),c.compileAsync)try{await c.compileAsync(l,u)}catch{}a.load.remove();function su(y){jn=requestAnimationFrame(su);let N=Math.min(.05,(y-Qn)/1e3);Qn=y,lp(N),Nt.visible=It==="play"&&R.alive&&!(h&&h.droneOn),ye.render(N)}return jn=requestAnimationFrame(su),{destroy(){cancelAnimationFrame(jn),q.disconnect(),removeEventListener("keydown",le),removeEventListener("keyup",Ae),removeEventListener("mousemove",Ne),removeEventListener("mouseup",wt),document.removeEventListener("pointerlockchange",Rt),document.pointerLockElement&&document.exitPointerLock(),S&&S.destroy(),l.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&(Array.isArray(y.material)?y.material:[y.material]).forEach(N=>{for(let $ in N)N[$]&&N[$].isTexture&&N[$].dispose();N.dispose()})}),ye.dispose&&ye.dispose(),re.dispose(),d.dispose(),c.dispose();try{c.forceContextLoss()}catch{}}}}export{qb as boot};
